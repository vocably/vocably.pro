import { StudyStreak } from '@vocably/model';
import { addDays } from '@vocably/sulna';

export type StreakSummary = {
  // `pending`: studied yesterday, so the streak is lost unless the user
  // studies today. `none`: there is no streak to keep.
  status: 'studied-today' | 'pending' | 'none';
  currentStreak: number;
  longestStreak: number;
};

// The stored streak is only updated when the user studies, so `days` keeps its
// old value after the streak has been broken.
export const getStreakSummary = (
  { days, longestStreak, lastStudyDay }: StudyStreak,
  today: string
): StreakSummary => {
  // The last study day can be ahead of today after travelling west.
  if (lastStudyDay >= today) {
    return { status: 'studied-today', currentStreak: days, longestStreak };
  }

  if (days > 0 && lastStudyDay === addDays(today, -1)) {
    return { status: 'pending', currentStreak: days, longestStreak };
  }

  return { status: 'none', currentStreak: 0, longestStreak };
};
