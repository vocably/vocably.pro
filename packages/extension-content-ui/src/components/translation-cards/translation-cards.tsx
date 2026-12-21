import {
  Component,
  Element,
  Event,
  EventEmitter,
  forceUpdate,
  h,
  Host,
  Prop,
  State,
  Watch,
} from '@stencil/core';
import { isItem } from '@vocably/crud';
import {
  AddCardPayload,
  AttachTagPayload,
  AudioPronunciationPayload,
  Card,
  CardItem,
  CardsLimit,
  DeleteTagPayload,
  DetachTagPayload,
  isCardItem,
  isDetachedCardItem,
  QualityVotePayload,
  RelatedWordClickPayload,
  RemoveCardPayload,
  Result,
  TagCandidate,
  TagItem,
  TranslationCard,
  TranslationCards,
  UpdateCardPayload,
  UpdateTagPayload,
} from '@vocably/model';
import { subscribeToLocale, t } from '../../i18n';
import { QualityVoteChange } from '../quality-vote/quality-vote';
import { getSelectedTagIds } from '../translation/getSelectedTagIds';
import { toLocationHash } from '@vocably/sulna';
import { cardToLocationHash } from '@vocably/model-operations';

// Keep in sync with $cover-slide-duration in translation-cards.scss
const coverSlideDuration = 300;
// The quality vote cover closes this long after the vote, so the highlighted
// button is seen.
const closeAfterVoteDelay = 500;

// What slides over a card: the sign in invitation or the quality vote.
type CoverType = 'sign-in' | 'quality-vote';

// The card layout is set inline rather than in translation-cards.scss. On a
// prerendered page `vocably-translation` moves the prerendered cards into its
// shadow root when it hydrates, and this component's stylesheet reaches that
// root only once the component renders again. Without the inline layout, the
// vote button falls into the normal flow on the left for those frames.

// A single stacking cell, so the card cover can be placed on top of the card
// content and stretch the card if it needs more space.
const containerStyle = {
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
};

// The card actions follow the card source in the DOM, for the tab order, but
// sit in the top right corner of the card container. The top offset aligns the
// buttons with the card text, keep it in sync with $card-action-offset in
// translation-cards.scss.
const cardActionStyle = {
  position: 'absolute',
  top: '-0.3em',
  right: '0',
};

const safeActionAreaStyle = {
  gridArea: '1 / 1',
  paddingRight: '34px',
};

// Sits in the bottom right corner of the card, centered under the 24px wide
// actions above it.
const voteButtonStyle = {
  gridArea: '1 / 1',
  alignSelf: 'end',
  justifySelf: 'end',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '24px',
  height: '18px',
  padding: '0',
  border: 'none',
  background: 'none',
  lineHeight: '0',
};

@Component({
  tag: 'vocably-translation-cards',
  styleUrl: 'translation-cards.scss',
  shadow: false,
})
export class VocablyTranslationCards {
  @Prop() cards: TranslationCard[];
  @Prop() translationCards: TranslationCards;
  @Prop() canAdd: boolean = true;
  @Prop() cardsLimit: CardsLimit = 'unlimited';
  @Prop() paymentLink: string = '';
  @Prop() canCongratulate: boolean = false;
  @Prop() isUpdating: TranslationCard | null = null;
  @Prop({ mutable: true }) disabled = false;
  @Prop() isLightweight = false;
  @Prop() isLoggedInUser = false;
  // Hides the add and remove buttons while the deck they depend on is still
  // unknown. The space they occupy is reserved by `.vocably-safe-action-area`,
  // so revealing them later doesn't reflow the card.
  @Prop() hideActions = false;
  @Prop() playAudioPronunciation: (
    payload: AudioPronunciationPayload
  ) => Promise<Result<true>>;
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
  // Shows the related words as buttons that emit `relatedWordClick`. Off
  // where nothing handles the event.
  @Prop() relatedWordsClickable = false;

  @Event() removeCard: EventEmitter<RemoveCardPayload>;
  @Event() addCard: EventEmitter<AddCardPayload>;
  // A signed out visitor gets the sign in cover instead of the add, so the card
  // they picked is announced separately. `vocably-translation` remembers it and
  // adds it once they are signed in.
  @Event({ bubbles: true }) addCardIntent: EventEmitter<AddCardPayload>;
  @Event() watchMePaying: EventEmitter<void>;
  @Event() resultUpdated: EventEmitter<Result<TranslationCards>>;
  @Event() relatedWordClick: EventEmitter<RelatedWordClickPayload>;

  @State() saveCardClicked = false;
  @State() addedItemIndex = -1;
  @State() congratulateItemIndex = -1;
  @State() addAttemptIndex = -1;
  @State() cover: { type: CoverType; itemIndex: number } | null = null;
  @State() coverHiding = false;
  @State() removing: {
    card: CardItem;
    tag: TagItem;
  } | null = null;

  @Element() el: HTMLElement;

  private unsubLocale: (() => void) | undefined;
  private coverHideTimeout: ReturnType<typeof setTimeout> | undefined;
  private closeAfterVoteTimeout: ReturnType<typeof setTimeout> | undefined;

  // Signed out visitors get 'unlimited' as well, so the limit alone does not
  // tell a premium user apart.
  private get isPaid(): boolean {
    return this.isLoggedInUser && this.cardsLimit === 'unlimited';
  }

  connectedCallback() {
    this.unsubLocale = subscribeToLocale(this.el, () => forceUpdate(this.el));
  }

  disconnectedCallback() {
    this.unsubLocale?.();
    clearTimeout(this.coverHideTimeout);
    clearTimeout(this.closeAfterVoteTimeout);
  }

  /**
   * An add does not always start with a click in here: a card picked while
   * signed out is added by `vocably-translation` once the visitor has signed in
   * and their collection has arrived. The card being added shows up as
   * `isUpdating` either way, so the congratulation follows that rather than the
   * click.
   */
  @Watch('isUpdating')
  isUpdatingChanged(card: TranslationCard | null) {
    if (
      card === null ||
      !isDetachedCardItem(card) ||
      this.congratulateItemIndex !== -1
    ) {
      return;
    }

    // -1 for a card of the other list, which is exactly the "nothing to
    // congratulate" value.
    this.congratulateItemIndex = this.cards.indexOf(card);
  }

  private showCover = (type: CoverType, itemIndex: number) => {
    clearTimeout(this.coverHideTimeout);
    clearTimeout(this.closeAfterVoteTimeout);
    this.coverHiding = false;
    this.cover = { type, itemIndex };
  };

  private hideCover = () => {
    clearTimeout(this.coverHideTimeout);
    clearTimeout(this.closeAfterVoteTimeout);
    this.coverHiding = true;
    this.coverHideTimeout = setTimeout(() => {
      this.cover = null;
      this.coverHiding = false;
    }, coverSlideDuration);
  };

  private onQualityVote = (
    card: TranslationCard,
    { vote, previousVote }: QualityVoteChange
  ) => {
    const translationCards = this.translationCards;

    this.qualityVote?.({
      vote,
      previousVote,
      card: card.data,
      cards: this.cards.map((card) => card.data),
      // A reverse look up starts from the text in the target language.
      query: translationCards.target ?? translationCards.source,
      sourceLanguage: translationCards.sourceLanguage,
      targetLanguage: translationCards.targetLanguage,
      direction: translationCards.target === undefined ? 'direct' : 'reverse',
    });

    clearTimeout(this.closeAfterVoteTimeout);
    // After taking the vote back, the cover stays, so the user can vote again.
    if (vote === null) {
      return;
    }
    this.closeAfterVoteTimeout = setTimeout(
      this.hideCover,
      closeAfterVoteDelay
    );
  };

  private renderCover(card: TranslationCard, itemIndex: number) {
    if (this.cover === null || this.cover.itemIndex !== itemIndex) {
      return null;
    }

    if (this.cover.type === 'sign-in' && this.isLoggedInUser) {
      return null;
    }

    return (
      <div
        data-test={`${this.cover.type}-cover`}
        class={{
          'vocably-card-cover': true,
          'vocably-card-cover-hiding': this.coverHiding,
        }}
      >
        <div class="vocably-card-cover-panel">
          {this.cover.type === 'sign-in' && (
            <vocably-sign-in
              onDismiss={this.hideCover}
              source={card.data.source}
              sourceLanguage={this.translationCards.sourceLanguage}
              targetLanguage={this.translationCards.targetLanguage}
            ></vocably-sign-in>
          )}
          {this.cover.type === 'quality-vote' && (
            <vocably-quality-vote
              onDismiss={this.hideCover}
              onVote={(event) => this.onQualityVote(card, event.detail)}
            ></vocably-quality-vote>
          )}
        </div>
      </div>
    );
  }

  private overlay: HTMLElement | null = null;
  private tagsMenu: HTMLElement | null = null;

  private makeUpdateCard =
    (card: TranslationCard) =>
    async (data: Partial<Card>): Promise<Result<TranslationCards>> => {
      const result = await this.updateCard({
        card,
        data,
        translationCards: this.translationCards,
      });

      if (result.success === true) {
        this.resultUpdated.emit(result);
      }

      return result;
    };

  private showTagMenu(caller: HTMLElement, cardId: string) {
    if (this.overlay) {
      this.overlay.remove();
    }

    if (this.tagsMenu) {
      this.tagsMenu.remove();
    }

    const tagsMenu = document.createElement('vocably-tags-menu');
    tagsMenu.existingItems = this.translationCards.deck.tags;
    tagsMenu.selectedItems = getSelectedTagIds(this.cards, cardId);

    const callerPosition = caller.getBoundingClientRect();
    tagsMenu.style.position = 'absolute';
    tagsMenu.style.left = `${window.scrollX + callerPosition.right}px`;
    tagsMenu.style.transform = `translate(-100%, 0)`;

    tagsMenu.saveTag = async (tag: TagCandidate): Promise<Result<any>> => {
      this.disabled = true;

      const result = await (isItem(tag)
        ? this.updateTag({
            tag,
            translationCards: this.translationCards,
          })
        : this.attachTag({
            cardId,
            tag,
            translationCards: this.translationCards,
          }));

      this.disabled = false;

      if (result.success) {
        this.resultUpdated.emit(result);
        tagsMenu.existingItems = result.value.deck.tags;
        tagsMenu.selectedItems = getSelectedTagIds(
          result.value.deck.cards,
          cardId
        );

        console.log('selected itesm', tagsMenu.selectedItems);
      }

      return result;
    };

    tagsMenu.deleteTag = async (tag: TagItem): Promise<Result<unknown>> => {
      this.disabled = true;

      const result = await this.deleteTag({
        tag,
        translationCards: this.translationCards,
      });

      this.disabled = false;

      if (result.success) {
        this.resultUpdated.emit(result);
        tagsMenu.existingItems = result.value.deck.tags;
        tagsMenu.selectedItems = getSelectedTagIds(
          result.value.deck.cards,
          cardId
        );
      }

      return result;
    };

    tagsMenu.attachTag = async (tag: TagItem): Promise<Result<unknown>> => {
      this.disabled = true;

      const result = await this.attachTag({
        translationCards: this.translationCards,
        tag,
        cardId,
      });

      this.disabled = false;

      if (result.success) {
        this.resultUpdated.emit(result);
        tagsMenu.existingItems = result.value.deck.tags;
        tagsMenu.selectedItems = getSelectedTagIds(
          result.value.deck.cards,
          cardId
        );
      }

      return result;
    };

    tagsMenu.detachTag = async (tag: TagItem): Promise<Result<unknown>> => {
      this.disabled = true;

      const result = await this.detachTag({
        translationCards: this.translationCards,
        tag,
        cardId,
      });

      this.disabled = false;

      if (result.success) {
        this.resultUpdated.emit(result);
        tagsMenu.existingItems = result.value.deck.tags;
        tagsMenu.selectedItems = getSelectedTagIds(
          result.value.deck.cards,
          cardId
        );
      }

      return result;
    };

    if (callerPosition.top * 2 > window.innerHeight) {
      tagsMenu.style.bottom = `${
        window.innerHeight - window.scrollY - callerPosition.bottom
      }px`;
    } else {
      tagsMenu.style.top = `${window.scrollY + callerPosition.top}px`;
    }

    const overlay = document.createElement('vocably-overlay');
    overlay.style.setProperty('--backdropOpacity', '0');
    overlay.appendChild(tagsMenu);
    window.document.body.appendChild(overlay);

    this.overlay = overlay;
    this.tagsMenu = tagsMenu;
  }

  private detachTagClick = (card: CardItem, tag: TagItem) => async () => {
    if (!this.deleteTag) {
      return false;
    }

    if (this.disabled) {
      return false;
    }

    this.disabled = true;
    this.removing = {
      card,
      tag,
    };

    const result = await this.detachTag({
      translationCards: this.translationCards,
      cardId: card.id,
      tag: tag,
    });

    this.disabled = false;
    this.removing = null;

    if (result.success) {
      this.resultUpdated.emit(result);
    }
  };

  render() {
    return (
      <Host>
        {this.cards.map((card, itemIndex, cardsArray) => (
          <div key={`card-${itemIndex}`} id={cardToLocationHash(card.data)}>
            {!this.canAdd && this.cardsLimit !== 'unlimited' && (
              <div
                key="limit"
                class={{
                  'max-limit-1': true,
                  'max-limit-visible': this.addAttemptIndex === itemIndex,
                }}
              >
                <div class="max-limit-2">
                  <div class="panel max-limit-3">
                    <div>
                      {t('translation.free_plan_limit', {
                        plan: t('translation.free_plan'),
                        count: this.cardsLimit.maxCards,
                      })}
                    </div>
                    <div>
                      {t('translation.per_day', {
                        count: this.cardsLimit.cardsPerDay,
                      })}
                    </div>
                    <a
                      href={this.paymentLink}
                      target="_blank"
                      class="upgrade-button"
                      onClick={() => {
                        this.watchMePaying.emit();
                      }}
                    >
                      {t('translation.upgrade')}
                    </a>
                  </div>
                </div>
              </div>
            )}

            {this.canCongratulate && (
              <div
                key="congratulation"
                class={
                  'vocably-added-congratulation' +
                  (this.congratulateItemIndex === itemIndex
                    ? ' vocably-added-congratulation-visible'
                    : '')
                }
              >
                <div class="vocably-pb-12">
                  <vocably-first-translation-congratulation
                    card={card}
                  ></vocably-first-translation-congratulation>
                </div>
              </div>
            )}

            <div
              key="card"
              data-test="card"
              class={{
                'vocably-card padding-left-12': true,
                'vocably-bottom-12-border': itemIndex < cardsArray.length - 1,
              }}
            >
              <div
                key="container"
                class="vocably-card-container"
                style={containerStyle}
              >
                <div
                  class="vocably-safe-action-area"
                  style={safeActionAreaStyle}
                >
                  <vocably-card-source
                    card={card}
                    playAudioPronunciation={this.playAudioPronunciation}
                    style={{
                      marginBottom: '6px',
                    }}
                    class="vocably-card-source"
                  ></vocably-card-source>
                  {/* After the card source, so Tab reaches the actions right after the
                    word's own controls (pronunciation, frequency). Positioned
                    at the top right of the card container, see
                    `cardActionStyle`. */}
                  <div class="vocably-card-action" style={cardActionStyle}>
                    {!this.hideActions && isCardItem(card) && (
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px',
                          alignItems: 'flex-end',
                          justifyContent: 'flex-end',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: '4px',
                            marginTop: '4px',
                          }}
                        >
                          <button
                            class="vocably-card-action-button"
                            title={t('translation.remove_card')}
                            disabled={this.isUpdating !== null}
                            onClick={() => {
                              if (this.disabled) {
                                return false;
                              }

                              this.saveCardClicked = true;
                              if (this.congratulateItemIndex === itemIndex) {
                                this.congratulateItemIndex = -1;
                              }
                              this.addedItemIndex = -1;
                              this.removeCard.emit({
                                translationCards: this.translationCards,
                                card,
                              });
                            }}
                          >
                            {this.isUpdating === card && (
                              <vocably-icon-spin></vocably-icon-spin>
                            )}
                            {this.isUpdating !== card && (
                              <vocably-icon-bookmark-check></vocably-icon-bookmark-check>
                            )}
                          </button>
                        </div>

                        <button
                          class="vocably-card-action-button"
                          title={t('translation.edit_tags')}
                          disabled={this.isUpdating !== null}
                          onClick={(e) => {
                            if (this.disabled) {
                              return;
                            }

                            e.target &&
                              this.showTagMenu(
                                e.target as HTMLElement,
                                card.id
                              );
                          }}
                        >
                          {this.isUpdating !== card && (
                            <vocably-icon-tag></vocably-icon-tag>
                          )}
                        </button>
                      </div>
                    )}
                    {!this.hideActions && isDetachedCardItem(card) && (
                      <button
                        class={{
                          'vocably-card-action-button': true,
                          'vocably-card-add-button': true,
                        }}
                        title="Add card"
                        disabled={this.isUpdating !== null}
                        onClick={() => {
                          if (this.disabled) {
                            return false;
                          }

                          if (!this.isLoggedInUser) {
                            // Adding is impossible until the visitor signs in,
                            // which happens elsewhere. Their choice is handed
                            // over to `vocably-translation`, the only part of
                            // this that survives long enough to add the card once
                            // the session and the collection are there.
                            this.addCardIntent.emit({
                              translationCards: this.translationCards,
                              card,
                            });
                            this.showCover('sign-in', itemIndex);
                            return;
                          }

                          if (!this.canAdd) {
                            this.addAttemptIndex = itemIndex;
                            return;
                          } else {
                            this.addAttemptIndex = -1;
                          }

                          this.saveCardClicked = true;
                          if (this.congratulateItemIndex === -1) {
                            this.congratulateItemIndex = itemIndex;
                          }

                          this.addedItemIndex = itemIndex;

                          this.addCard.emit({
                            translationCards: this.translationCards,
                            card,
                          });
                        }}
                      >
                        <span class="vocably-card-action-icon">
                          {this.isUpdating === card && (
                            <vocably-icon-spin></vocably-icon-spin>
                          )}
                          {this.isUpdating !== card && (
                            <vocably-icon-plus></vocably-icon-plus>
                          )}
                        </span>
                        <span
                          style={{
                            marginLeft: '2px',
                            display: 'inline-block',
                            fontSize: '16px',
                          }}
                        >
                          {t('translation.learn')}
                        </span>
                      </button>
                    )}
                  </div>
                  <vocably-card-definitions
                    class="vocably-mb-6"
                    card={card}
                    updateCard={this.makeUpdateCard(card)}
                    isLightweight={this.isLightweight}
                  ></vocably-card-definitions>
                  {(card.data.extra?.synonyms ?? []).length > 0 && (
                    <div data-test="related-words" class="vocably-mb-6">
                      {this.relatedWordsClickable ? (
                        <div class="vocably-related-words">
                          <span class="vocably-small vocably-related-words-label">
                            {t('translation.related_words')}
                          </span>
                          {(card.data.extra?.synonyms ?? []).map((word) => (
                            <button
                              type="button"
                              class="vocably-related-word"
                              data-test="related-word"
                              onClick={(event) => {
                                const rect = (
                                  event.currentTarget as HTMLElement
                                ).getBoundingClientRect();
                                this.relatedWordClick.emit({
                                  word,
                                  sourceLanguage:
                                    this.translationCards.sourceLanguage,
                                  targetLanguage:
                                    this.translationCards.targetLanguage,
                                  rect: {
                                    left: rect.left,
                                    top: rect.top,
                                    width: rect.width,
                                    height: rect.height,
                                  },
                                });
                              }}
                            >
                              {word}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div>
                          <span class="vocably-small vocably-related-words-label">
                            {t('translation.related_words')}
                          </span>{' '}
                          {(card.data.extra?.synonyms ?? []).join(', ')}
                        </div>
                      )}
                    </div>
                  )}
                  {isItem(card) && card.data.tags.length > 0 && (
                    <div
                      class="vocably-mb-6"
                      style={{
                        display: 'flex',
                        gap: '8px',
                        flexWrap: 'wrap',
                      }}
                    >
                      {card.data.tags.map((tagItem) => (
                        <div class="vocably-tag">
                          <vocably-icon-tag-outline class="vocably-tag-icon"></vocably-icon-tag-outline>
                          <span class="vocably-tag-title">
                            {tagItem.data.title}
                          </span>
                          <button
                            type="button"
                            class="vocably-tag-remove-button"
                            aria-label={t('translation.remove_tag')}
                            title={t('translation.remove_tag')}
                            onClick={this.detachTagClick(card, tagItem)}
                          >
                            {this.removing &&
                              this.removing.card === card &&
                              this.removing.tag === tagItem && (
                                <vocably-icon-spin></vocably-icon-spin>
                              )}
                            {(!this.removing ||
                              this.removing.card !== card ||
                              this.removing.tag !== tagItem) && (
                              <vocably-icon-close class="vocably-tag-remove-button-icon"></vocably-icon-close>
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  {card.data.example && (
                    <div>
                      <div class="vocably-small vocably-mb-6">
                        {t('translation.example')}
                      </div>
                      <vocably-card-examples
                        example={card.data.example}
                      ></vocably-card-examples>
                    </div>
                  )}
                </div>
                <button
                  class="vocably-card-action-button vocably-card-vote-button"
                  data-test="quality-vote-button"
                  style={voteButtonStyle}
                  title={t('quality_vote.button')}
                  aria-label={t('quality_vote.button')}
                  onClick={() => this.showCover('quality-vote', itemIndex)}
                >
                  <vocably-icon-thumbs-up-down></vocably-icon-thumbs-up-down>
                </button>
                {this.renderCover(card, itemIndex)}
              </div>
            </div>
          </div>
        ))}
      </Host>
    );
  }
}
