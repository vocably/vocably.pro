import { Injectable } from '@angular/core';
import { CardItem, CardItemData, Result } from '@vocably/model';
import { from, Observable } from 'rxjs';
import { DeckStoreService } from './deck-store.service';
import { DecksStoreService } from './decks-store.service';

/**
 * Card operations on the selected deck. They go through the local-first deck
 * store: the deck on the device changes right away and the change is synced
 * to the server in the background.
 */
@Injectable({
  providedIn: 'root',
})
export class DeckService {
  constructor(
    private deckStore: DeckStoreService,
    private decksStore: DecksStoreService
  ) {}

  private get language(): string {
    return this.deckStore.deck$.value.language;
  }

  public restore(cardItem: CardItem): Observable<Result<CardItem>> {
    return from(this.decksStore.store.restoreCard(this.language, cardItem));
  }

  public update(
    id: string,
    data: Partial<CardItemData>
  ): Observable<Result<CardItem>> {
    return from(this.decksStore.store.updateCard(this.language, id, data));
  }

  public delete(id: string): Observable<Result<unknown>> {
    return from(this.decksStore.store.removeCard(this.language, id));
  }
}
