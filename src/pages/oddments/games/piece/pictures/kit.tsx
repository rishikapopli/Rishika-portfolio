/* The Oddments plate palette and the paper every picture is printed on. */
import type { ReactNode } from 'react';
import { mulberry32 } from '../../storage';

export const K = {
  ink: '#2B2233', paper: '#FBF7EC', cream: '#F5EEDF', white: '#FFFDF8',
  coral: '#D4907C', blush: '#F3C9CC', blushWash: '#F9E3E5',
  butter: '#EBD488', mustard: '#CDAA55', butterWash: '#F8EFC4',
  sage: '#8FA682', sageDeep: '#6F8A66', sageWash: '#DCE5D2',
  lilac: '#C7B8E8', lilacWash: '#E8E0F4', periwinkle: '#9A90D0',
  mauve: '#8E6F8C', dusk: '#5C4766', sea: '#9DB0C6', seaWash: '#D6E0E8',
  brown: '#8A6552', stone: '#B4ABB4',
} as const;
export type Ink = keyof typeof K;

export interface Picture {
  id: string;
  title: string;
  /** spoken description */
  alt: string;
  /** the finished picture, drawn on a 300 × 300 plate */
  art: ReactNode;
}

/**
 * Small printer's flecks scattered over the background. They are placed by a fixed seed, two to
 * every 50-unit square, so no two pieces of a cut-up picture can ever look alike.
 */
export function Flecks({ seed, colour = K.stone }: { seed: number; colour?: string }) {
  const r = mulberry32(seed);
  const marks: ReactNode[] = [];
  for (let row = 0; row < 6; row += 1) {
    for (let col = 0; col < 6; col += 1) {
      for (let k = 0; k < 2; k += 1) {
        const x = Math.round(col * 50 + 8 + r() * 34);
        const y = Math.round(row * 50 + 8 + r() * 34);
        const kind = Math.floor(r() * 4);
        const key = `${row}-${col}-${k}`;
        if (kind === 0) marks.push(<circle key={key} cx={x} cy={y} r={2.2} fill={colour} />);
        else if (kind === 1) marks.push(<circle key={key} cx={x} cy={y} r={3.6} fill="none" stroke={colour} strokeWidth="1.3" />);
        else if (kind === 2) marks.push(<path key={key} d={`M${x - 5} ${y}h10M${x} ${y - 5}v10`} stroke={colour} strokeWidth="1.4" />);
        else marks.push(<path key={key} d={`M${x - 5} ${y + 3}l10 -6`} stroke={colour} strokeWidth="1.8" strokeLinecap="round" />);
      }
    }
  }
  return <g>{marks}</g>;
}

/** Background colour, optional large shapes behind, flecks, the subject, then the hairline frame. */
export function plate(seed: number, ground: Ink, behind: ReactNode, subject: ReactNode, fleck: Ink = 'stone'): ReactNode {
  return (
    <>
      <rect width="300" height="300" fill={K[ground]} />
      {behind}
      <Flecks seed={seed} colour={K[fleck]} />
      {subject}
      <rect x="9" y="9" width="282" height="282" fill="none" stroke={K.ink} strokeOpacity="0.45" strokeWidth="1.2" />
    </>
  );
}

export const line = { stroke: K.ink, strokeWidth: 2.2, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
/** a thick coloured stroke with an ink edge */
export const Tube = ({ d, colour, width = 10 }: { d: string; colour: string; width?: number }) => (
  <>
    <path d={d} fill="none" stroke={K.ink} strokeWidth={width + 4} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={colour} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
  </>
);
