#!/usr/bin/env -S npx vite-node

// Runs the enrich-cards lambda (platform/enrich-cards.tf) until it has walked
// every deck of every user. The lambda adds the card extras the
// units-of-speech cache has and the language extras lack (e.g. related
// words) and never changes an extra field that is already there.
//
//   ./scripts/enrich-cards.mts <dev|prod> [--restart] [--dry-run]
//
// Each call stops before the lambda times out and saves where it stopped, so
// the next call continues from there. A call that times out anyway loses at
// most the deck it was on, which the next call does again.
//
// --restart  starts over from the first deck (also after a finished run).
// --dry-run  counts the cards it would enrich and writes nothing. A dry run
//            keeps its own progress, apart from the real one.
//
// Reads AWS_REGION from the environment, scripts/.env.local or scripts/.env,
// and the credentials from the usual AWS sources (e.g. AWS_PROFILE).

import {
  InvokeCommand,
  InvokeCommandOutput,
  LambdaClient,
} from '@aws-sdk/client-lambda';
import { NodeHttpHandler } from '@smithy/node-http-handler';
import dotenv from 'dotenv';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptsDir = dirname(fileURLToPath(import.meta.url));

dotenv.config({ path: `${scriptsDir}/.env.local`, quiet: true });
dotenv.config({ path: `${scriptsDir}/.env`, quiet: true });

const [environment, ...flags] = process.argv.slice(2);
const unknownFlags = flags.filter(
  (f) => !['--restart', '--dry-run'].includes(f)
);
if (!['dev', 'prod'].includes(environment) || unknownFlags.length > 0) {
  console.error(
    'Usage: ./scripts/enrich-cards.mts <dev|prod> [--restart] [--dry-run]'
  );
  process.exit(1);
}

const restart = flags.includes('--restart');
const dryRun = flags.includes('--dry-run');
const functionName = `vocably-${environment}-enrich-cards`;
const maxFailuresInARow = 3;

type EnrichCardsResult = {
  done: boolean;
  startAfter: string | null;
  stats: Record<string, number>;
};

const client = new LambdaClient({
  region: process.env.AWS_REGION ?? 'eu-central-1',
  maxAttempts: 1,
  // The lambda runs for up to 15 minutes.
  requestHandler: new NodeHttpHandler({ requestTimeout: 16 * 60 * 1000 }),
});

const invoke = async (
  payload: object
): Promise<
  | { success: true; value: EnrichCardsResult }
  | { success: false; reason: string }
> => {
  let response: InvokeCommandOutput;
  try {
    response = await client.send(
      new InvokeCommand({
        FunctionName: functionName,
        Payload: JSON.stringify(payload),
      })
    );
  } catch (e: any) {
    return { success: false, reason: e?.message ?? String(e) };
  }

  const body = response.Payload
    ? new TextDecoder().decode(response.Payload)
    : '';

  if (response.FunctionError) {
    return { success: false, reason: `${response.FunctionError}: ${body}` };
  }

  try {
    return { success: true, value: JSON.parse(body) };
  } catch {
    return { success: false, reason: `Unexpected response: ${body}` };
  }
};

console.log(
  `Running ${functionName}${dryRun ? ' (dry run)' : ''}${
    restart ? ', starting over' : ''
  }`
);

let first = true;
let failuresInARow = 0;

while (true) {
  const startedAt = Date.now();
  const result = await invoke({ dryRun, restart: first && restart });

  if (!result.success) {
    failuresInARow++;
    console.error(
      `Call failed (${failuresInARow}/${maxFailuresInARow}): ${result.reason}`
    );
    if (failuresInARow >= maxFailuresInARow) {
      console.error(
        `Giving up. Run the script again (without --restart) to continue.`
      );
      process.exit(1);
    }
    // The progress was saved after each deck: the next call continues.
    first = false;
    continue;
  }

  first = false;
  failuresInARow = 0;

  const seconds = Math.round((Date.now() - startedAt) / 1000);
  console.log(
    `${result.value.done ? 'Done' : 'Continuing'} after ${
      result.value.startAfter ?? 'the beginning'
    } (${seconds}s)`,
    result.value.stats
  );

  if (result.value.done) {
    break;
  }
}
