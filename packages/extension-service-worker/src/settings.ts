import {
  defaultYouTubeSettings,
  ExtensionSettings,
} from '@vocably/extension-messages';
import { browserEnv } from './browserEnv';
import { detectLocale } from '@vocably/browser-i18n';
import { saveUserMetadata } from '@vocably/api';

const defaultSettings: ExtensionSettings = {
  showOnDoubleClick: false,
  showOnSelection: false,
  autoPlay: false,
  hideSelectionButton: false,
  autodetectLanguage: false,
  showOnHotKey: false,
  locale: detectLocale(),
  youTube: defaultYouTubeSettings,
};

export const getSettings = async (): Promise<ExtensionSettings> => {
  const { settings } = await browserEnv.storage.sync.get(['settings']);
  // The stored settings may be older than some of the options.
  return {
    ...defaultSettings,
    ...settings,
    youTube: { ...defaultSettings.youTube, ...settings?.youTube },
  };
};

export const setSettings = async (
  partialSettings: Partial<ExtensionSettings>
): Promise<ExtensionSettings> => {
  const settings = {
    ...(await getSettings()),
    ...partialSettings,
  };

  if (partialSettings.locale) {
    await saveUserMetadata({ interfaceLanguage: partialSettings.locale });
  }

  await browserEnv.storage.sync.set({
    settings: settings,
  });

  return settings;
};
