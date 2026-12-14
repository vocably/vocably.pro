import { Location } from '@angular/common';
import {
  Component,
  computed,
  OnDestroy,
  OnInit,
  resource,
  signal,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ActivatedRoute } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { IonicModule } from '@ionic/angular';
import {
  fetchStudyStreak,
  getUserMetadata,
  getUserStaticMetadata,
  publicPredefinedOptions,
} from '@vocably/api';
import {
  CardItem,
  GoogleLanguage,
  isGoogleLanguage,
  StudyStreak,
} from '@vocably/model';
import {
  craftTheStrategy,
  defaultStudyFlow,
  filterStudyFlow,
  grade,
  slice,
  studyPlan,
} from '@vocably/srs';
import { finalize, mergeMap, Subject, takeUntil } from 'rxjs';
import { BackButtonComponent } from '../../../components/back-button/back-button.component';
import { GradeResult, ListComponent } from '../../../srs/list/list.component';
import { DeckStoreService } from '../../deck-store.service';
import { DeckService } from '../../deck.service';
import { MatDialog } from '@angular/material/dialog';
import { AlertComponent } from '../../../components/alert/alert.component';
import { increaseStudyStreak } from '../../../../increaseStudyStreak';
import { dateToString, timeout } from '@vocably/sulna';
import { AuthService } from '../../../auth/auth.service';
import { getStudySettings } from '../../../../study-settings';
import { cloneDeep, shuffle } from 'lodash-es';
import { analysisItemToCardItem } from '../../../../analysisItemToCardItem';
import { filterByTags, getTagFilter } from '../../../../filterByTags';
import { DecksStoreService } from '../../decks-store.service';

@Component({
  selector: 'app-study-page',
  templateUrl: './study-page.component.html',
  styleUrls: ['./study-page.component.scss'],
  imports: [
    ListComponent,
    BackButtonComponent,
    IonicModule,
    MatIconModule,
    MatTooltipModule,
    TranslocoModule,
  ],
})
export class StudyPageComponent implements OnInit, OnDestroy {
  public cards: CardItem[] = [];
  public total = 0;
  public pendingSaves = signal(0);
  /** Index of the card that is currently displayed. */
  public currentIndex = signal(0);
  /** The furthest position the user has reached by answering cards. */
  public cardsStudied = signal(0);
  public usedPrevious = signal(false);
  public isPremium = signal(false);

  public previousIsPossible = computed(() => this.currentIndex() > 0);
  public previousIsAllowed = computed(
    () => this.isPremium() || !this.usedPrevious()
  );
  /** Previous is possible but needs Premium: the button shows the badge. */
  public previousIsLocked = computed(
    () => this.previousIsPossible() && !this.previousIsAllowed()
  );
  public nextIsPossible = computed(
    () => this.currentIndex() < this.cardsStudied()
  );
  public hasCardsLeftForToday = signal(false);

  public studyStreak: StudyStreak | null = null;

  private destroy$ = new Subject();

  necessaryData = resource({
    loader: async () => {
      const [userMetadataResult, userStaticMetadataResult] = await Promise.all([
        getUserMetadata(),
        getUserStaticMetadata(),
      ]);

      if (userMetadataResult.success === false) {
        throw `Unable to fetch necessary data.`;
      }

      if (userStaticMetadataResult.success === false) {
        throw `Unable to fetch necessary data.`;
      }

      let predefinedCards: CardItem[] = [];

      const translationLanguage =
        userMetadataResult.value.defaultTranslationLanguage ??
        localStorage.getItem('searchTargetLanguage');

      if (
        isGoogleLanguage(translationLanguage) &&
        isGoogleLanguage(this.deckStore.deck$.value.language)
      ) {
        const abortController = new AbortController();
        const predefinedCardsResult = await timeout(
          publicPredefinedOptions(
            this.deckStore.deck$.value.language,
            translationLanguage,
            abortController
          ),
          abortController,
          3000
        );

        if (predefinedCardsResult.success) {
          predefinedCards = predefinedCardsResult.value.map((analysisItem) =>
            analysisItemToCardItem(
              this.deckStore.deck$.value.language as GoogleLanguage,
              analysisItem
            )
          );
        }
      }

      const isPremium =
        (await this.authService.isPaidGroup()) ||
        userStaticMetadataResult.value.premium;

      this.isPremium.set(isPremium);

      const studySteps = filterStudyFlow(
        userMetadataResult.value.studyFlow ?? defaultStudyFlow,
        isPremium
      );

      return {
        userMetadata: userMetadataResult.value,
        userStaticMetadata: userStaticMetadataResult.value,
        studySteps,
        predefinedCards,
      };
    },
  });

  allCards: CardItem[] = [];

  constructor(
    private deckStore: DeckStoreService,
    private deckService: DeckService,
    private decksStore: DecksStoreService,
    private dialog: MatDialog,
    private authService: AuthService,
    private route: ActivatedRoute,
    private location: Location
  ) {}

  /**
   * The study plan section picked on the dashboard
   * (`expired`, `notStarted` or `tomorrow`).
   */
  private get planSection(): string | undefined {
    return this.route.snapshot.queryParamMap.get('section') ?? undefined;
  }

  ngOnInit(): void {
    this.reloadCards();
    document.addEventListener('visibilitychange', this.onVisibilityChange);
  }

  /**
   * The subscribe page is opened in a new tab. When the user comes back,
   * check whether they have subscribed and unlock the previous button.
   */
  private onVisibilityChange = async () => {
    if (document.visibilityState !== 'visible' || this.isPremium()) {
      return;
    }

    try {
      await this.authService.refreshToken();
    } catch {
      // The paid group check below falls back to the current token.
    }

    if (await this.authService.isPaidGroup()) {
      this.isPremium.set(true);
      return;
    }

    const userStaticMetadataResult = await getUserStaticMetadata();
    if (
      userStaticMetadataResult.success &&
      userStaticMetadataResult.value.premium
    ) {
      this.isPremium.set(true);
    }
  };

  /**
   * A clicked button keeps focus, and the first key press of the next card
   * (e.g. Space to reveal the answer) then shows its focus ring. Release
   * focus after mouse and touch clicks; keyboard activation (`detail === 0`)
   * keeps it so keyboard users don't lose their place.
   */
  private releasePointerFocus(event: MouseEvent) {
    if (event.detail > 0 && event.currentTarget instanceof HTMLElement) {
      event.currentTarget.blur();
    }
  }

  onPrevious(event: MouseEvent) {
    this.releasePointerFocus(event);

    if (!this.previousIsPossible()) {
      return;
    }

    if (!this.previousIsAllowed()) {
      window.open(this.location.prepareExternalUrl('/subscribe'), '_blank');
      return;
    }

    this.usedPrevious.set(true);
    this.currentIndex.update((index) => index - 1);
  }

  onNext(event: MouseEvent) {
    this.releasePointerFocus(event);

    if (!this.nextIsPossible()) {
      return;
    }

    this.currentIndex.update((index) => index + 1);
  }

  private filteredDeckCards(): CardItem[] {
    const deck = this.deckStore.deck$.value;
    return filterByTags(
      deck.cards,
      getTagFilter(this.decksStore.container(deck.language))
    );
  }

  private updateHasCardsLeftForToday() {
    const studySettings = getStudySettings();
    const cards = this.filteredDeckCards();

    if (studySettings.random) {
      this.hasCardsLeftForToday.set(cards.length > 0);
      return;
    }

    const plan = studyPlan({
      today: new Date(),
      list: cards,
      maxCards: studySettings.cardsPerSession,
      maxNewCards: studySettings.maxNewCardsPerDay,
    });
    this.hasCardsLeftForToday.set(plan.today.length > 0);
  }

  reloadCards() {
    const studySettings = getStudySettings();

    this.allCards = this.filteredDeckCards();

    if (studySettings.random) {
      this.cards = shuffle(this.allCards).slice(
        0,
        studySettings.cardsPerSession
      );
    } else {
      this.cards = slice(
        new Date(),
        studySettings.cardsPerSession,
        studySettings.maxNewCardsPerDay,
        this.allCards,
        this.planSection
      );
    }

    // Session cards keep the SRS data they had when the session started,
    // so a revisited card is graded again from its original state.
    this.cards = cloneDeep(this.cards);
    this.total = this.cards.length;
    this.currentIndex.set(0);
    this.cardsStudied.set(0);
    this.usedPrevious.set(false);
  }

  onGrade(gradeResult: GradeResult) {
    if (this.currentIndex() === this.cardsStudied()) {
      this.cardsStudied.update((count) => count + 1);
    }
    this.currentIndex.update((index) => index + 1);

    if (!this.necessaryData.hasValue()) {
      return;
    }

    const strategy = craftTheStrategy({
      studySteps: this.necessaryData.value().studySteps,
      card: gradeResult.cardItem,
      allCards: this.cards,
      prerenderedCards: this.necessaryData.value().predefinedCards,
    });

    const item = grade(
      gradeResult.cardItem.data,
      gradeResult.score,
      strategy.strategy,
      gradeResult.cardItem.created
    );

    this.pendingSaves.update((count) => count + 1);

    this.deckService
      .update(gradeResult.cardItem.id, item)
      .pipe(
        mergeMap(async (saveResult) => {
          if (saveResult.success === false) {
            this.showSaveError();
            return;
          }

          const today = dateToString(new Date());

          if (!this.studyStreak) {
            const studyStreakResult = await fetchStudyStreak();
            if (studyStreakResult.success) {
              this.studyStreak = studyStreakResult.value;
            }
          }

          if (!this.studyStreak) {
            return;
          }

          if (this.studyStreak.lastStudyDay === today) {
            return;
          }

          const increaseResult = await increaseStudyStreak();
          if (increaseResult.success === false) {
            this.showSaveError();
            return;
          }
          this.studyStreak = increaseResult.value;
        }),
        finalize(() => {
          this.pendingSaves.update((count) => count - 1);
          if (this.pendingSaves() === 0) {
            this.updateHasCardsLeftForToday();
          }
        })
      )
      .pipe(takeUntil(this.destroy$))
      .subscribe();
  }

  showSaveError() {
    this.dialog
      .open(AlertComponent, {
        disableClose: true,
        data: {
          message:
            'Something went wrong while saving your progress. Please try again.',
          confirmationButtonLabel: 'Reload this page',
        },
      })
      .afterClosed()
      .subscribe(() => {
        location.reload();
      });
  }

  ngOnDestroy(): void {
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    this.destroy$.next(null);
    this.destroy$.complete();
  }
}
