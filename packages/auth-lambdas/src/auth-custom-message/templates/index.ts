import { Locale, parseLocale } from '@vocably/model';
import { AuthEmailTranslation, en } from './en';
import { es } from './es';
import { pt } from './pt';
import { ru } from './ru';
import { tr } from './tr';
import { uk } from './uk';
import { vi } from './vi';
import { zh } from './zh';
import { zhTW } from './zh-TW';
import { pl } from './pl';
import { sk } from './sk';
import { cs } from './cs';

export { AuthEmailTranslation } from './en';

const translations: Record<Locale, AuthEmailTranslation> = {
  en,
  ru,
  uk,
  vi,
  tr,
  es,
  pt,
  zh,
  'zh-TW': zhTW,
  pl,
  sk,
  cs,
};

/**
 * Managed login never forwards clientMetadata, and a brand new user has no
 * `locale` attribute yet, so English remains a real possibility rather than a
 * theoretical fallback.
 */
export const resolveTranslation = (
  clientMetadata: Record<string, string> | undefined,
  userAttributes: Record<string, string> | undefined
): { locale: Locale; translation: AuthEmailTranslation } => {
  const candidates = [clientMetadata?.locale, userAttributes?.locale];

  for (const candidate of candidates) {
    // Tolerate "ru-RU", "PT" and "zh-Hant-TW" alike.
    const locale = parseLocale(candidate);

    if (locale) {
      return { locale, translation: translations[locale] };
    }
  }

  return { locale: 'en', translation: en };
};
