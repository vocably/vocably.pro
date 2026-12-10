#!/usr/bin/env node
// Generates the resources the iOS translation extension (ios/VocablyTranslate)
// shares with the React Native app:
//
// - UI strings for every app locale, taken from src/i18n/locales
// - learning language codes, English and local names, RTL languages
//
// Run after changing the strings the extension uses or the language list:
//   node scripts/generate-translate-extension-resources.mjs

import { build } from 'esbuild';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as prettier from 'prettier';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const output = join(root, 'ios/VocablyTranslate/Resources/resources.json');
mkdirSync(dirname(output), { recursive: true });

// Translation namespaces the extension uses. Keep the list short: the whole
// file is loaded by the extension on every launch.
const namespaces = [
  'common',
  'lookUp',
  'shareIntent',
  'languageSelector',
  'cardDefinition',
  'tagMenu',
  'cardsLimit',
  'translateExtension',
  'generateCards',
  'chat',
  'auth',
  'error',
  'language',
];

const entry = `
import en from './src/i18n/locales/en';
import es from './src/i18n/locales/es';
import pt from './src/i18n/locales/pt';
import ru from './src/i18n/locales/ru';
import uk from './src/i18n/locales/uk';
import tr from './src/i18n/locales/tr';
import vi from './src/i18n/locales/vi';
import zh from './src/i18n/locales/zh';
import zhTW from './src/i18n/locales/zh-TW';
import pl from './src/i18n/locales/pl';
import sk from './src/i18n/locales/sk';
import cs from './src/i18n/locales/cs';
import { GoogleTTSLanguages, languageList } from '@vocably/model';
import { localLanguages } from './src/LanguageSelectorModal/localLanguages';
import { popularLanguages } from './src/TranslationPreset/popularLanguages';
import { RTL_LANGUAGES } from './src/isRtlLanguage';

export const locales = { en, es, pt, ru, uk, tr, vi, zh, 'zh-TW': zhTW, pl, sk, cs };
export { GoogleTTSLanguages, languageList, localLanguages, popularLanguages, RTL_LANGUAGES };
`;

// The extension shows language names and parts of speech only, not the
// declined language forms used in sentences.
const isUnusedLanguageForm = (key) =>
  /^language\.(objective|in|for)_/.test(key);

const tempDir = mkdtempSync(join(tmpdir(), 'vocably-translate-'));
const bundle = join(tempDir, 'bundle.cjs');

try {
  await build({
    stdin: { contents: entry, resolveDir: root, loader: 'ts' },
    bundle: true,
    platform: 'node',
    format: 'cjs',
    outfile: bundle,
    logLevel: 'error',
  });

  const require = createRequire(import.meta.url);
  const data = require(bundle);

  const flatten = (object, prefix = '', result = {}) => {
    for (const [key, value] of Object.entries(object)) {
      const path = prefix ? `${prefix}.${key}` : key;
      if (value && typeof value === 'object') {
        flatten(value, path, result);
      } else if (typeof value === 'string') {
        result[path] = value;
      }
    }
    return result;
  };

  const strings = {};
  for (const [locale, translations] of Object.entries(data.locales)) {
    const picked = Object.fromEntries(
      namespaces
        .filter((namespace) => translations[namespace])
        .map((namespace) => [namespace, translations[namespace]])
    );
    strings[locale] = Object.fromEntries(
      Object.entries(flatten(picked)).filter(
        ([key]) => !isUnusedLanguageForm(key)
      )
    );
  }

  const resources = {
    languages: Object.keys(data.languageList).map((code) => ({
      code,
      english: data.languageList[code],
      local: data.localLanguages[code] ?? data.languageList[code],
    })),
    popularLanguages: data.popularLanguages,
    rtlLanguages: data.RTL_LANGUAGES,
    ttsLanguages: data.GoogleTTSLanguages,
    strings,
  };

  // Formatted the way the pre-commit hook would, so regenerating doesn't
  // produce a diff
  const formatted = await prettier.format(JSON.stringify(resources, null, 2), {
    ...(await prettier.resolveConfig(output)),
    filepath: output,
  });
  writeFileSync(output, formatted);
  console.log(`Written ${output}`);
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}
