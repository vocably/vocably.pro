import { useNavigation } from '@react-navigation/native';
import { Card, CardItemData, TagItem } from '@vocably/model';
import React, { FC, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleProp, View, ViewStyle } from 'react-native';
import { ActivityIndicator, Portal, Text, useTheme } from 'react-native-paper';
import { Divider } from './ui/Divider';
import { Snackbar } from './ui/Snackbar';
import { Tag } from './ui/Tag';
import { CardDefinition } from './CardDefinition';
import { CardExample } from './CardExample';
import { CardListItemHeader } from './CardListItemHeader';
import { CardListItemHeaderRtl } from './CardListItemHeaderRtl';
import { isRtlLanguage } from './isRtlLanguage';
import { RelatedWords } from './RelatedWords';

type Props = {
  card: Card & Pick<CardItemData, 'extra'>;
  style?: StyleProp<ViewStyle>;
  showExamples?: boolean;
  savingTagsInProgress?: boolean;
  onTagsChange?: (tags: TagItem[]) => Promise<any>;
  allowCopy?: boolean;
  aiButton?: 'dimmed' | 'none';
  disabledModalLookup?: boolean;
  hideDefinitions?: boolean;
  showFrequency?: boolean;
  isSharedLookup?: boolean;
};

export const CardListItem: FC<Props> = ({
  card,
  style,
  showExamples = false,
  savingTagsInProgress = false,
  onTagsChange = () => null,
  allowCopy = false,
  aiButton = 'dimmed',
  disabledModalLookup = false,
  hideDefinitions = false,
  showFrequency = false,
  isSharedLookup = false,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const navigation = useNavigation();

  const onTagClose = (tagToRemove: TagItem) => () => {
    onTagsChange(card.tags.filter((t) => t.id !== tagToRemove.id));
  };

  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    !copied && setCopied(true);
  };

  return (
    <View style={style}>
      {isRtlLanguage(card.language) ? (
        <CardListItemHeaderRtl
          card={card}
          allowCopy={allowCopy}
          aiButton={aiButton}
          showFrequency={showFrequency}
          isSharedLookup={isSharedLookup}
          onCopy={onCopy}
        />
      ) : (
        <CardListItemHeader
          card={card}
          allowCopy={allowCopy}
          aiButton={aiButton}
          showFrequency={showFrequency}
          isSharedLookup={isSharedLookup}
          onCopy={onCopy}
        />
      )}
      {allowCopy && (
        <Portal>
          <Snackbar
            visible={copied}
            onDismiss={() => copied && setCopied(false)}
            duration={2000}
          >
            {t('exportDeck.copiedToClipboard')}
          </Snackbar>
        </Portal>
      )}
      <View style={{ marginTop: 7 }}>
        <CardDefinition
          card={card}
          lookUpDisabled={disabledModalLookup}
          hideDefinitions={hideDefinitions}
        />
      </View>
      <RelatedWords
        style={{ marginTop: 8 }}
        words={card.extra?.synonyms ?? []}
        onLookUp={
          disabledModalLookup
            ? undefined
            : (word) => {
                // @ts-ignore
                navigation.push('LookUpModal', {
                  text: word,
                  sourceLanguage: card.language,
                });
              }
        }
      />
      {showExamples && card.example && (
        <View style={{ marginTop: 7, gap: 5 }}>
          <Text style={{ fontWeight: 'bold' }}>{t('common.examples')}</Text>
          <CardExample
            example={card.example}
            language={card.language}
            lookUpDisabled={disabledModalLookup}
          />
        </View>
      )}
      {(card.tags.length > 0 || savingTagsInProgress) && (
        <View
          style={{
            marginTop: 12,
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 8,
            minHeight: 36,
          }}
        >
          {card.tags.map((tag) => (
            <Tag
              closeTestID={`card-tag-remove-${tag.data.title}`}
              key={tag.id}
              label={tag.data.title}
              onClose={onTagClose(tag)}
            />
          ))}
          {savingTagsInProgress && (
            <ActivityIndicator color={theme.colors.onBackground} />
          )}
        </View>
      )}
    </View>
  );
};

export const Separator: FC = () => <Divider style={{ zIndex: 1 }} />;
