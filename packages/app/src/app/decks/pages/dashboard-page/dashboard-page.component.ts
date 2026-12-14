import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { IonicModule } from '@ionic/angular';
import { byDate, CardItem, TagItem } from '@vocably/model';
import { studyPlan } from '@vocably/srs';
import { BehaviorSubject, combineLatest, Subject, takeUntil } from 'rxjs';
import { isDesktop } from '../../../../browser';
import { CardComponent } from '../../card/card.component';
import { DeckStoreService } from '../../deck-store.service';
import { DecksStoreService } from '../../decks-store.service';
import { MatIcon } from '@angular/material/icon';
import { MatChip, MatChipRemove, MatChipSet } from '@angular/material/chips';
import { TagsDropdownComponent } from '../../../tags/tags-dropdown/tags-dropdown.component';
import { filterByTags, getTagFilter } from '../../../../filterByTags';
import { getStudySettings } from '../../../../study-settings';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard-page.component.html',
  styleUrls: ['./dashboard-page.component.scss'],
  imports: [
    CardComponent,
    IonicModule,
    NgTemplateOutlet,
    RouterLink,
    TranslocoModule,
    MatIcon,
    MatChipSet,
    MatChip,
    MatChipRemove,
    TagsDropdownComponent,
  ],
})
export class DashboardPageComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject();

  @ViewChild(TagsDropdownComponent) tagsDropdown?: TagsDropdownComponent;

  public tags: TagItem[] = [];

  public allCards$ = new BehaviorSubject<CardItem[]>([]);
  public selectedTags$ = new BehaviorSubject<TagItem[]>([]);
  public noTags$ = new BehaviorSubject<boolean>(false);

  public cardItems: CardItem[] = [];
  public stats = { due: 0, expired: 0, new: 0, tomorrow: 0 };

  public isDesktop = isDesktop;

  private language = '';

  constructor(
    public deckStore: DeckStoreService,
    private decksStore: DecksStoreService
  ) {}

  ngOnInit(): void {
    this.deckStore.deck$.pipe(takeUntil(this.destroy$)).subscribe((deck) => {
      this.allCards$.next([...deck.cards].sort(byDate));
      this.tags = deck.tags;
      this.language = deck.language;

      const tagFilter = getTagFilter(this.decksStore.container(deck.language));
      this.noTags$.next(tagFilter.noTags);
      this.selectedTags$.next(
        deck.tags.filter((tag) => tagFilter.tagIds.includes(tag.id))
      );
    });

    combineLatest([this.selectedTags$, this.noTags$])
      .pipe(takeUntil(this.destroy$))
      .subscribe(([selectedTags, noTags]) => {
        if (!this.language) {
          return;
        }

        this.saveTagFilter(selectedTags, noTags);
      });

    combineLatest([this.allCards$, this.selectedTags$, this.noTags$])
      .pipe(takeUntil(this.destroy$))
      .subscribe(([allCards, selectedTags, noTags]) => {
        this.cardItems = filterByTags(allCards, {
          noTags,
          tagIds: selectedTags.map((tag) => tag.id),
        });

        // Same limits as the study page applies to `slice`
        const studySettings = getStudySettings();
        const today = new Date();
        const plan = studyPlan({
          today,
          list: this.cardItems,
          maxCards: studySettings.cardsPerSession,
          maxNewCards: studySettings.maxNewCardsPerDay,
        });
        this.stats = {
          due: plan.today.length,
          expired: plan.expired.length,
          new: plan.notStarted.length,
          tomorrow: plan.tomorrow.length,
        };
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next(null);
    this.destroy$.complete();
  }

  // The filter is kept with the deck on the device, as in the mobile app.
  private saveTagFilter(selectedTags: TagItem[], noTags: boolean): void {
    const container = this.decksStore.container(this.language);
    if (!container) {
      return;
    }

    const current = getTagFilter(container);
    const tagIds = selectedTags.map((tag) => tag.id);
    const isSame =
      current.noTags === noTags &&
      current.tagIds.length === tagIds.length &&
      current.tagIds.every((id, index) => id === tagIds[index]);
    if (isSame) {
      return;
    }

    this.decksStore.store.storeDeck({ ...container, selectedTags, noTags });
  }

  onSelectTags(tags: TagItem[]): void {
    this.selectedTags$.next(tags);
  }

  onNoTags(noTags: boolean): void {
    this.noTags$.next(noTags);
  }

  removeTag(tag: TagItem): void {
    this.tagsDropdown?.toggle(tag);
  }
}
