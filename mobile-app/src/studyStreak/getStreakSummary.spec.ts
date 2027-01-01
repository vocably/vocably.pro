import { defaultStudyStreak, StudyStreak } from '@vocably/model';
import { getStreakSummary } from './getStreakSummary';

const streak = (lastStudyDay: string): StudyStreak => ({
  days: 5,
  longestStreak: 9,
  lastStudyDay,
  lastStudyTimezone: 'Europe/Berlin',
});

describe('getStreakSummary', () => {
  it.each([
    ['today', '2027-01-01', 'studied-today', 5],
    ['a day ahead of today', '2027-01-02', 'studied-today', 5],
    ['yesterday', '2026-12-31', 'pending', 5],
    ['before yesterday', '2026-12-30', 'none', 0],
  ])('last studied %s', (_, lastStudyDay, status, currentStreak) => {
    expect(getStreakSummary(streak(lastStudyDay), '2027-01-01')).toEqual({
      status,
      currentStreak,
      longestStreak: 9,
    });
  });

  it('has no streak for a user who has never studied', () => {
    expect(getStreakSummary(defaultStudyStreak, '2027-01-01')).toEqual({
      status: 'none',
      currentStreak: 0,
      longestStreak: 0,
    });
  });
});
