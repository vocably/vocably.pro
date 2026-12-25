import { renderToString } from '@vocably/extension-content-ui/hydrate';
import { AnalysisItem, languageList, TranslationCards } from '@vocably/model';
import {
  cardToLocationHash,
  getSeoPageName,
  getSeoPagePath,
  SeoLanguagePair,
} from '@vocably/model-operations';
import {
  htmlSpecialChars,
  join as joinDefinitions,
  trimLanguage,
} from '@vocably/sulna';
import { createHash } from 'node:crypto';

// Canonical URLs always point to production, as they did when the pages were
// generated at build time. Non-prod hosts are kept out of the index by the
// X-Robots-Tag header set in CloudFront.
export const canonicalBaseUrl = 'https://vocably.pro';

/**
 * The page rendered by packages/www that the SEO pages are built from: the
 * search page as it was before its web components were prerendered (see
 * packages/www/ssr-web-components-plugin.js), as they are rendered here with
 * the data of each page.
 */
export const templateFileName = 'search.template.html';

/** The canonical URL the template is built with. */
const templateCanonicalPath = 'search.html';

const escapeRegExp = (str: string): string =>
  str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const replaceExpressions = {
  canonical: new RegExp(
    `<link rel="canonical" href="${escapeRegExp(
      `${canonicalBaseUrl}/${templateCanonicalPath}`
    )}".*?>`,
    'mi'
  ),
  // The search form and the empty results of the template are replaced with
  // the ones of the page.
  container:
    /<div id="search"[^>]*>\s*<vocably-search-form><\/vocably-search-form>\s*<div class="results-container"><\/div>\s*<\/div>/i,
  description: new RegExp(`<meta name="description".*?>`, 'mi'),
  ogDescription: new RegExp(`<meta property="og:description".*?>`, 'mi'),
  ogTitle: new RegExp(`<meta property="og:title".*?>`, 'mi'),
  ogUrl: new RegExp(`<meta property="og:url".*?>`, 'mi'),
};

// Kept out of `replaceExpressions`: the page renders fine without these spans,
// and a global expression would carry its `lastIndex` between `test()` calls.
const languageReplacerExpression =
  /<span class="language-replacer (prepend|replace)">(.*?)<\/span>/gi;

/**
 * Puts the study language into the `.language-replacer` spans the same way
 * `applyStudyLanguage` in packages/www/src/search.ts does in the browser. The
 * span's own text goes into `data-original`, which the browser uses to swap the
 * language when the visitor picks another one.
 */
const replaceLanguage = (html: string, languageName: string): string =>
  html.replace(
    languageReplacerExpression,
    (_, mode: string, original: string) =>
      `<span class="language-replacer ${mode}" data-original="${original.replace(
        /"/g,
        '&quot;'
      )}">${
        mode.toLowerCase() === 'replace'
          ? htmlSpecialChars(languageName)
          : `${htmlSpecialChars(languageName)} ${original}`
      }</span>`
  );

/** Throws when the template lacks a block the SEO page depends on. */
export const assertValidTemplate = (templateHtml: string) => {
  for (const [name, expression] of Object.entries(replaceExpressions)) {
    if (!expression.test(templateHtml)) {
      throw new Error(
        `A crucial block can't be found in the template: ${name}`
      );
    }
  }
};

const nowrap = (text: string): string =>
  `<span class="text-nowrap">${htmlSpecialChars(text)}</span>`;

const boldSource = (item: AnalysisItem): string =>
  `<strong class="text-nowrap">${htmlSpecialChars(item.source)}</strong>`;

/** "feminine, plural: die Übungen" for nouns, empty for other words. */
const nounForms = (item: AnalysisItem): string =>
  item.partOfSpeech === 'noun'
    ? [item.g, item.pluralForm && `plural: ${nowrap(item.pluralForm)}`]
        .filter(Boolean)
        .join(', ')
    : '';

const normalizeMeaning = (meaning: string): string =>
  meaning.trim().toLowerCase().replace(/^to /, '');

/**
 * Up to two English meanings of a translation other than the searched word
 * itself, so the visitor can tell the translations apart: betätigen →
 * "operate, activate".
 */
const distinctiveMeanings = (item: AnalysisItem, word: string): string =>
  item.translation
    // Notes such as "to live (usually of animals)" are too long for a list.
    .replace(/\s*\([^)]*\)/g, '')
    .split(',')
    .map((meaning) => meaning.trim())
    .filter(
      (meaning) =>
        meaning && normalizeMeaning(meaning) !== normalizeMeaning(word)
    )
    .slice(0, 2)
    .join(', ');

const withParentheses = (text: string): string => (text ? ` (${text})` : '');

const maxAlternatives = 4;

/**
 * "exercise in German is usually die Übung /ˈyːbʊŋ/ (feminine, plural: die
 * Übungen). Depending on the meaning, it can also be betätigen (operate,
 * activate), ausüben (practice, exert) or trainieren (train, work out)."
 */
const buildSeoParagraph = (translationCards: TranslationCards): string => {
  const word = translationCards.source;
  const [main, ...others] = translationCards.items;
  const alternatives = others.filter(
    (item, index) =>
      item.source !== main.source &&
      others.findIndex(({ source }) => source === item.source) === index
  );

  const mainSentence = `<strong>${htmlSpecialChars(word)}</strong> in ${
    languageList[translationCards.sourceLanguage]
  } is ${alternatives.length > 0 ? 'usually ' : ''}${boldSource(main)}${
    main.ipa
      ? ` <span class="text-nowrap text-body-secondary">/${htmlSpecialChars(
          main.ipa
        )}/</span>`
      : ''
  }${withParentheses(nounForms(main))}.`;

  if (alternatives.length === 0) {
    return mainSentence;
  }

  const listed = alternatives.slice(0, maxAlternatives).map(
    (item) =>
      boldSource(item) +
      // The meanings of phrase variants only restate the phrase.
      (item.partOfSpeech === 'phrase'
        ? ''
        : withParentheses(htmlSpecialChars(distinctiveMeanings(item, word))))
  );
  const rest = alternatives.length - listed.length;

  const list =
    rest > 0
      ? `${listed.join(', ')} and ${rest} more below`
      : listed.length > 1
        ? `${listed.slice(0, -1).join(', ')} or ${listed[listed.length - 1]}`
        : listed[0];

  return main.partOfSpeech === 'phrase'
    ? `${mainSentence} Other ways to say it: ${list}.`
    : `${mainSentence} Depending on the meaning, it can also be ${list}.`;
};

// Search engines cut descriptions at about 155–160 characters.
const maxDescriptionLength = 160;
const descriptionSuffix = '. Definitions, examples and pronunciation.';

/**
 * '"exercise" in German: die Übung, betätigen, ausüben, trainieren.
 * Definitions, examples and pronunciation.' The translations make the
 * description unique per page; as many are listed as fit in the length search
 * engines show, but always at least one.
 */
const buildDescription = (
  pageName: string,
  translationCards: TranslationCards
): string => {
  const start = `${pageName}: `;
  const translations: string[] = [];

  for (const source of new Set(
    translationCards.items.map((item) => item.source)
  )) {
    const length =
      start.length +
      [...translations, source].join(', ').length +
      descriptionSuffix.length;

    if (translations.length > 0 && length > maxDescriptionLength) {
      break;
    }

    translations.push(source);
  }

  return start + translations.join(', ') + descriptionSuffix;
};

const sha256 = (input: string): string =>
  createHash('sha256').update(input).digest('hex');

type Options = {
  templateHtml: string;
  /** The slug of the page URL (see getSeoWordSlug). */
  wordSlug: string;
  pair: SeoLanguagePair;
  translationCards: TranslationCards;
};

export const renderSeoPage = async ({
  templateHtml,
  wordSlug,
  pair,
  translationCards,
}: Options): Promise<string> => {
  const { sourceLanguage, targetLanguage } = pair;
  const word = translationCards.source;
  const languageName = trimLanguage(languageList[sourceLanguage]);
  const pageName = getSeoPageName(word, sourceLanguage);
  const title = `${pageName} | Vocably`;
  const description = buildDescription(pageName, translationCards);
  const canonicalUrl = `${canonicalBaseUrl}/${getSeoPagePath(wordSlug, pair)}`;
  // The page is about saying the word in the study language (the source
  // language of the pair): How to say "exercise" in German.
  const heading = `How to say "${word}" in ${languageName}`;

  const searchValues = {
    text: word,
    sourceLanguage,
    targetLanguage,
    isReversed: false,
  };

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': canonicalUrl,
    name: pageName,
    hasDefinedTerm: translationCards.items.map((item) => ({
      '@type': 'DefinedTerm',
      '@id':
        canonicalUrl +
        cardToLocationHash({
          source: item.source,
          // Kept as is (even when undefined) so the anchors match the ones
          // the search page generates in the browser.
          partOfSpeech: item.partOfSpeech as string,
        }),
      termCode: item.source,
      name: {
        '@value': item.source,
        '@language': sourceLanguage,
      },
      alternateName: {
        '@value': item.translation,
        '@language': targetLanguage,
      },
      description: joinDefinitions(item.definitions),
    })),
  };

  // Function replacers, because the replacement strings contain user data in
  // which `$&` and friends would otherwise be interpreted.
  const html = replaceLanguage(templateHtml, languageName)
    .replace(
      replaceExpressions.container,
      () =>
        // The search page removes #seo-heading and #explanation once the
        // visitor searches for another word. The form is kept out of search
        // snippets: its text is the same on every page.
        `<div id="search"><h1 id="seo-heading" class="h4 mb-3" style="margin-left: 12px;">${htmlSpecialChars(
          heading
        )}</h1><div data-nosnippet><vocably-search-form values='${htmlSpecialChars(
          JSON.stringify(searchValues)
        )}'></vocably-search-form></div><p class="mb-2" style="margin-left: 12px;" id="explanation">${buildSeoParagraph(
          translationCards
        )}</p><div class="results-container"><vocably-translation result="${htmlSpecialChars(
          JSON.stringify({ success: true, value: translationCards })
        )}" isLightweight="true" showLanguages="false" hideActions="true"></vocably-translation></div></div>`
    )
    .replace(
      replaceExpressions.canonical,
      () => `<link rel="canonical" href="${htmlSpecialChars(canonicalUrl)}">`
    )
    .replace(
      replaceExpressions.description,
      () =>
        `<meta name="description" content="${htmlSpecialChars(description)}" />`
    )
    .replace(
      replaceExpressions.ogTitle,
      () => `<meta property="og:title" content="${htmlSpecialChars(title)}" />`
    )
    .replace(
      replaceExpressions.ogDescription,
      () =>
        `<meta property="og:description" content="${htmlSpecialChars(
          description
        )}" />`
    )
    .replace(
      replaceExpressions.ogUrl,
      () =>
        `<meta property="og:url" content="${htmlSpecialChars(canonicalUrl)}" />`
    )
    .replace(
      '</head>',
      () =>
        // "<" is escaped so a word can't close the script element.
        `<script type="application/ld+json">\n${JSON.stringify(
          structuredData
        ).replace(/</g, '\\u003c')}\n</script></head>`
    );

  const rendered = await renderToString(html, {
    title,
    // Stencil generates a random build id per render otherwise, which would
    // give the same page a different ETag every time it's rendered.
    buildId: sha256(templateHtml).slice(0, 8),
  });

  return rendered.html ?? '';
};
