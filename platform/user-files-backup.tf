// Copies the user files bucket into a dated folder of the backup bucket
// every day. Backups are kept for 30 days.

resource "aws_s3_bucket" "user_files_backup" {
  bucket        = "vocably-${terraform.workspace}-user-files-backup"
  force_destroy = true
}

resource "aws_s3_bucket_versioning" "user_files_backup" {
  bucket = aws_s3_bucket.user_files_backup.bucket

  versioning_configuration {
    status = "Suspended"
  }
}

resource "aws_s3_bucket_server_side_encryption_configuration" "user_files_backup" {
  bucket = aws_s3_bucket.user_files_backup.bucket

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

resource "aws_s3_bucket_public_access_block" "user_files_backup" {
  bucket = aws_s3_bucket.user_files_backup.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_lifecycle_configuration" "user_files_backup" {
  bucket = aws_s3_bucket.user_files_backup.id

  rule {
    id = "backup"
    filter {}
    expiration {
      days = 30
    }
    status = "Enabled"
  }
}

resource "aws_iam_role" "user_files_backupper_lambda_execution" {
  name               = "vocably-${terraform.workspace}-user-files-backupper-lambda-execution"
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

resource "aws_iam_policy" "user_files_backupper_lambda_execution" {
  name = "vocably-${terraform.workspace}-user-files-backupper-lambda-execution-policy"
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
        "Sid" : "S3UserFilesRead",
        "Effect" : "Allow",
        "Action" : [
          "s3:ListBucket",
          "s3:GetObject",
        ],
        "Resource" : [
          aws_s3_bucket.user_files.arn,
          "${aws_s3_bucket.user_files.arn}/*",
        ]
      },
      {
        "Sid" : "S3UserFilesBackupAccess",
        "Effect" : "Allow",
        "Action" : [
          "s3:*"
        ],
        "Resource" : [
          aws_s3_bucket.user_files_backup.arn,
          "${aws_s3_bucket.user_files_backup.arn}/*",
        ]
      }
    ]
  })
}

resource "aws_iam_role_policy_attachment" "user_files_backupper_lambda_execution" {
  role       = aws_iam_role.user_files_backupper_lambda_execution.name
  policy_arn = aws_iam_policy.user_files_backupper_lambda_execution.arn
}

resource "aws_lambda_function" "user_files_backupper" {
  filename         = data.archive_file.backend_build.output_path
  function_name    = "vocably-${terraform.workspace}-user-files-backupper"
  role             = aws_iam_role.user_files_backupper_lambda_execution.arn
  handler          = "user-files-backupper.userFilesBackupper"
  source_code_hash = data.archive_file.backend_build.output_base64sha256
  runtime          = "nodejs22.x"
  timeout          = 900
  memory_size      = 512
}

resource "aws_cloudwatch_log_group" "user_files_backupper" {
  name              = "/aws/lambda/${aws_lambda_function.user_files_backupper.function_name}"
  retention_in_days = 14
}

resource "aws_cloudwatch_event_rule" "user_files_backupper" {
  name                = "vocably-${terraform.workspace}-user-files-backupper"
  schedule_expression = "cron(30 4 * * ? *)" // At 4:30 every day
}

resource "aws_cloudwatch_event_target" "user_files_backupper" {
  arn  = aws_lambda_function.user_files_backupper.arn
  rule = aws_cloudwatch_event_rule.user_files_backupper.name
}

resource "aws_lambda_permission" "allow_cloudwatch_to_call_user_files_backupper_lambda" {
  statement_id  = "AllowExecutionFromCloudWatch"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.user_files_backupper.function_name
  principal     = "events.amazonaws.com"
  source_arn    = aws_cloudwatch_event_rule.user_files_backupper.arn
}

resource "aws_cloudwatch_metric_alarm" "user_files_backupper_error" {
  alarm_name          = "vocably-${terraform.workspace}-user-files-backupper-error"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = "1"
  metric_name         = "Errors" // Includes both unhandled exceptions and timeouts
  namespace           = "AWS/Lambda"
  period              = "3600"
  statistic           = "Sum"
  threshold           = "0"
  treat_missing_data  = "notBreaching"
  alarm_description   = "${terraform.workspace}: user files backupper lambda failed (error or timeout)"
  alarm_actions       = [aws_sns_topic.alarm.arn]
  dimensions = {
    FunctionName = aws_lambda_function.user_files_backupper.function_name
  }
  insufficient_data_actions = []
}

// Fires when the daily schedule did not invoke the lambda at all.
resource "aws_cloudwatch_metric_alarm" "user_files_backupper_not_invoked" {
  alarm_name          = "vocably-${terraform.workspace}-user-files-backupper-not-invoked"
  comparison_operator = "LessThanThreshold"
  evaluation_periods  = "1"
  metric_name         = "Invocations"
  namespace           = "AWS/Lambda"
  period              = "86400"
  statistic           = "Sum"
  threshold           = "1"
  treat_missing_data  = "breaching"
  alarm_description   = "${terraform.workspace}: user files backupper lambda was not invoked in the last 24 hours"
  alarm_actions       = [aws_sns_topic.alarm.arn]
  dimensions = {
    FunctionName = aws_lambda_function.user_files_backupper.function_name
  }
  insufficient_data_actions = []
}
