import { S3Client } from '@aws-sdk/client-s3';
import { S3SyncClient } from 's3-sync-client';
import { getBackupFolder } from './getBackupFolder';

const s3Client = new S3Client({});

const { sync } = new S3SyncClient({ client: s3Client });

export const backupUserFiles = async (): Promise<any> => {
  return sync(
    `s3://${process.env.USER_FILES_BUCKET}`,
    `s3://${process.env.USER_FILES_BACKUP_BUCKET}/${getBackupFolder(
      new Date()
    )}`,
    { del: true }
  );
};
