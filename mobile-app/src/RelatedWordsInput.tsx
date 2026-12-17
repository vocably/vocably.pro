import React, { forwardRef, useImperativeHandle, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { FormText } from './ui/FormText';
import { RelatedWordChip } from './RelatedWords';

// Like the app's chip input (packages/app card-form), a comma or Enter
// turns the typed text into a word.
const separator = /[,\n]/;

/**
 * Adds the words of `text` that aren't in `words` yet.
 */
export const addRelatedWords = (words: string[], text: string): string[] => {
  const result = [...words];
  for (const word of text.split(separator).map((w) => w.trim())) {
    if (word && !result.includes(word)) {
      result.push(word);
    }
  }
  return result;
};

export type RelatedWordsInputRef = {
  // Adds the text that is still being typed and returns all the words.
  commit: () => string[];
};

type Props = {
  words: string[];
  onChange: (words: string[]) => void;
};

export const RelatedWordsInput = forwardRef<RelatedWordsInputRef, Props>(
  ({ words, onChange }, ref) => {
    const { t } = useTranslation();
    const [draft, setDraft] = useState('');

    const commit = (text: string = draft): string[] => {
      setDraft('');
      const newWords = addRelatedWords(words, text);
      if (newWords.length !== words.length) {
        onChange(newWords);
      }
      return newWords;
    };

    useImperativeHandle(ref, () => ({ commit: () => commit() }));

    const onChangeText = (text: string) => {
      const lastSeparator = Math.max(
        text.lastIndexOf(','),
        text.lastIndexOf('\n')
      );
      if (lastSeparator === -1) {
        setDraft(text);
        return;
      }
      commit(text.slice(0, lastSeparator));
      setDraft(text.slice(lastSeparator + 1));
    };

    return (
      <View style={{ gap: 8 }}>
        <FormText
          testID="card-form-related-words"
          label={t('cardForm.relatedWords')}
          value={draft}
          onChangeText={onChangeText}
          onSubmitEditing={() => commit()}
          onBlur={() => commit()}
          submitBehavior="submit"
          returnKeyType="done"
          autoCapitalize="none"
        />
        {words.length > 0 && (
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 8,
              paddingHorizontal: 4,
            }}
          >
            {words.map((word) => (
              <RelatedWordChip
                key={word}
                word={word}
                fontSize={16}
                removeTestID={`card-form-related-word-remove-${word}`}
                onRemove={() => onChange(words.filter((w) => w !== word))}
              />
            ))}
          </View>
        )}
      </View>
    );
  }
);
