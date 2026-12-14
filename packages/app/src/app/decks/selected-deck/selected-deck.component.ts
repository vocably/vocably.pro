import { AsyncPipe, NgIf } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterOutlet,
} from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { GoogleLanguage } from '@vocably/model';
import {
  combineLatest,
  distinctUntilChanged,
  filter,
  map,
  startWith,
  Subject,
  switchMap,
  takeUntil,
  tap,
  withLatestFrom,
} from 'rxjs';
import { DeckSelectorComponent } from '../../components/deck-selector/deck-selector.component';
import { HeaderComponent } from '../../header/header.component';
import { RouterParamsService } from '../../router-params.service';
import { DeckListStoreService } from '../deck-list-store.service';
import { DeckStoreService } from '../deck-store.service';
import { DecksStoreService } from '../decks-store.service';

@Component({
  selector: 'app-selected-deck',
  templateUrl: './selected-deck.component.html',
  styleUrls: ['./selected-deck.component.scss'],
  imports: [
    NgIf,
    HeaderComponent,
    DeckSelectorComponent,
    IonicModule,
    RouterOutlet,
    AsyncPipe,
    TranslocoModule,
  ],
})
export class SelectedDeckComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject();

  public isLoading = true;
  public language: GoogleLanguage | '' = '';
  cleanScreen = false;
  hideHeader = false;
  hideYourCards = false;
  title = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public deckListStore: DeckListStoreService,
    public deckStore: DeckStoreService,
    decksStore: DecksStoreService,
    routerParams: RouterParamsService
  ) {
    routerParams.data$.pipe(takeUntil(this.destroy$)).subscribe((data) => {
      this.cleanScreen = data['cleanScreen'] ?? false;
      this.hideHeader = data['hideHeader'] ?? this.cleanScreen;
      this.hideYourCards = data['hideYourCards'] ?? false;
      this.title = data['title'] ?? '';
    });

    combineLatest([this.deckListStore.decks$, this.route.params])
      .pipe(takeUntil(this.destroy$))
      .subscribe(([decks, params]) => {
        if (!decks.includes(params['language'])) {
          this.router.navigate(['../'], {
            relativeTo: this.route,
            replaceUrl: true,
          });
        }
      });

    const language$ = this.router.events.pipe(
      takeUntil(this.destroy$),
      filter((event) => event instanceof NavigationEnd),
      startWith(null),
      withLatestFrom(this.route.params),
      map(([_, params]): GoogleLanguage => params['language']),
      filter((language) => this.deckListStore.decks$.value.includes(language)),
      // Every navigation within the deck picks up the server changes.
      tap((language) => {
        decksStore.refreshLanguage(language);
      }),
      distinctUntilChanged(),
      tap((language) => {
        this.language = language;
        decksStore.store.selectLanguage(language);
      })
    );

    // The deck stored on the device is shown right away and follows every
    // local change and refresh.
    language$
      .pipe(
        switchMap((language) =>
          decksStore.snapshot$.pipe(
            map((snapshot) => snapshot.decks[language]?.deck),
            distinctUntilChanged()
          )
        ),
        takeUntil(this.destroy$)
      )
      .subscribe((deck) => {
        this.isLoading = deck === undefined;
        if (deck) {
          this.deckStore.store(deck);
        }
      });
  }

  ngOnInit(): void {}

  ngOnDestroy(): void {
    this.destroy$.next(null);
    this.destroy$.complete();
  }

  changeLanguage(language: string) {
    this.router.navigate(['deck', language]);
  }
}
