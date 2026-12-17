import {
  GetObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  PutObjectCommandInput,
  S3Client,
} from '@aws-sdk/client-s3';

const s3Client = new S3Client({ region: process.env.AWS_REGION });

export type S3Text = { body: string; etag: string | undefined } | null;

export const getText = async (bucket: string, key: string): Promise<S3Text> => {
  try {
    const response = await s3Client.send(
      new GetObjectCommand({ Bucket: bucket, Key: key })
    );
    return {
      body: (await response.Body?.transformToString('utf-8')) ?? '',
      etag: response.ETag,
    };
  } catch (e: any) {
    if (e?.name === 'NoSuchKey' || e?.Code === 'NoSuchKey') {
      return null;
    }
    throw e;
  }
};

export const putJson = async (
  bucket: string,
  key: string,
  value: unknown,
  input?: Partial<PutObjectCommandInput>
): Promise<void> => {
  await s3Client.send(
    new PutObjectCommand({
      ...input,
      Bucket: bucket,
      Key: key,
      Body: JSON.stringify(value),
      ContentType: 'application/json',
    })
  );
};

export const isPreconditionFailed = (e: any): boolean =>
  e?.name === 'PreconditionFailed' ||
  e?.name === 'ConditionalRequestConflict' ||
  e?.$metadata?.httpStatusCode === 412 ||
  e?.$metadata?.httpStatusCode === 409;

export const listKeys = async (
  bucket: string,
  startAfter: string | undefined,
  continuationToken: string | undefined
): Promise<{ keys: string[]; nextToken: string | undefined }> => {
  const response = await s3Client.send(
    new ListObjectsV2Command({
      Bucket: bucket,
      StartAfter: continuationToken ? undefined : startAfter,
      ContinuationToken: continuationToken,
    })
  );
  return {
    keys: (response.Contents ?? [])
      .map((object) => object.Key)
      .filter((key): key is string => !!key),
    nextToken: response.NextContinuationToken,
  };
};
