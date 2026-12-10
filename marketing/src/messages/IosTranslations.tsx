import { IosTranslator } from '../components/IosTranslator';
import { IPhone16Max } from '../components/IPhone16Max';
import { Logo } from '../components/Logo';
import { isLandscape, type Platform } from '../platforms';
import { Split } from '../templates/Split';

// Announces that Vocably can be the default translation app on iOS.
export const IosTranslations = ({ platform }: { platform: Platform }) => {
  const landscape = isLandscape(platform);
  const phoneWidth = landscape
    ? Math.min(platform.height * 0.62, platform.width * 0.4)
    : platform.width * 0.44;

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
              fontSize: landscape ? '4cqmin' : '3.2cqmin',
            }}
          >
            Select any text, translate it with Vocably and turn it into
            flashcards right away.
          </div>
        </>
      }
      visual={
        <IPhone16Max width={phoneWidth}>
          <IosTranslator phoneWidth={phoneWidth} />
        </IPhone16Max>
      }
    />
  );
};
