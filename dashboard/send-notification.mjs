import { execFile } from 'child_process';
import { config } from 'dotenv-flow';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { inspect, promisify } from 'node:util';
import 'zx/globals';

config();

// Mirrors packages/backend/src/lambdas/notifications-sender/sendPushMessage.ts:
// new app builds (expo-notifications) register their raw APNs/FCM tokens in
// the push tokens table instead of Pinpoint endpoints, so the message is sent
// to explicit addresses.
//
// Usage: node send-notification.mjs <email> [title] [body]
// Env: USER_POOL_ID, PINPOINT_APPLICATION_ID, PUSH_TOKENS_TABLE
// (vocably-<dev|prod>-push-tokens).

const run = promisify(execFile);

const aws = async (...args) =>
  JSON.parse((await run('aws', [...args, '--output', 'json'])).stdout || '{}');

const userEmail = process.argv[2];
const messageTitle = process.argv[3] ?? 'Test Title';
const messageBody = process.argv[4] ?? 'Test Body';

if (!userEmail) {
  console.error('Usage: node send-notification.mjs <email> [title] [body]');
  process.exit(1);
}

if (!process.env.PUSH_TOKENS_TABLE) {
  console.error(
    'PUSH_TOKENS_TABLE is not set (vocably-<dev|prod>-push-tokens).'
  );
  process.exit(1);
}

console.log('Sending notification...', {
  userEmail,
  messageTitle,
  messageBody,
});

const users = await aws(
  'cognito-idp',
  'list-users',
  '--user-pool-id',
  process.env.USER_POOL_ID,
  '--filter',
  `email="${userEmail}"`
);

const sub = users.Users?.[0]?.Attributes.find(
  (attr) => attr.Name === 'sub'
)?.Value;

if (!sub) {
  console.error('User not found', userEmail);
  process.exit(1);
}

// Tokens registered by the app (POST /push-token).
const storedTokens = await aws(
  'dynamodb',
  'query',
  '--table-name',
  process.env.PUSH_TOKENS_TABLE,
  '--index-name',
  'SubIndex',
  '--key-condition-expression',
  '#sub = :sub',
  '--expression-attribute-names',
  JSON.stringify({ '#sub': 'Sub' }),
  '--expression-attribute-values',
  JSON.stringify({ ':sub': { S: sub } })
);

const addresses = new Map();
for (const item of storedTokens.Items ?? []) {
  addresses.set(item.Token.S, item.ChannelType.S);
}

// Endpoints that Amplify registered for older app versions. The Pinpoint
// endpoints API was shut down on Oct 30, 2026, so this may fail.
try {
  const endpoints = await aws(
    'pinpoint',
    'get-user-endpoints',
    '--application-id',
    process.env.PINPOINT_APPLICATION_ID,
    '--user-id',
    sub
  );
  for (const endpoint of endpoints.EndpointsResponse?.Item ?? []) {
    if (
      endpoint.Address &&
      ['APNS', 'APNS_SANDBOX', 'GCM'].includes(endpoint.ChannelType) &&
      endpoint.EndpointStatus === 'ACTIVE' &&
      endpoint.OptOut !== 'ALL' &&
      !addresses.has(endpoint.Address)
    ) {
      addresses.set(endpoint.Address, endpoint.ChannelType);
    }
  }
} catch (error) {
  console.log('Legacy Pinpoint endpoints unavailable:', error.stderr ?? error);
}

if (addresses.size === 0) {
  console.log('No push addresses found for', userEmail, sub);
  process.exit(0);
}

console.log(
  'Addresses',
  [...addresses].map(([address, channelType]) => ({
    channelType,
    address: `${address.slice(0, 12)}…`,
  }))
);

const sendRequest = {
  ApplicationId: process.env.PINPOINT_APPLICATION_ID,
  MessageRequest: {
    Addresses: Object.fromEntries(
      [...addresses].map(([address, channelType]) => [
        address,
        { ChannelType: channelType },
      ])
    ),
    MessageConfiguration: {
      DefaultPushNotificationMessage: {
        Title: messageTitle,
        Body: messageBody,
      },
      APNSMessage: {
        Badge: 1,
      },
      // Android shows data-only messages itself: `title`/`message` for
      // expo-notifications builds, `pinpoint.*` for older Amplify builds.
      // The GCM channel uses FCM v1 credentials, hence `fcmV1Message`.
      GCMMessage: {
        RawContent: JSON.stringify({
          fcmV1Message: {
            message: {
              data: {
                'pinpoint.notification.title': messageTitle,
                'pinpoint.notification.body': messageBody,
                'pinpoint.notification.silentPush': '0',
                'pinpoint.openApp': 'true',
                title: messageTitle,
                message: messageBody,
              },
            },
          },
        }),
      },
    },
  },
};

// Passed as a file rather than a shell argument, so titles and bodies with
// quotes need no escaping.
const tempDir = mkdtempSync(join(tmpdir(), 'send-notification-'));
const requestFile = join(tempDir, 'request.json');
try {
  writeFileSync(requestFile, JSON.stringify(sendRequest));
  const result = await aws(
    'pinpoint',
    'send-messages',
    '--cli-input-json',
    `file://${requestFile}`
  );
  console.log(inspect(result, { depth: null }));
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}
