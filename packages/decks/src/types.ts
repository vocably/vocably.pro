import { LanguageDeck, TagItem } from '@vocably/model';
import { LanguageDeckTransformation } from './transformations';

export type LanguageContainerDeck = {
  status: 'initial' | 'loading' | 'loaded' | 'error';
  deck: LanguageDeck;
  selectedTags: TagItem[];
  noTags: boolean;
};

export type DecksCollection = Record<string, LanguageContainerDeck>;

export type TransformationsCollection = Record<
  string,
  LanguageDeckTransformation[]
>;

export type DecksStatus = 'loading' | 'loaded' | 'error';

export type DecksSnapshot = {
  status: DecksStatus;
  decks: DecksCollection;
  selectedLanguage: string;
};

export const createDefaultLanguageDeck = (language: string): LanguageDeck => ({
  language,
  cards: [],
  tags: [],
  settings: {
    hideDefinitions: false,
  },
});

export const createDefaultLanguageContainerDeck = (
  language: string
): LanguageContainerDeck => ({
  status: 'initial',
  deck: createDefaultLanguageDeck(language),
  selectedTags: [],
  noTags: false,
});
