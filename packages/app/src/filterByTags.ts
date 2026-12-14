import { LanguageContainerDeck } from '@vocably/decks';
import { CardItem } from '@vocably/model';

export type TagFilter = {
  noTags: boolean;
  tagIds: string[];
};

// The tag filter picked on the dashboard, kept with the deck on the device.
export const getTagFilter = (
  container: LanguageContainerDeck | undefined
): TagFilter => ({
  noTags: container?.noTags ?? false,
  tagIds: (container?.selectedTags ?? []).map((tag) => tag.id),
});

export const filterByTags = (cards: CardItem[], tagFilter: TagFilter) => {
  if (tagFilter.noTags) {
    return cards.filter((card) => card.data.tags.length === 0);
  }

  if (tagFilter.tagIds.length === 0) {
    return cards;
  }

  return cards.filter((card) =>
    card.data.tags.some((tag) => tagFilter.tagIds.includes(tag.id))
  );
};
