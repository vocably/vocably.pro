import { render, screen, userEvent } from '@testing-library/react-native';
import { CardItem, SrsItem } from '@vocably/model';
import { buildDueDate, createSrsItem, studyPlan } from '@vocably/srs';
import { PaperProvider } from 'react-native-paper';
import { rescheduleItem } from './reviewSchedule';
import { ReviewScheduleCard } from './ReviewScheduleCard';
import { lightTheme } from './ThemeProvider';

const studied = (dueInDays: number): SrsItem => ({
  interval: 2,
  repetition: 3,
  eFactor: 2.5,
  dueDate: buildDueDate(dueInDays),
});

const renderCard = async (item: SrsItem) => {
  const rescheduled: number[] = [];
  const resets: string[] = [];
  await render(
    <PaperProvider theme={lightTheme}>
      <ReviewScheduleCard
        item={item}
        reschedulingDays={null}
        isResetting={false}
        onReschedule={(days) => rescheduled.push(days)}
        onReset={() => resets.push('reset')}
      />
    </PaperProvider>
  );
  return { rescheduled, resets };
};

describe('ReviewScheduleCard', () => {
  it.each([
    [0, 'today'],
    [1, 'tomorrow'],
    [5, 'in 5 days'],
  ])('shows the review that is %i days away', async (days, text) => {
    await renderCard(studied(days));
    expect(screen.getByText(text)).toBeTruthy();
  });

  it('shows no review date for overdue and new cards', async () => {
    await renderCard(studied(-1));
    expect(screen.queryByTestId('review-schedule-next')).toBeNull();
    await screen.unmount();

    await renderCard(createSrsItem());
    expect(screen.queryByTestId('review-schedule-next')).toBeNull();
  });

  it('passes the presses on, except for the current option', async () => {
    const { rescheduled, resets } = await renderCard(studied(30));
    const user = userEvent.setup();
    await user.press(screen.getByTestId('review-schedule-show-in-30'));
    await user.press(screen.getByTestId('review-schedule-show-in-90'));
    await user.press(screen.getByTestId('edit-card-reset-progress'));

    expect(rescheduled).toEqual([90]);
    expect(resets).toEqual(['reset']);
  });
});

describe('rescheduleItem', () => {
  it.each([
    ['new', createSrsItem()],
    ['studied', studied(0)],
  ])('moves a %s card to the future section of the plan', (_, item) => {
    const card = {
      id: '1',
      created: 0,
      data: { ...item, ...rescheduleItem(item, 10) },
    } as CardItem;
    const plan = studyPlan({
      today: new Date(),
      list: [card],
      maxCards: 10,
      maxNewCards: 10,
    });

    expect(plan.future).toEqual([card]);
  });
});
