import { IosTranslator } from '../components/IosTranslator';
import { IPhone17 } from '../components/IPhone17';
import { Logo } from '../components/Logo';
import { isLandscape, type Platform } from '../platforms';
import { Split } from '../templates/Split';

// Announces that Vocably can be the default translation app on iOS.
export const IosTranslations = ({ platform }: { platform: Platform }) => {
  const landscape = isLandscape(platform);
  // Taller than the canvas, so the screen is large enough to read in a
  // feed; the bottom of the phone bleeds off the canvas.
  const phoneHeight = platform.height * (landscape ? 1.35 : 1.1);

  return (
    <Split
      platform={platform}
      text={
        <>
          <Logo style={{ height: '6cqmin', width: 'auto' }} />
          <div
            className="title"
            style={{
              marginTop: '6cqmin',
              fontSize: landscape ? '8.5cqmin' : '6cqmin',
            }}
          >
            Make Vocably your iOS's default translator.
          </div>
          <div
            className="subtitle"
            style={{
              marginTop: landscape ? '4cqmin' : '3cqmin',
              fontSize: landscape ? '6.2cqmin' : '4.8cqmin',
            }}
          >
            Translate any text on your screen and save it as flashcards.
          </div>
        </>
      }
      visual={
        <IPhone17
          height={phoneHeight}
          // Close to the right edge, the phone leaves the text more room,
          // especially on narrow square images.
          shadowRoom={landscape ? 0.18 : 0.12}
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
      }
    />
  );
};
