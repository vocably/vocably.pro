// WAF for the Cognito user pool: rate limits per IP address. Prod only, since
// it has a fixed monthly cost.
//
// It covers the public user pool API and managed login. Calls signed with AWS
// credentials (the lambdas, the dashboard scripts) don't go through it.

locals {
  auth_waf_count = terraform.workspace == "prod" ? 1 : 0
}

resource "aws_wafv2_web_acl" "auth" {
  count = local.auth_waf_count

  name        = "vocably-${terraform.workspace}-auth"
  description = "Rate limits per IP for the Cognito user pool"
  scope       = "REGIONAL"

  default_action {
    allow {}
  }

  // Registering takes two matching requests (SignUp and ConfirmSignUp), so this
  // is about 10 registrations per IP in 10 minutes. Blocked requests count
  // towards the rate too: a script that keeps going stays blocked.
  rule {
    name     = "sign-up-rate-limit"
    priority = 0

    action {
      block {}
    }

    statement {
      rate_based_statement {
        aggregate_key_type    = "IP"
        limit                 = 20
        evaluation_window_sec = 600

        scope_down_statement {
          or_statement {
            // User pool API: the operation name Cognito adds for WAF
            statement {
              byte_match_statement {
                positional_constraint = "CONTAINS"
                search_string         = "signup"

                field_to_match {
                  single_header {
                    name = "x-amzn-cognito-operation-name"
                  }
                }

                text_transformation {
                  priority = 0
                  type     = "LOWERCASE"
                }
              }
            }

            // User pool API: the target the client sends,
            // "AWSCognitoIdentityProviderService.SignUp"
            statement {
              byte_match_statement {
                positional_constraint = "CONTAINS"
                search_string         = "signup"

                field_to_match {
                  single_header {
                    name = "x-amz-target"
                  }
                }

                text_transformation {
                  priority = 0
                  type     = "LOWERCASE"
                }
              }
            }

            // Managed login
            statement {
              byte_match_statement {
                positional_constraint = "STARTS_WITH"
                search_string         = "/signup"

                field_to_match {
                  uri_path {}
                }

                text_transformation {
                  priority = 0
                  type     = "LOWERCASE"
                }
              }
            }
          }
        }
      }
    }

    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "vocably-${terraform.workspace}-auth-sign-up-rate-limit"
      sampled_requests_enabled   = true
    }
  }

  // Everything else: sign-ins, password resets, code resends, token refreshes.
  // Generous, because many users can share one IP (mobile carriers, schools).
  rule {
    name     = "rate-limit"
    priority = 1

    action {
      block {}
    }

    statement {
      rate_based_statement {
        aggregate_key_type    = "IP"
        limit                 = 300
        evaluation_window_sec = 300
      }
    }

    visibility_config {
      cloudwatch_metrics_enabled = true
      metric_name                = "vocably-${terraform.workspace}-auth-rate-limit"
      sampled_requests_enabled   = true
    }
  }

  visibility_config {
    cloudwatch_metrics_enabled = true
    metric_name                = "vocably-${terraform.workspace}-auth"
    sampled_requests_enabled   = true
  }
}

resource "aws_wafv2_web_acl_association" "auth" {
  count = local.auth_waf_count

  resource_arn = aws_cognito_user_pool.users.arn
  web_acl_arn  = aws_wafv2_web_acl.auth[0].arn
}
