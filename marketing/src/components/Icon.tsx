import type { CSSProperties } from 'react';

type Props = {
  path: string;
  size: CSSProperties['width'];
  color: string;
  style?: CSSProperties;
};

export const Icon = ({ path, size, color, style }: Props) => (
  <svg
    viewBox="0 0 24 24"
    fill={color}
    style={{ width: size, height: size, flexShrink: 0, ...style }}
  >
    <path d={path} />
  </svg>
);
