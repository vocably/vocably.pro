import {
  AdminDeleteUserCommand,
  AdminGetUserCommand,
  CognitoIdentityProviderClient,
  paginateListUsers,
} from '@aws-sdk/client-cognito-identity-provider';
import { config } from 'dotenv-flow';
import { readFileSync } from 'node:fs';

config();

// Deletes the never-confirmed Cognito accounts listed in a CSV file that has
// "username" and "sub" columns.
//
// An account is only deleted when it still has the sub from the CSV and is
// still UNCONFIRMED. Both are checked again right before each deletion, so
// somebody who has registered or confirmed their email since is kept. It is
// safe to run again after an interruption.
//
// Usage:
//   node delete-fake-accounts.mjs <file.csv>            # dry run
//   node delete-fake-accounts.mjs <file.csv> --confirm  # actually deletes

const CONCURRENCY = 5;

const file = process.argv[2];
const confirmed = process.argv.includes('--confirm');
const UserPoolId = process.env.USER_POOL_ID;

if (!file || file.startsWith('--') || !UserPoolId) {
  console.error(
    'Usage: node delete-fake-accounts.mjs <file.csv> [--confirm]\nUSER_POOL_ID must be set in .env.local.'
  );
  process.exit(1);
}

const parseCsvLine = (line) =>
  [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map(
    ([, quoted, plain]) => quoted?.replaceAll('""', '"') ?? plain
  );

const readAccounts = () => {
  const [header, ...lines] = readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .filter(Boolean)
    .map(parseCsvLine);
  const usernameIndex = header.indexOf('username');
  const subIndex = header.indexOf('sub');

  if (usernameIndex === -1 || subIndex === -1) {
    throw new Error(`${file} must have "username" and "sub" columns.`);
  }

  return lines.map((line) => ({
    username: line[usernameIndex],
    sub: line[subIndex],
  }));
};

const subOf = (attributes) =>
  attributes?.find(({ Name }) => Name === 'sub')?.Value;

const isDeletable = (account, status, sub) =>
  !!account.sub && status === 'UNCONFIRMED' && sub === account.sub;

const client = new CognitoIdentityProviderClient({
  region: process.env.AWS_REGION,
  retryMode: 'adaptive',
  maxAttempts: 10,
});

const accounts = readAccounts();
console.log(`${accounts.length} account(s) in ${file}.`);
console.log(`Loading the users of ${UserPoolId}...`);

const users = new Map();
for await (const page of paginateListUsers({ client }, { UserPoolId })) {
  for (const user of page.Users ?? []) {
    users.set(user.Username, user);
  }
}

const existing = accounts.filter(({ username }) => users.has(username));
const deletable = existing.filter((account) => {
  const user = users.get(account.username);
  return isDeletable(account, user.UserStatus, subOf(user.Attributes));
});

console.log(`Users in the pool:            ${users.size}`);
console.log(
  `Already gone:                 ${accounts.length - existing.length}`
);
console.log(
  `Kept (confirmed or replaced): ${existing.length - deletable.length}`
);
console.log(`To be deleted:                ${deletable.length}`);

if (!confirmed) {
  console.log('\nDry run. Re-run with --confirm to delete these accounts.');
  process.exit(0);
}

let deleted = 0;
let skipped = 0;
let failed = 0;

const deleteAccount = async (account) => {
  const Username = account.username;

  try {
    const user = await client.send(
      new AdminGetUserCommand({ UserPoolId, Username })
    );

    if (!isDeletable(account, user.UserStatus, subOf(user.UserAttributes))) {
      skipped++;
      console.log(`  kept ${Username}: ${user.UserStatus}`);
      return;
    }

    await client.send(new AdminDeleteUserCommand({ UserPoolId, Username }));
    deleted++;

    if (deleted % 500 === 0) {
      console.log(`  deleted ${deleted} of ${deletable.length}...`);
    }
  } catch (error) {
    if (error.name === 'UserNotFoundException') {
      skipped++;
      return;
    }
    failed++;
    console.error(`  FAILED ${Username}: ${error.name} ${error.message}`);
  }
};

const queue = deletable.values();
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    for (const account of queue) {
      await deleteAccount(account);
    }
  })
);

console.log(`\nDone. Deleted ${deleted}, kept ${skipped}, failed ${failed}.`);
process.exit(failed > 0 ? 1 : 0);
