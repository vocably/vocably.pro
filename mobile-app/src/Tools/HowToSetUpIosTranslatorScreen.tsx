import { useNavigation } from '@react-navigation/native';
import { usePostHog } from 'posthog-react-native';
import { FC, useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Linking, View } from 'react-native';
import { CustomScrollView } from '../ui/CustomScrollView';
import { IosTranslatorInstructions } from './IosTranslatorInstructions';

// UIApplication.openDefaultApplicationsSettingsURLString (iOS 18.3+)
const DEFAULT_APPS_SETTINGS_URL = 'app-settings:default-applications';

const openDefaultAppsSettings = async () => {
  try {
    await Linking.openURL(DEFAULT_APPS_SETTINGS_URL);
  } catch {
    await Linking.openSettings();
  }
};

type Props = {};

export const HowToSetUpIosTranslatorScreen: FC<Props> = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const posthog = usePostHog();

  useLayoutEffect(() => {
    navigation.setOptions({ title: t('tips.iosTranslator.title') });
  }, [navigation, t]);

  return (
    <CustomScrollView>
      <View style={{ paddingHorizontal: 16 }}>
        <IosTranslatorInstructions
          onOpenSettings={() => {
            posthog.capture('ios-translator-setup-clicked');
            openDefaultAppsSettings();
          }}
        />
      </View>
    </CustomScrollView>
  );
};
