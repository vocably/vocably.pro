import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationProp } from '@react-navigation/native';
import { byDate, CardItem, TagItem } from '@vocably/model';
import { hasStudied, studyPlan, STUDY_DELAY_MS } from '@vocably/srs';
import { usePostHog } from 'posthog-react-native';
import React, {
  FC,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  AppState,
  Linking,
  PixelRatio,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import {
  ActivityIndicator,
  Appbar,
  Button,
  IconButton,
  Surface,
  Text,
  TouchableRipple,
} from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SwipeListView } from 'react-native-swipe-list-view';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { CardListItem, Separator } from './CardListItem';
import { DashboardEmptyState } from './DashboardEmptyState';
import { DashboardFewCards, FEW_CARDS_THRESHOLD } from './DashboardFewCards';
import {
  DashboardSearchInput,
  DashboardSearchInputRef,
} from './DashboardSearchInput';
import { daysString } from './daysString';
import { useSelectedDeck } from './languageDeck/useSelectedDeck';
import { LanguagesContext } from './languages/LanguagesContainer';
import { LanguageSelector } from './LanguageSelector';
import { Loader } from './loaders/Loader';
import {
  getMaximumCardsPerSession,
  getMaximumNewCardsPerDay,
  getRandomizerEnabled,
  MAXIMUM_CARDS_PER_SESSION_KEY,
  MAXIMUM_NEW_CARDS_PER_DAY_KEY,
} from './Settings/StudySettingsScreen';
import { swipeListButtonPressOpacity } from './stupidConstants';
import { mainPadding } from './styles';
import { TagsSelector } from './TagsSelector';
import { primaryShadow, useAppTheme } from './ThemeProvider';
import { CustomSurface } from './ui/CustomSurface';
import { ScreenLayout } from './ui/ScreenLayout';
import { Tag } from './ui/Tag';
import { useAsync } from './useAsync';
import { useCurrentLanguageName } from './useCurrentLanguageName';
import { useRefreshOnStorageChange } from './useRefreshOnStorageChange';
import { usePresentPaywall } from './usePresentPaywall';
import { UserMetadataContext } from './UserMetadataContainer';

const SWIPE_MENU_BUTTON_SIZE = 80;
const STUDY_BUTTON_RADIUS = 12;
const STUDY_BUTTON_SMALL_RADIUS = 6;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  contentContainer: {
    width: '100%',
    flex: 1,
    alignItems: 'center',
  },
  emptyContentContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Lets the few-cards footer tray stretch to the bottom of the screen.
  fewCardsContentContainer: {
    flexGrow: 1,
  },
  fewCardsFooter: {
    flexGrow: 1,
  },
});

const filterByLowercasedText =
  (lowercasedText: string) =>
  (cardItem: CardItem): boolean => {
    if (cardItem.data.source.toLowerCase().includes(lowercasedText)) {
      return true;
    }

    if (cardItem.data.translation.toLowerCase().includes(lowercasedText)) {
      return true;
    }

    if (
      cardItem.data.tags.length > 0 &&
      cardItem.data.tags.some((tag) =>
        tag.data.title.toLowerCase().includes(lowercasedText)
      )
    ) {
      return true;
    }

    return false;
  };

export const buildKeyExtractor: (
  prefix: string
) => (item: CardItem) => string = (prefix) => (item) =>
  // The tags thingy is needed to forcefully recalculate the height
  // of the row so left and right swipe buttons look nice
  prefix + item.id + item.data.tags.map((tag) => tag.id).join('');

type Props = {
  navigation: NavigationProp<any>;
};

type Section = {
  title: string;
  data: CardItem[];
  all: CardItem[];
  id: string;
};

const STATS_VIEW_ENABLED_KEY = 'isStatsViewEnabled';
export const getStatsViewEnabled = () =>
  AsyncStorage.getItem(STATS_VIEW_ENABLED_KEY).then((res) => res !== 'false');

const storeStatsViewEnabled = (isEnabled: boolean) =>
  AsyncStorage.setItem(STATS_VIEW_ENABLED_KEY, isEnabled ? 'true' : 'false');

export const DashboardScreen: FC<Props> = ({ navigation }) => {
  const selectedDeck = useSelectedDeck({
    autoReload: true,
  });
  const {
    deck,
    status,
    remove,
    update,
    selectedTags,
    setSelectedTagIds,
    filteredCards,
    noTags,
    setNoTags,
  } = selectedDeck;

  const { refreshLanguages } = useContext(LanguagesContext);
  const theme = useAppTheme();
  const { t } = useTranslation();

  const [refreshing, setRefreshing] = useState(false);
  const [toBeDeletedId, setToBeDeletedId] = useState<string | null>(null);
  const [savingTagsForId, setSavingTagsForId] = useState<string | null>(null);
  const insets = useSafeAreaInsets();
  const languageName = useCurrentLanguageName();
  const [isRandomEnabledResult] = useAsync(getRandomizerEnabled);
  const [maximumCardsPerSessionResult, , refreshMaximumCardsPerSession] =
    useAsync(getMaximumCardsPerSession);
  const [maximumNewCardsPerDayResult, , refreshMaximumNewCardsPerDay] =
    useAsync(getMaximumNewCardsPerDay);
  useRefreshOnStorageChange(
    [MAXIMUM_CARDS_PER_SESSION_KEY],
    refreshMaximumCardsPerSession
  );
  useRefreshOnStorageChange(
    [MAXIMUM_NEW_CARDS_PER_DAY_KEY],
    refreshMaximumNewCardsPerDay
  );
  const [isStatsViewEnabledResult, setIsStatsViewEnabled] = useAsync(
    getStatsViewEnabled,
    storeStatsViewEnabled
  );
  const { refresh: refreshMetadata } = useContext(UserMetadataContext);

  const presentPaywall = usePresentPaywall();

  useEffect(() => {
    const presentPaywallIfNeeded = async (url: string | null) => {
      if (url && url.endsWith('://upgrade')) {
        setTimeout(async () => {
          await presentPaywall();
        }, 500);
      }
    };

    Linking.getInitialURL().then(presentPaywallIfNeeded);
    const subscription = Linking.addEventListener('url', async ({ url }) => {
      await presentPaywallIfNeeded(url);
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([refreshLanguages(), refreshMetadata()]);
    setRefreshing(false);
  }, [setRefreshing, refreshLanguages]);

  const deleteCard = useCallback(
    async (id: string) => {
      setToBeDeletedId(id);
      const deleteResult = await remove(id);
      if (deleteResult.success === false) {
        Alert.alert(
          t('dashboard.deleteCardFailedTitle'),
          t('dashboard.deleteCardFailedMessage')
        );
      }
      setToBeDeletedId(null);
    },
    [remove]
  );

  const onTagsChange = useCallback(
    (cardItem: CardItem) => async (newTags: TagItem[]) => {
      if (cardItem.data.tags.length === 0 && newTags.length === 0) {
        return;
      }
      setSavingTagsForId(cardItem.id);
      await update(cardItem.id, {
        tags: newTags,
      });
      setSavingTagsForId(null);
    },
    [update]
  );

  const postHog = usePostHog();

  const [isSearching, setIsSearching] = useState(false);
  const [searchText, setSearchText] = useState('');
  const canBeSearched = deck.cards.length > 4;
  const cards = useMemo(() => {
    if (!canBeSearched || !isSearching || searchText === '') {
      return filteredCards.sort(byDate);
    }

    return filteredCards
      .sort(byDate)
      .filter(filterByLowercasedText(searchText.toLowerCase()));
  }, [filteredCards, searchText, isSearching]);

  const maxCards =
    maximumCardsPerSessionResult.status === 'loaded'
      ? maximumCardsPerSessionResult.value
      : 0;
  const maxNewCards =
    maximumNewCardsPerDayResult.status === 'loaded'
      ? maximumNewCardsPerDayResult.value
      : 0;
  const plan = useMemo(
    () =>
      studyPlan({
        today: new Date(),
        list: cards,
        maxCards,
        maxNewCards,
      }),
    [cards, maxCards, maxNewCards]
  );
  const [collapsedSections, setCollapsedSections] = useState<string[]>([
    'expired',
    'notStarted',
    'tomorrow',
    'future',
  ]);

  const sections: Section[] = useMemo(() => {
    const result = [
      {
        title: t('dashboard.section.today'),
        data: collapsedSections.includes('today') ? [] : plan.today,
        all: plan.today,
        id: 'today',
      },
      {
        title: t('dashboard.section.expired'),
        data: collapsedSections.includes('expired') ? [] : plan.expired,
        all: plan.expired,
        id: 'expired',
      },
      {
        title: t('dashboard.section.notStarted'),
        data: collapsedSections.includes('notStarted') ? [] : plan.notStarted,
        all: plan.notStarted,
        id: 'notStarted',
      },
      {
        title: t('dashboard.section.tomorrow'),
        data: collapsedSections.includes('tomorrow') ? [] : plan.tomorrow,
        all: plan.tomorrow,
        id: 'tomorrow',
      },
      {
        title: t('dashboard.section.future'),
        data: collapsedSections.includes('future') ? [] : plan.future,
        all: plan.future,
        id: 'future',
      },
    ].filter((item) => item.all.length > 0);

    return result;
  }, [plan, collapsedSections, t]);

  const searchInputRef = useRef<DashboardSearchInputRef>(null);
  // The list remounts whenever a section is expanded or collapsed,
  // so the footer animates its appearance only the first time.
  const hasFewCardsAppearedRef = useRef(false);

  const now = new Date();
  const [nowTs, setNowTs] = useState(now.getTime());
  const [todayTs, setTodayTs] = useState(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setNowTs(now.getTime());
      setTodayTs(
        Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
      );
    }, 60_000);

    const onAppChangeListener = AppState.addEventListener(
      'change',
      (nextAppState) => {
        if (nextAppState !== 'active') {
          return;
        }

        const now = new Date();
        setNowTs(now.getTime());
        setTodayTs(
          Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
        );
      }
    );

    return () => {
      clearInterval(interval);
      onAppChangeListener.remove();
    };
  }, []);

  if (
    (deck.cards.length === 0 && status === 'loading') ||
    isRandomEnabledResult.status !== 'loaded' ||
    isStatsViewEnabledResult.status !== 'loaded' ||
    maximumCardsPerSessionResult.status !== 'loaded' ||
    maximumNewCardsPerDayResult.status !== 'loaded'
  ) {
    return <Loader>{t('dashboard.loadingCards')}</Loader>;
  }

  const isEmpty = deck.cards.length === 0;
  const hasFewCards =
    !isEmpty && deck.cards.length <= FEW_CARDS_THRESHOLD && cards.length > 0;

  const fontScale = Math.max(1, PixelRatio.getFontScale());

  const toggleSection = (sectionId: string) => {
    setCollapsedSections((collapsedSections) => {
      if (collapsedSections.includes(sectionId)) {
        return collapsedSections.filter((s) => s !== sectionId);
      } else {
        return [...collapsedSections, sectionId];
      }
    });
  };

  const hasTags = deck.tags.length > 0;

  const keyExtractor = buildKeyExtractor(JSON.stringify(deck.settings));

  const isSectionList =
    isRandomEnabledResult.value === false && isStatsViewEnabledResult.value;

  return (
    <ScreenLayout
      header={
        <CustomSurface
          elevation={1}
          style={{
            paddingTop: insets.top,
            paddingLeft: insets.left,
            paddingRight: insets.right,
            paddingBottom: 0,
            backgroundColor: theme.colors.elevation.level1,
            borderRadius: 0,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingLeft: 8,
              paddingRight: 8,
            }}
          >
            {(!canBeSearched || !isSearching) && (
              <>
                <LanguageSelector style={{ marginLeft: 12 }} />
                {isRandomEnabledResult.value === false &&
                  deck.cards.length > 0 && (
                    <Appbar.Action
                      testID="dashboard-stats-toggle"
                      animated={false}
                      icon={
                        isStatsViewEnabledResult.value
                          ? 'chart-box'
                          : 'chart-box-outline'
                      }
                      onPress={() =>
                        setIsStatsViewEnabled(!isStatsViewEnabledResult.value)
                      }
                      size={24 * fontScale}
                      style={{ backgroundColor: 'transparent' }}
                    />
                  )}
                <View style={{ flexGrow: 1 }}></View>
                <Appbar.Action
                  testID="dashboard-edit-deck"
                  icon={'pencil'}
                  onPress={() => navigation.navigate('EditDeck')}
                  size={22 * fontScale}
                  style={{ backgroundColor: 'transparent' }}
                />
              </>
            )}
            {canBeSearched && isSearching && (
              <View style={{ flexGrow: 1, paddingLeft: 18 }}>
                <DashboardSearchInput
                  value={searchText}
                  ref={searchInputRef}
                  onChange={(text) => {
                    setSearchText(text);
                  }}
                  style={{
                    height: 40 * fontScale,
                  }}
                />
              </View>
            )}
            {canBeSearched && (
              <Appbar.Action
                testID="dashboard-search-toggle"
                icon={isSearching ? 'close' : 'magnify'}
                onPress={() => setIsSearching(!isSearching)}
                size={24 * fontScale}
                style={{ backgroundColor: 'transparent' }}
              />
            )}
          </View>
          {!isEmpty && (
            <View
              style={{
                paddingHorizontal: mainPadding,
                paddingTop: 8,
                paddingBottom: mainPadding,
              }}
            >
              <View style={{ flexDirection: 'row', gap: 4 }}>
                <Button
                  testID="dashboard-study"
                  // The height goes on the content, not the button, so the
                  // pressable area (and its ripple) covers the whole button.
                  contentStyle={{ height: 40 * fontScale }}
                  style={{
                    borderRadius: STUDY_BUTTON_RADIUS,
                    borderTopRightRadius: hasTags
                      ? STUDY_BUTTON_SMALL_RADIUS
                      : STUDY_BUTTON_RADIUS,
                    borderBottomRightRadius: hasTags
                      ? STUDY_BUTTON_SMALL_RADIUS
                      : STUDY_BUTTON_RADIUS,
                    flex: 1,
                    boxShadow:
                      cards.length === 0 ? undefined : primaryShadow(theme),
                  }}
                  labelStyle={{
                    fontSize: 18,
                    // Paper's labelLarge line height (20) is too tight for
                    // an 18px font and pushes the glyphs down. The content
                    // has a fixed height and centers the label, so the
                    // label's own vertical margins are not needed either.
                    lineHeight: 24,
                    marginVertical: 0,
                  }}
                  mode={'contained'}
                  icon={({ color }) => (
                    <Icon name="school-outline" size={20} color={color} />
                  )}
                  onPress={() => navigation.navigate('Study')}
                  disabled={cards.length === 0}
                >
                  {noTags || selectedTags.length > 0
                    ? t('dashboard.studySelectedTags')
                    : t('dashboard.study')}
                </Button>
                {hasTags && (
                  <View
                    style={{
                      right: 0,
                      top: 0,
                      bottom: 0,
                      justifyContent: 'center',
                    }}
                  >
                    <TagsSelector
                      value={selectedTags}
                      onChange={async (tags) => {
                        await setSelectedTagIds(tags.map((t) => t.id));
                        postHog.capture('practice_tags_selected', {
                          tags: tags.map((t) => t.data.title).join(', '),
                        });
                      }}
                      isAllowedToAdd={false}
                      showNoTags={true}
                      noTagsChecked={noTags}
                      onNoTagsCheck={setNoTags}
                      deck={selectedDeck}
                      renderAnchor={({ openMenu, disabled }) => (
                        <Pressable
                          testID="dashboard-study-tags"
                          style={({ pressed }) => [
                            {
                              backgroundColor: theme.colors.primary,
                              opacity: pressed ? 0.8 : 1,
                              padding: 8,
                              borderRadius: STUDY_BUTTON_RADIUS,
                              borderTopLeftRadius: STUDY_BUTTON_SMALL_RADIUS,
                              borderBottomLeftRadius: STUDY_BUTTON_SMALL_RADIUS,
                              height: 40 * fontScale,
                              justifyContent: 'center',
                              alignItems: 'center',
                              boxShadow: primaryShadow(theme),
                            },
                          ]}
                          hitSlop={20}
                          onPress={openMenu}
                          disabled={disabled}
                        >
                          <Icon
                            name={'tag'}
                            color={theme.colors.onPrimary}
                            size={22 * fontScale}
                          />
                        </Pressable>
                      )}
                    />
                  </View>
                )}
              </View>
              {(noTags || selectedTags.length) > 0 && (
                <View
                  style={{
                    marginTop: 16,
                    flexDirection: 'row',
                    gap: 8,
                    alignItems: 'center',
                    flexWrap: 'wrap',
                  }}
                >
                  <Text>{t('dashboard.tagsLabel')}</Text>
                  {selectedTags.map((tag) => (
                    <Tag
                      closeTestID={`dashboard-tag-remove-${tag.data.title}`}
                      key={tag.id}
                      label={tag.data.title}
                      onClose={() =>
                        setSelectedTagIds(
                          selectedTags
                            .filter((selectedTag) => selectedTag.id !== tag.id)
                            .map((t) => t.id)
                        )
                      }
                    />
                  ))}
                  {noTags && (
                    <Tag
                      closeTestID="dashboard-no-tags-remove"
                      icon="tag-off-outline"
                      label={t('dashboard.cardsWithNoTags')}
                      onClose={() => setNoTags(false)}
                    />
                  )}
                </View>
              )}
            </View>
          )}
        </CustomSurface>
      }
      content={
        <View
          style={{
            flex: 1,
            paddingLeft: insets.left,
            paddingRight: insets.right,
          }}
        >
          <SwipeListView
            key={languageName + collapsedSections.join(',')}
            onRefresh={onRefresh}
            refreshing={refreshing}
            style={{
              width: '100%',
            }}
            sections={sections}
            data={cards}
            useSectionList={isSectionList}
            // By default the hidden row keeps the height measured on the first
            // layout, so its buttons stick out when the card gets smaller.
            // This sizes it to 100% of the row instead.
            disableHiddenLayoutCalculation={true}
            ItemSeparatorComponent={Separator}
            keyExtractor={keyExtractor}
            stickySectionHeadersEnabled={true}
            renderSectionHeader={(section) => {
              const fontSizeMultiplier = 1 / Math.min(2.2, fontScale);
              return (
                <>
                  <TouchableRipple
                    testID={`dashboard-section-${section.section.id}`}
                    onPress={() => toggleSection(section.section.id as string)}
                    style={{
                      zIndex: 1,
                      paddingLeft: mainPadding,
                      paddingRight: mainPadding,
                      paddingTop: 16,
                      paddingBottom: 16,
                      // @ts-ignore
                      backgroundColor: `rgba(${theme.colors.backgroundRgb}, 0.95)`,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 16 * fontSizeMultiplier,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 22 * fontSizeMultiplier,
                          color: theme.colors.secondary,
                        }}
                      >
                        {section.section.title}
                      </Text>
                      <View
                        style={{
                          borderRadius: 16,
                          paddingVertical: 4,
                          paddingHorizontal: 8,
                          alignItems: 'center',
                          minWidth: 36,
                          backgroundColor: theme.colors.secondary,
                        }}
                      >
                        <Text
                          style={{
                            color: theme.colors.onSecondary,
                            fontSize: 14 * fontSizeMultiplier,
                          }}
                        >
                          {section.section.all.length}
                        </Text>
                      </View>
                      <Icon
                        name={
                          collapsedSections.includes(
                            section.section.id as string
                          )
                            ? 'chevron-right'
                            : 'chevron-down'
                        }
                        size={24}
                        color={theme.colors.onBackground}
                      />
                      {sections.length > 1 &&
                        section.section.id === 'notStarted' && (
                          <IconButton
                            testID="dashboard-study-never-studied"
                            style={{ marginLeft: 'auto', marginVertical: -8 }}
                            icon="school-outline"
                            size={20}
                            iconColor={theme.colors.primary}
                            onPress={() => {
                              postHog.capture('studyNeverStudied');
                              navigation.navigate('Study', {
                                planSection: section.section.id,
                              });
                            }}
                          />
                        )}
                      {sections.length > 1 &&
                        section.section.id === 'tomorrow' &&
                        section.section.all.filter(hasStudied(now.getTime()))
                          .length > 0 && (
                          <IconButton
                            testID="dashboard-study-for-tomorrow"
                            style={{ marginLeft: 'auto', marginVertical: -8 }}
                            icon="school-outline"
                            size={20}
                            iconColor={theme.colors.primary}
                            onPress={() => {
                              postHog.capture('studyForTomorrow', {
                                items: section.section.all.length,
                              });
                              navigation.navigate('Study', {
                                planSection: section.section.id,
                              });
                            }}
                          />
                        )}
                    </View>
                  </TouchableRipple>
                </>
              );
            }}
            renderItem={({ item, index }) => (
              <View
                style={{
                  backgroundColor: theme.colors.background,
                  // This is to prevent the swipe menu
                  // from flashing occasionally
                  borderWidth: 1,
                  borderColor: 'transparent',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'center',
                  paddingHorizontal: mainPadding,
                  paddingBottom: 16,
                  // The section header already provides the spacing
                  // above the first card of a group
                  paddingTop: isSectionList && index === 0 ? 0 : 12,
                }}
              >
                <CardListItem
                  savingTagsInProgress={savingTagsForId === item.id}
                  showExamples={true}
                  card={item.data}
                  style={{ flex: 1 }}
                  onTagsChange={onTagsChange(item)}
                  hideDefinitions={deck.settings?.hideDefinitions ?? false}
                />
                {isRandomEnabledResult.value === false &&
                  todayTs < item.data.dueDate && (
                    <View
                      style={{
                        marginStart: 2,
                        marginTop: 8,
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                        width: '100%',
                        flexWrap: 'wrap',
                      }}
                    >
                      <Icon name="school" color={theme.colors.secondary} />
                      <Text style={{ color: theme.colors.secondary }}>
                        {daysString(todayTs, item.data.dueDate)}
                      </Text>

                      {nowTs - (item.data.lastStudied ?? 0) <
                        STUDY_DELAY_MS && (
                        <Text>
                          {t('dashboard.mayBeStudiedIn', {
                            count: Math.round(
                              (STUDY_DELAY_MS -
                                (nowTs - (item.data.lastStudied ?? 0))) /
                                60_000
                            ),
                          })}
                        </Text>
                      )}
                    </View>
                  )}
              </View>
            )}
            renderHiddenItem={(data, rowMap) => (
              <View
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  // This is to prevent the swipe menu
                  // from flashing occasionally
                  borderWidth: 2,
                  borderColor: 'transparent',
                  borderStyle: 'solid',
                  overflow: 'hidden',
                }}
              >
                <Pressable
                  testID={`card-delete-${data.item.data.source}`}
                  onPress={() => deleteCard(data.item.id)}
                  disabled={toBeDeletedId === data.item.id}
                  style={({ pressed }) => [
                    {
                      backgroundColor: theme.colors.error,
                      width: SWIPE_MENU_BUTTON_SIZE,
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: '100%',
                      opacity: pressed ? swipeListButtonPressOpacity : 1,
                    },
                  ]}
                >
                  {toBeDeletedId === data.item.id ? (
                    <ActivityIndicator size={32} color={theme.colors.onError} />
                  ) : (
                    <Icon
                      name="delete"
                      size={32}
                      color={theme.colors.onError}
                    />
                  )}
                </Pressable>

                <View
                  style={{
                    marginLeft: 'auto',
                    flexDirection: 'row',
                  }}
                >
                  <Pressable
                    testID={`card-edit-${data.item.data.source}`}
                    style={({ pressed }) => [
                      {
                        // @ts-ignore
                        backgroundColor: theme.colors.primaryVariant,
                        width: SWIPE_MENU_BUTTON_SIZE,
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: '100%',
                        opacity: pressed ? swipeListButtonPressOpacity : 1,
                      },
                    ]}
                    hitSlop={20}
                    onPress={() => {
                      navigation.navigate('EditCardModal', { card: data.item });
                      rowMap[keyExtractor(data.item)].closeRow();
                    }}
                  >
                    <Icon
                      name={'pencil'}
                      color={theme.colors.onPrimary}
                      style={{ fontSize: 22 }}
                    />
                  </Pressable>
                  <TagsSelector
                    value={data.item.data.tags}
                    onChange={async (tags) => {
                      // We need to close the row and wait so the item
                      // gets properly refreshed after tags are set
                      rowMap[keyExtractor(data.item)].closeRow();
                      await new Promise((resolve) => setTimeout(resolve, 400));
                      await onTagsChange(data.item)(tags);
                    }}
                    deck={selectedDeck}
                    renderAnchor={({ openMenu, disabled }) => (
                      <Pressable
                        testID={`card-tags-${data.item.data.source}`}
                        style={({ pressed }) => [
                          {
                            backgroundColor: theme.colors.primary,
                            width: SWIPE_MENU_BUTTON_SIZE,
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: '100%',
                            opacity: pressed ? swipeListButtonPressOpacity : 1,
                          },
                        ]}
                        hitSlop={20}
                        onPress={openMenu}
                        disabled={disabled}
                      >
                        <Icon
                          name={'tag-plus'}
                          color={theme.colors.onPrimary}
                          style={{ fontSize: 22 }}
                        />
                      </Pressable>
                    )}
                  />
                </View>
              </View>
            )}
            leftOpenValue={SWIPE_MENU_BUTTON_SIZE}
            rightOpenValue={-SWIPE_MENU_BUTTON_SIZE * 2}
            contentContainerStyle={
              isEmpty
                ? styles.emptyContentContainer
                : hasFewCards && styles.fewCardsContentContainer
            }
            ListFooterComponentStyle={hasFewCards && styles.fewCardsFooter}
            ListEmptyComponent={
              <DashboardEmptyState
                language={deck.language}
                isSearching={isSearching}
                searchText={searchText}
                selectedTags={selectedTags}
              />
            }
            ListFooterComponent={
              hasFewCards ? (
                <DashboardFewCards
                  language={deck.language}
                  cardsCount={deck.cards.length}
                  skipEntering={hasFewCardsAppearedRef.current}
                  onAppear={() => {
                    hasFewCardsAppearedRef.current = true;
                  }}
                />
              ) : null
            }
            ListHeaderComponentStyle={{
              paddingHorizontal: mainPadding,
            }}
          />
        </View>
      }
    />
  );
};
