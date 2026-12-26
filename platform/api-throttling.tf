// Throttling of the main API endpoints that call paid translation and AI
// services. The limits are shared by all users, they're not per user or per IP
// address, so they leave a lot of room above the normal traffic: they are here
// to stop a runaway client and to keep the lambda concurrency (400 in prod)
// available for the rest.
//
// The peaks are from the prod CloudWatch metrics, October-December 2026: the
// invocations are the busiest 5 minutes (busiest minute for the generation and
// the chat, over 14 days).
//
// `/tts` has its own limit in api-tts.tf.

locals {
  api_throttling = {
    // Peak: 187 in 5 minutes, 24 at a time
    analyze = {
      path  = aws_api_gateway_resource.analyze.path_part
      rate  = 20
      burst = 40
    }

    // Peak: 975 in 5 minutes, 47 at a time. The import page sends 10 words per
    // request, 3 requests at a time, and doesn't retry: a throttled request
    // leaves its words without a part of speech.
    bulk_analyze = {
      path  = aws_api_gateway_resource.bulk_analyze.path_part
      rate  = 10
      burst = 40
    }

    // Peak: 29 in 5 minutes, 2 at a time
    analyze_units_of_speech = {
      path  = aws_api_gateway_resource.analyze_units_of_speech.path_part
      rate  = 5
      burst = 10
    }

    // Peak: 2 in a minute, 1 at a time
    generate_units_of_speech = {
      path  = aws_api_gateway_resource.generate_units_of_speech.path_part
      rate  = 5
      burst = 10
    }

    // Peak: 23 in 5 minutes, 6 at a time
    explain = {
      path  = aws_api_gateway_resource.explain.path_part
      rate  = 5
      burst = 10
    }

    // Peak: 4 in a minute, 1 at a time
    chat_with_card = {
      path  = aws_api_gateway_resource.chat_with_card.path_part
      rate  = 5
      burst = 10
    }
  }
}

resource "aws_api_gateway_method_settings" "throttling" {
  for_each = local.api_throttling

  rest_api_id = aws_api_gateway_rest_api.rest_api.id
  stage_name  = aws_api_gateway_stage.stage.stage_name
  method_path = "${each.value.path}/POST"

  settings {
    throttling_rate_limit  = each.value.rate
    throttling_burst_limit = each.value.burst
  }
}
