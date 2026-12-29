// Throttling of the main API endpoints. The limits are shared by all users,
// they're not per user or per IP address, so they leave a lot of room above the
// normal traffic: they are here to stop a runaway client and to keep the lambda
// concurrency (400 in prod) available for the rest.
//
// `/tts` has its own limit in api-tts.tf.

locals {
  // Translation and AI, which call paid services. The peaks are from the prod
  // CloudWatch metrics, October-December 2026: the invocations are the busiest 5
  // minutes (busiest minute for the generation and the chat, over 14 days).
  api_throttling_ai = {
    // Peak: 187 in 5 minutes, 24 at a time
    analyze = {
      path   = aws_api_gateway_resource.analyze.path_part
      method = "POST"
      rate   = 20
      burst  = 40
    }

    // Peak: 975 in 5 minutes, 47 at a time. The import page sends 10 words per
    // request, 3 requests at a time, and doesn't retry: a throttled request
    // leaves its words without a part of speech.
    bulk_analyze = {
      path   = aws_api_gateway_resource.bulk_analyze.path_part
      method = "POST"
      rate   = 10
      burst  = 40
    }

    // Peak: 29 in 5 minutes, 2 at a time
    analyze_units_of_speech = {
      path   = aws_api_gateway_resource.analyze_units_of_speech.path_part
      method = "POST"
      rate   = 5
      burst  = 10
    }

    // Peak: 2 in a minute, 1 at a time
    generate_units_of_speech = {
      path   = aws_api_gateway_resource.generate_units_of_speech.path_part
      method = "POST"
      rate   = 5
      burst  = 10
    }

    // Peak: 23 in 5 minutes, 6 at a time
    explain = {
      path   = aws_api_gateway_resource.explain.path_part
      method = "POST"
      rate   = 5
      burst  = 10
    }

    // Peak: 4 in a minute, 1 at a time
    chat_with_card = {
      path   = aws_api_gateway_resource.chat_with_card.path_part
      method = "POST"
      rate   = 5
      burst  = 10
    }
  }

  // Decks and files, which go straight to S3. API Gateway has no metrics per
  // endpoint: together with everything else that has no lambda, they peak at 232
  // successful requests in a minute (14 days of December 2026).
  //
  // The clients send bursts: a refresh lists the languages, then loads the deck
  // and the extras of all of them at once (up to 15 languages per user in prod).
  // A sync loads and saves one file at a time.
  api_throttling_storage = {
    list_languages = {
      path   = trimprefix(aws_api_gateway_resource.all_languages.path, "/")
      method = "GET"
      rate   = 20
      burst  = 40
    }

    get_language = {
      path   = trimprefix(aws_api_gateway_resource.language.path, "/")
      method = "GET"
      rate   = 50
      burst  = 100
    }

    put_language = {
      path   = trimprefix(aws_api_gateway_resource.language.path, "/")
      method = "PUT"
      rate   = 20
      burst  = 40
    }

    delete_language = {
      path   = trimprefix(aws_api_gateway_resource.language.path, "/")
      method = "DELETE"
      rate   = 5
      burst  = 10
    }

    // Card extras, user metadata, study streak
    get_user_file = {
      path   = trimprefix(aws_api_gateway_resource.user_file.path, "/")
      method = "GET"
      rate   = 50
      burst  = 100
    }

    put_user_file = {
      path   = trimprefix(aws_api_gateway_resource.user_file.path, "/")
      method = "PUT"
      rate   = 20
      burst  = 40
    }

    delete_user_file = {
      path   = trimprefix(aws_api_gateway_resource.user_file.path, "/")
      method = "DELETE"
      rate   = 5
      burst  = 10
    }

    get_static_user_file = {
      path   = trimprefix(aws_api_gateway_resource.static_user_file.path, "/")
      method = "GET"
      rate   = 20
      burst  = 40
    }
  }

  api_throttling_other = {
    // Only old client versions use it, the current ones play sounds with `/tts`.
    // Usage: 35 requests in 60 days
    play_sound = {
      path   = aws_api_gateway_resource.play_sound.path_part
      method = "GET"
      rate   = 1
      burst  = 5
    }

    // Every request sends an email. Usage: 4 requests in 60 days
    user_feedback = {
      path   = aws_api_gateway_resource.user_feedback.path_part
      method = "POST"
      rate   = 1
      burst  = 5
    }
  }
}

resource "aws_api_gateway_method_settings" "throttling" {
  for_each = merge(
    local.api_throttling_ai,
    local.api_throttling_storage,
    local.api_throttling_other
  )

  rest_api_id = aws_api_gateway_rest_api.rest_api.id
  stage_name  = aws_api_gateway_stage.stage.stage_name
  method_path = "${each.value.path}/${each.value.method}"

  settings {
    throttling_rate_limit  = each.value.rate
    throttling_burst_limit = each.value.burst
  }
}
