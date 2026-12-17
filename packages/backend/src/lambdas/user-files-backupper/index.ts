import { ScheduledEvent } from 'aws-lambda';
import { lastValueFrom, of, switchMap, tap } from 'rxjs';
import { backupUserFiles } from './backupUserFiles';

export const userFilesBackupper = async (event: ScheduledEvent): Promise<any> =>
  lastValueFrom(of(event).pipe(tap(console.log), switchMap(backupUserFiles)));

exports.userFilesBackupper = userFilesBackupper;
