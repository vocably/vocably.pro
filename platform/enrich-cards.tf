// Run by hand with scripts/enrich-cards.mts: adds the missing card extras
// (e.g. related words) from the units-of-speech cache to the language extras
// of every user. Its progress lives in the cards backup bucket.

resource "aws_iam_role" "enrich_cards_lambda_execution" {
  name               = "vocably-${terraform.workspace}-enrich-cards-lambda-execution"
  assume_role_policy = <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Action": "sts:AssumeRole",
      "Principal": {
        "Service": "lambda.amazonaws.com"
      },
      "Effect": "Allow",
      "Sid": ""
    }
  ]
}
EOF
}

resource "aws_iam_policy" "enrich_cards_lambda_execution" {
  name = "vocably-${terraform.workspace}-enrich-cards-lambda-execution-policy"
  policy = jsonencode({
    "Version" : "2012-10-17",
    "Statement" : [
      {
        "Sid" : "DefaultLogging",
        "Effect" : "Allow",
        "Action" : [
          "logs:CreateLogGroup",
          "logs:CreateLogStream",
          "logs:PutLogEvents"
        ],
        "Resource" : "*"
      },
      {
        "Sid" : "ReadCards",
        "Effect" : "Allow",
        "Action" : ["s3:GetObject", "s3:ListBucket"],
        "Resource" : [
          aws_s3_bucket.cards.arn,
          "${aws_s3_bucket.cards.arn}/*",
        ]
      },
      {
        "Sid" : "ReadUnitsOfSpeech",
        "Effect" : "Allow",
        "Action" : ["s3:GetObject", "s3:ListBucket"],
        "Resource" : [
          aws_s3_bucket.units_of_speech.arn,
          "${aws_s3_bucket.units_of_speech.arn}/*",
        ]
      },
      {
        "Sid" : "WriteUserFiles",
        "Effect" : "Allow",
        "Action" : ["s3:GetObject", "s3:PutObject", "s3:ListBucket"],
        "Resource" : [
          aws_s3_bucket.user_files.arn,
          "${aws_s3_bucket.user_files.arn}/*",
        ]
      },
      {
        "Sid" : "Progress",
        "Effect" : "Allow",
        "Action" : ["s3:GetObject", "s3:PutObject", "s3:ListBucket"],
        "Resource" : [
          aws_s3_bucket.cards_backup.arn,
          "${aws_s3_bucket.cards_backup.arn}/enrich-cards/*",
        ]
      }
    ]
  })
}

resource "aws_iam_role_policy_attachment" "enrich_cards_lambda_execution" {
  role       = aws_iam_role.enrich_cards_lambda_execution.name
  policy_arn = aws_iam_policy.enrich_cards_lambda_execution.arn
}

resource "aws_lambda_function" "enrich_cards" {
  filename         = data.archive_file.backend_build.output_path
  function_name    = "vocably-${terraform.workspace}-enrich-cards"
  role             = aws_iam_role.enrich_cards_lambda_execution.arn
  handler          = "enrich-cards.enrichCards"
  source_code_hash = data.archive_file.backend_build.output_base64sha256
  runtime          = "nodejs22.x"
  timeout          = 900
  memory_size      = 1024

  environment {
    variables = {
      CARDS_BUCKET           = aws_s3_bucket.cards.bucket
      USER_FILES_BUCKET      = aws_s3_bucket.user_files.bucket
      UNITS_OF_SPEECH_BUCKET = aws_s3_bucket.units_of_speech.bucket
      CARDS_BACKUP_BUCKET    = aws_s3_bucket.cards_backup.bucket
    }
  }
}

resource "aws_cloudwatch_log_group" "enrich_cards" {
  name              = "/aws/lambda/${aws_lambda_function.enrich_cards.function_name}"
  retention_in_days = 14
}
