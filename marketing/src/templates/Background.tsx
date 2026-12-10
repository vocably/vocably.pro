import { useId } from 'react';
import type { Platform } from '../platforms';

// White copybook paper ruled in lines, the same paper as the app-stores
// screenshots.
const base = '#fff';
const ruleColor = 'rgba(96, 140, 210, 0.14)';

// Muted watercolor tones for the ribbons.
const palette = [
  '86, 104, 150', // slate blue
  '196, 110, 92', // terracotta
  '102, 150, 140', // sage teal
  '214, 162, 72', // ochre
  '134, 106, 150', // dusty plum
  '122, 154, 98', // olive green
  '204, 128, 120', // faded rose
  '92, 130, 170', // denim
];

const rgb = (color: string, alpha = 1) => `rgba(${color}, ${alpha})`;

type Ribbon = {
  // Centerline, in canvas heights.
  y: number;
  // Wave amplitude, in canvas heights.
  amplitude: number;
  // Waves per canvas width.
  frequency: number;
  phase: number;
  // Thickness, in the canvas' shorter side.
  thickness: number;
  opacity: number;
  // Indexes into `palette`, spread along the ribbon.
  colors: number[];
};

// Wide translucent bands near the top and the bottom, around the content.
const ribbons: Ribbon[] = [
  {
    y: 0.06,
    amplitude: 0.045,
    frequency: 0.55,
    phase: 0.4,
    thickness: 0.3,
    opacity: 0.07,
    colors: [0, 4, 1],
  },
  {
    y: 0.88,
    amplitude: 0.06,
    frequency: 0.45,
    phase: 2.2,
    thickness: 0.38,
    opacity: 0.065,
    colors: [2, 7, 5],
  },
  {
    y: 0.82,
    amplitude: 0.07,
    frequency: 0.7,
    phase: 4.1,
    thickness: 0.14,
    opacity: 0.06,
    colors: [1, 3, 0],
  },
];

const steps = 64;

// Samples a ribbon from just past the left edge to just past the right one,
// so its ends never show.
const sample = (ribbon: Ribbon, s: number, offset = 0) => {
  const u = -0.1 + (1.2 * s) / steps;
  const wave = Math.sin(
    2 * Math.PI * ribbon.frequency * u + ribbon.phase + offset
  );
  return { u, center: ribbon.y + ribbon.amplitude * wave };
};

// The band between two waves: a centerline wave and one that is offset by a
// thickness that swells and thins along the way.
const ribbonPath = (
  ribbon: Ribbon,
  width: number,
  height: number,
  minSide: number
) => {
  const top: string[] = [];
  const bottom: string[] = [];
  for (let s = 0; s <= steps; s++) {
    const { u, center } = sample(ribbon, s);
    const swell =
      0.55 + 0.45 * Math.sin(2 * Math.PI * ribbon.frequency * 0.6 * u + 1.3);
    const half = (ribbon.thickness * minSide * swell) / 2;
    const x = (u * width).toFixed(1);
    top.push(`${x},${(center * height - half).toFixed(1)}`);
    bottom.unshift(`${x},${(center * height + half).toFixed(1)}`);
  }
  return `M${top.join('L')}L${bottom.join('L')}Z`;
};

// The centerline of a ribbon, drawn as a fine bright line along its middle.
const ribbonLine = (
  ribbon: Ribbon,
  width: number,
  height: number,
  offset: number
) => {
  const points: string[] = [];
  for (let s = 0; s <= steps; s++) {
    const { u, center } = sample(ribbon, s, offset);
    points.push(`${(u * width).toFixed(1)},${(center * height).toFixed(1)}`);
  }
  return `M${points.join('L')}`;
};

// Fills the nearest positioned ancestor, which must be as big as the canvas.
export const Background = ({ platform }: { platform: Platform }) => {
  const id = useId();
  const { width, height } = platform;
  const minSide = Math.min(width, height);
  const grainFrequency = 420 / minSide;
  const fibreFrequency = 28 / minSide;
  // Rows of about 1/16 of the shorter side.
  const row = minSide / 16;
  const line = Math.max(1, minSide * 0.0014);
  // The margin rule runs down the page, near its right edge.
  const margin = width - minSide * 0.08;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: base,
        backgroundImage: `linear-gradient(to top, ${ruleColor} ${line}px, transparent ${line}px)`,
        backgroundSize: `100% ${row}px`,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          {ribbons.map((ribbon, r) => (
            <linearGradient
              key={r}
              id={`${id}-ribbon-${r}`}
              gradientUnits="userSpaceOnUse"
              x1={0}
              y1={0}
              x2={width}
              y2={0}
            >
              {ribbon.colors.map((color, s) => (
                <stop
                  key={s}
                  offset={s / (ribbon.colors.length - 1)}
                  stopColor={rgb(palette[color])}
                />
              ))}
            </linearGradient>
          ))}
          <filter id={`${id}-fibres`} x={0} y={0} width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency={`${fibreFrequency} ${fibreFrequency * 2.5}`}
              numOctaves={4}
              seed={7}
            />
            <feDiffuseLighting
              surfaceScale={minSide * 0.0012}
              lightingColor="#fff"
            >
              <feDistantLight azimuth={45} elevation={58} />
            </feDiffuseLighting>
          </filter>
          <filter id={`${id}-grain`} x={0} y={0} width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency={grainFrequency}
              numOctaves={2}
              seed={3}
            />
            <feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.26  0 0 0 0 0.4  0 0 0 -1.6 1.05" />
          </filter>
        </defs>
        <line
          x1={margin}
          y1={0}
          x2={margin}
          y2={height}
          stroke={ruleColor}
          strokeWidth={line * 1.6}
        />
        {ribbons.map((ribbon, r) => (
          <path
            key={r}
            d={ribbonPath(ribbon, width, height, minSide)}
            fill={`url(#${id}-ribbon-${r})`}
            opacity={ribbon.opacity}
          />
        ))}
        {ribbons.map((ribbon, r) =>
          [0, 0.35].map((offset) => (
            <path
              key={`${r}-${offset}`}
              d={ribbonLine(ribbon, width, height, offset)}
              fill="none"
              stroke={`url(#${id}-ribbon-${r})`}
              strokeWidth={minSide * 0.004}
              strokeLinecap="round"
              opacity={0.18}
            />
          ))
        )}
        <rect
          width={width}
          height={height}
          filter={`url(#${id}-fibres)`}
          opacity={0.04}
          style={{ mixBlendMode: 'multiply' }}
        />
        <rect
          width={width}
          height={height}
          filter={`url(#${id}-grain)`}
          opacity={0.06}
        />
      </svg>
    </div>
  );
};
