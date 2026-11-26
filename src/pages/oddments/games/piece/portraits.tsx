/*
 * The portraits of The Missing Piece. One is on the table at a time, and "Change portrait" goes
 * round them in this order. Each is drawn on a square 300 × 300 plate.
 * To add one, append it to PORTRAITS.
 */
import type { ReactNode } from 'react';
import { mulberry32 } from '../storage';

export interface Portrait {
  id: string;
  title: string;
  /** the small label under the original */
  category: string;
  /** spoken description */
  alt: string;
  art: ReactNode;
}

/* ── the Oddments plate palette and paper ── */
const K = {
  ink: '#2B2233', paper: '#FBF7EC', cream: '#F5EEDF', white: '#FFFDF8',
  coral: '#D4907C', blush: '#F3C9CC', blushWash: '#F9E3E5',
  butter: '#EBD488', mustard: '#CDAA55', butterWash: '#F8EFC4',
  sage: '#8FA682', sageDeep: '#6F8A66', sageWash: '#DCE5D2',
  lilac: '#C7B8E8', lilacWash: '#E8E0F4', periwinkle: '#9A90D0',
  mauve: '#8E6F8C', dusk: '#5C4766', sea: '#9DB0C6', seaWash: '#D6E0E8',
  brown: '#8A6552', stone: '#B4ABB4',
} as const;
type Ink = keyof typeof K;

/**
 * Small printer's flecks scattered over the background. They are placed by a fixed seed, two to
 * every 50-unit square, so no two pieces of a cut-up picture can ever look alike.
 */
function Flecks({ seed, colour = K.stone }: { seed: number; colour?: string }) {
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
function plate(seed: number, ground: Ink, behind: ReactNode, subject: ReactNode, fleck: Ink = 'stone'): ReactNode {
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

const line = { stroke: K.ink, strokeWidth: 2.2, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/* ── parts of the drawings ── */
/** the original pressed plate of the Missing Piece, kept line for line */
const pressedBloom = (
  <>
    <rect width="300" height="300" fill="#FBF7EC" />
    <rect x="12" y="12" width="276" height="276" fill="#F5EEDF" stroke="rgba(43,34,51,0.22)" strokeWidth="1" />
    <circle cx="96" cy="96" r="64" fill="#E8E0F4" fillOpacity="0.65" />
    <circle cx="212" cy="196" r="68" fill="#F4DCE0" fillOpacity="0.65" />
    <path d="M58 274 C 82 212 114 176 150 146 C 188 116 222 86 244 44" fill="none" stroke="#7F9A74" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M150 278 C 148 224 146 184 150 146" fill="none" stroke="#7F9A74" strokeWidth="3" strokeLinecap="round" />
    <g transform="translate(150 146)">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
        <path key={deg} d="M0 -8 C 16 -22 26 -58 0 -72 C -26 -58 -16 -22 0 -8 Z" fill={idx % 2 === 0 ? '#E4D189' : '#EEDFA4'} fillOpacity="0.88" transform={`rotate(${deg})`} />
      ))}
      <circle r="15" fill="#3D3127" />
    </g>
    <g transform="translate(222 80) rotate(18)">
      {[0, 90, 180, 270].map((deg) => <ellipse key={deg} cy="-16" rx="10" ry="16" fill="#9A90D0" fillOpacity="0.85" transform={`rotate(${deg})`} />)}
      <circle r="4" fill="#DFCA88" />
    </g>
  </>
);

const tulip = (x: number, y: number, fill: string) => (
  <path d={`M${x - 24} ${y - 22}L${x - 10} ${y - 6}L${x} ${y - 28}L${x + 10} ${y - 6}L${x + 24} ${y - 22}C${x + 28} ${y + 14} ${x + 14} ${y + 28} ${x} ${y + 28}C${x - 14} ${y + 28} ${x - 28} ${y + 14} ${x - 24} ${y - 22}Z`} fill={fill} {...line} />
);
const wing = (upper: string, lower: string) => (
  <g {...line}>
    <path d="M144 132C112 50 22 40 22 104C22 148 88 164 144 150Z" fill={K.coral} />
    <path d="M144 156C90 150 38 184 54 224C74 276 134 232 144 176Z" fill={K.butter} />
    <circle cx="58" cy="94" r="16" fill={upper} /><circle cx="98" cy="120" r="9" fill={K.white} /><circle cx="50" cy="128" r="6" fill={K.butter} />
    <circle cx="86" cy="212" r="13" fill={lower} /><circle cx="112" cy="192" r="6" fill={K.white} />
    <path d="M144 140C108 114 82 100 62 94M144 166C118 182 100 198 90 210" fill="none" strokeWidth={1.4} />
  </g>
);
const leaf = (x: number, y: number, rot: number, fill: string, s = 1) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 0C-52-18-62-86 0-116C62-86 52-18 0 0Z" fill={fill} {...line} />
    <path d="M0 0V-100M0-30l-26-18M0-30l26-18M0-56l-28-20M0-56l28-20M0-80l-18-14M0-80l18-14" fill="none" stroke={K.cream} strokeWidth="2" strokeLinecap="round" />
  </g>
);
const star = (x: number, y: number, s: number, fill: string = K.butter) => (
  <path key={`${x}-${y}`} d={`M${x} ${y - s}L${x + s / 3} ${y - s / 3}L${x + s} ${y}L${x + s / 3} ${y + s / 3}L${x} ${y + s}L${x - s / 3} ${y + s / 3}L${x - s} ${y}L${x - s / 3} ${y - s / 3}Z`} fill={fill} />
);

const cloud = (x: number, y: number, fill: string = K.white) => <path d={`M${x} ${y}h58a15 15 0 0 0-22-17a22 22 0 0 0-38 17z`} fill={fill} {...line} strokeWidth={1.4} />;

export const PORTRAITS: Portrait[] = [
  { id: 'bloom', title: 'Pressed bloom', category: 'Pressed botanical', alt: 'A pressed flower study with a large yellow bloom and a small periwinkle one.', art: pressedBloom },
  {
    id: 'butterfly', title: 'Garden visitor', category: 'Garden study', alt: 'A coral and yellow butterfly among leaves and small flowers.',
    art: plate(89, 'sageWash',
      <><circle cx="56" cy="244" r="46" fill={K.blushWash} /><circle cx="246" cy="52" r="40" fill={K.lilacWash} />{leaf(40, 300, -24, K.sage, 0.7)}{leaf(266, 300, 28, K.sageDeep, 0.8)}</>,
      <g>
        {wing(K.periwinkle, K.mauve)}<g transform="translate(300 0) scale(-1 1)">{wing(K.sea, K.coral)}</g>
        <ellipse cx="150" cy="158" rx="8" ry="56" fill={K.ink} /><circle cx="150" cy="98" r="12" fill={K.ink} />
        <path d="M144 90C136 62 116 48 104 52M156 90C164 62 184 48 196 52" fill="none" {...line} />
        {[[36, 38], [150, 262], [262, 248]].map(([x, y], i) => <g key={x}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={x} cy={y - 12} rx="8" ry="12" fill={[K.butter, K.white, K.blush][i]} {...line} strokeWidth={1.4} transform={`rotate(${a} ${x} ${y})`} />)}<circle cx={x} cy={y} r="6" fill={K.mustard} /></g>)}
      </g>),
  },
  {
    id: 'nightcat', title: 'Night watch', category: 'Night scene', alt: 'A black cat on a windowsill in front of a night sky with a moon.',
    art: plate(137, 'mauve', null,
      <g>
        <rect x="46" y="26" width="208" height="208" fill={K.dusk} stroke={K.white} strokeWidth="8" /><path d="M150 26V234M46 122H254" stroke={K.white} strokeWidth="6" />
        <circle cx="204" cy="74" r="24" fill={K.butter} /><circle cx="196" cy="68" r="6" fill={K.butterWash} />
        {[[178, 44], [232, 104], [124, 52], [172, 150], [228, 148], [74, 144], [128, 100]].map(([x, y]) => star(x, y, 7, K.white))}
        <path d="M42 22H104C96 70 70 96 88 136C100 164 80 204 62 234H42Z" fill={K.blush} {...line} /><path d="M60 24C60 74 46 100 58 140" fill="none" {...line} />
        <rect x="30" y="230" width="240" height="20" fill={K.cream} {...line} />
        <path d="M212 194H252L244 230H220Z" fill={K.coral} {...line} /><path d="M232 194C230 174 214 168 208 154M232 194C236 170 250 168 254 152M232 194V160" fill="none" stroke={K.sage} strokeWidth="6" strokeLinecap="round" />
        <path d="M96 230C92 188 116 168 144 176C174 184 186 208 182 230Z" fill={K.ink} /><circle cx="112" cy="164" r="27" fill={K.ink} /><path d="M90 152L90 124L110 140ZM116 138L136 122L136 152Z" fill={K.ink} />
        <circle cx="102" cy="162" r="4.5" fill={K.butter} /><circle cx="122" cy="162" r="4.5" fill={K.butter} />
        <path d="M168 226C206 226 150 268 190 282C214 290 232 272 220 262" fill="none" stroke={K.ink} strokeWidth="13" strokeLinecap="round" />
      </g>, 'blush'),
  },
  {
    id: 'teapot', title: 'The pink teapot', category: 'Still life', alt: 'A pink teapot with a yellow knob on a table below two shelves.',
    art: plate(23, 'butterWash',
      <><rect x="20" y="40" width="112" height="9" fill={K.brown} /><rect x="34" y="14" width="22" height="26" fill={K.sage} {...line} /><circle cx="92" cy="26" r="14" fill={K.coral} {...line} /><rect x="176" y="62" width="106" height="9" fill={K.brown} /><path d="M196 62l8-34h22l8 34z" fill={K.lilac} {...line} /><rect x="246" y="38" width="24" height="24" fill={K.blush} {...line} /><rect y="248" width="300" height="52" fill={K.lilac} />{[30, 90, 150, 210, 270].map((x) => <circle key={x} cx={x} cy={x % 60 ? 270 : 284} r="8" fill={K.lilacWash} />)}</>,
      <g {...line}>
        <path d="M232 136C290 130 288 212 226 218" fill="none" strokeWidth="17" /><path d="M232 136C290 130 288 212 226 218" fill="none" stroke={K.coral} strokeWidth="11" />
        <path d="M104 156C80 152 74 128 52 112L40 124C58 148 56 196 100 206Z" fill={K.blush} />
        <ellipse cx="168" cy="178" rx="78" ry="66" fill={K.blush} />
        <path d="M118 124C132 98 204 98 218 124Z" fill={K.periwinkle} />
        <circle cx="168" cy="92" r="13" fill={K.butter} />
        <path d="M136 242H200L212 254H124Z" fill={K.periwinkle} />
        <path d="M96 168C132 188 204 188 240 168" fill="none" stroke={K.white} strokeWidth="8" />
        {[[120, 204], [152, 216], [188, 214], [218, 200]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill={K.coral} />)}
        <path d="M138 140c8-10 18-10 24 0c-8 6-16 6-24 0z" fill={K.sage} />
      </g>),
  },
  {
    id: 'lighthouse', title: 'The coast light', category: 'Coastal view', alt: 'A striped lighthouse on rocks above the sea with boats and gulls.',
    art: plate(71, 'blushWash',
      <><circle cx="62" cy="72" r="34" fill={K.butter} />{cloud(200, 92)}<rect y="214" width="300" height="86" fill={K.sea} />{[232, 258, 282].map((y, i) => <path key={y} d={`M${i * 14} ${y}q16-9 32 0t32 0t32 0M${180 + i * 10} ${y + 8}q16-9 32 0t32 0t32 0`} fill="none" stroke={K.white} strokeWidth="2.4" />)}</>,
      <g {...line}>
        <path d="M122 106H178L196 256H104Z" fill={K.white} /><path d="M119 136H181L186 170H114ZM110 206H190L194 236H106Z" fill={K.coral} />
        <rect x="140" y="226" width="20" height="30" fill={K.brown} /><circle cx="150" cy="188" r="8" fill={K.sea} />
        <rect x="106" y="94" width="88" height="14" fill={K.dusk} /><rect x="122" y="54" width="56" height="40" fill={K.butter} /><path d="M141 54V94M159 54V94" fill="none" />
        <path d="M116 54C124 22 176 22 184 54Z" fill={K.coral} /><circle cx="150" cy="22" r="5" fill={K.ink} />
        <path d="M70 272C84 240 112 244 126 256H178C192 238 222 244 232 272Z" fill={K.stone} />
        <path d="M30 244h44l-10 14H40zM52 244v-34l22 26z" fill={K.white} />
        <path d="M226 48q9-10 18 0q9-10 18 0M96 36q7-8 14 0q7-8 14 0" fill="none" />
      </g>),
  },
  {
    id: 'tulips', title: 'Three tulips', category: 'Floral study', alt: 'Three tulips in a blue vase on a wooden table.',
    art: plate(83, 'cream',
      <><rect x="18" y="26" width="56" height="72" fill={K.lilacWash} {...line} /><circle cx="46" cy="56" r="15" fill={K.white} /><circle cx="248" cy="196" r="38" fill={K.blushWash} /><rect y="240" width="300" height="60" fill={K.brown} /><path d="M0 262h300" stroke={K.mustard} strokeWidth="2" /></>,
      <>
        <path d="M136 178C126 140 104 108 94 82M150 178C152 140 150 100 156 66M164 178C176 148 214 140 222 104" fill="none" stroke={K.sageDeep} strokeWidth="7" strokeLinecap="round" />
        <path d="M158 152C192 150 232 128 246 144C224 168 184 170 158 152Z" fill={K.sage} {...line} /><path d="M132 154C100 154 70 136 62 112C94 110 126 126 132 154Z" fill={K.sage} {...line} />
        {tulip(94, 70, K.coral)}{tulip(156, 52, K.mauve)}{tulip(224, 90, K.butter)}
        <path d="M108 172H192L208 264H92Z" fill={K.sea} {...line} /><path d="M103 200H197L200 218H100Z" fill={K.butter} />
        <circle cx="128" cy="240" r="7" fill={K.white} /><circle cx="164" cy="240" r="7" fill={K.white} />
        <path d="M222 276c10-14 26-12 30 0c-10 8-22 8-30 0z" fill={K.coral} {...line} />
      </>),
  },
];
