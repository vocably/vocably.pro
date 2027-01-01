import { StudyStreak } from '@vocably/model';
import { dateToString } from '@vocably/sulna';
import { FC, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AppState, StyleProp, View, ViewStyle } from 'react-native';
import { Text } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  getStreakSummary,
  StreakSummary,
} from '../studyStreak/getStreakSummary';
import { useAppTheme } from '../ThemeProvider';
import { CustomSurface } from '../ui/CustomSurface';

type Props = {
  studyStreak: StudyStreak;
  style?: StyleProp<ViewStyle>;
};

const messageKeys = {
  'studied-today': {
    title: 'settings.streak.studiedToday',
    hint: 'settings.streak.studiedTodayHint',
  },
  pending: {
    title: 'settings.streak.notStudiedToday',
    hint: 'settings.streak.keepStreakHint',
  },
  none: {
    title: 'settings.streak.notStudiedToday',
    hint: 'settings.streak.startStreakHint',
  },
} as const satisfies Record<
  StreakSummary['status'],
  { title: string; hint: string }
>;

type StatProps = {
  testID: string;
  icon: string;
  iconColor: string;
  value: string;
  label: string;
};

const Stat: FC<StatProps> = ({ testID, icon, iconColor, value, label }) => {
  const theme = useAppTheme();

  return (
    <View
      accessible={true}
      accessibilityLabel={`${label}: ${value}`}
      style={{
        flex: 1,
        padding: 12,
        gap: 2,
        borderRadius: 12,
        backgroundColor: theme.colors.inputBg,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Icon name={icon} size={24} color={iconColor} />
        <Text
          testID={testID}
          numberOfLines={1}
          adjustsFontSizeToFit={true}
          style={{
            flexShrink: 1,
            fontSize: 20,
            lineHeight: 28,
            fontWeight: '700',
            color: theme.colors.secondary,
          }}
        >
          {value}
        </Text>
      </View>
      <Text style={{ fontSize: 14, lineHeight: 18 }}>{label}</Text>
    </View>
  );
};

export const StudyStreakCard: FC<Props> = ({ studyStreak, style }) => {
  const theme = useAppTheme();
  const { t } = useTranslation();
  const [today, setToday] = useState(() => dateToString(new Date()));

  // The screen stays mounted, so the day can change while the app is in the
  // background.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (appState) => {
      if (appState === 'active') {
        setToday(dateToString(new Date()));
      }
    });

    return () => subscription.remove();
  }, []);

  const { status, currentStreak, longestStreak } = getStreakSummary(
    studyStreak,
    today
  );
  const hasStudiedToday = status === 'studied-today';
  const { title, hint } = messageKeys[status];

  return (
    <CustomSurface style={[{ padding: 12, gap: 12 }, style]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: hasStudiedToday
              ? theme.colors.primary
              : 'transparent',
            borderWidth: hasStudiedToday ? 0 : 2,
            borderStyle: 'dashed',
            borderColor: theme.colors.tertiary,
          }}
        >
          <Icon
            name={hasStudiedToday ? 'check-bold' : 'school-outline'}
            size={24}
            color={
              hasStudiedToday ? theme.colors.onPrimary : theme.colors.onSurface
            }
          />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text
            testID="settings-streak-status"
            style={{
              fontSize: 16,
              lineHeight: 22,
              fontWeight: '600',
              color: theme.colors.secondary,
            }}
          >
            {t(title)}
          </Text>
          <Text
            testID="settings-streak-hint"
            style={{ fontSize: 14, lineHeight: 19 }}
          >
            {t(hint)}
          </Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Stat
          testID="settings-streak-current"
          icon="rocket-launch"
          iconColor={
            currentStreak > 0 ? theme.colors.primary : theme.colors.tertiary
          }
          value={t('settings.streak.days', { count: currentStreak })}
          label={t('settings.streak.current')}
        />
        <Stat
          testID="settings-streak-longest"
          icon="trophy-outline"
          iconColor={
            longestStreak > 0 ? theme.colors.primary : theme.colors.tertiary
          }
          value={t('settings.streak.days', { count: longestStreak })}
          label={t('settings.streak.longest')}
        />
      </View>
    </CustomSurface>
  );
};
