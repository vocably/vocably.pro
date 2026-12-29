import { FC, PropsWithChildren, useEffect } from 'react';
import {
  DimensionValue,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { Text } from 'react-native-paper';
import Animated, {
  Easing,
  SharedValue,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAppTheme } from '../ThemeProvider';
import { CustomSurface } from '../ui/CustomSurface';

// Building blocks of the animated illustrations on the tip screens

const styles = StyleSheet.create({
  itemText: {
    flex: 1,
    fontSize: 18,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});

const DEFAULT_LOOP_DURATION = 4200;
export const MENU_BUTTON_SIZE = 52;
export const FINGER_SIZE = 34;

// 0 before `start`, 1 after `end`, smoothly eased in between
export const phase = (t: number, start: number, end: number) => {
  'worklet';
  const x = Math.min(Math.max((t - start) / (end - start), 0), 1);
  return x * x * (3 - 2 * x);
};

// A 0..1 value that loops forever. With reduced motion it stays at
// `staticValue`, a frame that still explains the gesture.
export const useLoop = (
  staticValue: number,
  duration = DEFAULT_LOOP_DURATION
): SharedValue<number> => {
  const reducedMotion = useReducedMotion();
  const progress = useSharedValue(reducedMotion ? staticValue : 0);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }
    progress.value = withRepeat(
      withTiming(1, { duration, easing: Easing.linear }),
      -1,
      false
    );
  }, [reducedMotion, progress, duration]);

  return progress;
};

// Grey placeholder for a line of text in the illustrations
export const Bar: FC<{
  width?: DimensionValue;
  height?: number;
  color?: string;
}> = ({ width, height = 8, color }) => {
  const theme = useAppTheme();
  return (
    <View
      style={{
        height,
        width,
        borderRadius: height / 2,
        backgroundColor: color ?? theme.colors.inputBg,
      }}
    />
  );
};

export const Finger: FC<{ style: any }> = ({ style }) => {
  const theme = useAppTheme();
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          width: FINGER_SIZE,
          height: FINGER_SIZE,
          borderRadius: FINGER_SIZE / 2,
          backgroundColor: theme.dark
            ? 'rgba(255, 255, 255, 0.35)'
            : 'rgba(0, 0, 0, 0.18)',
          borderWidth: 2,
          borderColor: theme.dark
            ? 'rgba(255, 255, 255, 0.7)'
            : 'rgba(255, 255, 255, 0.9)',
        },
        style,
      ]}
    />
  );
};

export const Illustration: FC<PropsWithChildren> = ({ children }) => (
  <CustomSurface style={{ padding: 12, overflow: 'hidden' }}>
    {children}
  </CustomSurface>
);

export const MockListRow: FC<{ dimmed?: boolean }> = ({ dimmed }) => {
  const theme = useAppTheme();
  return (
    <View style={{ gap: 8, paddingVertical: 12, opacity: dimmed ? 0.5 : 1 }}>
      <View style={styles.row}>
        <Icon name="play-circle" size={18} color={theme.colors.onSurface} />
        <Bar width="35%" height={12} color={theme.colors.onSurface} />
      </View>
      <Bar width="70%" color={`rgba(${theme.colors.primaryRgb}, 0.5)`} />
      <Bar width="50%" />
    </View>
  );
};

// A button revealed by swiping a row
export const SwipeMenuButton: FC<{
  icon: string;
  color: string;
  iconStyle?: any;
}> = ({ icon, color, iconStyle }) => {
  const theme = useAppTheme();
  return (
    <View
      style={{
        width: MENU_BUTTON_SIZE,
        backgroundColor: color,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Animated.View style={iconStyle}>
        <Icon name={icon} size={22} color={theme.colors.onPrimary} />
      </Animated.View>
    </View>
  );
};

// A line of text with an icon in place of the bullet
export const IconItem: FC<
  PropsWithChildren<{ icon: string; style?: StyleProp<ViewStyle> }>
> = ({ icon, style, children }) => {
  const theme = useAppTheme();
  return (
    <View style={[{ flexDirection: 'row', gap: 10 }, style]}>
      <Icon
        name={icon}
        size={22}
        color={theme.colors.primary}
        style={{ marginTop: 2 }}
      />
      <Text style={styles.itemText}>{children}</Text>
    </View>
  );
};
