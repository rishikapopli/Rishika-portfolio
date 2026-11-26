/* Drawer V · Art & illustrations   and   Drawer VI · Toys, gadgets & curiosities */
import { K, line, plate, type Picture } from './kit';

const wedge = (r0: number, r1: number, from: number, to: number) => {
  const p = (r: number, a: number) => `${(150 + r * Math.cos((a * Math.PI) / 180)).toFixed(2)} ${(150 + r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
  return `M${p(r1, from)}A${r1} ${r1} 0 0 1 ${p(r1, to)}L${p(r0, to)}A${r0} ${r0} 0 0 0 ${p(r0, from)}Z`;
};
const star = (x: number, y: number, s: number, fill: string = K.butter) => (
  <path key={`${x}-${y}`} d={`M${x} ${y - s}L${x + s / 3} ${y - s / 3}L${x + s} ${y}L${x + s / 3} ${y + s / 3}L${x} ${y + s}L${x - s / 3} ${y + s / 3}L${x - s} ${y}L${x - s / 3} ${y - s / 3}Z`} fill={fill} />
);

export const ART: Picture[] = [
  {
    id: 'rosewindow', title: 'Rose window', alt: 'A circular stained glass window of pastel panes with corner diamonds.',
    art: plate(131, 'dusk', null,
      <>
        <g stroke={K.ink} strokeWidth="3.5" strokeLinejoin="round">
          {[K.sea, K.butter, K.coral, K.sage, K.mauve, K.seaWash, K.coral, K.mustard, K.sageWash, K.blush, K.periwinkle, K.lilac].map((f, i) => <path key={`o${i}`} d={wedge(94, 134, i * 30, i * 30 + 30)} fill={f} />)}
          {[K.blush, K.sage, K.lilac, K.butter, K.sea, K.cream, K.mauve, K.coral, K.butterWash, K.periwinkle, K.sageWash, K.white].map((f, i) => <path key={`m${i}`} d={wedge(50, 94, i * 30 + 15, i * 30 + 45)} fill={f} />)}
          {[K.butter, K.coral, K.white, K.sea, K.blush, K.sage].map((f, i) => <path key={`i${i}`} d={wedge(16, 50, i * 60, i * 60 + 60)} fill={f} />)}
          <circle cx="150" cy="150" r="16" fill={K.cream} />
          {([[32, 32, K.butter], [268, 32, K.blush], [32, 268, K.sage], [268, 268, K.coral]] as const).map(([x, y, f]) => <path key={`${x}${y}`} d={`M${x} ${y - 19}L${x + 19} ${y}L${x} ${y + 19}L${x - 19} ${y}Z`} fill={f} />)}
        </g>
      </>, 'lilac'),
  },
  {
    id: 'nightcat', title: 'Night watch', alt: 'A black cat on a windowsill in front of a night sky with a moon.',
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
    id: 'harbourprint', title: 'Harbour print', alt: 'A printed sailing boat on a blue sea below a yellow sun.',
    art: plate(139, 'seaWash',
      <><circle cx="208" cy="94" r="50" fill={K.butter} /><path d="M20 70h54a15 15 0 0 0-22-17a21 21 0 0 0-36 17z" fill={K.white} /><rect y="170" width="300" height="130" fill={K.sea} /></>,
      <g>
        <path d="M150 40V184" stroke={K.ink} strokeWidth="5" /><path d="M153 42L190 52L153 63Z" fill={K.coral} />
        <path d="M156 70L156 166L236 166Z" fill={K.white} {...line} /><path d="M156 134L204 134" stroke={K.coral} strokeWidth="7" /><path d="M143 88L143 166L84 166Z" fill={K.blush} {...line} />
        <path d="M62 180H240L210 224H100Z" fill={K.coral} {...line} /><path d="M82 196H228" stroke={K.cream} strokeWidth="6" />
        {[[18, 205], [236, 244], [40, 258], [150, 276], [96, 244], [214, 278], [14, 284], [172, 248]].map(([px, py]) => <path key={`${px}-${py}`} d={`M${px} ${py}q12-10 24 0t24 0`} fill="none" stroke={K.white} strokeWidth="3" />)}
        <path d="M232 30q9-10 18 0q9-10 18 0M96 36q7-8 14 0q7-8 14 0" fill="none" {...line} />
      </g>),
  },
  {
    id: 'study', title: 'Geometry study', alt: 'A composition of circles, arches, stripes and triangles in muted colours.',
    art: plate(149, 'cream',
      <><rect x="9" y="9" width="141" height="110" fill={K.lilacWash} /><rect x="190" y="150" width="101" height="141" fill={K.blushWash} /></>,
      <g {...line}>
        <circle cx="92" cy="94" r="58" fill={K.coral} /><path d="M92 36a58 58 0 0 1 0 116z" fill={K.butter} />
        <path d="M168 28h104v70a52 52 0 0 1-104 0z" fill={K.sage} /><path d="M192 28v66a28 28 0 0 0 56 0V28" fill={K.cream} />
        <path d="M24 276L98 156L172 276Z" fill={K.periwinkle} /><path d="M61 216h74M45 242h106" fill="none" stroke={K.white} strokeWidth={5} />
        <rect x="170" y="164" width="52" height="52" fill={K.butter} /><circle cx="248" cy="240" r="30" fill={K.mauve} /><path d="M218 240h60" fill="none" />
        {[184, 196, 208].map((y, i) => <path key={y} d={`M${232 + i * 4} ${y - 16}h40`} fill="none" strokeWidth={4} />)}
        <path d="M150 128l24 24l-24 24l-24-24z" fill={K.mustard} /><path d="M20 166a40 40 0 0 1 40-40v40z" fill={K.sea} />
        <path d="M184 272h-4M190 130c20-12 40 20 62 4s26-4 28-2" fill="none" />
      </g>),
  },
  {
    id: 'fan', title: 'Painted fan', alt: 'An open folding fan painted with blossoms, with a hanging tassel.',
    art: plate(151, 'butterWash',
      <><circle cx="236" cy="48" r="26" fill={K.coral} /><circle cx="48" cy="252" r="38" fill={K.sageWash} /><circle cx="262" cy="262" r="30" fill={K.lilacWash} /></>,
      <g {...line}>
        {[K.blush, K.cream, K.lilac, K.blushWash, K.periwinkle, K.cream, K.blush, K.lilacWash, K.lilac].map((fill, i) => {
          const a = ((190 + i * 17.8) * Math.PI) / 180;
          const b = ((190 + (i + 1) * 17.8) * Math.PI) / 180;
          const p = (r: number, t: number) => `${(150 + r * Math.cos(t)).toFixed(1)} ${(210 + r * Math.sin(t)).toFixed(1)}`;
          return <g key={i}><path d={`M${p(66, a)}L${p(146, a)}L${p(138, (a + b) / 2)}L${p(146, b)}L${p(66, b)}Z`} fill={fill} /><path d={`M150 210L${p(66, a)}`} fill="none" stroke={K.brown} strokeWidth={4} /></g>;
        })}
        <path d="M40 150C80 130 90 108 132 112s56-28 92-20" fill="none" stroke={K.brown} strokeWidth={3} />
        {[[62, 140], [98, 120], [134, 112], [172, 96], [214, 92], [118, 92]].map(([x, y], i) => <g key={x}>{[0, 72, 144, 216, 288].map((r) => <circle key={r} cx={x} cy={y - 7} r="5.5" fill={i % 2 ? K.coral : K.white} strokeWidth={1.2} transform={`rotate(${r} ${x} ${y})`} />)}<circle cx={x} cy={y} r="3.5" fill={K.mustard} /></g>)}
        <circle cx="150" cy="210" r="11" fill={K.mustard} /><path d="M150 220v28" fill="none" /><path d="M138 248h24l8 36h-40z" fill={K.coral} /><path d="M144 258v26M150 258v26M156 258v26" fill="none" strokeWidth={1.2} />
      </g>),
  },
];

export const CURIOS: Picture[] = [
  {
    id: 'record', title: 'Side A', alt: 'A record player with a black record and a cream tone arm.',
    art: plate(157, 'blush', <><circle cx="40" cy="22" r="10" fill={K.butter} /><circle cx="262" cy="282" r="12" fill={K.lilac} /></>,
      <g>
        <rect x="16" y="36" width="268" height="228" fill={K.brown} {...line} strokeWidth={3} /><path d="M16 56H284M16 246H284" stroke={K.cream} strokeWidth="2.5" />
        <circle cx="126" cy="150" r="96" fill={K.ink} stroke={K.cream} strokeWidth="3" />{[84, 72, 60, 46].map((r) => <circle key={r} cx="126" cy="150" r={r} fill="none" stroke={K.stone} strokeWidth="1.8" />)}
        <path d="M126 150L190 79A96 96 0 0 1 216 117Z" fill={K.mauve} /><circle cx="126" cy="150" r="32" fill={K.coral} /><path d="M94 150A32 32 0 0 0 158 150Z" fill={K.butter} /><circle cx="126" cy="150" r="4" fill={K.white} />
        <circle cx="244" cy="92" r="22" fill={K.cream} {...line} /><path d="M244 92L232 158L188 192" fill="none" stroke={K.ink} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /><path d="M244 92L232 158L188 192" fill="none" stroke={K.cream} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M178 186L196 180L202 196L182 204Z" fill={K.sea} {...line} /><circle cx="256" cy="196" r="12" fill={K.butter} {...line} /><circle cx="256" cy="228" r="9" fill={K.sage} {...line} /><rect x="214" y="218" width="24" height="12" fill={K.cream} {...line} /><circle cx="36" cy="76" r="6" fill={K.lilac} /><circle cx="36" cy="228" r="6" fill={K.sageWash} />
      </g>, 'dusk'),
  },
  {
    id: 'camera', title: 'Film camera', alt: 'A pink film camera with a strap, film canister and two printed photos.',
    art: plate(163, 'lilacWash',
      <><g transform="rotate(-12 62 62)"><rect x="24" y="26" width="76" height="84" fill={K.white} {...line} /><rect x="32" y="34" width="60" height="54" fill={K.seaWash} /><circle cx="76" cy="50" r="9" fill={K.butter} /><path d="M32 88l22-24l16 16l10-8l12 16z" fill={K.sage} /></g><rect y="244" width="300" height="56" fill={K.butterWash} /></>,
      <g {...line}>
        <path d="M50 128C20 40 250 18 266 124" fill="none" stroke={K.brown} strokeWidth={9} />
        <rect x="36" y="122" width="228" height="132" fill={K.blush} /><rect x="36" y="122" width="228" height="30" fill={K.stone} /><rect x="108" y="100" width="76" height="24" fill={K.stone} />
        <rect x="52" y="130" width="30" height="14" fill={K.coral} /><rect x="206" y="128" width="42" height="18" fill={K.dusk} /><rect x="122" y="108" width="48" height="10" fill={K.seaWash} />
        <circle cx="150" cy="196" r="52" fill={K.cream} /><circle cx="150" cy="196" r="38" fill={K.dusk} /><circle cx="150" cy="196" r="22" fill={K.periwinkle} /><circle cx="140" cy="186" r="8" fill={K.white} />
        <path d="M44 232h46M44 240h34M212 232h42" fill="none" /><circle cx="232" cy="176" r="12" fill={K.butter} /><circle cx="64" cy="180" r="8" fill={K.sage} />
        <rect x="224" y="258" width="38" height="30" fill={K.mustard} /><rect x="232" y="250" width="12" height="8" fill={K.dusk} /><path d="M224 268H190v18h34" fill={K.brown} />
        <circle cx="48" cy="272" r="14" fill={K.coral} /><circle cx="48" cy="272" r="5" fill={K.cream} />
      </g>),
  },
  {
    id: 'robot', title: 'Tin robot', alt: 'A wind-up tin robot with dials, an antenna and a key, beside blocks and a ball.',
    art: plate(167, 'butterWash',
      <><circle cx="58" cy="62" r="40" fill={K.blushWash} /><rect x="218" y="26" width="56" height="56" fill={K.lilacWash} transform="rotate(14 246 54)" /><rect y="256" width="300" height="44" fill={K.sageWash} /></>,
      <g {...line}>
        <path d="M150 54V30" fill="none" strokeWidth={4} /><circle cx="150" cy="26" r="9" fill={K.coral} />
        <rect x="106" y="54" width="88" height="62" fill={K.sea} /><circle cx="130" cy="80" r="12" fill={K.white} /><circle cx="170" cy="80" r="12" fill={K.white} /><circle cx="132" cy="82" r="5" fill={K.ink} /><circle cx="168" cy="82" r="5" fill={K.ink} /><path d="M128 102h44M136 98v8M150 98v8M164 98v8" fill="none" />
        <rect x="92" y="60" width="14" height="30" fill={K.mustard} /><rect x="194" y="60" width="14" height="30" fill={K.mustard} />
        <rect x="136" y="116" width="28" height="12" fill={K.stone} /><rect x="96" y="128" width="108" height="86" fill={K.coral} />
        <rect x="112" y="142" width="76" height="40" fill={K.cream} /><circle cx="132" cy="162" r="11" fill={K.butter} /><path d="M132 162l6-7" /><path d="M156 152h22M156 162h22M156 172h14" fill="none" />
        {[116, 138, 160, 182].map((x, i) => <circle key={x} cx={x} cy="198" r="6" fill={[K.sage, K.butter, K.periwinkle, K.white][i]} />)}
        <path d="M96 140L66 156L60 196M204 140L236 124L244 90" fill="none" strokeWidth={14} stroke={K.ink} /><path d="M96 140L66 156L60 196M204 140L236 124L244 90" fill="none" strokeWidth={9} stroke={K.stone} />
        <path d="M46 196q14 26 30 2M232 90q12-26 28-4" fill="none" strokeWidth={7} />
        <rect x="108" y="214" width="26" height="42" fill={K.sea} /><rect x="166" y="214" width="26" height="42" fill={K.sea} /><rect x="96" y="250" width="46" height="20" fill={K.dusk} /><rect x="158" y="250" width="46" height="20" fill={K.dusk} />
        <path d="M204 176h20" strokeWidth={6} /><circle cx="236" cy="166" r="10" fill={K.mustard} /><circle cx="236" cy="188" r="10" fill={K.mustard} />
        <rect x="28" y="244" width="36" height="36" fill={K.periwinkle} /><path d="M38 270l8-18l8 18M41 264h10" fill="none" /><circle cx="256" cy="252" r="24" fill={K.butter} /><path d="M232 252h48M256 228c-14 14-14 34 0 48" fill="none" />
      </g>),
  },
  {
    id: 'balloon', title: 'Up and away', alt: 'A striped hot air balloon over rolling fields with clouds and a small second balloon.',
    art: plate(173, 'seaWash',
      <><path d="M24 70h60a15 15 0 0 0-23-17a22 22 0 0 0-39 17zM212 168h62a15 15 0 0 0-23-17a22 22 0 0 0-39 17z" fill={K.white} /><path d="M0 250C60 214 130 262 190 238S270 226 300 240V300H0Z" fill={K.sage} /><path d="M0 278C80 252 190 296 300 266V300H0Z" fill={K.butter} /></>,
      <g {...line}>
        <path d="M150 20C70 20 52 100 82 144c18 26 44 44 52 60h32c8-16 34-34 52-60c30-44 12-124-68-124z" fill={K.coral} />
        <path d="M150 20C110 30 100 110 134 204h32C200 110 190 30 150 20Z" fill={K.butter} /><path d="M150 20c-16 40-16 130-6 184h12c10-54 10-144-6-184z" fill={K.blush} />
        <path d="M70 100q80 28 160 0" fill="none" stroke={K.white} strokeWidth={5} />
        <path d="M134 204L136 228M166 204L164 228M150 204v24" fill="none" /><rect x="130" y="228" width="40" height="30" fill={K.brown} /><path d="M130 238h40M143 228v30M157 228v30" fill="none" strokeWidth={1.2} />
        <g transform="translate(250 76)"><path d="M0-34c-24 0-28 24-18 38l12 16h12L18 4c10-14 6-38-18-38z" fill={K.periwinkle} /><path d="M-6 20l1 8M6 20l-1 8" /><rect x="-8" y="28" width="16" height="12" fill={K.brown} /></g>
        <path d="M32 262v-22M46 266v-26" /><circle cx="32" cy="234" r="12" fill={K.sageDeep} /><circle cx="48" cy="232" r="15" fill={K.sageDeep} /><path d="M232 276v-22h26v22zM229 256l16-14l16 14" fill={K.cream} />
        <path d="M40 128q9-10 18 0q9-10 18 0" fill="none" />
      </g>),
  },
  {
    id: 'kite', title: 'Paper kite', alt: 'A four-colour paper kite with a ribbon tail flying over a meadow.',
    art: plate(179, 'blushWash',
      <><circle cx="52" cy="56" r="28" fill={K.butter} /><path d="M196 62h66a16 16 0 0 0-24-18a23 23 0 0 0-42 18z" fill={K.white} /><path d="M0 246C90 212 190 262 300 222V300H0Z" fill={K.sageWash} /></>,
      <g {...line}>
        <path d="M168 20L240 108L168 188L96 108Z" fill={K.periwinkle} /><path d="M168 20L240 108H168Z" fill={K.coral} /><path d="M168 188L96 108H168Z" fill={K.butter} /><path d="M168 188L240 108H168Z" fill={K.sage} />
        <path d="M168 20V188M96 108H240" fill="none" /><circle cx="132" cy="78" r="9" fill={K.white} /><circle cx="204" cy="140" r="9" fill={K.white} />
        <path d="M168 188C150 214 206 220 184 246S120 246 112 272S76 282 70 292" fill="none" />
        {[[165, 210, 20], [190, 234, -30], [150, 250, 15], [112, 270, -45]].map(([x, y, a], i) => <path key={x} d={`M${x - 14} ${y - 8}l14 8l-14 8zM${x + 14} ${y - 8}l-14 8l14 8z`} fill={[K.coral, K.periwinkle, K.butter, K.mauve][i]} transform={`rotate(${a} ${x} ${y})`} />)}
        <path d="M168 108C120 170 74 190 52 236" fill="none" strokeWidth={1.2} /><circle cx="46" cy="228" r="10" fill={K.cream} /><path d="M46 238v24l-10 20M46 262l12 18M46 244l8-8" fill="none" />
        {[[226, 262], [252, 280], [270, 252], [136, 288]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="6" fill={K.white} /><circle cx={x} cy={y} r="2" fill={K.mustard} /></g>)}
      </g>),
  },
];
