import type { ReactNode } from 'react';
import iphone17 from './iphone-17.png';

// iphone-17.png: a 1080×1440 render of an iPhone 17 facing the viewer, with
// a white screen and its shadow cast down and to the right. All the numbers
// below are measured in its pixels.
const image = { width: 1080, height: 1440 };

// The phone itself, without the shadow. The component is sized to it, so
// layouts place the phone and the shadow spills out of the box.
const body = { left: 276, top: 98, width: 529, height: 1095 };

// How much of the shadow, in phone widths, is kept to the right of it by
// default.
const defaultShadowRoom = 0.3;

// The corners the screen's straight edges would meet at without rounding.
// Any quad works, so a render of a turned phone only needs new corners.
type Point = [number, number];
const screen: Record<'tl' | 'tr' | 'br' | 'bl', Point> = {
  tl: [295, 113],
  tr: [785, 113],
  br: [785, 1177],
  bl: [295, 1177],
};

// The iPhone 17 screen is 402×874pt. Its corners, measured in the render,
// are about 66pt.
const screenAspect = 402 / 874;
const cornerRadius = 66 / 402;

const screenHeightInImage =
  (screen.bl[1] - screen.tl[1] + screen.br[1] - screen.tr[1]) / 2;

// The CSS matrix3d that projects a `w`×`h` rectangle from its top left
// corner onto the quad `tl`, `tr`, `br`, `bl`.
const projection = (
  w: number,
  h: number,
  [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]: Point[]
) => {
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const dy3 = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / det;
  const h2 = (dx1 * dy3 - dx3 * dy1) / det;
  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + h2 * x3;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + h2 * y3;
  return `matrix3d(${[
    a / w,
    d / w,
    0,
    g / w,
    b / h,
    e / h,
    0,
    h2 / h,
    0,
    0,
    1,
    0,
    x0,
    y0,
    0,
    1,
  ].join(',')})`;
};

// The status bar over the screen content, sized in points of a 402pt wide
// screen.
const StatusBar = ({ pt }: { pt: (n: number) => number }) => (
  <div
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: pt(54),
      fontFamily:
        "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Roboto', sans-serif",
      fontWeight: 600,
      fontSize: pt(17),
      color: '#000',
    }}
  >
    <div
      style={{
        position: 'absolute',
        top: pt(11),
        left: '50%',
        width: pt(124),
        height: pt(36),
        marginLeft: pt(-62),
        borderRadius: pt(18),
        background: '#000',
      }}
    />
    <div
      style={{
        position: 'absolute',
        left: pt(52),
        top: pt(29),
        transform: 'translateY(-50%)',
      }}
    >
      9:41
    </div>
    <div
      style={{
        position: 'absolute',
        right: pt(32),
        top: pt(29),
        transform: 'translateY(-50%)',
        display: 'flex',
        alignItems: 'center',
        gap: pt(6),
      }}
    >
      {/* Cellular */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: pt(1.5),
          height: pt(11),
        }}
      >
        {[4, 6, 8.5, 11].map((height) => (
          <div
            key={height}
            style={{
              width: pt(3),
              height: pt(height),
              borderRadius: pt(1),
              background: '#000',
            }}
          />
        ))}
      </div>
      {/* Wi-Fi */}
      <svg viewBox="0 0 16 12" style={{ width: pt(16), height: pt(12) }}>
        <path
          d="M8 12 5.6 9.3a3.4 3.4 0 0 1 4.8 0Z M3.9 7.4l-1.4-1.5a7.8 7.8 0 0 1 11 0l-1.4 1.5a5.8 5.8 0 0 0-8.2 0Z M0 3.6a11.4 11.4 0 0 1 16 0l-1.5 1.5a9.3 9.3 0 0 0-13 0Z"
          fill="#000"
        />
      </svg>
      {/* Battery */}
      <div style={{ display: 'flex', alignItems: 'center', gap: pt(1) }}>
        <div
          style={{
            width: pt(25),
            height: pt(12),
            padding: pt(2),
            borderRadius: pt(4),
            border: `${pt(1)}px solid rgba(0, 0, 0, 0.4)`,
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              height: '100%',
              borderRadius: pt(1.5),
              background: '#000',
            }}
          />
        </div>
        <div
          style={{
            width: pt(1.5),
            height: pt(4),
            borderRadius: `0 ${pt(1)}px ${pt(1)}px 0`,
            background: 'rgba(0, 0, 0, 0.4)',
          }}
        />
      </div>
    </div>
  </div>
);

type Props = {
  // The height of the phone, without its shadow. The width follows.
  height: number;
  // Renders the screen content for a flat screen `screenWidth` pixels wide.
  // It goes under the status bar and the Dynamic Island, and the whole
  // screen is then projected onto the one in the image.
  children: (screenWidth: number) => ReactNode;
  // How much of the shadow, in phone widths, to keep to the right of the
  // phone. Less moves the phone closer to the edge and crops more shadow.
  shadowRoom?: number;
};

// Renders children on the screen of an iPhone 17, with its
// shadow.
export const IPhone17 = ({
  height,
  children,
  shadowRoom = defaultShadowRoom,
}: Props) => {
  const scale = height / body.height;
  const width = body.width * scale;
  // About as tall as the screen in the image, so text is drawn at roughly
  // its final resolution.
  const screenWidth = screenHeightInImage * scale * screenAspect;
  const screenHeight = screenWidth / screenAspect;
  const pt = (n: number) => (n * screenWidth) / 402;
  // The screen's corners in the component's own pixels.
  const quad = [screen.tl, screen.tr, screen.br, screen.bl].map(
    ([x, y]): Point => [(x - body.left) * scale, (y - body.top) * scale]
  );
  // Pulled in a little, so the content never covers the black bezel; the
  // image's own white screen shows through the gap.
  const inset = screenWidth * 0.006;

  return (
    <div
      style={{
        position: 'relative',
        flexShrink: 0,
        width,
        height,
        // Room for the shadow, which reaches half the phone's width to the
        // right. Layouts that end at the canvas edge crop its faint tail.
        marginRight: width * shadowRoom,
      }}
    >
      <img
        src={iphone17}
        alt=""
        style={{
          position: 'absolute',
          left: -body.left * scale,
          top: -body.top * scale,
          width: image.width * scale,
          height: image.height * scale,
          maxWidth: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: screenWidth,
          height: screenHeight,
          transformOrigin: '0 0',
          transform: projection(screenWidth, screenHeight, quad),
          clipPath: `inset(${inset}px round ${screenWidth * cornerRadius}px)`,
          background: '#fff',
          overflow: 'hidden',
        }}
      >
        {children(screenWidth)}
        <StatusBar pt={pt} />
      </div>
    </div>
  );
};
