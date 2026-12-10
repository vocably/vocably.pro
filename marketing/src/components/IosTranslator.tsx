import type { CSSProperties, ReactNode } from 'react';
import { Icon } from './Icon';
import { icons } from './icons';

// The colors of mobile-app/ios/VocablyTranslate/Views/Theme.swift.
const theme = {
  primary: 'rgb(0, 80, 255)',
  secondary: '#000',
  onSurface: 'rgb(90, 90, 90)',
  level1: 'rgb(252, 252, 252)',
  divider: 'rgb(230, 230, 230)',
};

// iOS text selection.
const selection = 'rgba(0, 122, 255, 0.3)';
const handleColor = '#007aff';

const systemFont =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Roboto', sans-serif";

type Props = {
  // The width of the phone's screen, in the canvas' pixels. Everything on
  // the screen is sized from it.
  screenWidth: number;
  // Where the translation sheet starts, in points from the top of the
  // screen.
  sheetTop?: number;
};

// The page text around the selected word.
const page = {
  site: 'zauberwelt.de',
  heading: 'Der alte Zauberer',
  before: 'Mit seiner ',
  word: 'Magie',
  after:
    ' ließ er jeden Abend kleine Lichter über dem Marktplatz tanzen. Niemand wusste, woher seine Kunst kam.',
};

// The card the translator shows for `page.word`.
const card = {
  source: 'die Magie',
  details: '/maˈɡiː/ (feminine) noun (plural: die Magien)',
  translation: 'magic, charm',
  definitions: [
    'Die Kunst, übernatürliche Kräfte zu beeinflussen oder zu nutzen.',
    'Eine geheimnisvolle, faszinierende Wirkung oder Ausstrahlung.',
  ],
  examples: ['Die Magie des Augenblicks.', 'Er glaubt an Magie.'],
};

const editMenu = ['Copy', 'Look Up', 'Translate'];

// A Safari page with a word selected and the iOS edit menu over it, and
// Vocably's translation sheet (VocablyTranslate/Views/LookUpView.swift)
// open below.
export const IosTranslator = ({ screenWidth, sheetTop = 250 }: Props) => {
  // Laid out in the points of a 430pt wide screen.
  const unit = screenWidth / 430;
  const pt = (n: number) => n * unit;

  const bullet = (text: string, color: string, key: number) => (
    <div key={key} style={{ display: 'flex', gap: pt(5), color }}>
      <span>•</span>
      <span>{text}</span>
    </div>
  );

  const handle = (side: 'start' | 'end') => (
    <span
      style={{
        position: 'absolute',
        top: pt(-2),
        bottom: pt(-2),
        [side === 'start' ? 'left' : 'right']: pt(-1.5),
        width: pt(3),
        background: handleColor,
      }}
    >
      <span
        style={{
          position: 'absolute',
          left: '50%',
          [side === 'start' ? 'top' : 'bottom']: pt(-11),
          width: pt(13),
          height: pt(13),
          marginLeft: pt(-6.5),
          borderRadius: '50%',
          background: handleColor,
        }}
      />
    </span>
  );

  const menu: CSSProperties = {
    position: 'absolute',
    // Clear of the selection handle's knob.
    bottom: `calc(100% + ${pt(16)}px)`,
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    alignItems: 'stretch',
    whiteSpace: 'nowrap',
    fontFamily: systemFont,
    fontSize: pt(19),
    color: '#fff',
    // The dark edit menu, which stands out on the white page.
    background: 'rgba(28, 28, 30, 0.96)',
    borderRadius: pt(16),
    overflow: 'hidden',
    boxShadow: `0 ${pt(4)}px ${pt(24)}px rgba(0, 0, 0, 0.18), 0 0 0 ${pt(0.5)}px rgba(0, 0, 0, 0.08)`,
  };

  const pill = (label: string, filled: boolean): ReactNode => (
    <div
      style={{
        flex: '1 1 0',
        textAlign: 'center',
        fontSize: pt(15),
        fontWeight: 500,
        padding: `${pt(6)}px ${pt(12)}px`,
        borderRadius: pt(100),
        color: filled ? '#fff' : theme.primary,
        background: filled ? theme.primary : 'transparent',
        border: `${pt(1)}px solid ${theme.primary}`,
      }}
    >
      {label}
    </div>
  );

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        fontFamily: systemFont,
        fontSize: pt(17),
        lineHeight: 1.3,
      }}
    >
      {/* The Safari page */}
      <div style={{ padding: `${pt(70)}px ${pt(24)}px 0` }}>
        <div style={{ fontSize: pt(15), color: theme.onSurface }}>
          {page.site}
        </div>
        <div
          style={{
            marginTop: pt(6),
            fontFamily: "'Merriweather', serif",
            fontWeight: 700,
            fontSize: pt(32),
            lineHeight: 1.2,
          }}
        >
          {page.heading}
        </div>
        <div
          style={{
            position: 'relative',
            marginTop: pt(70),
            fontFamily: "Georgia, 'Merriweather', serif",
            fontSize: pt(25),
            lineHeight: 1.55,
            color: '#1a1a1a',
          }}
        >
          {page.before}
          <span style={{ position: 'relative', background: selection }}>
            {handle('start')}
            {page.word}
            {handle('end')}
          </span>
          {page.after}
          <span style={menu}>
            {editMenu.map((item, index) => (
              <span
                key={item}
                style={{
                  padding: `${pt(12)}px ${pt(15)}px`,
                  borderLeft:
                    index === 0
                      ? undefined
                      : `${pt(0.5)}px solid rgba(255, 255, 255, 0.2)`,
                  background:
                    item === 'Translate'
                      ? 'rgba(255, 255, 255, 0.2)'
                      : undefined,
                }}
              >
                {item}
              </span>
            ))}
          </span>
        </div>
      </div>

      {/* The translation sheet */}
      <div
        style={{
          position: 'absolute',
          top: pt(sheetTop),
          left: pt(8),
          right: pt(8),
          bottom: 0,
          background: '#fff',
          borderRadius: `${pt(38)}px ${pt(38)}px 0 0`,
          boxShadow: `0 ${pt(-2)}px ${pt(30)}px rgba(0, 0, 0, 0.16)`,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'relative',
            height: pt(60),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 600,
          }}
        >
          Vocably
          <div
            style={{
              position: 'absolute',
              right: pt(16),
              width: pt(34),
              height: pt(34),
              borderRadius: '50%',
              background: 'rgba(120, 120, 128, 0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon path={icons.close} size={pt(18)} color={theme.onSurface} />
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: pt(8),
            padding: `${pt(10)}px ${pt(16)}px`,
            background: theme.level1,
            borderBottom: `${pt(1)}px solid ${theme.divider}`,
          }}
        >
          {pill('German', true)}
          <Icon path={icons.arrowRight} size={pt(20)} color={theme.onSurface} />
          {pill('English', false)}
        </div>

        <div
          style={{
            display: 'flex',
            gap: pt(8),
            padding: `0 ${pt(12)}px 0 ${pt(24)}px`,
          }}
        >
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: pt(7),
              padding: `${pt(12)}px 0 ${pt(16)}px`,
            }}
          >
            <div>
              <div
                style={{ display: 'flex', alignItems: 'center', gap: pt(6) }}
              >
                <Icon
                  path={icons.playCircle}
                  size={pt(22)}
                  color={theme.onSurface}
                  style={{ opacity: 0.5 }}
                />
                <span style={{ fontSize: pt(24), color: theme.secondary }}>
                  {card.source}
                </span>
              </div>
              <div style={{ marginTop: pt(4), color: theme.onSurface }}>
                {card.details}
              </div>
            </div>
            <div
              style={{ display: 'flex', flexDirection: 'column', gap: pt(2) }}
            >
              {[card.translation, ...card.definitions].map((line, index) =>
                bullet(
                  line,
                  index === 0 ? theme.secondary : theme.onSurface,
                  index
                )
              )}
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: pt(5),
                color: theme.onSurface,
              }}
            >
              <b>Examples</b>
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: pt(2) }}
              >
                {card.examples.map((line, index) =>
                  bullet(line, theme.onSurface, index)
                )}
              </div>
            </div>
          </div>
          <div
            style={{
              width: pt(40),
              height: pt(40),
              marginTop: pt(8),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon path={icons.plusCircle} size={pt(28)} color={theme.primary} />
          </div>
        </div>
      </div>
    </div>
  );
};
