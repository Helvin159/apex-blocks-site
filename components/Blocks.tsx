import type { CSSProperties } from 'react';

type Shade = [light: string, base: string, dark: string];

/** Four block colors from each livery, copied from the game's themes. */
const liveries: Record<string, Shade[]> = {
  night: [
    ['#FF6B76', '#F2334A', '#B51C30'],
    ['#FFE27A', '#FFC22E', '#C78B00'],
    ['#6FF2E6', '#1FC8BA', '#0E8C83'],
    ['#C9A2FF', '#9B5CFF', '#6A31C9'],
  ],
  rain: [
    ['#9FD8FF', '#3BA4F0', '#1B6AAE'],
    ['#FFFFFF', '#D9EAF7', '#8FA9C2'],
    ['#7BF0E4', '#19C2B2', '#0B847A'],
    ['#B8C2FF', '#6E7CF2', '#3F48B3'],
  ],
  dusk: [
    ['#FFB27A', '#FF7A2E', '#C24A0A'],
    ['#FFE3B0', '#F2C27A', '#B98A44'],
    ['#FF9AA8', '#E8566C', '#A62A3E'],
    ['#D6A6E8', '#A35FC2', '#6E3389'],
  ],
};

/** The tilted 2×2 block cluster from the logo. Decorative. */
export function Blocks({ livery = 'night', size = 28 }: { livery?: string; size?: number }) {
  return (
    <span className="blocks" style={{ '--s': `${size}px` } as CSSProperties} aria-hidden="true">
      {liveries[livery].map(([light, base, dark]) => (
        <i key={base} style={{ '--l': light, '--b': base, '--d': dark } as CSSProperties} />
      ))}
    </span>
  );
}
