import {
  Component,
  Element,
  Event,
  EventEmitter,
  forceUpdate,
  Fragment,
  h,
  Host,
  Method,
  Prop,
  State,
  Watch,
} from '@stencil/core';
import {
  AddCardPayload,
  AttachTagPayload,
  AudioPronunciationPayload,
  CardsLimit,
  DeleteTagPayload,
  DetachedCard,
  DetachTagPayload,
  GoogleLanguage,
  isDetachedCardItem,
  isGoogleTTSLanguage,
  languageList,
  QualityVotePayload,
  RelatedWordClickPayload,
  RateInteractionPayload,
  RemoveCardPayload,
  Result,
  TranslationCard,
  TranslationCards,
  UpdateCardPayload,
  UpdateTagPayload,
} from '@vocably/model';
import showdown from 'showdown';
import { subscribeToLocale, t } from '../../i18n';
import { sortLanguages } from './sortLanguages';
import {
  createTranslationCards,
  equalCards,
  getAddedToday,
} from '@vocably/model-operations';
import { isString } from 'lodash-es';

const mdConverter = new showdown.Converter();

export type ComponentExplanationState =
  | {
      state: 'none';
    }
  | {
      state: 'loading';
    }
  | {
      state: 'loaded';
      value: string;
    }
  | {
      state: 'error';
      error: string;
    };

@Component({
  tag: 'vocably-translation',
  styleUrl: 'translation.scss',
  shadow: true,
})
export class VocablyTranslation {
  @Prop() phrase: string;
  @Prop() result: Result<TranslationCards> | null = null;
  @Prop() loading: boolean = false;
  @Prop() existingSourceLanguages: GoogleLanguage[] = [];
  @Prop() existingTargetLanguages: GoogleLanguage[] = [];
  @Prop() askForRating: boolean = false;
  @Prop() sourceLanguage: string = '';
  @Prop() targetLanguage: string = '';
  @Prop() isUpdating: TranslationCard | null = null;
  @Prop() canCongratulate: boolean = false;
  @Prop() playAudioPronunciation: (
    payload: AudioPronunciationPayload
  ) => Promise<Result<true>>;
  @Prop() extensionPlatform: {
    name: string;
    url: string;
    platform:
      | 'chromeExtension'
      | 'edgeExtension'
      | 'safariExtension'
      | 'iosSafariExtension';
    paymentLink: string | false;
  };
  @Prop() updateCard: (
    payload: UpdateCardPayload
  ) => Promise<Result<TranslationCards>>;
  @Prop() attachTag: (
    data: AttachTagPayload
  ) => Promise<Result<TranslationCards>>;
  @Prop() detachTag: (
    data: DetachTagPayload
  ) => Promise<Result<TranslationCards>>;
  @Prop() updateTag: (
    data: UpdateTagPayload
  ) => Promise<Result<TranslationCards>>;
  @Prop() deleteTag: (
    data: DeleteTagPayload
  ) => Promise<Result<TranslationCards>>;
  @Prop() qualityVote?: (payload: QualityVotePayload) => Promise<void>;
  @Prop({ mutable: true }) disabled = false;
  @Prop() showLanguages: boolean = true;
  @Prop() hideChatGpt: boolean = false;
  @Prop() cardsLimit: CardsLimit = 'unlimited';
  @Prop() paymentLink: string = '';
  @Prop() explanation: ComponentExplanationState = { state: 'none' };
  @Prop() explanationAnimationDelay = 0;
  @Prop() isRetrying = false;
  @Prop() isLightweight = false;
  @Prop() isLoadingExtraWords = false;
  @Prop() isLoggedInUser = false;
  @Prop() relatedWordsClickable = false;
  // Keeps the add and remove buttons out of the first render while the deck is
  // still unknown, so a card that is already in the collection doesn't flash a
  // Learn button before it turns into the remove button.
  @Prop({ mutable: true }) hideActions = false;

  @Event() ratingInteraction: EventEmitter<RateInteractionPayload>;

  @Event() changeSourceLanguage: EventEmitter<string>;
  @Event() changeTargetLanguage: EventEmitter<string>;
  @Event() retry: EventEmitter<void>;
  @Event() removeCard: EventEmitter<RemoveCardPayload>;
  @Event() addCard: EventEmitter<AddCardPayload>;
  @Event() watchMePaying: EventEmitter<void>;
  @Event() relatedWordClick: EventEmitter<RelatedWordClickPayload>;

  @Element() el: HTMLElement;

  @State() addedToday = 0;
  @State() translationCards: TranslationCard[] = [];
  @State() extraCards: TranslationCard[] = [];
  /**
   * The card a signed out visitor asked to add, kept until it can actually be
   * added: signing in happens elsewhere, and the collection it has to be
   * checked against is only downloaded afterwards.
   *
   * Only the last one asked for - picking another card replaces it.
   */
  @State() cardToAdd: DetachedCard | null = null;

  @Watch('result')
  resultChanged(result: Result<TranslationCards> | null) {
    if (result === null || result.success === false) {
      this.addedToday = 0;
      this.translationCards = [];
      this.extraCards = [];
      return;
    }

    this.addedToday = getAddedToday(result.value.deck.cards, new Date()).length;
    this.translationCards = createTranslationCards({
      collection: result.value.deck.cards,
      analysisItems: result.value.items,
      language: result.value.sourceLanguage,
    });

    if (result.value.extraItems) {
      this.extraCards = createTranslationCards({
        collection: result.value.deck.cards,
        analysisItems: result.value.extraItems,
        language: result.value.sourceLanguage,
      });
    } else {
      this.extraCards = [];
    }
  }

  /**
   * The remembered card as it stands in one of the rendered lists, but only
   * once the visitor has signed in and the add is merely waiting for their
   * collection.
   *
   * While they are still signed out it is `null`: the card is remembered, yet
   * nothing about the buttons may change, as they are free to close the sign in
   * cover and pick another card instead.
   */
  private findPendingCard = (
    cards: TranslationCard[]
  ): TranslationCard | null => {
    const cardToAdd = this.cardToAdd;

    if (cardToAdd === null || !this.isLoggedInUser) {
      return null;
    }

    return cards.find((card) => equalCards(cardToAdd)(card.data)) ?? null;
  };

  /**
   * Adds the card the visitor picked before signing in, if there is one.
   *
   * To be called once they are signed in and their own collection has been
   * downloaded and handed over through `result`: only then can it be told
   * whether the card has to be added at all. The host is the one that knows
   * when that has happened, which is why this is asked for rather than guessed
   * at from the props.
   *
   * The add is emitted from here rather than from `vocably-translation-cards`
   * so that it travels the very same path a click does: the host puts the card
   * into `isUpdating`, hands the new deck back through `result`, and every
   * loader and interface change that follows an add happens on its own.
   */
  @Method()
  async addRememberedCard(): Promise<void> {
    if (this.cardToAdd === null || !this.isLoggedInUser) {
      return;
    }

    const result = this.result;

    if (!result || result.success === false) {
      return;
    }

    const card = this.findPendingCard([
      ...this.translationCards,
      ...this.extraCards,
    ]);

    // One attempt only, so a second call has nothing left to do: a failed add
    // comes back as an error `result`, and retrying it behind the visitor's
    // back would take the page away from them over and over.
    this.cardToAdd = null;

    // The collection may well contain the card already - added on another
    // device, or in the very tab the visitor has just signed in from. A card
    // that is no longer detached is a card there is nothing left to do about.
    if (card === null || !isDetachedCardItem(card)) {
      return;
    }

    // Over the free plan limit the add button opens the upgrade panel instead
    // of adding, and that panel belongs to a click on a card. The remembered
    // add is dropped, leaving the visitor with the button they came for.
    if (!this.canAdd) {
      return;
    }

    this.addCard.emit({
      translationCards: result.value,
      card,
    });
  }

  private get canAdd(): boolean {
    return !!(
      this.cardsLimit === 'unlimited' ||
      !this.paymentLink ||
      (this.result &&
        this.result.success &&
        this.result.value.deck.cards.length < this.cardsLimit.maxCards) ||
      (this.result &&
        this.result.success &&
        this.cardsLimit.cardsPerDay > this.addedToday)
    );
  }

  private unsubLocale: (() => void) | undefined;

  connectedCallback() {
    if (isString(this.el.getAttribute('result'))) {
      this.result = JSON.parse(this.el.getAttribute('result')!);
    }

    if (isString(this.el.getAttribute('isLightweight'))) {
      this.isLightweight = JSON.parse(this.el.getAttribute('isLightweight')!);
    }

    if (isString(this.el.getAttribute('showLanguages'))) {
      this.showLanguages = JSON.parse(this.el.getAttribute('showLanguages')!);
    }

    if (isString(this.el.getAttribute('hideActions'))) {
      this.hideActions = JSON.parse(this.el.getAttribute('hideActions')!);
    }

    this.resultChanged(this.result);
    this.unsubLocale = subscribeToLocale(this.el, () => forceUpdate(this.el));
  }

  disconnectedCallback() {
    this.unsubLocale?.();
  }

  @Method()
  async play() {
    const playSoundElement =
      this.el.shadowRoot &&
      this.el.shadowRoot.querySelector('vocably-play-sound');

    if (!playSoundElement) {
      return;
    }

    playSoundElement.play();
  }

  private askForRatingContainer: HTMLDivElement | undefined;

  render() {
    const sourceLanguageSelector = this.result && this.result.success && (
      <vocably-hint-selector
        hint={t('translation.i_study')}
        shrinkSmall={true}
        disabled={this.loading || this.disabled}
        onChoose={(event) => this.changeSourceLanguage.emit(event.detail)}
        value={this.sourceLanguage}
        optionGroups={[
          [
            '',
            Object.keys(languageList)
              .map((code) => {
                return [code, t(`nominative_${code}`)] as any;
              })
              .sort(sortLanguages(this.existingSourceLanguages)),
          ],
        ]}
      ></vocably-hint-selector>
    );

    const targetLanguageSelector = this.result && this.result.success && (
      <vocably-hint-selector
        hint={t('translation.i_speak')}
        shrinkSmall={true}
        disabled={this.loading || this.disabled}
        onChoose={(event) => this.changeTargetLanguage.emit(event.detail)}
        value={this.targetLanguage}
        optionGroups={[
          [
            '',
            Object.keys(languageList)
              .map((code) => {
                return [code, t(`nominative_${code}`)] as any;
              })
              .sort(sortLanguages(this.existingTargetLanguages)),
          ],
        ]}
      ></vocably-hint-selector>
    );

    const showChatGpt =
      !this.hideChatGpt &&
      this.result &&
      this.result.success &&
      this.result.value.aiThinksItIs;

    const canAdd = this.canAdd;

    const isOkayToAskForRating = this.askForRating && canAdd;

    // A card that is only waiting for the collection to arrive is already being
    // added as far as the visitor is concerned, so it shows the spinner the
    // click would have given it - and, just as during an add, no other card can
    // be clicked in the meantime.
    const isUpdating =
      this.isUpdating ??
      this.findPendingCard([...this.translationCards, ...this.extraCards]);

    return (
      <Host data-test="translation-container">
        <div class="vocably-loading-container">
          {!this.result && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <vocably-spinner></vocably-spinner>
              <div style={{ fontSize: '13px' }}>
                {t('translation.generating')}
              </div>
            </div>
          )}
          {this.result && this.result.success === false && (
            <div class="vocably-error-state" role="alert">
              <div class="vocably-error-state-icon">
                <vocably-icon-error></vocably-icon-error>
              </div>
              <div class="vocably-error-state-title">
                {t('translation.error_title')}
              </div>
              <div class="vocably-error-state-message">
                {t('translation.error')}
              </div>
              <button
                class="vocably-error-state-retry"
                onClick={() => this.retry.emit()}
                disabled={this.isRetrying}
              >
                {this.isRetrying ? (
                  <vocably-inline-loader></vocably-inline-loader>
                ) : (
                  <vocably-icon-reload></vocably-icon-reload>
                )}
                {t('translation.retry')}
              </button>
            </div>
          )}
          {this.result && this.result.success === true && (
            <Fragment>
              {this.showLanguages && (
                <div class="vocably-mb-18 vocably-language-selector">
                  <div class="vocably-language-wrapper">
                    {sourceLanguageSelector}
                  </div>
                  <vocably-icon-arrow-right class="vocably-from-to"></vocably-icon-arrow-right>
                  <div class="vocably-language-wrapper">
                    {targetLanguageSelector}
                  </div>
                </div>
              )}
              {showChatGpt && (
                <div class="padding-left-12 vocably-bottom-12-border">
                  <div class="vocably-small vocably-muted vocably-mb-4">
                    {t('translation.ai_thinks')}{' '}
                  </div>
                  <span class="vocably-emphasized">
                    {isGoogleTTSLanguage(this.result.value.sourceLanguage) && (
                      <vocably-play-sound
                        text={this.phrase}
                        language={this.result.value.sourceLanguage}
                        playAudioPronunciation={this.playAudioPronunciation}
                      />
                    )}
                    {this.phrase}
                  </span>{' '}
                  {t('translation.means')}{' '}
                  <i>{this.result.value.aiThinksItIs}</i>
                </div>
              )}
              {/*
                The cards' events bubble out of this element under the same
                names as its own, so each handler stops the original before
                re-emitting it. Otherwise listeners get every event twice.
              */}
              <vocably-translation-cards
                cards={this.translationCards}
                translationCards={this.result.value}
                canAdd={canAdd}
                cardsLimit={this.cardsLimit}
                paymentLink={this.paymentLink}
                canCongratulate={this.canCongratulate}
                isUpdating={isUpdating}
                disabled={this.disabled}
                isLightweight={this.isLightweight}
                isLoggedInUser={this.isLoggedInUser}
                hideActions={this.hideActions}
                playAudioPronunciation={this.playAudioPronunciation}
                updateCard={this.updateCard}
                attachTag={this.attachTag}
                detachTag={this.detachTag}
                updateTag={this.updateTag}
                deleteTag={this.deleteTag}
                qualityVote={this.qualityVote}
                relatedWordsClickable={this.relatedWordsClickable}
                onRelatedWordClick={(e) => {
                  e.stopPropagation();
                  this.relatedWordClick.emit(e.detail);
                }}
                onRemoveCard={(e) => {
                  e.stopPropagation();
                  this.removeCard.emit(e.detail);
                }}
                onAddCard={(e) => {
                  e.stopPropagation();
                  this.addCard.emit(e.detail);
                }}
                onAddCardIntent={(e) => {
                  this.cardToAdd = e.detail.card.data;
                }}
                onWatchMePaying={(e) => {
                  e.stopPropagation();
                  this.watchMePaying.emit();
                }}
                onResultUpdated={(e) => {
                  this.result = e.detail;
                }}
              ></vocably-translation-cards>
              <vocably-animated-content-wrapper
                delay={this.explanationAnimationDelay}
                class="explanation-frame"
              >
                {this.explanation.state !== 'none' && (
                  <div class="vocably-pt-12">
                    <section
                      class={{
                        'explanation-panel': true,
                        'explanation-panel-error':
                          this.explanation.state === 'error',
                      }}
                    >
                      {this.explanation.state === 'loading' && (
                        <div class="explanation-status">
                          {t('translation.requesting_ai')}
                          <vocably-inline-loader class="explanation-loader"></vocably-inline-loader>
                        </div>
                      )}
                      {this.explanation.state === 'error' && (
                        <div class="explanation-status">
                          {this.explanation.error}
                        </div>
                      )}
                      {this.explanation.state === 'loaded' && (
                        <div
                          class="explanation"
                          innerHTML={mdConverter.makeHtml(
                            this.explanation.value
                          )}
                        ></div>
                      )}
                    </section>
                  </div>
                )}
                {this.extraCards.length > 0 && (
                  <div class="vocably-pt-12">
                    <vocably-translation-cards
                      cards={this.extraCards}
                      translationCards={this.result.value}
                      canAdd={canAdd}
                      cardsLimit={this.cardsLimit}
                      paymentLink={this.paymentLink}
                      canCongratulate={this.canCongratulate}
                      isUpdating={isUpdating}
                      disabled={this.disabled}
                      isLightweight={this.isLightweight}
                      isLoggedInUser={this.isLoggedInUser}
                      hideActions={this.hideActions}
                      playAudioPronunciation={this.playAudioPronunciation}
                      updateCard={this.updateCard}
                      attachTag={this.attachTag}
                      detachTag={this.detachTag}
                      updateTag={this.updateTag}
                      deleteTag={this.deleteTag}
                      qualityVote={this.qualityVote}
                      relatedWordsClickable={this.relatedWordsClickable}
                      onRelatedWordClick={(e) => {
                        e.stopPropagation();
                        this.relatedWordClick.emit(e.detail);
                      }}
                      onRemoveCard={(e) => {
                        e.stopPropagation();
                        this.removeCard.emit(e.detail);
                      }}
                      onAddCard={(e) => {
                        e.stopPropagation();
                        this.addCard.emit(e.detail);
                      }}
                      onAddCardIntent={(e) => {
                        this.cardToAdd = e.detail.card.data;
                      }}
                      onWatchMePaying={(e) => {
                        e.stopPropagation();
                        this.watchMePaying.emit();
                      }}
                      onResultUpdated={(e) => {
                        this.result = e.detail;
                      }}
                    ></vocably-translation-cards>
                  </div>
                )}
                {this.isLoadingExtraWords && (
                  <div
                    class="vocably-pt-12"
                    style={{
                      paddingLeft: '12px',
                      fontSize: '13px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <span>{t('translation.requests_extra_items')}</span>
                    <vocably-inline-loader></vocably-inline-loader>
                  </div>
                )}
              </vocably-animated-content-wrapper>
              {isOkayToAskForRating && (
                <div
                  class="vocably-rate-container"
                  ref={(el) => (this.askForRatingContainer = el)}
                >
                  <div style={{ paddingTop: '12px' }}>
                    <vocably-rate
                      platform={this.extensionPlatform}
                      onUserSelected={(choiceEvent) => {
                        switch (choiceEvent.detail) {
                          case 'review':
                          case 'feedback':
                            break;
                          case 'later':
                            this.askForRatingContainer &&
                              this.askForRatingContainer.classList.add(
                                'vocably-rate-container-hidden'
                              );
                            break;
                          case 'never':
                            this.askForRatingContainer &&
                              this.askForRatingContainer.classList.add(
                                'vocably-rate-container-hidden'
                              );
                            break;
                        }

                        this.ratingInteraction.emit(choiceEvent.detail);
                      }}
                    ></vocably-rate>
                  </div>
                </div>
              )}
              {this.loading && (
                <div class="vocably-reload" data-test="reload">
                  <vocably-spinner></vocably-spinner>
                </div>
              )}
            </Fragment>
          )}
        </div>
      </Host>
    );
  }
}
