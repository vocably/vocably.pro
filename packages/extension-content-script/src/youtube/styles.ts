import { probeAttribute } from './protocol';

const primary = '#0050ff';

export const youTubeClassNames = {
  layer: 'vocably-youtube-layer',
  lines: 'vocably-youtube-lines',
  subtitle: 'vocably-youtube-subtitle',
  translation: 'vocably-youtube-translation',
  navigation: 'vocably-youtube-navigation',
  navigationButton: 'vocably-youtube-navigation-button',
  controls: 'vocably-youtube-controls',
  toggle: 'vocably-youtube-toggle',
  toggleTrack: 'vocably-youtube-toggle-track',
  toggleKnob: 'vocably-youtube-toggle-knob',
  cog: 'vocably-youtube-cog',
  settings: 'vocably-youtube-settings-container',
  transcript: 'vocably-youtube-transcript',
  transcriptHeader: 'vocably-youtube-transcript-header',
  transcriptList: 'vocably-youtube-transcript-list',
  transcriptRow: 'vocably-youtube-transcript-row',
  transcriptTime: 'vocably-youtube-transcript-time',
  transcriptTimeLabel: 'vocably-youtube-transcript-time-label',
  transcriptText: 'vocably-youtube-transcript-text',
  transcriptTranslation: 'vocably-youtube-transcript-translation',
};

// Set on the player while the subtitles are displayed instead of its own ones.
export const activeAttribute = 'data-vocably-subtitles';

// Set on the controls when no button of the player is visible before them.
export const firstAttribute = 'data-vocably-first';

const c = youTubeClassNames;

const css = `
  [${activeAttribute}] .ytp-caption-window-container,
  [${probeAttribute}] .ytp-caption-window-container {
    display: none !important;
  }

  .${c.layer} {
    position: absolute;
    inset: 0;
    z-index: 40;
    container-type: size;
    pointer-events: none;
  }

  .ad-showing .${c.layer},
  .ytp-player-minimized .${c.layer} {
    display: none;
  }

  .${c.lines} {
    position: absolute;
    /* Leaves room for the navigation, evenly to keep the text centered. */
    left: max(5%, 56px);
    right: max(5%, 56px);
    /* Leaves room for the controls, so the text stays put when they appear. */
    bottom: 76px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    font-family: 'YouTube Noto', Roboto, Arial, Helvetica, sans-serif;
    font-size: clamp(14px, 3.6cqh, 40px);
    line-height: 1.35;
    text-align: center;
  }

  .${c.subtitle},
  .${c.translation} {
    max-width: 100%;
    box-sizing: border-box;
    padding: 0.1em 0.5em;
    border-radius: 6px;
    background-color: rgba(8, 8, 8, 0.78);
    color: #ffffff;
    overflow-wrap: anywhere;
    text-wrap: balance;
    pointer-events: auto;
    cursor: text;
    -webkit-user-select: text;
    user-select: text;
  }

  .${c.translation} {
    font-size: 0.8em;
    font-weight: 300;
    cursor: default;
    /* The selection of the subtitle doesn't continue here. */
    -webkit-user-select: none;
    user-select: none;
  }

  .${c.subtitle}:empty,
  .${c.translation}:empty {
    display: none;
  }

  .${c.navigation} {
    position: absolute;
    left: 8px;
    bottom: 76px;
    display: flex;
    flex-direction: column;
    gap: clamp(0px, 1.5cqh, 16px);
    pointer-events: auto;
  }

  .${c.navigation}[hidden] {
    display: none;
  }

  .${c.navigationButton} {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: none;
    color: #ffffff;
    opacity: 0.75;
    cursor: pointer;
    transition: opacity 150ms;
  }

  .${c.navigationButton}:hover,
  .${c.navigationButton}:focus-visible {
    opacity: 1;
  }

  .${c.navigationButton}:focus-visible {
    outline: 2px solid #ffffff;
    outline-offset: -2px;
  }

  .${c.navigationButton} svg {
    width: 28px;
    height: 28px;
    fill: currentColor;
    /* Keeps the icon visible over a bright video. */
    filter: drop-shadow(0 0 2px rgba(0, 0, 0, 0.8));
  }

  .${c.controls} {
    position: relative;
    isolation: isolate;
    display: inline-flex;
    align-items: center;
    vertical-align: top;
    height: 100%;
    margin: 0 4px;
  }

  /* The bar of the player has its own padding there. */
  .${c.controls}[${firstAttribute}] {
    margin-left: 0;
  }

  /* Shows that the switch and the settings belong together. */
  .${c.controls}::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    height: min(32px, 100%);
    margin: auto 0;
    border-radius: 16px;
    background-color: rgba(255, 255, 255, 0.16);
  }

  .${c.toggle},
  .${c.cog} {
    position: relative;
    isolation: isolate;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    margin: 0;
    padding: 0 8px;
    border: none;
    background: none;
    color: #ffffff;
    cursor: pointer;
  }

  .${c.toggle}[aria-disabled='true'] {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .${c.cog} {
    box-sizing: border-box;
    width: 36px;
    padding: 0;
    overflow: hidden;
    transition:
      width 200ms cubic-bezier(0.2, 0, 0, 1),
      opacity 150ms,
      visibility 200ms;
  }

  /* There is nothing to set up while the subtitles are off. */
  .${c.toggle}[aria-checked='false'] + .${c.cog} {
    width: 0;
    opacity: 0;
    visibility: hidden;
  }

  @media (prefers-reduced-motion: reduce) {
    .${c.cog} {
      transition: none;
    }
  }

  /* Highlights the part of the common background behind the button. */
  .${c.toggle}::before,
  .${c.cog}::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    height: min(32px, 100%);
    margin: auto 0;
    border-radius: 16px;
    transition: background-color 150ms;
  }

  .${c.toggle}:not([aria-disabled='true']):hover::before,
  .${c.cog}:hover::before {
    background-color: rgba(255, 255, 255, 0.18);
  }

  .${c.toggle}:not([aria-disabled='true']):active::before,
  .${c.cog}:active::before {
    background-color: rgba(255, 255, 255, 0.32);
  }

  .${c.toggle}:focus-visible,
  .${c.cog}:focus-visible {
    outline: none;
  }

  .${c.toggle}:focus-visible::before,
  .${c.cog}:focus-visible::before {
    outline: 2px solid #ffffff;
    outline-offset: -2px;
  }

  .${c.toggle}:not([aria-disabled='true']):active .${c.toggleTrack},
  .${c.cog}:active svg {
    transform: scale(0.92);
  }

  .${c.toggleTrack} {
    position: relative;
    width: 36px;
    height: 16px;
    border-radius: 8px;
    background-color: rgba(255, 255, 255, 0.35);
    transition:
      background-color 150ms,
      transform 150ms;
  }

  .${c.toggleKnob} {
    position: absolute;
    left: 0;
    top: -2px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background-color: #ffffff;
    transition: transform 150ms;
  }

  .${c.toggleKnob} svg {
    /* The logo is drawn for this exact size. */
    position: relative;
    top: 0.5px;
    flex: none;
    width: 12px;
    height: 14px;
    /* YouTube puts a shadow under every icon, which blurs the logo. */
    filter: none !important;
    fill: #606060;
  }

  .${c.toggle}[aria-checked='true'] .${c.toggleTrack} {
    /* The primary color is a bit too heavy for the dark player. */
    background-color: #3d7bff;
  }

  .${c.toggle}[aria-checked='true'] .${c.toggleKnob} {
    transform: translateX(16px);
  }

  .${c.toggle}[aria-checked='true'] .${c.toggleKnob} svg {
    fill: ${primary};
  }

  .${c.cog} svg {
    width: 20px;
    height: 20px;
    fill: currentColor;
    transition: transform 150ms;
  }

  .${c.settings} {
    position: absolute;
    right: 12px;
    bottom: 76px;
    z-index: 80;
    display: block;
    width: 320px;
    max-width: calc(100% - 24px);
    max-height: calc(100% - 92px);
    overflow-y: auto;
    border-radius: 12px;
    box-shadow:
      0 2px 6px rgba(0, 0, 0, 0.2),
      0 12px 32px rgba(0, 0, 0, 0.35);
    /* It grows out of the button that opens it. */
    transform-origin: bottom right;
  }

  .${c.transcript} {
    --vocably-background: #ffffff;
    --vocably-text: #0f0f0f;
    --vocably-secondary: #606060;
    --vocably-muted: #909090;
    --vocably-border: rgba(0, 0, 0, 0.1);
    --vocably-hover: rgba(0, 0, 0, 0.05);
    --vocably-current: rgba(0, 80, 255, 0.1);
    --vocably-current-hover: rgba(0, 80, 255, 0.14);
    --vocably-row-hover: rgba(0, 80, 255, 0.05);
    --vocably-accent: ${primary};
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    height: 48px;
    margin-bottom: 16px;
    overflow: hidden;
    border: 1px solid var(--vocably-border);
    border-radius: 12px;
    background-color: var(--vocably-background);
    color: var(--vocably-text);
    font-family: Roboto, Arial, sans-serif;
    font-size: 14px;
    line-height: 20px;
    transition: height 200ms cubic-bezier(0.2, 0, 0, 1);
  }

  .${c.transcript}:has(> [aria-expanded='true']) {
    height: min(480px, 60vh);
  }

  @media (prefers-reduced-motion: reduce) {
    .${c.transcript} {
      transition: none;
    }
  }

  html[dark] .${c.transcript} {
    --vocably-background: #0f0f0f;
    --vocably-text: #f1f1f1;
    --vocably-secondary: #aaaaaa;
    --vocably-muted: #7a7a7a;
    --vocably-border: rgba(255, 255, 255, 0.2);
    --vocably-hover: rgba(255, 255, 255, 0.1);
    --vocably-current: rgba(40, 165, 255, 0.2);
    --vocably-current-hover: rgba(40, 165, 255, 0.26);
    --vocably-row-hover: rgba(40, 165, 255, 0.1);
    --vocably-accent: #28a5ff;
  }

  .${c.transcriptHeader} {
    position: relative;
    isolation: isolate;
    display: flex;
    flex: none;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    height: 46px;
    margin: 0;
    padding: 0 12px 0 16px;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    font-size: 16px;
    font-weight: 500;
    text-align: start;
    cursor: pointer;
  }

  /* Stays away from the edges to look the same whether the transcript is
     open, closed or in between. */
  .${c.transcriptHeader}::before {
    content: '';
    position: absolute;
    inset: 4px;
    z-index: -1;
    border-radius: 8px;
    transition: background-color 150ms;
  }

  .${c.transcriptHeader}:hover::before {
    background-color: var(--vocably-hover);
  }

  .${c.transcriptHeader}:active::before {
    background-color: var(--vocably-border);
  }

  .${c.transcriptHeader}:focus-visible {
    outline: none;
  }

  .${c.transcriptHeader}:focus-visible::before {
    outline: 2px solid var(--vocably-accent);
    outline-offset: -2px;
  }

  .${c.transcriptHeader} svg {
    flex: none;
    width: 24px;
    height: 24px;
    fill: currentColor;
    transition: transform 200ms;
  }

  .${c.transcriptHeader}[aria-expanded='true'] svg {
    transform: rotate(180deg);
  }

  .${c.transcriptList} {
    flex: none;
    box-sizing: border-box;
    /* The closed transcript is cut off while the list keeps its size,
       so the list can scroll to the current line before it unfolds. */
    height: calc(min(480px, 60vh) - 48px);
    border-top: 1px solid var(--vocably-border);
    overflow-y: auto;
    overscroll-behavior: contain;
    /* Takes the divider away before the edge gets to it. */
    opacity: 0;
    visibility: hidden;
    transition:
      opacity 150ms,
      visibility 200ms;
  }

  .${c.transcriptHeader}[aria-expanded='true'] + .${c.transcriptList} {
    opacity: 1;
    visibility: visible;
  }

  .${c.transcriptRow} {
    display: grid;
    grid-template-columns: 76px 1fr;
    padding-right: 16px;
    transition: background-color 120ms;
  }

  /* Only the time highlights the row: a click elsewhere in it translates
     a word instead of moving the video. */
  .${c.transcriptRow}:has(> .${c.transcriptTime}:hover) {
    background-color: var(--vocably-row-hover);
  }

  .${c.transcriptRow}[aria-current],
  .${c.transcriptRow}:has(> .${c.transcriptTime}:active) {
    background-color: var(--vocably-current);
  }

  .${c.transcriptRow}[aria-current]:has(> .${c.transcriptTime}:hover) {
    background-color: var(--vocably-current-hover);
  }

  /* The button takes the whole left column. */
  .${c.transcriptTime} {
    grid-row: 1 / span 2;
    display: flex;
    align-items: flex-start;
    justify-content: flex-end;
    margin: 0;
    padding: 6px 8px;
    border: none;
    background: none;
    font: inherit;
    cursor: pointer;
  }

  .${c.transcriptTimeLabel} {
    padding: 0 6px;
    border-radius: 10px;
    color: var(--vocably-muted);
    font-size: 11px;
    line-height: 20px;
    font-variant-numeric: tabular-nums;
  }

  .${c.transcriptTime}:focus-visible {
    outline: none;
  }

  .${c.transcriptTime}:focus-visible .${c.transcriptTimeLabel} {
    outline: 2px solid var(--vocably-accent);
    outline-offset: 1px;
  }

  .${c.transcriptTime},
  .${c.transcriptTranslation} {
    -webkit-user-select: none;
    user-select: none;
  }

  .${c.transcriptText} {
    padding-top: 6px;
    cursor: text;
    -webkit-user-select: text;
    user-select: text;
  }

  .${c.transcriptTranslation} {
    grid-column: 2;
    padding-bottom: 6px;
    color: var(--vocably-secondary);
    font-size: 13px;
  }
`;

let areStylesSet = false;

export const setYouTubeStyles = () => {
  if (areStylesSet) {
    return;
  }

  areStylesSet = true;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);
};
