import type { ReactNode } from 'react';
import type { Platform } from './platforms';

type Props = {
  platform: Platform;
  scale: number;
  children: ReactNode;
};

// Renders children at the exact pixel size of the platform,
// visually scaled down to fit the preview area.
// `data-canvas` marks the unscaled node that exportZip captures, and
// `data-platform` names its PNG.
export const Canvas = ({ platform, scale, children }: Props) => (
  <div
    style={{
      width: platform.width * scale,
      height: platform.height * scale,
      flexShrink: 0,
      boxShadow: '0 4px 24px rgba(0, 0, 0, 0.15)',
    }}
  >
    <div
      data-canvas
      data-platform={platform.id}
      style={{
        width: platform.width,
        height: platform.height,
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
        overflow: 'hidden',
      }}
    >
      {children}
    </div>
  </div>
);
