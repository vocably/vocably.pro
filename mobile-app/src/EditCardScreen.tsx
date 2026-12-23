import { SHOW_SRS_STATS } from '@env';
import { NavigationProp, Route } from '@react-navigation/native';
import { CardItem, TagItem } from '@vocably/model';
import { createSrsItem } from '@vocably/srs';
import React, {
  FC,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, View } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';
import { Tag } from './ui/Tag';
import { CardForm } from './CardForm';
import { RelatedWordsInputRef } from './RelatedWordsInput';
import { useLanguageDeck } from './languageDeck/useLanguageDeck';
import { Loader } from './loaders/Loader';
import { formatReviewDate, rescheduleItem } from './reviewSchedule';
import { ReviewScheduleCard } from './ReviewScheduleCard';
import { TagsSelector } from './TagsSelector';
import { CustomScrollView } from './ui/CustomScrollView';
import { CustomSurface } from './ui/CustomSurface';

export type EditCardParams = {
  card: CardItem;
};

type Props = {
  route: Route<string, any>;
  navigation: NavigationProp<any>;
};

export const EditCardScreen: FC<Props> = ({ route, navigation }) => {
  const { card } = route.params as EditCardParams;

  const deck = useLanguageDeck({
    language: card.data.language,
    autoReload: false,
  });

  const [cardData, setCardData] = useState({ ...card.data });
  const [isUpdating, setIsUpdating] = useState(false);
  const [savingTags, setSavingTags] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isResettingStudyProgress, setResettingStudyProgress] = useState(false);
  const [reschedulingDays, setReschedulingDays] = useState<number | null>(null);
  const theme = useTheme();
  const { t, i18n } = useTranslation();
  const relatedWordsRef = useRef<RelatedWordsInputRef>(null);

  useEffect(() => {
    setCardData({ ...card.data });
  }, [card]);

  const onUpdate = useCallback(async () => {
    setIsUpdating(true);
    // The related word that is still being typed is saved too
    const synonyms =
      relatedWordsRef.current?.commit() ?? cardData.extra?.synonyms ?? [];
    const updateResult = await deck.update(card.id, {
      ...cardData,
      // The store merges `extra` field by field: emptied synonyms are sent
      // as `undefined` to clear them, and the other extras are kept.
      // Mirrors packages/app edit-card.component.ts
      extra: {
        ...cardData.extra,
        synonyms: synonyms.length > 0 ? synonyms : undefined,
      },
    });
    if (updateResult.success === false) {
      Alert.alert(
        t('editCard.updateFailedTitle'),
        t('editCard.updateFailedMessage')
      );
    }
    navigation.goBack();
  }, [cardData, deck.update, card, t]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Button
          testID="edit-card-save"
          loading={isUpdating}
          disabled={isUpdating}
          onPress={onUpdate}
          style={{ marginRight: 8 }}
          textColor={theme.colors.primary}
          buttonColor={theme.colors.background}
        >
          {t('common.save')}
        </Button>
      ),
    });
  }, [navigation, isUpdating, onUpdate]);

  const onTagsChange = async (tags: TagItem[]) => {
    cardData.tags = tags;
    setSavingTags(true);
    const updateResult = await deck.update(card.id, cardData);
    setSavingTags(false);
    if (updateResult.success === false) {
      Alert.alert(
        t('editCard.updateFailedTitle'),
        t('editCard.updateFailedMessage')
      );
    }
  };

  const onDelete = async () => {
    Alert.alert(
      t('editCard.deletePrompt.title'),
      t('editCard.deletePrompt.message'),
      [
        {
          text: t('common.delete'),
          style: 'destructive',
          onPress: async () => {
            setIsDeleting(true);
            const deleteResult = await deck.remove(card.id);
            if (deleteResult.success === false) {
              setIsDeleting(false);
              Alert.alert(t('editCard.unableToDelete'));
              return;
            }
            navigation.goBack();
          },
        },
        { text: t('common.cancel'), onPress: () => {} },
      ],
      { cancelable: true }
    );
  };

  if (isDeleting) {
    return (
      <View style={{ flex: 1 }}>
        <Loader>{t('editCard.deletingCard')}</Loader>
      </View>
    );
  }

  const resetStudyProgress = () => {
    Alert.alert(
      t('editCard.resetPrompt.title'),
      t('editCard.resetPrompt.message'),
      [
        {
          text: t('editCard.resetPrompt.confirm'),
          style: 'destructive',
          onPress: async () => {
            setResettingStudyProgress(true);

            const srsItemValues = {
              lastStudied: undefined,
              state: undefined,
              ...createSrsItem(),
            };
            const updateResult = await deck.update(card.id, srsItemValues);

            setResettingStudyProgress(false);

            if (updateResult.success === false) {
              Alert.alert(t('editCard.unableToReset'));
              return;
            }

            setCardData((cardData) => ({
              ...cardData,
              ...srsItemValues,
            }));
          },
        },
        { text: t('common.cancel'), onPress: () => {} },
      ],
      { cancelable: true }
    );
  };

  const reschedule = (days: number) => {
    const { dueDate } = rescheduleItem(cardData, days);

    Alert.alert(
      t('editCard.reviewSchedule.prompt.title', { count: days }),
      t('editCard.reviewSchedule.prompt.message', {
        date: formatReviewDate(dueDate, i18n.language),
      }),
      [
        {
          text: t('editCard.reviewSchedule.prompt.confirm'),
          onPress: async () => {
            setReschedulingDays(days);
            const srsItemValues = rescheduleItem(cardData, days);
            const updateResult = await deck.update(card.id, srsItemValues);
            setReschedulingDays(null);

            if (updateResult.success === false) {
              Alert.alert(t('editCard.reviewSchedule.unableToReschedule'));
              return;
            }

            setCardData((cardData) => ({ ...cardData, ...srsItemValues }));
          },
        },
        { text: t('common.cancel'), style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  return (
    <CustomScrollView automaticallyAdjustKeyboardInsets={true}>
      <View style={{ gap: 16 }}>
        <ReviewScheduleCard
          item={cardData}
          reschedulingDays={reschedulingDays}
          isResetting={isResettingStudyProgress}
          onReschedule={reschedule}
          onReset={resetStudyProgress}
        />

        <View
          style={{
            alignItems: 'flex-start',
          }}
        >
          <TagsSelector
            value={cardData.tags}
            onChange={onTagsChange}
            deck={deck}
            renderAnchor={({ openMenu, disabled }) => (
              <Button
                testID="edit-card-tags"
                onPress={openMenu}
                disabled={disabled}
                icon={'tag'}
                loading={savingTags}
              >
                {t('editCard.addOrRemoveTags')}
              </Button>
            )}
          />
          {cardData.tags.length > 0 && (
            <View
              style={{
                marginTop: 8,
                display: 'flex',
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: 8,
                minHeight: 36,
              }}
            >
              {cardData.tags.map((tag) => (
                <Tag
                  closeTestID={`edit-card-tag-remove-${tag.data.title}`}
                  key={tag.id}
                  label={tag.data.title}
                  onClose={() =>
                    onTagsChange(cardData.tags.filter((t) => t.id !== tag.id))
                  }
                />
              ))}
            </View>
          )}
        </View>

        <CardForm
          relatedWordsRef={relatedWordsRef}
          card={cardData}
          onChange={(newCardData) => {
            setCardData({
              ...cardData,
              ...newCardData,
            });
          }}
        />

        <View style={{ flexDirection: 'row', marginTop: 24 }}>
          <Button
            testID="edit-card-delete"
            icon={'delete'}
            textColor={theme.colors.error}
            onPress={onDelete}
          >
            {t('common.delete')}
          </Button>
        </View>
        {SHOW_SRS_STATS === 'true' && (
          <CustomSurface
            style={{
              marginTop: 8,
              backgroundColor: theme.colors.elevation.level2,
              padding: 16,
            }}
            elevation={0}
          >
            <Text>{t('editCard.rawCardData')}</Text>

            <Text>
              {JSON.stringify(
                {
                  ...card,
                  createdIso: new Date(card.created).toISOString(),
                  updatedIso:
                    card.updated && new Date(card.updated).toISOString(),
                },
                null,
                4
              )}
            </Text>
          </CustomSurface>
        )}
      </View>
    </CustomScrollView>
  );
};
