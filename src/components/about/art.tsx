/* What is drawn rather than photographed: torn paper, the paper heart and the round seal. */

/** a repeatable run of small random numbers, so every visit sees the same paper */
const dice = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/** an outline torn by hand: a clip-path polygon with a ragged walk round all four sides */
export function torn(seed: number, depth = 2): string {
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

/** a round stamp: the words run round the rim, a five-petalled flower sits in a dotted ring */
export function Seal({ words }: { words: string }) {
  return (
    <svg className="ab-seal" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="95" className="ab-seal__rim" />
      <path id="ab-seal-path" d="M100 25a75 75 0 1 1-.01 0" fill="none" />
      <text className="ab-seal__words">
        <textPath href="#ab-seal-path" textLength="466" lengthAdjust="spacing">{words.toUpperCase()}</textPath>
      </text>
      <circle cx="100" cy="100" r="52" className="ab-seal__dots" />
      <g className="ab-seal__flower">
        {[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a} 100 100)`} d="M100 98C88 91 79 76 85 67C91 58 109 58 115 67C121 76 112 91 100 98Z" />)}
        <circle cx="100" cy="100" r="7" />
      </g>
    </svg>
  );
}
