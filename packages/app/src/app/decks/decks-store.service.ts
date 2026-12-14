import { Injectable, NgZone } from '@angular/core';
import * as Sentry from '@sentry/browser';
import {
  createDecksStore,
  createIndexedDbStorage,
  DecksIdentity,
  DecksSnapshot,
  DecksStore,
  LanguageContainerDeck,
} from '@vocably/decks';
import { getCurrentUser } from 'aws-amplify/auth';
import { LanguageDeck, Result } from '@vocably/model';
import { BehaviorSubject, distinctUntilChanged, map, Observable } from 'rxjs';

const getDecksIdentity = async (): Promise<DecksIdentity> => {
  try {
    const { userId } = await getCurrentUser();
    return { type: 'user', id: userId };
  } catch {
    return { type: 'none' };
  }
};

const sameLanguages = (a: string[], b: string[]) =>
  a.length === b.length && a.every((language, index) => language === b[index]);

/**
 * The user's language decks, kept on the device in IndexedDB and synced to the
 * server by `@vocably/decks`, the way the mobile app and the website do it.
 *
 * Every card, tag and deck change goes through `store`: it is applied to the
 * local deck right away and queued for the server.
 *
 * The website is served from the same origin and uses the same database and
 * keys (`packages/www/src/search/decksStore.ts`), so both share the decks.
 */
@Injectable({
  providedIn: 'root',
})
export class DecksStoreService {
  public readonly store: DecksStore;
  public readonly snapshot$: BehaviorSubject<DecksSnapshot>;
  public readonly languages$: Observable<string[]>;

  private refreshingLanguages = new Map<
    string,
    Promise<Result<LanguageDeck>>
  >();

  constructor(zone: NgZone) {
    this.store = createDecksStore({
      storage: createIndexedDbStorage(),
      getIdentity: getDecksIdentity,
      onStorageError: (error) => {
        console.error('Unable to save the decks', error);
        Sentry.captureException(error);
      },
    });

    this.snapshot$ = new BehaviorSubject(this.store.getSnapshot());
    // IndexedDB callbacks may run outside of the Angular zone.
    this.store.subscribe(() =>
      zone.run(() => this.snapshot$.next(this.store.getSnapshot()))
    );

    this.languages$ = this.snapshot$.pipe(
      map((snapshot) => Object.keys(snapshot.decks)),
      distinctUntilChanged(sameLanguages)
    );
  }

  public get snapshot(): DecksSnapshot {
    return this.snapshot$.value;
  }

  public get languages(): string[] {
    return Object.keys(this.snapshot.decks);
  }

  public container(language: string): LanguageContainerDeck | undefined {
    return this.snapshot.decks[language];
  }

  /**
   * `store.refreshLanguage`, with the calls made while one for the same
   * language is running sharing its request: the app start and the deck page
   * both refresh the selected deck.
   */
  public refreshLanguage(language: string): Promise<Result<LanguageDeck>> {
    let refreshing = this.refreshingLanguages.get(language);

    if (!refreshing) {
      refreshing = this.store
        .refreshLanguage(language)
        .catch(
          (error): Result<LanguageDeck> => ({
            success: false,
            reason: 'Unable to refresh the deck.',
            extra: error,
          })
        )
        .finally(() => this.refreshingLanguages.delete(language));
      this.refreshingLanguages.set(language, refreshing);
    }

    return refreshing;
  }

  /**
   * Reads the decks stored on the device and, when there are none, waits for
   * the server ones.
   */
  public async ready(): Promise<void> {
    await this.store.load();

    if (this.languages.length === 0) {
      await this.store.refresh();
    }
  }
}
