import {
  Component,
  Element,
  Event,
  EventEmitter,
  forceUpdate,
  h,
  Host,
  Prop,
} from '@stencil/core';
import { YouTubeSettings } from '@vocably/extension-messages';
import { GoogleLanguage, languageList } from '@vocably/model';
import { subscribeToLocale, t } from '../../i18n';

type ToggleName =
  | 'showTranslation'
  | 'autoPause'
  | 'showNavigation'
  | 'showTranscript';

const shortcuts = [
  ['A', 'youtube.previous'],
  ['S', 'youtube.repeat'],
  ['D', 'youtube.next'],
];

@Component({
  tag: 'vocably-youtube-settings',
  styleUrl: 'youtube-settings.scss',
  shadow: true,
})
export class VocablyYoutubeSettings {
  @Element() el: HTMLElement;
  @Prop() settings: YouTubeSettings;
  @Prop() tracks: { id: string; name: string }[] = [];
  @Prop() trackId: string | null = null;
  @Prop() translationLanguage: GoogleLanguage = 'en';
  @Prop() hasTranslationFailed: boolean = false;
  @Prop() hasLoadingFailed: boolean = false;
  @Event() settingsChange: EventEmitter<Partial<YouTubeSettings>>;
  @Event() trackChange: EventEmitter<string>;

  private unsubLocale: (() => void) | undefined;

  connectedCallback() {
    this.unsubLocale = subscribeToLocale(this.el, () => forceUpdate(this.el));
  }

  disconnectedCallback() {
    this.unsubLocale?.();
  }

  private renderToggle(name: ToggleName, label: string) {
    return (
      <label class="toggle">
        <span>{label}</span>
        <input
          type="checkbox"
          role="switch"
          data-test={name}
          checked={this.settings[name]}
          onChange={(event) =>
            this.settingsChange.emit({
              [name]: (event.target as HTMLInputElement).checked,
            })
          }
        />
      </label>
    );
  }

  private renderLanguages() {
    return Object.keys(languageList)
      .map((code) => [code, t(`nominative_${code}`)])
      .sort((a, b) => a[1].localeCompare(b[1]))
      .map(([code, label]) => (
        <option
          key={code}
          value={code}
          selected={code === this.translationLanguage}
        >
          {label}
        </option>
      ));
  }

  render() {
    if (!this.settings) {
      return <Host />;
    }

    return (
      <Host role="dialog" aria-label={t('youtube.settings')}>
        <div class="header">
          <vocably-logo class="logo"></vocably-logo>
          {/* Its `close` event bubbles up to the listeners of this element. */}
          <vocably-close-button></vocably-close-button>
        </div>
        <div class="container">
          {this.tracks.length === 0 && (
            <div class="note">{t('youtube.no_subtitles')}</div>
          )}
          {this.tracks.length > 0 && (
            <label class="field">
              <span class="label">{t('youtube.subtitles')}</span>
              <select
                data-test="track"
                onChange={(event) =>
                  this.trackChange.emit(
                    (event.target as HTMLSelectElement).value
                  )
                }
              >
                {this.tracks.map(({ id, name }) => (
                  <option key={id} value={id} selected={id === this.trackId}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          )}
          {this.hasLoadingFailed && (
            <div class="note">{t('youtube.load_failed')}</div>
          )}
          {this.renderToggle(
            'showTranslation',
            t('youtube.parallel_translation')
          )}
          {this.settings.showTranslation && (
            <label class="field">
              <span class="label">{t('youtube.translation_language')}</span>
              <select
                data-test="translation-language"
                onChange={(event) =>
                  this.settingsChange.emit({
                    translationLanguage: (event.target as HTMLSelectElement)
                      .value as GoogleLanguage,
                  })
                }
              >
                {this.renderLanguages()}
              </select>
            </label>
          )}
          {this.settings.showTranslation && this.hasTranslationFailed && (
            <div class="note">{t('youtube.translation_failed')}</div>
          )}
          {this.renderToggle('autoPause', t('youtube.auto_pause'))}
          {this.renderToggle('showNavigation', t('youtube.navigation_buttons'))}
          {this.renderToggle('showTranscript', t('youtube.transcript'))}
          <div class="shortcuts">
            {shortcuts.map(([key, label]) => (
              <div class="shortcut" key={key}>
                <kbd>{key}</kbd>
                <span>{t(label)}</span>
              </div>
            ))}
          </div>
        </div>
      </Host>
    );
  }
}
