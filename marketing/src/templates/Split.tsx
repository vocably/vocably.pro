import type { ReactNode } from 'react';
import { isLandscape, type Platform } from '../platforms';
import { Background } from './Background';

type Props = {
  platform: Platform;
  // The headline block, vertically centered on the left.
  text: ReactNode;
  // Usually a device on the right that bleeds off the bottom edge.
  visual: ReactNode;
};

// The layout every message shares: the paper background, the text on the
// left and the visual on the right. Square platforms get tighter spacing,
// so the text column stays wide enough.
export const Split = ({ platform, text, visual }: Props) => {
  const landscape = isLandscape(platform);
  const minSide = Math.min(platform.width, platform.height);
  const padding = minSide * (landscape ? 0.08 : 0.05);

  return (
    <div
      style={{
        position: 'relative',
        height: '100%',
        overflow: 'hidden',
        fontFamily: "'Roboto', sans-serif",
        color: 'rgb(26, 26, 26)',
      }}
    >
      <Background platform={platform} />
      <div
        style={{
          position: 'relative',
          height: '100%',
          display: 'flex',
          gap: padding,
          paddingInline: `${padding * 1.2}px ${padding}px`,
        }}
      >
        <div
          style={{
            flex: '1 1 0',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-start',
          }}
        >
          {text}
        </div>
        <div style={{ flexShrink: 0, paddingTop: minSide * 0.08 }}>
          {visual}
        </div>
      </div>
    </div>
  );
};
