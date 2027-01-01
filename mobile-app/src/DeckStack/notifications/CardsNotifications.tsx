import { Slider } from '@miblanchard/react-native-slider';
import { trimLanguage } from '@vocably/sulna';
import { usePostHog } from 'posthog-react-native';
import { FC, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { RadioButton, Text, useTheme } from 'react-native-paper';
import {
  loadCardsNotificationsSettings,
  saveCardsNotificationsSettings,
} from '../../cardsNotifications/cardsNotificationsStorage';
import {
  cardsNotificationsFrequencies,
  CardsNotificationsSettings,
} from '../../cardsNotifications/planCardsNotifications';
import type { NotificationsPermission } from '../../pushNotifications';
import { CustomSurface } from '../../ui/CustomSurface';
import { ListSwitch } from '../../ui/ListSwitch';
import { useAsync } from '../../useAsync';

type Props = {
  language: string;
  permission: NotificationsPermission;
  // Resolves to true when the user has allowed the notifications.
  onRequestPermission: () => Promise<boolean>;
};

const formatHour = (hour: number) => `${hour}:00`;

export const CardsNotifications: FC<Props> = ({
  language,
  permission,
  onRequestPermission,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const posthog = usePostHog();
  const [settingsResult, mutateSettings] = useAsync(
    () => loadCardsNotificationsSettings(language),
    (settings: CardsNotificationsSettings) =>
      saveCardsNotificationsSettings(language, settings)
  );
  const [isSwitching, setIsSwitching] = useState(false);
  // The range is saved only when sliding completes.
  const [draftRange, setDraftRange] = useState<number[] | null>(null);

  if (settingsResult.status !== 'loaded') {
    return null;
  }

  const settings = settingsResult.value;
  const isOn = settings.enabled && permission === 'granted';
  const range = draftRange ?? [settings.startHour, settings.endHour];

  const onSwitch = async (enabled: boolean) => {
    if (isSwitching) {
      return;
    }

    setIsSwitching(true);
    try {
      if (enabled && permission !== 'granted') {
        if (!(await onRequestPermission())) {
          return;
        }
      }

      const result = await mutateSettings({ ...settings, enabled });
      if (result.success) {
        posthog.capture(
          enabled ? 'cardsNotificationsEnabled' : 'cardsNotificationsDisabled',
          { language }
        );
      }
    } finally {
      setIsSwitching(false);
    }
  };

  const updateSettings = async (
    changes: Partial<CardsNotificationsSettings>
  ) => {
    const newSettings = { ...settings, ...changes };
    const result = await mutateSettings(newSettings);
    if (result.success) {
      posthog.capture('cardsNotificationsSettingsChanged', {
        language,
        startHour: newSettings.startHour,
        endHour: newSettings.endHour,
        everyHours: newSettings.everyHours,
      });
    }
  };

  return (
    <View style={{ marginTop: 32 }}>
      <CustomSurface style={{ marginBottom: 8 }}>
        <ListSwitch
          testID="cards-notifications-switch"
          title={t('cardsNotifications.allow')}
          value={isOn}
          onChange={onSwitch}
          disabled={permission === 'denied' || isSwitching}
        />
      </CustomSurface>
      <View style={{ paddingHorizontal: 16, marginBottom: 32 }}>
        <Text>
          {t('cardsNotifications.description', {
            languageName: trimLanguage(t(`language.objective_${language}`)),
          })}
        </Text>
      </View>

      {isOn && (
        <>
          <CustomSurface
            style={{
              marginBottom: 32,
              gap: 16,
              paddingVertical: 16,
              paddingHorizontal: 28,
            }}
          >
            <Text
              testID="cards-notifications-range-label"
              style={{ fontSize: 16 }}
            >
              {t('cardsNotifications.range', {
                from: formatHour(range[0]),
                to: formatHour(range[1]),
              })}
            </Text>
            <View testID="cards-notifications-range">
              <Slider
                minimumValue={0}
                maximumValue={23}
                step={1}
                minimumTrackTintColor={theme.colors.primary}
                thumbTintColor={theme.colors.primary}
                value={range}
                onValueChange={setDraftRange}
                onSlidingComplete={async ([startHour, endHour]) => {
                  await updateSettings({ startHour, endHour });
                  setDraftRange(null);
                }}
              />
            </View>
          </CustomSurface>

          <CustomSurface style={{ marginBottom: 32, paddingVertical: 8 }}>
            {cardsNotificationsFrequencies.map((everyHours) => (
              <RadioButton.Item
                key={everyHours}
                testID={`cards-notifications-frequency-${everyHours}`}
                mode="android"
                value={everyHours.toString()}
                label={t(`cardsNotifications.every${everyHours}h`)}
                labelStyle={{ fontSize: 16 }}
                style={{ paddingHorizontal: 24 }}
                status={
                  settings.everyHours === everyHours ? 'checked' : 'unchecked'
                }
                onPress={() => updateSettings({ everyHours })}
              />
            ))}
          </CustomSurface>
        </>
      )}
    </View>
  );
};
