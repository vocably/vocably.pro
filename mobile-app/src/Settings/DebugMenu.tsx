import { FC, useEffect, useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, IconButton, Text, useTheme } from 'react-native-paper';
import { clear, getAll } from '../asyncAppStorage';
import { loadTransformationsFromStorage } from '../languages/useLanguageTransformations';
import { CustomSurface } from '../ui/CustomSurface';
import {
  loadStudyStreakFromStorage,
  loadStudyStreakTransformations,
} from '../studyStreak/studyStreak';

type Props = {};

export const DebugMenu: FC<Props> = () => {
  const [transformations, setTransformations] = useState<any>(false);
  const [studyStreak, setStudyStreak] = useState<any>(false);
  const [studyStreakTransformations, setStudyStreakTransformations] =
    useState<any>(false);
  const { t } = useTranslation();

  const refresh = () => {
    loadTransformationsFromStorage().then(setTransformations);
    loadStudyStreakFromStorage().then(setStudyStreak);
    loadStudyStreakTransformations().then(setStudyStreakTransformations);
  };

  useEffect(() => {
    refresh();
  }, []);

  const theme = useTheme();

  const clearNonEssential = async () => {
    const keys = Object.keys(getAll()).filter(
      (key) => key !== 'auth' && !key.includes('posthog')
    );
    await clear(keys);
  };

  return (
    <CustomSurface
      style={{
        justifyContent: 'center',
        gap: 12,
        width: '100%',
        padding: 24,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
        <Text style={{ fontSize: 24 }}>{t('debug.menuTitle')}</Text>
        <IconButton
          testID="debug-refresh"
          size={24}
          icon={'reload'}
          onPress={() => refresh()}
        />
      </View>
      {transformations && (
        <>
          <Text style={{ fontSize: 18 }}>
            {t('debug.languageTransformations')}
          </Text>

          <Text selectable={true}>
            {JSON.stringify(transformations, null, 4)}
          </Text>
        </>
      )}
      {studyStreak && (
        <>
          <Text style={{ fontSize: 18 }}>{t('debug.studyStreak')}</Text>

          <Text selectable={true}>{JSON.stringify(studyStreak, null, 4)}</Text>
        </>
      )}
      {studyStreakTransformations && (
        <>
          <Text style={{ fontSize: 18 }}>
            {t('debug.studyStreakTransformations')}
          </Text>

          <Text selectable={true}>
            {JSON.stringify(studyStreakTransformations, null, 4)}
          </Text>
        </>
      )}
      <Button
        testID="debug-clear-storage"
        mode="outlined"
        textColor={theme.colors.error}
        style={{ borderColor: theme.colors.error }}
        onPress={() => clearNonEssential()}
      >
        {t('debug.clearStorage')}
      </Button>
    </CustomSurface>
  );
};
