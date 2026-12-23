import {
  NavigationProp,
  Route,
  useFocusEffect,
} from '@react-navigation/native';
import { CardItem, GoogleLanguage, SrsItem } from '@vocably/model';
import { craftTheStrategy, grade, slice, SrsScore } from '@vocably/srs';
import { setBadgeCountAsync } from 'expo-notifications';
import { cloneDeep, omit, shuffle } from 'lodash-es';
import { usePostHog } from 'posthog-react-native';
import React, {
  FC,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { Alert, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { IconButton, Text, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  getAutoPlayFromStorage,
  saveAutoPlayToStorage,
} from '../autoPlayState';
import { useSelectedDeck } from '../languageDeck/useSelectedDeck';
import { Loader } from '../loaders/Loader';
import {
  getMaximumCardsPerSession,
  getMaximumNewCardsPerDay,
  getPlayRandomExample,
  getRandomizerEnabled,
} from '../Settings/StudySettingsScreen';
import { isRescheduledForLater } from '../reviewSchedule';
import { ScreenLayout } from '../ui/ScreenLayout';
import { useAsync } from '../useAsync';
import { UserMetadataContext } from '../UserMetadataContainer';
import { useStudySteps } from '../useStudySteps';
import { Completed } from './Completed';
import { getPredefinedMultiChoiceOptions } from './getPredefinedMultiChoiceOptions';
import { Grade } from './Grade';
import { useCardsAnsweredToday } from './useCardsAnsweredToday';
import { useStreakHasBeenShown } from './useStreakHasBeenShown';
import { useTranslationLanguage } from './useTranslationLanguage';
import { usePremium } from '../usePremium';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import { usePresentPaywall } from '../usePresentPaywall';
import { usePlaySound } from '../PlaySoundContainer';

const srsFieldsObject: Record<keyof SrsItem, true> = {
  state: true,
  dueDate: true,
  eFactor: true,
  interval: true,
  firstStudied: true,
  lastStudied: true,
  repetition: true,
};

const srsFields = Object.keys(srsFieldsObject) as (keyof SrsItem)[];

export const PADDING_VERTICAL = 40;

type Props = FC<{
  route: Route<string, any>;
  navigation: NavigationProp<any>;
}>;

export const StudyScreen: Props = ({ route, navigation }) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const isPremium = usePremium();
  const { stop } = usePlaySound();

  const [autoPlayResult, setAutoPlay] = useAsync(
    getAutoPlayFromStorage,
    saveAutoPlayToStorage
  );

  const [playRandomExampleResult] = useAsync(getPlayRandomExample);

  const studySteps = useStudySteps();

  const {
    status: loadDeckStatus,
    update,
    filteredCards,
    deck: { language, cards: allCards, settings: deckSettings },
  } = useSelectedDeck({
    autoReload: false,
  });

  const [isRandomizerEnabledResult] = useAsync(getRandomizerEnabled);
  const [maximumCardsPerSessionResult] = useAsync(getMaximumCardsPerSession);
  const [maximumNewCardsPerDayResult] = useAsync(getMaximumNewCardsPerDay);

  const [cards, setCards] = useState<CardItem[]>();
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  // Set cards studied to -1 as the initial state
  // this will be changed to 0 when filtered cards are loaded
  const [cardsStudied, setCardsStudied] = useState(-1);
  const [cardsAnsweredToday, increaseCardsAnsweredToday] =
    useCardsAnsweredToday();

  const translationLanguage = useTranslationLanguage(
    language as GoogleLanguage
  );

  const [streakHasShownToday, setStreakHasShown] = useStreakHasBeenShown();
  const { studyStreak, increaseStudyStreak } = useContext(UserMetadataContext);
  const [usedPrevious, setUsedPrevious] = useState(false);
  const presentPaywall = usePresentPaywall();
  const [isPrevPaying, setIsPrevPaying] = useState(false);

  useEffect(() => {
    if (
      cardsAnsweredToday !== null &&
      cardsAnsweredToday.answers > 0 &&
      maximumCardsPerSessionResult.status === 'loaded' &&
      cardsAnsweredToday.answers % maximumCardsPerSessionResult.value === 0
    ) {
      setBadgeCountAsync(0).catch(console.error);
    }
  }, [cardsAnsweredToday, maximumCardsPerSessionResult]);

  const { planSection } = route.params ?? ({} as { planSection?: string });

  useEffect(() => {
    if (
      cardsStudied === -1 &&
      isRandomizerEnabledResult.status === 'loaded' &&
      maximumCardsPerSessionResult.status === 'loaded' &&
      maximumNewCardsPerDayResult.status === 'loaded'
    ) {
      let sessionCards: CardItem[];
      if (isRandomizerEnabledResult.value) {
        sessionCards = shuffle(filteredCards).slice(
          0,
          maximumCardsPerSessionResult.value
        );
      } else {
        sessionCards = slice(
          new Date(),
          maximumCardsPerSessionResult.value,
          maximumNewCardsPerDayResult.value,
          filteredCards,
          planSection
        );
      }

      setCards(cloneDeep(sessionCards));
      setCardsStudied(0);
      setCurrentCardIndex(0);
      setUsedPrevious(false);
    }
  }, [
    filteredCards,
    cardsStudied,
    isRandomizerEnabledResult,
    maximumCardsPerSessionResult,
  ]);

  useEffect(() => {
    setCards((cards) => {
      if (cards === undefined) {
        return undefined;
      }

      const filteredCardsMap = Object.fromEntries(
        filteredCards.map((filteredCard) => [filteredCard.id, filteredCard])
      );

      return cards
        .filter((card) => filteredCardsMap[card.id])
        .map((card) => {
          return {
            ...card,
            data: {
              ...card.data,
              ...omit(filteredCardsMap[card.id].data, srsFields),
            },
          };
        });
    });
  }, [filteredCards]);

  useEffect(() => {
    if (!cards) {
      return;
    }

    if (cards.length < cardsStudied) {
      setCardsStudied(cards.length);
    }
  }, [cards, cardsStudied, setCardsStudied]);

  // The card as it was when the user opened it for editing
  const editedCardRef = useRef<CardItem | null>(null);

  // When the user comes back from the edit screen after moving the review
  // to a later day, the card leaves the session and the next one takes its place
  useFocusEffect(
    useCallback(() => {
      const cardBefore = editedCardRef.current;
      if (!cardBefore || !cards) {
        return;
      }

      const cardAfter = filteredCards.find(({ id }) => id === cardBefore.id);
      if (
        !cardAfter ||
        !isRescheduledForLater(cardBefore.data, cardAfter.data)
      ) {
        return;
      }

      editedCardRef.current = null;

      const index = cards.findIndex(({ id }) => id === cardBefore.id);
      if (index === -1) {
        return;
      }

      const remainingCards = cards.filter(({ id }) => id !== cardBefore.id);
      setCards(remainingCards);

      // The card was already answered, and the user went back to it
      if (index < cardsStudied) {
        setCardsStudied(cardsStudied - 1);
      }

      if (currentCardIndex === remainingCards.length) {
        setBadgeCountAsync(0).catch(console.error);
      }
    }, [cards, filteredCards, cardsStudied, currentCardIndex])
  );

  const onGrade = (score: SrsScore) => {
    if (cards === undefined) {
      return;
    }

    if (cards.length === 0) {
      return;
    }

    // Grading changes the due date too, and that is not a reschedule
    editedCardRef.current = null;

    const { strategy } = craftTheStrategy({
      studySteps: studySteps,
      card: cards[currentCardIndex],
      allCards,
      prerenderedCards: translationLanguage
        ? getPredefinedMultiChoiceOptions(
            language as GoogleLanguage,
            translationLanguage
          )
        : [],
    });

    update(
      cards[currentCardIndex].id,
      grade(
        cards[currentCardIndex].data,
        score,
        strategy,
        cards[currentCardIndex].created
      )
    ).then(async (result) => {
      if (result.success === false) {
        Alert.alert(
          t('study.cardUpdateFailedTitle'),
          result.errorCode === 'NETWORK_REQUEST_ERROR'
            ? t('study.cardUpdateNetworkError')
            : t('study.cardUpdateTechnicalError'),
          [
            {
              text: t('study.exitStudySession'),
              onPress: () => navigation.goBack(),
            },
          ]
        );

        return;
      }

      if (cardsStudied > 0) {
        return;
      }

      await increaseStudyStreak();
    });

    increaseCardsAnsweredToday();
    const followingIndex = currentCardIndex + 1;
    setCurrentCardIndex(followingIndex);

    if (currentCardIndex === cardsStudied) {
      setCardsStudied(followingIndex);
    }

    if (followingIndex === cards.length) {
      setBadgeCountAsync(0).catch(console.error);
    }
  };

  const posthog = usePostHog();

  useEffect(() => {
    if (
      isRandomizerEnabledResult.status !== 'loaded' ||
      maximumCardsPerSessionResult.status !== 'loaded'
    ) {
      return;
    }

    posthog.capture('study_started', {
      isRandomizerEnabled: isRandomizerEnabledResult.value,
      maximumCardsPerSession: maximumCardsPerSessionResult.value,
      language,
    });
  }, [posthog, isRandomizerEnabledResult, maximumCardsPerSessionResult]);

  const insets = useSafeAreaInsets();

  useLayoutEffect(() => {
    if (
      loadDeckStatus === 'loading' ||
      cards === undefined ||
      isRandomizerEnabledResult.status !== 'loaded' ||
      autoPlayResult.status !== 'loaded' ||
      maximumCardsPerSessionResult.status !== 'loaded' ||
      streakHasShownToday.status !== 'loaded' ||
      playRandomExampleResult.status !== 'loaded'
    ) {
      return;
    }

    const originalCard = filteredCards.find(
      (f) => f.id === cards[currentCardIndex]?.id
    );

    navigation.setOptions({
      headerTitle: '',
      headerRight: () => (
        <>
          {cards.length > 0 && originalCard && (
            <>
              <IconButton
                testID="study-chat"
                icon={'creation'}
                size={24}
                onPress={() =>
                  navigation.navigate('ChatWithCardModal', {
                    card: originalCard.data,
                  })
                }
                style={{
                  backgroundColor: theme.colors.background,
                }}
              />
              <IconButton
                testID="study-edit-card"
                icon={'pencil'}
                size={24}
                onPress={() => {
                  // The store updates the card in place, hence the copy
                  editedCardRef.current = cloneDeep(originalCard);
                  navigation.navigate('EditCardModal', {
                    card: originalCard,
                  });
                }}
                style={{
                  backgroundColor: theme.colors.background,
                }}
              />
            </>
          )}
          <IconButton
            testID="study-autoplay-toggle"
            icon={autoPlayResult.value ? 'volume-high' : 'volume-variant-off'}
            size={24}
            animated={true}
            onPress={() => {
              if (autoPlayResult.value) {
                stop();
              }

              setAutoPlay(!autoPlayResult.value);
            }}
            style={{
              transform: [{ translateX: -9 }],
              backgroundColor: theme.colors.background,
            }}
          />
        </>
      ),
      headerLeft: () => (
        <IconButton
          testID="study-close"
          icon={'close'}
          size={24}
          onPress={() => navigation.goBack()}
          style={{
            backgroundColor: theme.colors.background,
          }}
        />
      ),
    });
  }, [
    cards,
    currentCardIndex,
    autoPlayResult,
    loadDeckStatus,
    isRandomizerEnabledResult,
    maximumCardsPerSessionResult,
    streakHasShownToday,
    filteredCards,
  ]);

  if (
    loadDeckStatus === 'loading' ||
    cards === undefined ||
    isRandomizerEnabledResult.status !== 'loaded' ||
    autoPlayResult.status !== 'loaded' ||
    maximumCardsPerSessionResult.status !== 'loaded' ||
    streakHasShownToday.status !== 'loaded' ||
    playRandomExampleResult.status !== 'loaded'
  ) {
    return <Loader>{t('study.loading')}</Loader>;
  }

  const previousIsPossible = currentCardIndex > 0;
  const previousIsAllowed = isPremium || !usedPrevious;
  const nextIsPossible = currentCardIndex < cardsStudied;

  const nextPreviousActiveOpacity = 1;
  const nextPreviousInactiveOpacity = 0.3;

  return (
    <ScreenLayout
      content={
        <View
          style={{
            flexGrow: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {cards.length > currentCardIndex && (
            <View
              key={cards[currentCardIndex].id}
              style={{
                flex: 1,
                width: '100%',
                flexGrow: 1,
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: 48,
                overflow: 'visible',
              }}
            >
              <Grade
                deckSettings={deckSettings ?? {}}
                card={cards[currentCardIndex]}
                onGrade={onGrade}
                autoPlay={autoPlayResult.value}
                playRandomExample={playRandomExampleResult.value}
                existingCards={allCards}
                studySteps={studySteps}
                prerenderedCards={
                  translationLanguage
                    ? getPredefinedMultiChoiceOptions(
                        language as GoogleLanguage,
                        translationLanguage
                      )
                    : []
                }
              />
            </View>
          )}
          {cards.length === currentCardIndex && (
            <Completed
              onDone={() => navigation.goBack()}
              onStudyAgain={() => setCardsStudied(-1)}
              streakHasBeenShown={streakHasShownToday.value}
              streakDays={studyStreak.days}
              onShow={() => setStreakHasShown()}
              canStudyAgain={!planSection}
            ></Completed>
          )}
        </View>
      }
      footer={
        <>
          <View
            style={{
              paddingBottom: insets.bottom + 16,
              paddingHorizontal: 16,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <View
              style={{
                padding: 8,
                backgroundColor: theme.colors.background,
                borderRadius: 16,
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <View
                style={{
                  position: 'relative',
                }}
              >
                <IconButton
                  testID="study-previous"
                  icon={'chevron-left'}
                  loading={isPrevPaying}
                  disabled={!previousIsPossible}
                  iconColor={theme.colors.primary}
                  style={{
                    opacity: previousIsPossible
                      ? nextPreviousActiveOpacity
                      : nextPreviousInactiveOpacity,
                  }}
                  onPress={() => {
                    if (!previousIsPossible) {
                      return;
                    }

                    if (!previousIsAllowed) {
                      setIsPrevPaying(true);
                      presentPaywall().then(() => {
                        setIsPrevPaying(false);
                      });
                      return;
                    }

                    setUsedPrevious(true);
                    setCurrentCardIndex(currentCardIndex - 1);
                  }}
                />
                {previousIsPossible && !previousIsAllowed && !isPrevPaying && (
                  <View
                    style={{
                      position: 'absolute',
                      right: 10,
                      width: 12,
                      top: 0,
                      bottom: 1,
                      pointerEvents: 'none',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <MaterialIcon
                      name="workspace-premium"
                      size={12}
                      color={theme.colors.primary}
                      style={{
                        opacity: nextPreviousActiveOpacity,
                      }}
                    />
                  </View>
                )}
              </View>
              <Text>
                <Text style={{ color: theme.colors.secondary }}>
                  {Math.min(currentCardIndex + 1, cards.length)}
                </Text>
                {' / '}
                {cards.length}
              </Text>
              <IconButton
                testID="study-next"
                icon={'chevron-right'}
                disabled={!nextIsPossible}
                iconColor={theme.colors.primary}
                style={{
                  opacity: nextIsPossible
                    ? nextPreviousActiveOpacity
                    : nextPreviousInactiveOpacity,
                }}
                onPress={() => {
                  if (!nextIsPossible) {
                    return;
                  }
                  setCurrentCardIndex(currentCardIndex + 1);
                }}
              />
            </View>
          </View>
        </>
      }
    />
  );
};
