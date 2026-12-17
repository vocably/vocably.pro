import { inspect } from '@vocably/node-sulna';
import { ScheduledEvent } from 'aws-lambda';
import { userFilesBackupper } from './index';

// @ts-ignore
let mockEvent: ScheduledEvent = {
  time: '2022-04-24T18:05:24Z',
};

describe('integration check for user-files-backupper lambda', () => {
  if (process.env.TEST_SKIP_SPEC === 'true') {
    it('skip spec testing', () => {});
    return;
  }

  it('works', async () => {
    const result = await userFilesBackupper(mockEvent);
    console.log(inspect({ result }));
    expect(Array.isArray(result.created)).toBeTruthy();
  });
});
