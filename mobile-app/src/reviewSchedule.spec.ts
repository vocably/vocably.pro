import { buildDueDate, createSrsItem } from '@vocably/srs';
import { isRescheduledForLater, rescheduleItem } from './reviewSchedule';

describe('isRescheduledForLater', () => {
  const newItem = createSrsItem();
  const studiedItem = { ...newItem, interval: 2, repetition: 2 };

  it('detects a rescheduled studied card', () => {
    const after = { ...studiedItem, ...rescheduleItem(studiedItem, 10) };
    expect(isRescheduledForLater(studiedItem, after)).toBe(true);
  });

  it('detects a rescheduled new card', () => {
    const after = { ...newItem, ...rescheduleItem(newItem, 30) };
    expect(isRescheduledForLater(newItem, after)).toBe(true);
  });

  it('ignores a card with the same future due date', () => {
    const item = { ...studiedItem, dueDate: buildDueDate(10) };
    expect(isRescheduledForLater(item, { ...item })).toBe(false);
  });

  it('ignores a card whose progress was reset', () => {
    const before = { ...studiedItem, dueDate: buildDueDate(10) };
    expect(
      isRescheduledForLater(before, { ...before, ...createSrsItem() })
    ).toBe(false);
  });
});
