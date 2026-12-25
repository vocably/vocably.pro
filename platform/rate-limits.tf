// Counters of the lambda rate limiters (createRateLimiter in
// packages/lambda-shared). One table for all limiters: the ID starts with the
// limiter's name.
resource "aws_dynamodb_table" "rate_limits" {
  name         = "vocably-${terraform.workspace}-rate-limits"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "ID"

  attribute {
    name = "ID"
    type = "S"
  }

  ttl {
    attribute_name = "TTL"
    enabled        = true
  }
}
