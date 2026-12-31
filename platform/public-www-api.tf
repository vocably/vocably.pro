// The public API of the website (packages/www): the same code and endpoints as
// public-api.tf, isolated from it.
//
// The website is the easiest target for an attack, and there is no WAF in front
// of it. With its own gateway and its own lambdas, an attack on the endpoints
// the website uses doesn't take anything from the extensions and the apps:
//  - the gateway has its own throttling limits;
//  - the lambdas have a reserved concurrency, which is also their maximum, so
//    they can't use up the concurrency of the account (400 in prod).
//
// The clients of Vocably users must never call this API, and the website must
// never call public-api.

locals {
  // Reservations only fit the prod account: the limit of the dev account is 50,
  // and AWS keeps a part of it unreserved. -1 means no reservation.
  reserve_concurrency = terraform.workspace == "prod"

  // The limits are shared by all visitors, they're not per IP address. They are
  // estimates: raise them if visitors get 429 (rate, burst) or 503 (concurrency).
  //
  // `units_of_speech_bucket`, `public_static_files_bucket` and `send_emails` are
  // the permissions of the lambda.
  public_www_api_endpoints = {
    analyze = {
      route_key                  = "POST /analyze"
      handler                    = "analyze.analyze"
      timeout                    = 10
      rate                       = 10
      burst                      = 20
      concurrency                = 20
      units_of_speech_bucket     = true
      public_static_files_bucket = false
      send_emails                = false
    }

    analyze-units-of-speech = {
      route_key                  = "POST /analyze-units-of-speech"
      handler                    = "analyze-units-of-speech.analyzeUnitsOfSpeech"
      timeout                    = 120
      rate                       = 10
      burst                      = 20
      concurrency                = 10
      units_of_speech_bucket     = true
      public_static_files_bucket = false
      send_emails                = false
    }

    explain = {
      route_key                  = "POST /explain"
      handler                    = "explain.explain"
      timeout                    = 10
      rate                       = 5
      burst                      = 10
      concurrency                = 5
      units_of_speech_bucket     = false
      public_static_files_bucket = false
      send_emails                = false
    }

    fix-grammar = {
      route_key                  = "POST /fix-grammar"
      handler                    = "fix-grammar.fixGrammar"
      timeout                    = 10
      rate                       = 5
      burst                      = 10
      concurrency                = 5
      units_of_speech_bucket     = false
      public_static_files_bucket = false
      send_emails                = false
    }

    // The website doesn't call the endpoints below yet, hence the low limits.

    chat-with-card = {
      route_key                  = "POST /chat-with-card"
      handler                    = "chat-with-card.chatWithCard"
      timeout                    = 10
      rate                       = 1
      burst                      = 5
      concurrency                = 2
      units_of_speech_bucket     = false
      public_static_files_bucket = false
      send_emails                = false
    }

    generate-units-of-speech = {
      route_key                  = "POST /generate-units-of-speech"
      handler                    = "generate-units-of-speech.generateUnitsOfSpeech"
      timeout                    = 120
      rate                       = 1
      burst                      = 5
      concurrency                = 2
      units_of_speech_bucket     = true
      public_static_files_bucket = false
      send_emails                = false
    }

    predefined-options = {
      route_key                  = "GET /predefined-options"
      handler                    = "predefined-options.predefinedOptions"
      timeout                    = 120
      rate                       = 1
      burst                      = 5
      concurrency                = 2
      units_of_speech_bucket     = true
      public_static_files_bucket = true
      send_emails                = false
    }

    // Every request sends an email
    user-feedback = {
      route_key                  = "POST /feedback"
      handler                    = "user-feedback.userFeedback"
      timeout                    = 3
      rate                       = 1
      burst                      = 5
      concurrency                = 1
      units_of_speech_bucket     = false
      public_static_files_bucket = false
      send_emails                = true
    }
  }
}

resource "aws_iam_role" "public_www_api" {
  for_each = local.public_www_api_endpoints

  name = "vocably-${terraform.workspace}-public-www-${each.key}"
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action    = "sts:AssumeRole"
      Effect    = "Allow"
      Principal = { Service = "lambda.amazonaws.com" }
    }]
  })
}

data "aws_iam_policy_document" "public_www_api" {
  for_each = local.public_www_api_endpoints

  statement {
    sid       = "Logging"
    actions   = ["logs:CreateLogStream", "logs:PutLogEvents"]
    resources = ["${aws_cloudwatch_log_group.public_www_api_lambda[each.key].arn}:*"]
  }

  dynamic "statement" {
    for_each = each.value.units_of_speech_bucket ? [1] : []

    content {
      sid     = "UnitsOfSpeechS3"
      actions = ["s3:*"]
      resources = [
        aws_s3_bucket.units_of_speech.arn,
        "${aws_s3_bucket.units_of_speech.arn}/*",
      ]
    }
  }

  dynamic "statement" {
    for_each = each.value.public_static_files_bucket ? [1] : []

    content {
      sid       = "PublicStaticFilesBucket"
      actions   = ["s3:GetObject", "s3:PutObject"]
      resources = ["${aws_s3_bucket.public_static_files.arn}/*"]
    }
  }

  dynamic "statement" {
    for_each = each.value.send_emails ? [1] : []

    content {
      sid       = "SendEmails"
      actions   = ["ses:SendEmail", "ses:SendRawEmail"]
      resources = ["*"]
    }
  }
}

resource "aws_iam_role_policy" "public_www_api" {
  for_each = local.public_www_api_endpoints

  name   = "vocably-${terraform.workspace}-public-www-${each.key}"
  role   = aws_iam_role.public_www_api[each.key].id
  policy = data.aws_iam_policy_document.public_www_api[each.key].json
}

resource "aws_cloudwatch_log_group" "public_www_api_lambda" {
  for_each = local.public_www_api_endpoints

  name              = "/aws/lambda/vocably-${terraform.workspace}-public-www-${each.key}"
  retention_in_days = 14
}

resource "aws_lambda_function" "public_www_api" {
  for_each = local.public_www_api_endpoints

  depends_on = [aws_cloudwatch_log_group.public_www_api_lambda]

  filename                       = data.archive_file.public_backend_build.output_path
  function_name                  = "vocably-${terraform.workspace}-public-www-${each.key}"
  role                           = aws_iam_role.public_www_api[each.key].arn
  handler                        = each.value.handler
  source_code_hash               = data.archive_file.public_backend_build.output_base64sha256
  runtime                        = "nodejs22.x"
  timeout                        = each.value.timeout
  reserved_concurrent_executions = local.reserve_concurrency ? each.value.concurrency : -1
}

resource "aws_lambda_permission" "public_www_api" {
  for_each = local.public_www_api_endpoints

  statement_id  = "AllowExecutionFromAPIGateway"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.public_www_api[each.key].function_name
  principal     = "apigateway.amazonaws.com"

  source_arn = "${aws_apigatewayv2_api.public_www_api.execution_arn}/*/*"
}

// Keeps a container of the search warm. The handler recognizes the scheduled
// event and does nothing.
resource "aws_cloudwatch_event_rule" "public_www_analyze_warm_up" {
  name                = "vocably-${terraform.workspace}-public-www-analyze-warm-up"
  schedule_expression = "rate(1 minute)"
}

resource "aws_cloudwatch_event_target" "public_www_analyze_warm_up" {
  arn  = aws_lambda_function.public_www_api["analyze"].arn
  rule = aws_cloudwatch_event_rule.public_www_analyze_warm_up.name
}

resource "aws_lambda_permission" "public_www_analyze_warm_up" {
  statement_id  = "AllowExecutionFromEventBridge"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.public_www_api["analyze"].function_name
  principal     = "events.amazonaws.com"
  source_arn    = aws_cloudwatch_event_rule.public_www_analyze_warm_up.arn
}

resource "aws_apigatewayv2_api" "public_www_api" {
  name          = "vocably-${terraform.workspace}-public-www-api"
  protocol_type = "HTTP"

  cors_configuration {
    allow_credentials = true
    allow_headers     = ["*"]
    allow_methods     = ["*"]
    allow_origins = [
      "https://${var.root_domain}",
      "http://localhost:8050"
    ]
  }
}

resource "aws_apigatewayv2_integration" "public_www_api" {
  for_each = local.public_www_api_endpoints

  api_id = aws_apigatewayv2_api.public_www_api.id

  integration_uri    = aws_lambda_function.public_www_api[each.key].invoke_arn
  integration_type   = "AWS_PROXY"
  integration_method = "POST"
}

resource "aws_apigatewayv2_route" "public_www_api" {
  for_each = local.public_www_api_endpoints

  api_id = aws_apigatewayv2_api.public_www_api.id

  route_key = each.value.route_key
  target    = "integrations/${aws_apigatewayv2_integration.public_www_api[each.key].id}"
}

resource "aws_apigatewayv2_stage" "public_www_api" {
  // The settings of a route can't be created before the route
  depends_on = [aws_apigatewayv2_route.public_www_api]

  api_id = aws_apigatewayv2_api.public_www_api.id

  name        = "v1"
  auto_deploy = true

  default_route_settings {
    throttling_burst_limit = 5
    throttling_rate_limit  = 1
  }

  dynamic "route_settings" {
    for_each = local.public_www_api_endpoints

    content {
      route_key              = route_settings.value.route_key
      throttling_burst_limit = route_settings.value.burst
      throttling_rate_limit  = route_settings.value.rate
    }
  }

  access_log_settings {
    destination_arn = aws_cloudwatch_log_group.public_www_api.arn

    format = jsonencode({
      requestId               = "$context.requestId"
      sourceIp                = "$context.identity.sourceIp"
      requestTime             = "$context.requestTime"
      protocol                = "$context.protocol"
      httpMethod              = "$context.httpMethod"
      resourcePath            = "$context.resourcePath"
      routeKey                = "$context.routeKey"
      status                  = "$context.status"
      responseLength          = "$context.responseLength"
      integrationErrorMessage = "$context.integrationErrorMessage"
      }
    )
  }
}

resource "aws_cloudwatch_log_group" "public_www_api" {
  name = "/aws/public_www_api/${aws_apigatewayv2_api.public_www_api.name}"

  retention_in_days = 30
}

resource "aws_apigatewayv2_domain_name" "public_www_api" {
  domain_name = local.public_www_api_domain
  domain_name_configuration {
    certificate_arn = aws_acm_certificate.primary.arn
    endpoint_type   = "REGIONAL"
    security_policy = "TLS_1_2"
  }
  depends_on = [aws_acm_certificate_validation.primary]
}

resource "aws_route53_record" "public_www_api" {
  name    = aws_apigatewayv2_domain_name.public_www_api.domain_name
  type    = "A"
  zone_id = data.aws_route53_zone.primary.id

  alias {
    evaluate_target_health = true
    name                   = aws_apigatewayv2_domain_name.public_www_api.domain_name_configuration[0].target_domain_name
    zone_id                = aws_apigatewayv2_domain_name.public_www_api.domain_name_configuration[0].hosted_zone_id
  }
}

resource "aws_apigatewayv2_api_mapping" "public_www_api" {
  api_id      = aws_apigatewayv2_api.public_www_api.id
  stage       = aws_apigatewayv2_stage.public_www_api.name
  domain_name = aws_apigatewayv2_domain_name.public_www_api.domain_name
}

output "public_www_api_url" {
  value = "https://${aws_apigatewayv2_domain_name.public_www_api.domain_name}"
}
