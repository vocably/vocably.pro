import React, { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleProp, View, ViewStyle } from 'react-native';
import { Text } from 'react-native-paper';
import { isolate } from './isolate';
import { useAppTheme } from './ThemeProvider';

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
        <Pressable
          key={word}
          testID={`related-word-${word}`}
          style={({ pressed }) => ({
            opacity: pressed && onLookUp ? 0.6 : 1.0,
            borderRadius: 4,
            paddingHorizontal: 7,
            paddingVertical: 2,
            backgroundColor: theme.colors.inputBg,
          })}
          onPress={onPress}
          onLongPress={onLookUp ? () => onLookUp(word) : undefined}
        >
          <Text style={{ fontSize, lineHeight }}>{isolate(word)}</Text>
        </Pressable>
      ))}
    </View>
  );
};
