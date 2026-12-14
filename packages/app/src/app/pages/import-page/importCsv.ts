import { DecksStore } from '@vocably/decks';
import {
  Card,
  GoogleLanguage,
  isTagItem,
  LanguageDeck,
  NewTag,
  Result,
  TagItem,
} from '@vocably/model';
import { createSrsItem } from '@vocably/srs';

type Options = {
  store: DecksStore;
  language: GoogleLanguage;
  csvCards: Array<Pick<Card, 'source' | 'translation' | 'partOfSpeech'>>;
  tags: Array<TagItem | NewTag>;
};

/**
 * Adds the cards to the deck on the device. The deck store syncs them to the
 * server in the background.
 */
export const importCsv = async ({
  store,
  language,
  csvCards,
  tags,
}: Options): Promise<Result<LanguageDeck>> => {
  const tagItems: TagItem[] = [];

  for (const tag of tags) {
    if (isTagItem(tag)) {
      tagItems.push(tag);
      continue;
    }

    const addTagResult = await store.addTag(language, tag.data);
    if (addTagResult.success === false) {
      return addTagResult;
    }
    tagItems.push(addTagResult.value);
  }

  const addCardsResult = await store.addCards(
    language,
    csvCards.map((csvCard) => ({
      language,
      definition: '',
      tags: tagItems,
      ...csvCard,
      ...createSrsItem(),
    }))
  );
  if (addCardsResult.success === false) {
    return addCardsResult;
  }

  return {
    success: true,
    value: store.getSnapshot().decks[language].deck,
  };
};
