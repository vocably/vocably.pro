import { Icon } from '../components/Icon';
import { icons } from '../components/icons';
import { IosTranslator } from '../components/IosTranslator';
import { IPhone17 } from '../components/IPhone17';
import { Logo } from '../components/Logo';
import { isLandscape, type Platform } from '../platforms';
import { Split } from '../templates/Split';

// Announces that Vocably can be the default translation app on iOS.
export const IosTranslations = ({ platform }: { platform: Platform }) => {
  const landscape = isLandscape(platform);
  // On landscape images the phone is taller than the canvas, so the screen
  // is large enough to read in a feed, and bleeds off the bottom. On the
  // square one it fits, leaving the text room.
  const phoneHeight = platform.height * (landscape ? 1.35 : 0.8);
  // Split starts the visual 7% below the top edge. The square phone is
  // centered instead, in line with the text.
  const phoneOffset = landscape
    ? 0
    : (platform.height - phoneHeight) / 2 - platform.height * 0.07;

  return (
    <Split
      platform={platform}
      text={
        <>
          <div
            style={{ display: 'flex', alignItems: 'center', gap: '1.6cqmin' }}
          >
            <Logo style={{ height: '6cqmin', width: 'auto' }} />
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.8cqmin',
                fontSize: '4.4cqmin',
                letterSpacing: '-0.03em',
                color: '#1a1a1a',
                whiteSpace: 'nowrap',
              }}
            >
              for iOS
              <Icon
                path={icons.apple}
                size="4.8cqmin"
                color="#8e8e93"
                // The glyph sits low in its box; lift it to the text.
                style={{ marginTop: '-1cqmin' }}
              />
            </span>
          </div>
          <div
            className="title"
            style={{
              marginTop: '6cqmin',
              fontSize: landscape ? '8.5cqmin' : '6cqmin',
            }}
          >
            Translate anything you read.
          </div>
          <div
            className="subtitle"
            style={{
              marginTop: landscape ? '4cqmin' : '3cqmin',
              fontSize: landscape ? '6.2cqmin' : '4.8cqmin',
            }}
          >
            Make Vocably your default translator on iOS. Translate and create
            flashcards right in browsers, emails, AI chats and more.
          </div>
        </>
      }
      visual={
        <div style={{ marginTop: phoneOffset }}>
          <IPhone17
            height={phoneHeight}
            // Close to the right edge, the phone leaves the text more room,
            // especially on narrow square images.
            shadowRoom={landscape ? 0.06 : 0.12}
          >
            {(screenWidth) => (
              <IosTranslator
                screenWidth={screenWidth}
                // The square phone is shorter, so its sheet can start lower
                // and leave more of the page in view.
                sheetTop={landscape ? 250 : 320}
              />
            )}
          </IPhone17>
        </div>
      }
    />
  );
};
