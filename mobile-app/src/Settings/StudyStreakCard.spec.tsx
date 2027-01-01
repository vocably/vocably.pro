import { addDays, dateToString } from '@vocably/sulna';
import { render, screen } from '@testing-library/react-native';
import { StudyStreakCard } from './StudyStreakCard';

const renderCard = (days: number, studiedDaysAgo: number) =>
  render(
    <StudyStreakCard
      studyStreak={{
        days,
        longestStreak: 12,
        lastStudyDay: addDays(dateToString(new Date()), -studiedDaysAgo),
        lastStudyTimezone: 'Europe/Berlin',
      }}
    />
  );

const expectTexts = (status: string, hint: string, current: string) => {
  expect(screen.getByTestId('settings-streak-status')).toHaveTextContent(
    status
  );
  expect(screen.getByTestId('settings-streak-hint')).toHaveTextContent(hint);
  expect(screen.getByTestId('settings-streak-current')).toHaveTextContent(
    current
  );
  expect(screen.getByTestId('settings-streak-longest')).toHaveTextContent(
    '12 days'
  );
};

describe('StudyStreakCard', () => {
  it('tells that the user has studied today', async () => {
    await renderCard(1, 0);
    expectTexts(
      'You studied today',
      'Come back tomorrow to extend your streak.',
      '1 day'
    );
  });

  it('asks to keep the streak when the user studied yesterday', async () => {
    await renderCard(4, 1);
    expectTexts(
      "You haven't studied today yet",
      'Study today to keep your streak going.',
      '4 days'
    );
  });

  it('shows no current streak once it is broken', async () => {
    await renderCard(4, 2);
    expectTexts(
      "You haven't studied today yet",
      'Study today to start a new streak.',
      '0 days'
    );
  });
});
