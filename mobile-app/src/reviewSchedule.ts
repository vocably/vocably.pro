import { SrsItem } from '@vocably/model';
import { buildDueDate } from '@vocably/srs';
import { isNew } from '@vocably/srs/dist/esm/isNew';

export const RESCHEDULE_DAYS = [10, 30, 60, 90] as const;

/**
 * Days left until the next review, or `null` when the card has no upcoming
 * review: it's overdue, or it has never been studied. Due dates are UTC days.
 */
export const daysUntilReview = (item: SrsItem): number | null => {
  if (isNew({ data: item })) {
    return null;
  }

  const days = Math.round((item.dueDate - buildDueDate(0)) / 86_400_000);
  return days >= 0 ? days : null;
};

export const rescheduleItem = (
  item: SrsItem,
  days: number
): Pick<SrsItem, 'dueDate'> & Partial<SrsItem> => ({
  dueDate: buildDueDate(days),
  // The study plan ignores the due date of new cards. With an interval, the
  // card is not new anymore, so it doesn't show up before the due date.
  ...(isNew({ data: item }) && { interval: 1 }),
});

/**
 * Whether the review date was changed to a day after today.
 */
export const isRescheduledForLater = (
  before: SrsItem,
  after: SrsItem
): boolean =>
  before.dueDate !== after.dueDate && (daysUntilReview(after) ?? 0) > 0;

export const formatReviewDate = (dueDate: number, locale: string): string => {
  const date = new Date(dueDate);
  return date.toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year:
      date.getUTCFullYear() === new Date().getUTCFullYear()
        ? undefined
        : 'numeric',
    timeZone: 'UTC',
  });
};
