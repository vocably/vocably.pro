import { NavigationProp, useNavigation } from '@react-navigation/native';
import { FC, useContext, useEffect } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { DimensionValue, Linking, StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { AuthContext } from '../auth/AuthContainer';
import { useAppTheme } from '../ThemeProvider';
import { CustomScrollView } from '../ui/CustomScrollView';
import {
  Bar,
  Finger,
  IconItem,
  Illustration,
  MENU_BUTTON_SIZE,
  MockListRow,
  FINGER_SIZE,
  phase,
  SwipeMenuButton,
  useLoop,
} from './illustrations';

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
  },
});

// A card in the list slides left and reveals the edit menu
const SwipeIllustration: FC = () => {
  const theme = useAppTheme();
  const progress = useLoop(0.55);
  const menuWidth = MENU_BUTTON_SIZE * 2;

  const rowStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const open = phase(t, 0.12, 0.38) - phase(t, 0.8, 0.95);
    return { transform: [{ translateX: -menuWidth * open }] };
  });

  const fingerStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const press = phase(t, 0.02, 0.1);
    return {
      opacity: press - phase(t, 0.38, 0.46),
      transform: [{ scale: 1.3 - 0.3 * press }],
    };
  });

  const editStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const pulse = phase(t, 0.46, 0.54) - phase(t, 0.54, 0.64);
    return { transform: [{ scale: 1 + 0.25 * pulse }] };
  });

  return (
    <Illustration>
      <MockListRow dimmed />
      <View style={{ height: 1, backgroundColor: theme.colors.inputBg }} />
      {/* The swiped row spans the whole illustration, as in the real list */}
      <View style={{ marginHorizontal: -12 }}>
        <View
          style={{
            ...StyleSheet.absoluteFill,
            flexDirection: 'row',
            justifyContent: 'flex-end',
          }}
        >
          <SwipeMenuButton
            icon="pencil"
            color={theme.colors.primaryVariant}
            iconStyle={editStyle}
          />
          <SwipeMenuButton icon="tag-plus" color={theme.colors.primary} />
        </View>
        <Animated.View
          style={[
            {
              paddingHorizontal: 12,
              backgroundColor: theme.dark
                ? theme.colors.elevation.level1
                : theme.colors.surface,
            },
            rowStyle,
          ]}
        >
          <MockListRow />
          <Finger
            style={[
              {
                right: 28,
                top: '50%',
                marginTop: -FINGER_SIZE / 2,
              },
              fingerStyle,
            ]}
          />
        </Animated.View>
      </View>
      <View style={{ height: 1, backgroundColor: theme.colors.inputBg }} />
      <MockListRow dimmed />
    </Illustration>
  );
};

// The edit button in the study session header gets tapped and the edit
// form slides up
const StudySessionIllustration: FC = () => {
  const theme = useAppTheme();
  const progress = useLoop(0.33);
  const sheetHeight = 120;

  const fingerStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const move = phase(t, 0.08, 0.3);
    const press = phase(t, 0.3, 0.35) - phase(t, 0.35, 0.41);
    return {
      opacity: phase(t, 0.02, 0.1) - phase(t, 0.42, 0.5),
      transform: [
        { translateX: -70 * (1 - move) },
        { translateY: 90 * (1 - move) },
        { scale: 1 - 0.2 * press },
      ],
    };
  });

  const highlightStyle = useAnimatedStyle(() => {
    const t = progress.value;
    return {
      opacity: phase(t, 0.3, 0.35) - phase(t, 0.4, 0.5),
    };
  });

  const rippleStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const grow = phase(t, 0.35, 0.55);
    return {
      opacity: grow > 0 ? 0.5 * (1 - grow) : 0,
      transform: [{ scale: 1 + 1.2 * grow }],
    };
  });

  const sheetStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const open = phase(t, 0.46, 0.6) - phase(t, 0.84, 0.96);
    return {
      transform: [{ translateY: (sheetHeight + 20) * (1 - open) }],
    };
  });

  const dimStyle = useAnimatedStyle(() => {
    const t = progress.value;
    return { opacity: 0.4 * (phase(t, 0.46, 0.6) - phase(t, 0.84, 0.96)) };
  });

  const headerIcon = (icon: string) => (
    <View
      style={{
        width: 36,
        height: 36,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Icon name={icon} size={22} color={theme.colors.onSurface} />
    </View>
  );

  return (
    <Illustration>
      <View style={{ height: 230 }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: 4,
          }}
        >
          {headerIcon('creation')}
          <View>
            <Animated.View
              style={[
                {
                  ...StyleSheet.absoluteFill,
                  borderRadius: 18,
                  backgroundColor: `rgba(${theme.colors.primaryRgb}, 0.2)`,
                },
                highlightStyle,
              ]}
            />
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
            {headerIcon('pencil')}
            <Finger style={[{ left: 1, top: 1 }, fingerStyle]} />
          </View>
          {headerIcon('volume-high')}
        </View>

        <View
          style={{
            flex: 1,
            marginTop: 8,
            marginHorizontal: 12,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: theme.colors.inputBg,
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <Bar width="40%" height={14} color={theme.colors.onSurface} />
          <Bar width="55%" />
        </View>

        <Animated.View
          pointerEvents="none"
          style={[
            {
              ...StyleSheet.absoluteFill,
              margin: -12,
              backgroundColor: 'black',
            },
            dimStyle,
          ]}
        />

        <Animated.View
          style={[
            {
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: -13,
              height: sheetHeight,
              padding: 14,
              paddingTop: 8,
              gap: 10,
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
              backgroundColor: theme.colors.background,
              borderWidth: 1,
              borderColor: theme.colors.divider,
            },
            sheetStyle,
          ]}
        >
          <View
            style={{
              alignSelf: 'center',
              width: 36,
              height: 5,
              borderRadius: 3,
              backgroundColor: theme.colors.inputBgFocused,
            }}
          />
          {['45%', '75%'].map((width) => (
            <View
              key={width}
              style={{
                height: 30,
                borderRadius: 8,
                paddingHorizontal: 10,
                justifyContent: 'center',
                backgroundColor: theme.colors.inputBg,
              }}
            >
              <Bar
                width={width as DimensionValue}
                color={theme.colors.inputBgFocused}
              />
            </View>
          ))}
        </Animated.View>
      </View>
    </Illustration>
  );
};

type Props = {};

export const HowToEditCardsScreen: FC<Props> = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const theme = useAppTheme();
  const { status: authStatus } = useContext(AuthContext);

  useEffect(() => {
    navigation.setOptions({ title: t('tips.howToEditCards.title') });
  }, [navigation, t]);

  const bold = <Text style={{ fontWeight: 'bold' }} />;
  const editIcon = <Icon name={'pencil'} size={16} />;
  const link = (
    <Text
      testID="how-to-edit-cards-website-link"
      style={{ color: theme.colors.primary, textDecorationLine: 'underline' }}
      onPress={() => Linking.openURL('https://vocably.pro')}
    />
  );

  const onCreateAccount = () => {
    navigation.navigate('LoginModal', {
      form: 'signUp',
      // `goBack()` here would pop this screen off the Tools stack behind the
      // modal. Navigating focuses this screen, so the root stack closes the
      // modal above it.
      onLogin: (navigation: NavigationProp<any>) => {
        navigation.goBack();
      },
    });
  };

  return (
    <CustomScrollView>
      <View style={{ paddingHorizontal: 16, paddingBottom: 32 }}>
        <View style={{ display: 'flex', gap: 16 }}>
          <Text style={styles.text}>{t('tips.howToEditCards.intro')}</Text>
          <IconItem icon="card-multiple-outline">
            <Trans
              i18nKey="tips.howToEditCards.myCardsItem"
              components={{ bold }}
            />
          </IconItem>
          <SwipeIllustration />
          <IconItem icon="school-outline" style={{ marginTop: 8 }}>
            <Trans
              i18nKey="tips.howToEditCards.studySessionItem"
              components={{ bold, editIcon }}
            />
          </IconItem>
          <StudySessionIllustration />
          <IconItem icon="web" style={{ marginTop: 8 }}>
            <Trans
              i18nKey="tips.howToEditCards.browserItem"
              components={{ bold, link }}
            />
          </IconItem>
          {authStatus !== 'logged-in' && (
            <Button
              testID="how-to-edit-cards-create-account"
              mode="contained"
              icon="account-plus-outline"
              onPress={onCreateAccount}
            >
              {t('settings.createAccount')}
            </Button>
          )}
        </View>
      </View>
    </CustomScrollView>
  );
};
