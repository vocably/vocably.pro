import { NgIf } from '@angular/common';
import { Component, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { IonicModule } from '@ionic/angular';
import { GoogleLanguage } from '@vocably/model';
import { merge, Subject, takeUntil } from 'rxjs';
import { RefreshService } from '../refresh.service';
import { DeckListStoreService } from './deck-list-store.service';
import { DecksStoreService } from './decks-store.service';

@Component({
  selector: 'app-decks',
  templateUrl: './decks.component.html',
  imports: [NgIf, IonicModule, RouterOutlet, TranslocoModule],
})
export class DecksComponent implements OnDestroy {
  private destroy$ = new Subject();

  isLoading = true;

  constructor(
    decksListStore: DeckListStoreService,
    private refreshService: RefreshService,
    private decksStore: DecksStoreService
  ) {
    decksStore.languages$
      .pipe(takeUntil(this.destroy$))
      .subscribe((languages) =>
        decksListStore.store(languages as GoogleLanguage[])
      );

    merge(decksListStore.reload$, refreshService.refresh$)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.refresh());

    document.addEventListener('visibilitychange', this.onVisibilityChange);

    this.start();
  }

  ngOnDestroy(): void {
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    this.destroy$.next(null);
    this.destroy$.complete();
  }

  /**
   * Shows the decks stored on the device right away, refreshes the selected
   * deck first, so the one the user lands on is up to date, then the rest.
   * Only a device without decks waits for the server.
   */
  private async start() {
    const { store } = this.decksStore;

    await store.load();

    if (this.decksStore.languages.length > 0) {
      this.isLoading = false;
    }

    const { selectedLanguage } = this.decksStore.snapshot;
    if (selectedLanguage) {
      await this.decksStore.refreshLanguage(selectedLanguage);
    }

    await store.refresh();
    this.isLoading = false;

    if (this.decksStore.snapshot.status === 'error') {
      throw new Error('Unable to load the decks.');
    }
  }

  private async refresh() {
    this.refreshService.register('decks-list');
    try {
      await this.decksStore.store.refresh();
    } finally {
      this.refreshService.unregister('decks-list');
    }
  }

  // The extension saves cards straight to the server.
  private onVisibilityChange = () => {
    if (document.visibilityState === 'visible') {
      this.decksStore.store.refresh();
    }
  };
}
