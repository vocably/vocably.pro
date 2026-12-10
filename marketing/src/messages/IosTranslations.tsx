import { IosTranslator } from '../components/IosTranslator';
import { IPhone17 } from '../components/IPhone17';
import { Logo } from '../components/Logo';
import { isLandscape, type Platform } from '../platforms';
import { Split } from '../templates/Split';

// Announces that Vocably can be the default translation app on iOS.
export const IosTranslations = ({ platform }: { platform: Platform }) => {
  const landscape = isLandscape(platform);
  // The whole phone fits the canvas, with a margin above and below.
  const phoneHeight = platform.height * 0.86;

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
            Your default translation app on iOS.
          </div>
          <div
            className="subtitle"
            style={{
              marginTop: landscape ? '4cqmin' : '3cqmin',
              fontSize: landscape ? '4.6cqmin' : '3.7cqmin',
            }}
          >
            Select any text on your screen, translate it with Vocably and turn
            it into flashcards right away.
          </div>
        </>
      }
      visual={
        <IPhone17
          height={phoneHeight}
          // Square images are narrow: closer to the edge, the phone leaves
          // the text more room.
          shadowRoom={landscape ? undefined : 0.12}
        >
          {(screenWidth) => <IosTranslator screenWidth={screenWidth} />}
        </IPhone17>
      }
    />
  );
};
