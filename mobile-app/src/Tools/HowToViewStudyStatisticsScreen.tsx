import { useNavigation } from '@react-navigation/native';
import { FC, PropsWithChildren, useEffect } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import Animated, {
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppTheme } from '../ThemeProvider';
import { CustomScrollView } from '../ui/CustomScrollView';
import {
  Bar,
  Finger,
  FINGER_SIZE,
  IconItem,
  Illustration,
  MockListRow,
  phase,
  useLoop,
} from './illustrations';

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
  },
  headerButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const Separator: FC = () => {
  const theme = useAppTheme();
  return <View style={{ height: 1, backgroundColor: theme.colors.inputBg }} />;
};

// The "Study" button that makes the "My cards" screen recognizable
const MockStudyButton: FC = () => {
  const theme = useAppTheme();
  const { t } = useTranslation();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        height: 36,
        marginBottom: 12,
        borderRadius: 10,
        backgroundColor: theme.colors.primary,
      }}
    >
      <Icon name="school-outline" size={18} color={theme.colors.onPrimary} />
      <Text
        numberOfLines={1}
        maxFontSizeMultiplier={1}
        style={{ fontSize: 16, color: theme.colors.onPrimary }}
      >
        {t('dashboard.study')}
      </Text>
    </View>
  );
};

// A section header of the study plan, as on the "My cards" screen
const MockSection: FC<{ title: string; count: number; expanded?: boolean }> = ({
  title,
  count,
  expanded,
}) => {
  const theme = useAppTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        height: 37,
      }}
    >
      <Text
        numberOfLines={1}
        maxFontSizeMultiplier={1}
        style={{ flexShrink: 1, fontSize: 16, color: theme.colors.secondary }}
      >
        {title}
      </Text>
      <View
        style={{
          borderRadius: 10,
          minWidth: 26,
          paddingHorizontal: 6,
          alignItems: 'center',
          backgroundColor: theme.colors.secondary,
        }}
      >
        <Text
          maxFontSizeMultiplier={1}
          style={{ fontSize: 12, color: theme.colors.onSecondary }}
        >
          {count}
        </Text>
      </View>
      <Icon
        name={expanded ? 'chevron-down' : 'chevron-right'}
        size={20}
        color={theme.colors.onSurface}
      />
    </View>
  );
};

// A row of the plain list. The rows appear one after another, top to bottom.
const AppearingRow: FC<
  PropsWithChildren<{ progress: SharedValue<number>; index: number }>
> = ({ progress, index, children }) => {
  const style = useAnimatedStyle(() => {
    const t = progress.value;
    const start = 0.36 + index * 0.04;
    const appear = phase(t, start, start + 0.08);
    return {
      opacity: appear - phase(t, 0.9, 0.95),
      transform: [{ translateY: 24 * (1 - appear) }],
    };
  });

  return <Animated.View style={style}>{children}</Animated.View>;
};

// The statistics button gets tapped and the study plan turns into a plain
// list of cards
const ListModeIllustration: FC = () => {
  const theme = useAppTheme();
  const { t } = useTranslation();
  const progress = useLoop(0.54, 6000);

  const fingerStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const move = phase(t, 0.1, 0.25);
    const press = phase(t, 0.26, 0.3) - phase(t, 0.3, 0.35);
    return {
      opacity: phase(t, 0.06, 0.12) - phase(t, 0.56, 0.62),
      transform: [
        { translateX: 80 * (1 - move) },
        { translateY: 100 * (1 - move) },
        { scale: 1 - 0.2 * press },
      ],
    };
  });

  const rippleStyle = useAnimatedStyle(() => {
    const grow = phase(progress.value, 0.3, 0.44);
    return {
      opacity: grow > 0 ? 0.5 * (1 - grow) : 0,
      transform: [{ scale: 1 + 1.2 * grow }],
    };
  });

  // The button is filled in the plan mode and outlined in the list mode
  const planIconStyle = useAnimatedStyle(() => {
    const t = progress.value;
    return { opacity: 1 - phase(t, 0.3, 0.33) + phase(t, 0.94, 0.99) };
  });

  const listIconStyle = useAnimatedStyle(() => {
    const t = progress.value;
    return { opacity: phase(t, 0.3, 0.33) - phase(t, 0.94, 0.99) };
  });

  const planStyle = useAnimatedStyle(() => {
    const t = progress.value;
    return { opacity: 1 - phase(t, 0.31, 0.37) + phase(t, 0.94, 0.99) };
  });

  return (
    <Illustration>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 4,
          marginBottom: 8,
          // Keeps the finger above the list
          zIndex: 1,
        }}
      >
        <Icon name="earth" size={24} color={theme.colors.onSurface} />
        <Bar width={28} height={12} color={theme.colors.onSurface} />
        <View style={[styles.headerButton, { marginLeft: 8 }]}>
          <Animated.View
            style={[
              {
                ...StyleSheet.absoluteFill,
                borderRadius: 18,
                borderWidth: 2,
                borderColor: theme.colors.primary,
              },
              rippleStyle,
            ]}
          />
          <Animated.View style={planIconStyle}>
            <Icon name="chart-box" size={24} color={theme.colors.onSurface} />
          </Animated.View>
          <Animated.View
            style={[
              {
                ...StyleSheet.absoluteFill,
                alignItems: 'center',
                justifyContent: 'center',
              },
              listIconStyle,
            ]}
          >
            <Icon
              name="chart-box-outline"
              size={24}
              color={theme.colors.onSurface}
            />
          </Animated.View>
          <Finger
            style={[
              { left: (36 - FINGER_SIZE) / 2, top: (36 - FINGER_SIZE) / 2 },
              fingerStyle,
            ]}
          />
        </View>
        <View style={{ flex: 1 }} />
        <View style={styles.headerButton}>
          <Icon name="pencil" size={22} color={theme.colors.onSurface} />
        </View>
        <View style={styles.headerButton}>
          <Icon name="magnify" size={24} color={theme.colors.onSurface} />
        </View>
      </View>
      <MockStudyButton />
      <Separator />
      <View>
        <AppearingRow progress={progress} index={0}>
          <MockListRow />
          <Separator />
        </AppearingRow>
        <AppearingRow progress={progress} index={1}>
          <MockListRow />
          <Separator />
        </AppearingRow>
        <AppearingRow progress={progress} index={2}>
          <MockListRow />
        </AppearingRow>
        <Animated.View style={[StyleSheet.absoluteFill, planStyle]}>
          <MockSection
            title={t('dashboard.section.today')}
            count={1}
            expanded
          />
          <MockListRow />
          <MockSection title={t('dashboard.section.expired')} count={4} />
          <MockSection title={t('dashboard.section.notStarted')} count={7} />
          <MockSection title={t('dashboard.section.future')} count={12} />
        </Animated.View>
      </View>
    </Illustration>
  );
};

type Props = {};

export const HowToViewStudyStatisticsScreen: FC<Props> = () => {
  const theme = useAppTheme();
  const { t } = useTranslation();
  const navigation = useNavigation<any>();

  useEffect(() => {
    navigation.setOptions({ title: t('tips.howToViewStudyStatistics.title') });
  }, [navigation, t]);

  const statisticsIcon = <Icon name="chart-box" size={18} />;
  const myCards = (
    <Text
      testID="study-statistics-my-cards-link"
      style={{ color: theme.colors.primary }}
      onPress={() => navigation.navigate('DeckScreen')}
    />
  );
  const studySettings = (
    <Text
      testID="study-statistics-study-settings-link"
      style={{ color: theme.colors.primary }}
      onPress={() => navigation.navigate('Settings')}
    />
  );

  return (
    <CustomScrollView>
      <View style={{ gap: 16, paddingHorizontal: 16, paddingBottom: 32 }}>
        <Text style={styles.text}>
          <Trans
            i18nKey="tips.howToViewStudyStatistics.intro"
            components={{ myCards, statisticsIcon }}
          />
        </Text>
        <ListModeIllustration />
        <IconItem icon="chart-box-outline" style={{ marginTop: 8 }}>
          {t('tips.howToViewStudyStatistics.backToPlan')}
        </IconItem>
        <IconItem icon="shuffle-variant">
          <Trans
            i18nKey="tips.howToViewStudyStatistics.randomSelection"
            components={{ studySettings }}
          />
        </IconItem>
      </View>
    </CustomScrollView>
  );
};
