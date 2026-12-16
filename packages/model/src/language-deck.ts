import { isObject, isString } from 'lodash-es';
import { AnalysisNumber, Tense } from './analysis';

export type Tag = {
  title: string;
};

export type TagItem = {
  id: string;
  created: number;
  updated?: number;
  data: Tag;
};

export const isTagItem = (item: any): item is TagItem => {
  if (!isObject(item)) {
    return false;
  }

  return item['id'] && isObject(item['data']) && item['data']['title'];
};

export type NewTag = {
  data: Tag;
};

export type StrategyStep = {
  step: 'sf' | 'sb' | 'mf' | 'mb' | 'ab';
  allowedFailures: number | null;
};

export type StudyStrategy = [StrategyStep, ...StrategyStep[]];

/**
 * "s" is the "step" of a strategy
 * sf == swipe front
 * sb == swipe back
 * mf == multi-choice front
 * mb == multi-choice back
 *
 * "f" number of failed attempts in a row
 */
export type SrsItemState = {
  s: StrategyStep['step'];
  f: number;
};

export type SrsItem = {
  interval: number;
  repetition: number;
  eFactor: number;
  dueDate: number;
  firstStudied?: number;
  lastStudied?: number;
  state?: SrsItemState;
};

export type Card = {
  language: string;
  source: string;
  ipa?: string;
  g?: string;
  number?: AnalysisNumber;
  tense?: Tense;
  pastTenses?: string;
  presentTenses?: string;
  pluralForm?: string;
  example?: string;
  definition: string;
  translation: string;
  partOfSpeech: string;
  frequency?: number; // 1 (rare) to 10 (most common)
  tags: TagItem[];
};

export const isCard = (something: any): something is Card => {
  return (
    isObject(something) &&
    isString(something['language']) &&
    isString(something['source']) &&
    isString(something['definition']) &&
    isString(something['translation']) &&
    isString(something['partOfSpeech']) &&
    Array.isArray(something['tags']) &&
    something['tags'].every(isTagItem)
  );
};

export type SrsCard = Card & SrsItem;

/**
 * Card data that changes rarely. It is stored apart from the deck, in
 * `/files/language-extras-${language}.json` (see `LanguageExtras`).
 */
export type CardExtra = {
  synonyms?: string[];
  sideA?: string;
  sideB?: string;
};

/**
 * The extras of a language, keyed by card id.
 */
export type LanguageExtras = {
  cards: Record<string, { extra?: CardExtra }>;
};

export type CardItemData = SrsCard & {
  extra?: CardExtra;
};

/**
 * A card as the deck file (`/languages/${language}`) holds it: no extras.
 */
export type BaseCardItem = {
  id: string;
  created: number;
  updated?: number;
  data: SrsCard;
};

export type CardItem = Omit<BaseCardItem, 'data'> & {
  data: CardItemData;
};

export type DeckSettings = {
  hideDefinitions?: boolean;
};

export type LanguageDeck = {
  language: string;
  cards: CardItem[];
  tags: TagItem[];
  settings?: DeckSettings;
};

/**
 * A deck as the deck file (`/languages/${language}`) holds it: no extras.
 */
export type BaseLanguageDeck = Omit<LanguageDeck, 'cards'> & {
  cards: BaseCardItem[];
};

export const byDate = (a: BaseCardItem, b: BaseCardItem): number => {
  let k = b.created - a.created;

  if (k !== 0) {
    return k;
  }

  k = a.data.source.localeCompare(b.data.source);

  if (k !== 0) {
    return k;
  }

  return a.data.partOfSpeech.localeCompare(b.data.partOfSpeech);
};

export const isSrsCard = (card: Card & Partial<SrsItem>): card is SrsCard => {
  return (
    'interval' in card &&
    'repetition' in card &&
    'eFactor' in card &&
    'dueDate' in card
  );
};
