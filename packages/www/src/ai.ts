import * as Bowser from 'bowser';
import { GoogleLanguage, isGoogleLanguage, languageList } from '@vocably/model';
import { trimLanguage } from '@vocably/sulna';
import { aiExamples } from './ai/examples';
import { promptTranslations } from './ai/promptTranslations';
import { searchConfig } from './constants';

const browser = Bowser.getParser(window.navigator.userAgent);
const isMobile = browser.is('ios') || browser.is('android');

document.getElementById('ai-page')?.classList.toggle('is-mobile', isMobile);

const languageSelector = document.getElementById(
  'language'
) as HTMLSelectElement;

const queryParams = new URLSearchParams(window.location.search);

const getSourceLanguage = () => {
  if (isGoogleLanguage(window['searchFormSourceLanguage'])) {
    return window['searchFormSourceLanguage'];
  }

  if (queryParams.has('l') && isGoogleLanguage(queryParams.get('l') ?? '')) {
    return queryParams.get('l');
  }
  return (
    localStorage.getItem(searchConfig.sourceLanguageLocalStorageKey) ?? 'en'
  );
};

const selectedLanguage = getSourceLanguage();

languageSelector.value = selectedLanguage;

const promptSnippet = document.getElementById('prompt') as HTMLElement;
const copyButton = document.getElementById('copy-button') as HTMLElement;

const selectSnippet = () => {
  const range = document.createRange();
  range.selectNodeContents(promptSnippet);
  const selection = window.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
};

promptSnippet.addEventListener('click', selectSnippet);

const copyLabel = copyButton.querySelector('[data-copy-label]');
let copyResetTimeout: ReturnType<typeof setTimeout> | undefined;

copyButton.addEventListener('click', (e) => {
  e.stopPropagation();
  selectSnippet();
  navigator.clipboard.writeText(promptSnippet.innerText);
  const icon = copyButton.querySelector('.bi');
  if (!icon || !copyLabel) return;
  icon.classList.replace('bi-copy', 'bi-check-lg');
  copyButton.classList.add('is-copied');
  copyLabel.textContent = 'Copied';
  clearTimeout(copyResetTimeout);
  copyResetTimeout = setTimeout(() => {
    icon.classList.replace('bi-check-lg', 'bi-copy');
    copyButton.classList.remove('is-copied');
    copyLabel.textContent = 'Copy prompt';
  }, 2000);
});

const rtlLanguages = ['ar', 'he', 'fa', 'ur', 'yi', 'ps', 'sd', 'ug'];

const exampleElement = <T extends HTMLElement = HTMLElement>(name: string) =>
  document.querySelector(`[data-example-${name}]`) as T;

const capitalize = (text: string, language: string) =>
  text.charAt(0).toLocaleUpperCase(language) + text.slice(1);

const renderExample = (language: GoogleLanguage) => {
  const example = aiExamples[language] ?? aiExamples.en;
  if (!example) return;
  const exampleLanguage = aiExamples[language] ? language : 'en';

  const user = exampleElement('user');
  const ai = exampleElement('ai');
  [user, ai].forEach((el) => {
    el.lang = exampleLanguage;
    if (rtlLanguages.includes(exampleLanguage)) {
      el.dir = 'rtl';
    } else {
      el.removeAttribute('dir');
    }
  });

  const headingDir = rtlLanguages.includes(language) ? 'rtl' : 'ltr';
  (['grammar', 'response'] as const).forEach((key) => {
    const heading = exampleElement(key);
    heading.lang = language;
    heading.dir = headingDir;
    heading.textContent = capitalize(
      promptTranslations[language][key],
      language
    );
  });

  user.textContent = example.user;
  exampleElement('corrections').innerHTML = example.corrections
    .map((correction) => `<li>${correction}</li>`)
    .join('');
  exampleElement('answer').textContent = example.answer;
  exampleElement('fallback-note').hidden = exampleLanguage === language;
};

const changeLanguage = () => {
  const language = isGoogleLanguage(languageSelector.value)
    ? languageSelector.value
    : 'en';

  localStorage.setItem(searchConfig.sourceLanguageLocalStorageKey, language);

  const languageName = trimLanguage(languageList[language]);

  const prompt = `//////////////

When I write a message in ${languageName}, respond in ${languageName} and also evaluate my grammar and suggest improvements.

Prepend evaluation as:

## ${promptTranslations[language].grammar}

Evaluation goes here
---

## ${promptTranslations[language].response}

The rest of the response goes here.

//////////////`;

  promptSnippet.innerText = prompt;

  renderExample(language);

  document
    .querySelectorAll('[data-language-string]')
    .forEach((e) => (e.textContent = languageName));
};

changeLanguage();
languageSelector.addEventListener('change', changeLanguage);

const tabsRoot = document.getElementById('ai-tabs') as HTMLElement;
const tabs = Array.from(
  tabsRoot.querySelectorAll<HTMLButtonElement>('[data-ai-tab]')
);
const panels = Array.from(
  tabsRoot.querySelectorAll<HTMLElement>('[data-ai-panel]')
);

const selectTab = (name: string, focus = false) => {
  tabs.forEach((tab) => {
    const isSelected = tab.dataset.aiTab === name;
    tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    tab.tabIndex = isSelected ? 0 : -1;
    if (isSelected && focus) {
      tab.focus();
    }
  });

  panels.forEach((panel) => {
    panel.hidden = panel.dataset.aiPanel !== name;
  });
};

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab.dataset.aiTab ?? ''));

  tab.addEventListener('keydown', (e) => {
    const offset =
      e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : undefined;
    if (offset === undefined) return;
    e.preventDefault();
    const next = tabs[(index + offset + tabs.length) % tabs.length];
    selectTab(next.dataset.aiTab ?? '', true);
  });
});

const requestedTab = (queryParams.get('ai') ?? '').toLowerCase();
selectTab(
  tabs.some((tab) => tab.dataset.aiTab === requestedTab)
    ? requestedTab
    : 'chatgpt'
);

// The example chat is only a picture. When someone tries to use it, explain
// that the prompt has to be added to their own AI assistant first.
const exampleChat = document.querySelector('.ai-example') as HTMLElement;
const chatNotice = exampleChat.querySelector(
  '[data-chat-notice]'
) as HTMLElement;
const chatComposer = exampleChat.querySelector(
  '[data-chat-composer]'
) as HTMLButtonElement;

const showChatNotice = () => {
  // Selecting text in the example is not an attempt to chat.
  if (!(window.getSelection()?.isCollapsed ?? true)) return;
  chatNotice.hidden = false;
  exampleChat.classList.add('is-interactive-notice');
};

exampleChat.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('[data-chat-notice]')) return;
  showChatNotice();
});

// Typing into the fake input box.
chatComposer.addEventListener('keydown', (e) => {
  if (e.key.length === 1 || e.key === 'Enter') {
    e.preventDefault();
    showChatNotice();
  }
});

chatNotice
  .querySelector('[data-chat-notice-link]')
  ?.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('setup')?.scrollIntoView({ behavior: 'smooth' });
  });
