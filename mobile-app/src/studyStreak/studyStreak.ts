import { defaultStudyStreak, Result, StudyStreak } from '@vocably/model';
import { setStreak } from '@vocably/model-operations';
import { fetchStudyStreak, putStudyStreak } from '../api';
import * as asyncAppStorage from '../asyncAppStorage';
import { getStorageId } from '../getStorageId';

// The user studied on `day` (YYYY-MM-DD) in `timezone`. Stored instead of the
// resulting streak, so it can be replayed on top of the latest server streak.
export type StudyStreakTransformation = {
  type: 'studied';
  day: string;
  timezone: string;
};

export const applyStudyStreakTransformation = (
  streak: StudyStreak,
  transformation: StudyStreakTransformation
): StudyStreak => {
  // `setStreak` resets the streak for any non-consecutive day, an earlier one
  // included. A day that is not after the last study day changes nothing.
  if (transformation.day <= streak.lastStudyDay) {
    return streak;
  }

  return setStreak(streak, transformation.day, transformation.timezone);
};

export const applyStudyStreakTransformations = (
  streak: StudyStreak,
  transformations: StudyStreakTransformation[]
): StudyStreak =>
  transformations.reduce(applyStudyStreakTransformation, streak);

const storageKey = async (name: string): Promise<string | null> => {
  const storageIdResult = await getStorageId();
  if (!storageIdResult.success) {
    return null;
  }

  return `${storageIdResult.value}.${name}`;
};

export const loadStudyStreakFromStorage = async (): Promise<StudyStreak> => {
  const key = await storageKey('studyStreak');
  if (key === null) {
    return defaultStudyStreak;
  }

  const studyStreak = await asyncAppStorage.getItem(key);

  if (studyStreak) {
    return JSON.parse(studyStreak);
  }

  const studyStreakResult = await fetchStudyStreak();

  if (!studyStreakResult.success) {
    return defaultStudyStreak;
  }

  await saveStudyStreakToStorage(studyStreakResult.value);

  return studyStreakResult.value;
};

export const saveStudyStreakToStorage = async (studyStreak: StudyStreak) => {
  const key = await storageKey('studyStreak');
  if (key === null) {
    return;
  }

  await asyncAppStorage.setItem(key, JSON.stringify(studyStreak));
};

export const loadStudyStreakTransformations = async (): Promise<
  StudyStreakTransformation[]
> => {
  const key = await storageKey('studyStreakTransformations');
  if (key === null) {
    return [];
  }

  const transformations = await asyncAppStorage.getItem(key);
  if (!transformations) {
    return [];
  }

  return JSON.parse(transformations);
};

const saveStudyStreakTransformations = async (
  transformations: StudyStreakTransformation[]
) => {
  const key = await storageKey('studyStreakTransformations');
  if (key === null) {
    return;
  }

  await asyncAppStorage.setItem(key, JSON.stringify(transformations));
};

export const addStudyStreakTransformation = async (
  transformation: StudyStreakTransformation
) => {
  const transformations = await loadStudyStreakTransformations();

  if (transformations.some((t) => t.day === transformation.day)) {
    return;
  }

  await saveStudyStreakTransformations([...transformations, transformation]);
};

// Removes the first `count` transformations, keeping the ones added while
// they were being synced.
const removeStudyStreakTransformations = async (count: number) => {
  const transformations = await loadStudyStreakTransformations();
  await saveStudyStreakTransformations(transformations.slice(count));
};

// Replays the pending transformations on top of the server streak and saves
// the result to the server. Returns the streak to be stored locally.
export const syncStudyStreak = async (): Promise<Result<StudyStreak>> => {
  const pending = await loadStudyStreakTransformations();

  const fetchResult = await fetchStudyStreak();
  if (fetchResult.success === false) {
    return fetchResult;
  }

  if (pending.length === 0) {
    return fetchResult;
  }

  const merged = applyStudyStreakTransformations(fetchResult.value, pending);

  const putResult = await putStudyStreak(merged);
  if (putResult.success === false) {
    return putResult;
  }

  await removeStudyStreakTransformations(pending.length);

  return {
    success: true,
    value: applyStudyStreakTransformations(
      merged,
      await loadStudyStreakTransformations()
    ),
  };
};
