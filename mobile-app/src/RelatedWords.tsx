import React, { FC } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Pressable,
  StyleProp,
  useWindowDimensions,
  View,
  ViewStyle,
} from 'react-native';
import { Text } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { isolate } from './isolate';
import { useAppTheme } from './ThemeProvider';

type ChipProps = {
  word: string;
  fontSize?: number;
  testID?: string;
  onPress?: () => unknown;
  onLongPress?: () => unknown;
  // Shows a delete button
  onRemove?: () => unknown;
  removeTestID?: string;
};

/**
 * A related word as a flat chip.
 */
export const RelatedWordChip: FC<ChipProps> = ({
  word,
  fontSize = 14,
  testID,
  onPress,
  onLongPress,
  onRemove,
  removeTestID,
}) => {
  const theme = useAppTheme();
  const { fontScale } = useWindowDimensions();
  const lineHeight = Math.round(fontSize * 1.4);

  return (
    <Pressable
      testID={testID}
      style={({ pressed }) => ({
        opacity: pressed && onLongPress ? 0.6 : 1.0,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
        borderRadius: 4,
        paddingLeft: 7,
        paddingRight: onRemove ? 3 : 7,
        paddingVertical: 2,
        backgroundColor: theme.colors.inputBg,
      })}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      <Text style={{ fontSize, lineHeight }}>{isolate(word)}</Text>
      {onRemove && (
        <Pressable
          testID={removeTestID}
          onPress={onRemove}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={word}
          style={({ pressed }) => ({
            borderRadius: 999,
            padding: 2,
            backgroundColor: pressed
              ? theme.colors.inputBgFocused
              : 'transparent',
          })}
        >
          <Icon
            name="close"
            size={fontSize * fontScale}
            color={theme.colors.onSurfaceVariant}
          />
        </Pressable>
      )}
    </Pressable>
  );
};

type Props = {
  words: string[];
  fontSize?: number;
  style?: StyleProp<ViewStyle>;
  onPress?: () => unknown;
  // Called on a long press of a word. Without it the words can't be looked up.
  onLookUp?: (word: string) => unknown;
};

/**
 * The card synonyms: a short label and the words as flat chips.
 * Mirrors packages/app/src/app/srs/related-words and the extension cards.
 */
export const RelatedWords: FC<Props> = ({
  words,
  fontSize = 14,
  style,
  onPress,
  onLookUp,
}) => {
  const { t } = useTranslation();
  const theme = useAppTheme();

  if (words.length === 0) {
    return null;
  }

  const lineHeight = Math.round(fontSize * 1.4);

  return (
    <View
      testID="related-words"
      style={[
        {
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 5,
        },
        style,
      ]}
    >
      <Text
        style={{
          fontSize,
          lineHeight,
          marginRight: 2,
          color: theme.colors.onSurfaceVariant,
        }}
      >
        {t('cardDefinition.relatedWords')}
      </Text>
      {words.map((word) => (
        <RelatedWordChip
          key={word}
          word={word}
          fontSize={fontSize}
          testID={`related-word-${word}`}
          onPress={onPress}
          onLongPress={onLookUp ? () => onLookUp(word) : undefined}
        />
      ))}
    </View>
  );
};
