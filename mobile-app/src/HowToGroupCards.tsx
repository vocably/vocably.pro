import { FC } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import Animated, {
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppTheme } from './ThemeProvider';
import {
  Bar,
  Finger,
  FINGER_SIZE,
  IconItem,
  Illustration,
  MENU_BUTTON_SIZE,
  MockListRow,
  phase,
  SwipeMenuButton,
  useLoop,
} from './Tools/illustrations';

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
  },
});

const ILLUSTRATION_PADDING = 12;
const CARD_BUTTON_SIZE = 40;

const Separator: FC = () => {
  const theme = useAppTheme();
  return <View style={{ height: 1, backgroundColor: theme.colors.inputBg }} />;
};

// The opaque color of the illustration surface, for rows that slide over
// their menu buttons
const useRowBackground = () => {
  const theme = useAppTheme();
  return theme.dark ? theme.colors.elevation.level1 : theme.colors.surface;
};

// The first line of the tag menu, "Add new tag"
const MockAddTagRow: FC = () => {
  const theme = useAppTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        padding: 10,
      }}
    >
      <Icon name="tag-plus" size={18} color={theme.colors.onSurface} />
      <Bar width="50%" color={theme.colors.onSurface} />
    </View>
  );
};

const MockTagRow: FC<{ width: number; paddingVertical?: number }> = ({
  width,
  paddingVertical = 8,
}) => {
  const theme = useAppTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        paddingVertical,
      }}
    >
      <Bar
        width={width}
        height={10}
        color={`rgba(${theme.colors.primaryRgb}, 0.5)`}
      />
      <Icon
        name="checkbox-blank-outline"
        size={18}
        color={theme.colors.onSurface}
      />
    </View>
  );
};

// The tag menu that pops up when a tag button is pressed. It is visible
// between `openAt` and `closeAt` of the loop.
const TagMenuPopup: FC<{
  progress: SharedValue<number>;
  openAt: number;
  closeAt: number;
}> = ({ progress, openAt, closeAt }) => {
  const theme = useAppTheme();

  const popupStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const open =
      phase(t, openAt, openAt + 0.07) - phase(t, closeAt, closeAt + 0.06);
    return { opacity: open, transform: [{ scale: 0.8 + 0.2 * open }] };
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          right: ILLUSTRATION_PADDING,
          bottom: ILLUSTRATION_PADDING,
          width: 170,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: theme.colors.inputBgFocused,
          backgroundColor: theme.colors.elevation.level2,
          boxShadow: '0px 4px 16px rgba(0, 0, 0, 0.2)',
          transformOrigin: 'top right',
        },
        popupStyle,
      ]}
    >
      <MockAddTagRow />
      <Separator />
      <MockTagRow width={70} />
      <Separator />
      <MockTagRow width={50} />
    </Animated.View>
  );
};

// A card in the list slides left, its tag button gets tapped and the tag
// menu opens
const SwipeCardIllustration: FC = () => {
  const theme = useAppTheme();
  const rowBackground = useRowBackground();
  const progress = useLoop(0.48, 5600);
  const menuWidth = MENU_BUTTON_SIZE * 2;

  const rowStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const open = phase(t, 0.09, 0.27) - phase(t, 0.89, 0.98);
    return { transform: [{ translateX: -menuWidth * open }] };
  });

  const swipeFingerStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const press = phase(t, 0.02, 0.08);
    return {
      opacity: press - phase(t, 0.27, 0.33),
      transform: [{ scale: 1.3 - 0.3 * press }],
    };
  });

  const tapFingerStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const move = phase(t, 0.34, 0.44);
    const press = phase(t, 0.45, 0.48) - phase(t, 0.48, 0.52);
    return {
      opacity: phase(t, 0.34, 0.39) - phase(t, 0.53, 0.58),
      transform: [{ translateY: 50 * (1 - move) }, { scale: 1 - 0.2 * press }],
    };
  });

  const tagIconStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const press = phase(t, 0.45, 0.48) - phase(t, 0.48, 0.54);
    return { transform: [{ scale: 1 + 0.25 * press }] };
  });

  return (
    <Illustration>
      <MockListRow dimmed />
      <Separator />
      {/* The swiped row spans the whole illustration, as in the real list */}
      <View style={{ marginHorizontal: -ILLUSTRATION_PADDING, zIndex: 1 }}>
        <View
          style={{
            ...StyleSheet.absoluteFill,
            flexDirection: 'row',
            justifyContent: 'flex-end',
          }}
        >
          <SwipeMenuButton icon="pencil" color={theme.colors.primaryVariant} />
          <SwipeMenuButton
            icon="tag-plus"
            color={theme.colors.primary}
            iconStyle={tagIconStyle}
          />
        </View>
        <Animated.View
          style={[
            {
              paddingHorizontal: ILLUSTRATION_PADDING,
              backgroundColor: rowBackground,
            },
            rowStyle,
          ]}
        >
          <MockListRow />
          <Finger
            style={[
              { right: 28, top: '50%', marginTop: -FINGER_SIZE / 2 },
              swipeFingerStyle,
            ]}
          />
        </Animated.View>
        <Finger
          style={[
            {
              right: (MENU_BUTTON_SIZE - FINGER_SIZE) / 2,
              top: '50%',
              marginTop: -FINGER_SIZE / 2,
            },
            tapFingerStyle,
          ]}
        />
      </View>
      <Separator />
      <MockListRow dimmed />
      <View
        pointerEvents="none"
        style={{ ...StyleSheet.absoluteFill, zIndex: 2 }}
      >
        <TagMenuPopup progress={progress} openAt={0.52} closeAt={0.82} />
      </View>
    </Illustration>
  );
};

// A look up result gets added, its tag button appears and gets tapped
const AddedCardIllustration: FC = () => {
  const theme = useAppTheme();
  const progress = useLoop(0.5, 5600);

  const fingerStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const appear = phase(t, 0.03, 0.1);
    const move = phase(t, 0.33, 0.43);
    const press =
      phase(t, 0.12, 0.15) -
      phase(t, 0.15, 0.19) +
      phase(t, 0.47, 0.5) -
      phase(t, 0.5, 0.54);
    return {
      opacity: appear - phase(t, 0.55, 0.6),
      transform: [
        { translateX: -50 * (1 - appear) },
        { translateY: CARD_BUTTON_SIZE * move },
        { scale: 1 - 0.2 * press },
      ],
    };
  });

  const addIconStyle = useAnimatedStyle(() => {
    const t = progress.value;
    return { opacity: 1 - phase(t, 0.16, 0.2) + phase(t, 0.93, 0.98) };
  });

  const addedIconStyle = useAnimatedStyle(() => {
    const t = progress.value;
    return { opacity: phase(t, 0.16, 0.2) - phase(t, 0.93, 0.98) };
  });

  const tagButtonStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const visible = phase(t, 0.2, 0.27) - phase(t, 0.93, 0.98);
    const press = phase(t, 0.47, 0.5) - phase(t, 0.5, 0.56);
    return {
      opacity: visible,
      transform: [{ scale: 0.6 + 0.4 * visible + 0.25 * press }],
    };
  });

  const cardButton = (icon: string, style: any, position?: any) => (
    <Animated.View
      style={[
        {
          width: CARD_BUTTON_SIZE,
          height: CARD_BUTTON_SIZE,
          alignItems: 'center',
          justifyContent: 'center',
        },
        position,
        style,
      ]}
    >
      <Icon name={icon} size={24} color={theme.colors.primary} />
    </Animated.View>
  );

  return (
    <Illustration>
      <View style={{ flexDirection: 'row', height: 180 }}>
        <View style={{ flex: 1, gap: 12, paddingTop: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Icon name="play-circle" size={18} color={theme.colors.onSurface} />
            <Bar width="45%" height={12} color={theme.colors.onSurface} />
          </View>
          <Bar width="75%" color={`rgba(${theme.colors.primaryRgb}, 0.5)`} />
          <Bar width="60%" color={`rgba(${theme.colors.primaryRgb}, 0.5)`} />
          <Bar width="90%" />
          <Bar width="80%" />
          <Bar width="85%" />
          <Bar width="55%" />
        </View>
        <View style={{ width: CARD_BUTTON_SIZE }}>
          {cardButton('plus-circle-outline', addIconStyle)}
          {cardButton('bookmark-check', addedIconStyle, {
            position: 'absolute',
            top: 0,
          })}
          {cardButton('tag-plus', tagButtonStyle)}
          <Finger
            style={[
              {
                left: (CARD_BUTTON_SIZE - FINGER_SIZE) / 2,
                top: (CARD_BUTTON_SIZE - FINGER_SIZE) / 2,
              },
              fingerStyle,
            ]}
          />
        </View>
      </View>
      <TagMenuPopup progress={progress} openAt={0.54} closeAt={0.85} />
    </Illustration>
  );
};

// A tag in the menu that slides to the `direction` side between `start` and
// `start + 0.16` of the loop and reveals a button on the opposite side
const SwipeableTagRow: FC<{
  progress: SharedValue<number>;
  direction: 'left' | 'right';
  start: number;
  width: number;
  icon: string;
  color: string;
}> = ({ progress, direction, start, width, icon, color }) => {
  const rowBackground = useRowBackground();
  const isLeft = direction === 'left';
  const offset = isLeft ? -MENU_BUTTON_SIZE : MENU_BUTTON_SIZE;

  const rowStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const open = phase(t, start, start + 0.16) - phase(t, 0.88, 0.97);
    return { transform: [{ translateX: offset * open }] };
  });

  const fingerStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const press = phase(t, start - 0.07, start - 0.01);
    return {
      opacity: press - phase(t, start + 0.16, start + 0.22),
      transform: [{ scale: 1.3 - 0.3 * press }],
    };
  });

  const iconStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const pulse =
      phase(t, start + 0.2, start + 0.26) -
      phase(t, start + 0.26, start + 0.33);
    return { transform: [{ scale: 1 + 0.25 * pulse }] };
  });

  return (
    <View>
      <View
        style={{
          ...StyleSheet.absoluteFill,
          flexDirection: 'row',
          justifyContent: isLeft ? 'flex-end' : 'flex-start',
        }}
      >
        <SwipeMenuButton icon={icon} color={color} iconStyle={iconStyle} />
      </View>
      <Animated.View style={[{ backgroundColor: rowBackground }, rowStyle]}>
        <MockTagRow width={width} paddingVertical={16} />
        <Finger
          style={[
            {
              left: isLeft ? '65%' : '35%',
              marginLeft: -FINGER_SIZE / 2,
              top: '50%',
              marginTop: -FINGER_SIZE / 2,
            },
            fingerStyle,
          ]}
        />
      </Animated.View>
    </View>
  );
};

// One tag slides left to be edited, another one slides right to be deleted
const TagMenuIllustration: FC = () => {
  const theme = useAppTheme();
  const progress = useLoop(0.85, 5600);

  return (
    <Illustration>
      <View style={{ margin: -ILLUSTRATION_PADDING }}>
        <View style={{ paddingVertical: 4 }}>
          <MockAddTagRow />
        </View>
        <Separator />
        <SwipeableTagRow
          progress={progress}
          direction="left"
          start={0.09}
          width={110}
          icon="file-edit-outline"
          color={theme.colors.primary}
        />
        <Separator />
        <SwipeableTagRow
          progress={progress}
          direction="right"
          start={0.48}
          width={80}
          icon="delete-outline"
          color={theme.colors.error}
        />
        <Separator />
        <MockTagRow width={130} paddingVertical={16} />
      </View>
    </Illustration>
  );
};

type Props = {};

export const HowToGroupCards: FC<Props> = () => {
  const { t } = useTranslation();
  const tagPlusIcon = <Icon name={'tag-plus'} size={20} />;
  const tagIcon = <Icon name={'tag'} size={20} />;

  return (
    <View style={{ gap: 16 }}>
      <Text style={styles.text}>{t('howToGroupCards.intro')}</Text>
      <IconItem icon="card-multiple-outline">
        <Trans
          i18nKey="howToGroupCards.swipeLeft"
          components={{ tagPlusIcon }}
        />
      </IconItem>
      <SwipeCardIllustration />
      <IconItem icon="bookmark-check-outline" style={{ marginTop: 8 }}>
        <Trans
          i18nKey="howToGroupCards.tapOnNew"
          components={{ tagPlusIcon }}
        />
      </IconItem>
      <AddedCardIllustration />
      <IconItem icon="file-edit-outline" style={{ marginTop: 8 }}>
        {t('tagMenu.swipeLeftToEdit')}
      </IconItem>
      <IconItem icon="delete-outline">
        {t('tagMenu.swipeRightToDelete')}
      </IconItem>
      <TagMenuIllustration />
      <IconItem icon="school-outline" style={{ marginTop: 8 }}>
        <Trans i18nKey="howToGroupCards.studyByTag" components={{ tagIcon }} />
      </IconItem>
    </View>
  );
};
