import { DynamoDBClient, UpdateItemCommand } from '@aws-sdk/client-dynamodb';
import { resultify } from '@vocably/model';

const ddb = new DynamoDBClient();

// Cognito triggers have to answer within 5 seconds, so a slow table must not
// hold the lambda back.
const STORAGE_TIMEOUT_MS = 1000;

// How long a counter outlives its window before DynamoDB may delete it.
const EXPIRED_COUNTER_TTL_SECONDS = 60 * 60;

export type RateLimiterOptions = {
  // Separates the limiters that share one table.
  name: string;
  // How many requests are allowed per window.
  limit: number;
  windowSeconds: number;
  // Without a table, every lambda container counts on its own.
  tableName?: string;
};

export type RateLimitResult = {
  allowed: boolean;
  retryAfterSeconds: number;
};

export type RateLimiter = {
  hit: (key?: string) => Promise<RateLimitResult>;
};

/**
 * Limits how often a lambda does something expensive.
 *
 * Create it once per module, so that the local counters survive between the
 * invocations of a warm container. The counters are shared between containers
 * through DynamoDB, but once a container knows that the limit is reached, it
 * rejects without calling the table.
 *
 * Windows are fixed and aligned to the clock, so up to twice the limit can pass
 * around a window boundary.
 */
export const createRateLimiter = ({
  name,
  limit,
  windowSeconds,
  tableName,
}: RateLimiterOptions): RateLimiter => {
  let currentWindowStart = 0;
  let currentCounts = new Map<string, number>();

  const incrementStored = async (
    tableName: string,
    id: string,
    ttl: number
  ): Promise<number | undefined> => {
    const result = await resultify(
      ddb.send(
        new UpdateItemCommand({
          TableName: tableName,
          Key: { ID: { S: id } },
          UpdateExpression: 'SET #TTL = :ttl ADD #Count :one',
          ExpressionAttributeNames: {
            '#TTL': 'TTL',
            '#Count': 'Count',
          },
          ExpressionAttributeValues: {
            ':ttl': { N: ttl.toString() },
            ':one': { N: '1' },
          },
          ReturnValues: 'UPDATED_NEW',
        }),
        { abortSignal: AbortSignal.timeout(STORAGE_TIMEOUT_MS) }
      ),
      {
        errorCode: 'RATE_LIMITS_TABLE_ERROR',
        reason: `Failed to update the rate limit counter ${id}.`,
      }
    );

    if (result.success === false) {
      console.error(
        'Rate limiter storage error, using the local counter',
        result
      );
      return undefined;
    }

    return Number(result.value.Attributes?.Count?.N ?? 0);
  };

  const hit = async (key = 'global'): Promise<RateLimitResult> => {
    const now = Math.floor(Date.now() / 1000);
    const windowStart = Math.floor(now / windowSeconds) * windowSeconds;
    const windowEnd = windowStart + windowSeconds;
    const retryAfterSeconds = windowEnd - now;

    if (windowStart !== currentWindowStart) {
      currentWindowStart = windowStart;
      currentCounts = new Map();
    }

    // A slow storage response must land in the window it belongs to.
    const counts = currentCounts;
    const localCount = counts.get(key) ?? 0;

    if (localCount >= limit) {
      return { allowed: false, retryAfterSeconds };
    }

    // Counted before the storage call, so that parallel hits see each other.
    const nextLocalCount = localCount + 1;
    counts.set(key, nextLocalCount);

    const storedCount = tableName
      ? await incrementStored(
          tableName,
          `${name}:${key}:${windowStart}`,
          windowEnd + EXPIRED_COUNTER_TTL_SECONDS
        )
      : undefined;

    const count = Math.max(nextLocalCount, storedCount ?? 0);
    counts.set(key, Math.max(counts.get(key) ?? 0, count));

    const allowed = count <= limit;

    return { allowed, retryAfterSeconds: allowed ? 0 : retryAfterSeconds };
  };

  return { hit };
};
