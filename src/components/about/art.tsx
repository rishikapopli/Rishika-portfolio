/*
 * The decorations, all drawn here: torn paper, a butterfly, a heart pieced together from
 * paper strips, a cat in a bunny hat and the scribble behind it.
 */

/** a repeatable run of small random numbers, so every visit sees the same paper */
const dice = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/** an outline torn by hand: a clip-path polygon with a ragged walk round all four sides */
export function torn(seed: number, depth = 2.2): string {
  const roll = dice(seed * 7919 + 13);
  const bite = () => (roll() * depth).toFixed(2);
  const along = (n: number) => Array.from({ length: n }, (_, i) => ((i + (i ? (roll() - 0.5) * 0.8 : 0)) / n) * 100);
  return `polygon(${[
    ...along(30).map((t) => `${t.toFixed(2)}% ${bite()}%`),
    ...along(38).map((t) => `${(100 - Number(bite())).toFixed(2)}% ${t.toFixed(2)}%`),
    ...along(30).map((t) => `${(100 - t).toFixed(2)}% ${(100 - Number(bite())).toFixed(2)}%`),
    ...along(38).map((t) => `${bite()}% ${(100 - t).toFixed(2)}%`),
  ].join(',')})`;
}

export function Butterfly() {
  return (
    <svg className="ab-fly" viewBox="0 0 180 170" aria-hidden="true">
      <defs>
        <radialGradient id="ab-wing-up" cx="0.9" cy="0.85" r="1.05">
          <stop offset="0" stopColor="#5A2E2A" /><stop offset="0.28" stopColor="#E8774A" /><stop offset="0.55" stopColor="#F6B48C" /><stop offset="0.72" stopColor="#F1D879" /><stop offset="0.86" stopColor="#29202B" />
        </radialGradient>
        <radialGradient id="ab-wing-low" cx="0.95" cy="0.1" r="1.05">
          <stop offset="0" stopColor="#29202B" /><stop offset="0.22" stopColor="#5D7FB5" /><stop offset="0.52" stopColor="#B7D3EA" /><stop offset="0.68" stopColor="#8F7FC4" /><stop offset="0.82" stopColor="#29202B" />
        </radialGradient>
      </defs>
      <g className="ab-fly__far">
        <path fill="url(#ab-wing-up)" d="M126 92C128 60 142 24 164 8C176 2 180 16 176 34C170 62 152 82 132 96Z" />
      </g>
      <g className="ab-fly__near">
        <path fill="url(#ab-wing-up)" stroke="#29202B" strokeWidth="3" d="M124 96C98 56 58 22 14 14C0 12 -1 26 8 36C16 44 14 52 22 60C32 70 36 82 52 90C74 100 100 102 124 100Z" />
        <path fill="url(#ab-wing-low)" stroke="#29202B" strokeWidth="3" d="M122 101C96 100 66 100 48 112C36 120 40 130 38 138C36 150 50 156 58 150C64 162 80 164 88 156C104 146 118 124 126 104Z" />
        <path fill="none" stroke="#29202B" strokeWidth="1.3" opacity="0.7" d="M123 96C96 72 66 52 22 28M122 97C92 82 66 72 28 62M124 95C104 66 84 44 52 26M121 98C98 94 74 92 52 88M120 103C96 110 76 122 52 138M122 104C108 120 94 138 82 152M121 102C94 104 72 106 52 114" />
        <g fill="#FBF6EE">
          {[[11, 22, 3], [19, 18, 2], [30, 19, 2.4], [14, 33, 1.6], [24, 51, 2], [30, 64, 1.5], [43, 134, 2.6], [47, 145, 2], [62, 152, 2.4], [75, 156, 2], [86, 151, 1.6], [44, 24, 1.4]].map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}
        </g>
      </g>
      <path fill="#29202B" d="M118 90C126 90 138 100 148 114C158 128 160 140 154 138C146 136 132 122 124 110C116 100 112 92 118 90Z" />
      <circle cx="119" cy="92" r="8" fill="#29202B" />
      <path fill="none" stroke="#29202B" strokeWidth="1.6" strokeLinecap="round" d="M117 86C112 68 104 58 92 52M122 85C124 66 134 52 146 50M130 112l-4 20l-8 8M142 124l4 18l8 6" />
      <circle cx="92" cy="52" r="2.6" fill="#29202B" /><circle cx="146" cy="50" r="2.6" fill="#29202B" />
    </svg>
  );
}

const HEART = 'M100 54C108 24 140 8 166 18C196 30 200 68 184 96C166 128 128 152 100 180C72 152 34 128 16 96C0 68 4 30 34 18C60 8 92 24 100 54Z';
/** the heart's outline as points, found from its curves, for the paper fringe to follow */
const CURVES = [
  [100, 54, 108, 24, 140, 8, 166, 18], [166, 18, 196, 30, 200, 68, 184, 96], [184, 96, 166, 128, 128, 152, 100, 180],
  [100, 180, 72, 152, 34, 128, 16, 96], [16, 96, 0, 68, 4, 30, 34, 18], [34, 18, 60, 8, 92, 24, 100, 54],
];
function walk(each: number) {
  return CURVES.flatMap(([a, b, c, d, e, f, g, h]) =>
    Array.from({ length: each }, (_, i) => {
      const t = i / each, u = 1 - t;
      const x = u * u * u * a + 3 * u * u * t * c + 3 * u * t * t * e + t * t * t * g;
      const y = u * u * u * b + 3 * u * u * t * d + 3 * u * t * t * f + t * t * t * h;
      const dx = 3 * u * u * (c - a) + 6 * u * t * (e - c) + 3 * t * t * (g - e);
      const dy = 3 * u * u * (d - b) + 6 * u * t * (f - d) + 3 * t * t * (h - f);
      return { x, y, turn: (Math.atan2(dy, dx) * 180) / Math.PI };
    }),
  );
}
const PINKS = ['#E83E98', '#F07BB5', '#F4A9CB', '#F4D5DF', '#EBA3BC', '#E86AA6'];
function heartPieces() {
  const roll = dice(4021);
  const fringe = [1, 0.82].flatMap((size, ring) =>
    walk(ring ? 12 : 15).map((p, i) => ({
      key: `${ring}-${i}`, size, turn: p.turn + (roll() - 0.5) * 22, x: p.x, y: p.y,
      w: 7 + roll() * 6, h: 19 + roll() * 9, fill: PINKS[Math.floor(roll() * PINKS.length)],
    })),
  );
  const scraps = Array.from({ length: 34 }, (_, i) => ({
    key: i, x: 38 + roll() * 112, y: 42 + roll() * 100, w: 18 + roll() * 28, h: 12 + roll() * 22, turn: (roll() - 0.5) * 70,
    fill: i % 3 === 0 ? PINKS[2 + (i % 3)] : ['#EFE7DA', '#E4D9C8', '#F4D5DF', '#EBD2D0'][Math.floor(roll() * 4)],
    print: i % 3 !== 0,
  }));
  return { fringe, scraps };
}
const { fringe, scraps } = heartPieces();

export function PaperHeart() {
  return (
    <svg className="ab-heart" viewBox="-14 -6 228 204" aria-hidden="true">
      <defs>
        <clipPath id="ab-heart-in"><path d={HEART} transform="translate(100 96) scale(0.8) translate(-100 -96)" /></clipPath>
      </defs>
      <path d={HEART} fill="#F4D5DF" />
      <g clipPath="url(#ab-heart-in)">
        {scraps.map((s) => (
          <g key={s.key} transform={`translate(${s.x} ${s.y}) rotate(${s.turn})`}>
            <rect x={-s.w / 2} y={-s.h / 2} width={s.w} height={s.h} fill={s.fill} stroke="rgba(41,32,43,.2)" strokeWidth="0.6" />
            {s.print && [-0.28, -0.08, 0.12, 0.3].map((r) => <path key={r} d={`M${-s.w / 2 + 2.5} ${s.h * r}h${s.w - 5}`} stroke="#6A5A66" strokeWidth="1" strokeDasharray="3 1 5 1.4 2 1" opacity="0.55" />)}
          </g>
        ))}
      </g>
      {fringe.map((f) => (
        <g key={f.key} transform={`translate(100 96) scale(${f.size}) translate(-100 -96) translate(${f.x} ${f.y}) rotate(${f.turn})`}>
          <path d={`M${-f.w / 2} ${-f.h / 2}L${f.w / 2} ${-f.h / 2 + 2}L${f.w / 2 - 1} ${f.h / 2}L${-f.w / 4} ${f.h / 2 - 3}L${-f.w / 2 + 1} ${f.h / 2 - 1}Z`} fill={f.fill} stroke="rgba(120,30,80,.28)" strokeWidth="0.7" />
        </g>
      ))}
    </svg>
  );
}

/** a pink pen going round and round */
const SCRIBBLE = (() => {
  const roll = dice(977);
  const point = (i: number) => {
    const a = i * 1.93 + roll() * 0.5;
    const r = 50 + roll() * 20;
    return `${(75 + Math.cos(a) * r * 0.92 + (i / 40 - 0.5) * 14).toFixed(1)} ${(80 + Math.sin(a) * r).toFixed(1)}`;
  };
  return `M${point(0)}` + Array.from({ length: 22 }, (_, i) => `S${point(i * 2 + 1)} ${point(i * 2 + 2)}`).join('');
})();

export function Scribble() {
  return (
    <svg className="ab-scribble" viewBox="-10 -10 170 180" aria-hidden="true">
      <path data-draw="0.9" d={SCRIBBLE} />
    </svg>
  );
}

/** the page's small companion, cut out as a sticker */
export function CatSticker() {
  const head = 'M30 96C30 70 52 56 80 56C108 56 130 70 130 96C142 104 144 128 130 140C118 154 100 160 80 160C60 160 42 154 30 140C16 128 18 104 30 96Z';
  const earL = 'M58 70C42 52 34 14 48 8C64 2 76 40 76 66Z';
  const earR = 'M86 66C86 40 100 2 116 10C130 18 118 54 102 70Z';
  const hat = 'M28 98C28 70 50 54 80 54C110 54 132 70 132 98C118 86 100 82 80 82C60 82 42 86 28 98Z';
  return (
    <svg className="ab-cat" viewBox="0 0 160 172" aria-hidden="true">
      <g fill="#fff" stroke="#fff" strokeWidth="12" strokeLinejoin="round">
        <path d={head} /><path d={earL} /><path d={earR} /><path d={hat} />
      </g>
      <path d={head} fill="#EFC49A" />
      <path d="M33 122C40 150 60 158 80 158C100 158 120 150 127 122C116 134 100 126 80 126C60 126 44 134 33 122Z" fill="#FBEBD9" />
      <path fill="none" stroke="#D99A66" strokeWidth="4" strokeLinecap="round" d="M30 108l12 4M29 119l13 1M130 108l-12 4M131 119l-13 1M80 84v10M70 86l2 8M90 86l-2 8" />
      <path d={earL} fill="#F2A9C4" /><path d="M60 60C50 46 45 22 51 18C60 16 68 40 69 60Z" fill="#FBD9E6" />
      <path d={earR} fill="#F2A9C4" /><path d="M93 60C94 40 103 18 111 20C119 25 111 47 99 62Z" fill="#FBD9E6" />
      <path d={hat} fill="#F2A9C4" />
      <path d="M33 94C45 83 62 78 80 78C98 78 115 83 127 94" fill="none" stroke="#E582AC" strokeWidth="2.4" strokeDasharray="4 4" />
      <g fill="#29202B"><ellipse cx="58" cy="108" rx="11" ry="12.5" /><ellipse cx="102" cy="108" rx="11" ry="12.5" /></g>
      <g fill="#fff"><circle cx="62" cy="103" r="4" /><circle cx="106" cy="103" r="4" /><circle cx="55" cy="113" r="1.8" /><circle cx="99" cy="113" r="1.8" /></g>
      <g fill="#F28BAE" opacity="0.55"><ellipse cx="42" cy="128" rx="9" ry="5.5" /><ellipse cx="118" cy="128" rx="9" ry="5.5" /></g>
      <path d="M74 124h12l-6 7Z" fill="#D9607F" />
      <path d="M80 131c0 8-9 9-12 5M80 131c0 8 9 9 12 5" fill="none" stroke="#29202B" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 134L12 130M40 140L15 146M120 134l28-4M120 140l25 6" stroke="#B88A6C" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
