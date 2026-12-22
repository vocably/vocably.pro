import { useContext, useState } from 'react';
import {
  getPossibleTranslationLanguage,
  Preset,
  PresetState,
} from '../TranslationPreset/TranslationPresetContainer';
import { useTranslationPreset } from '../TranslationPreset/useTranslationPreset';
import { UserMetadataContext } from '../UserMetadataContainer';

/**
 * The translation preset of a look up screen. With a source language,
 * the screen gets its own preset: that source language, translated into
 * the language it is paired with. Changing it then affects only this screen,
 * not the preset of the Look up tab.
 */
export const useLookUpPreset = (sourceLanguage?: string): PresetState => {
  const presetState = useTranslationPreset();
  const { userMetadata } = useContext(UserMetadataContext);
  const [ownPreset, setOwnPreset] = useState<Preset>();

  if (!sourceLanguage || presetState.status !== 'known') {
    return presetState;
  }

  return {
    ...presetState,
    preset: ownPreset ?? {
      sourceLanguage,
      translationLanguage: getPossibleTranslationLanguage(
        sourceLanguage,
        presetState.languagePairs,
        userMetadata
      ),
      isReverse: false,
    },
    setPreset: async (preset) => setOwnPreset(preset),
  };
};
