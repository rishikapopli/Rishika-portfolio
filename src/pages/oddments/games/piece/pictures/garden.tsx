/* Drawer III · Nature & flowers   and   Drawer IV · Food & desserts */
import { K, line, plate, type Picture } from './kit';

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

export const NATURE: Picture[] = [
  { id: 'bloom', title: 'Pressed bloom', alt: 'A pressed flower study with a large yellow bloom and a small periwinkle one.', art: pressedBloom },
  {
    id: 'tulips', title: 'Three tulips', alt: 'Three tulips in a blue vase on a wooden table.',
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
  {
    id: 'butterfly', title: 'Garden visitor', alt: 'A coral and yellow butterfly among leaves and small flowers.',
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
    id: 'lake', title: 'Mountain mirror', alt: 'Mountains with snowy peaks reflected in a lake, with pine trees.',
    art: plate(97, 'blushWash',
      <><circle cx="222" cy="62" r="30" fill={K.butter} />{cloud2(40, 54)}</>,
      <g {...line}>
        <path d="M0 176L74 72L128 142L180 90L262 176Z" fill={K.periwinkle} /><path d="M74 72L52 104L68 98L80 112L96 100ZM180 90L162 112L178 108L190 122L202 112Z" fill={K.white} />
        <path d="M200 176L252 112L300 176Z" fill={K.mauve} />
        <rect y="176" width="300" height="124" fill={K.sea} />
        <path d="M0 176L74 250L128 202L180 238L262 176Z" fill={K.lilac} strokeWidth={1.2} /><path d="M200 176L252 222L300 176Z" fill={K.stone} strokeWidth={1.2} />
        <path d="M30 196h44M122 226h56M214 206h50M60 262h70M180 272h74M20 238h24" fill="none" stroke={K.white} strokeWidth={2.4} />
        {[[24, 176, 1], [46, 176, 0.72], [270, 178, 1.1], [246, 178, 0.7], [128, 180, 0.55]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0-62L20-30H10L26-6H-26L-10-30H-20Z" fill={K.sageDeep} /><path d="M0-6V8" strokeWidth={5} /></g>)}
        <path d="M120 284c16-10 48-10 64 0l-10 8h-44z" fill={K.brown} />
      </g>),
  },
  {
    id: 'leaves', title: 'Leaf study', alt: 'Large leaves in different greens arranged in a terracotta pot.',
    art: plate(101, 'butterWash',
      <><circle cx="226" cy="74" r="52" fill={K.lilacWash} /><rect x="24" y="30" width="60" height="42" fill={K.blushWash} {...line} /><rect y="256" width="300" height="44" fill={K.stone} /></>,
      <>
        {leaf(140, 210, -52, K.sageDeep, 1.12)}{leaf(156, 204, 50, K.sage, 1.08)}{leaf(150, 200, -8, K.sageWash, 1.3)}{leaf(132, 218, -96, K.sage, 0.82)}{leaf(170, 216, 92, K.sageDeep, 0.78)}{leaf(160, 206, 18, K.sageDeep, 0.9)}
        <path d="M102 204H198L186 276H114Z" fill={K.coral} {...line} /><rect x="96" y="196" width="108" height="18" fill={K.coral} {...line} />
        <path d="M108 232l14 14l14-14l14 14l14-14l14 14l14-14" fill="none" stroke={K.butter} strokeWidth="4" />
        <circle cx="46" cy="264" r="14" fill={K.mustard} {...line} /><circle cx="246" cy="270" r="9" fill={K.mauve} {...line} />
      </>),
  },
];

function cloud2(x: number, y: number) {
  return <path d={`M${x} ${y}h64a16 16 0 0 0-24-18a23 23 0 0 0-42 18z`} fill={K.white} {...line} strokeWidth={1.4} />;
}

const cherry = (x: number, y: number) => (
  <g key={`${x}-${y}`} {...line}><path d={`M${x} ${y - 8}q2-18 16-24`} fill="none" /><circle cx={x} cy={y} r="11" fill={K.coral} /><circle cx={x - 4} cy={y - 4} r="2.5" fill={K.white} stroke="none" /></g>
);

export const FOOD: Picture[] = [
  {
    id: 'cake', title: 'Layer cake', alt: 'A three layer cake with cherries on a stand under bunting.',
    art: plate(103, 'lilacWash',
      <><path d="M0 22Q150 74 300 22" fill="none" stroke={K.ink} strokeWidth="1.6" />{[[26, 32], [64, 42], [104, 48], [148, 50], [192, 48], [232, 42], [268, 32]].map(([x, y], i) => <path key={x} d={`M${x - 13} ${y}h26l-13 26z`} fill={[K.coral, K.butter, K.sage, K.blush][i % 4]} {...line} strokeWidth={1.4} />)}<rect y="262" width="300" height="38" fill={K.butterWash} /></>,
      <g {...line}>
        <path d="M110 252h80l10 26h-100z" fill={K.stone} /><ellipse cx="150" cy="248" rx="112" ry="12" fill={K.white} />
        <rect x="62" y="196" width="176" height="52" fill={K.brown} /><path d="M62 196h176v14q-14 16-29 0t-29 0t-30 0t-29 0t-30 0t-29 0z" fill={K.blush} />
        <rect x="82" y="150" width="136" height="46" fill={K.butter} /><path d="M82 150h136v12q-11 15-23 0t-22 0t-23 0t-23 0t-22 0t-23 0z" fill={K.white} />
        <rect x="104" y="110" width="92" height="40" fill={K.blush} /><path d="M104 110h92v10q-12 14-23 0t-23 0t-23 0t-23 0z" fill={K.coral} />
        {[80, 112, 144, 176, 208].map((x, i) => <circle key={x} cx={x + 6} cy="224" r="6" fill={i % 2 ? K.sage : K.butter} />)}
        {[100, 128, 156, 184].map((x) => <path key={x} d={`M${x} 180l8-10l8 10l-8 10z`} fill={K.coral} />)}
        {cherry(122, 100)}{cherry(150, 94)}{cherry(178, 100)}
      </g>),
  },
  {
    id: 'icecream', title: 'Three scoops', alt: 'Two ice cream cones and a cup of sundae on a striped wall.',
    art: plate(107, 'butterWash',
      <>{[0, 60, 120, 180, 240].map((x) => <rect key={x} x={x + 14} width="24" height="226" fill={K.blushWash} />)}<rect y="226" width="300" height="74" fill={K.seaWash} /></>,
      <g {...line}>
        <path d="M44 164h64l-32 112z" fill={K.mustard} /><path d="M54 182l36 30M64 218l22 18M98 182l-36 30M88 218l-22 18" fill="none" strokeWidth={1.4} />
        <circle cx="76" cy="146" r="34" fill={K.blush} /><circle cx="76" cy="98" r="30" fill={K.sageWash} /><circle cx="76" cy="58" r="25" fill={K.butter} />
        <path d="M184 154h66l-33 118z" fill={K.mustard} /><path d="M194 172l36 30M204 208l22 18M240 172l-36 30M230 208l-22 18" fill="none" strokeWidth={1.4} />
        <path d="M180 156c-8-24 8-44 36-42c32 0 48 20 38 42c-8 14-14-2-22 8s-16-10-26 0s-18-2-26-8z" fill={K.lilac} />
        <circle cx="217" cy="92" r="27" fill={K.coral} />{cherry(217, 56)}
        {[[62, 92], [88, 108], [66, 140], [92, 152], [206, 134], [232, 144], [208, 88], [228, 100]].map(([x, y], i) => <path key={`${x}${y}`} d={`M${x} ${y}l${i % 2 ? 7 : -6} 5`} stroke={K.dusk} strokeWidth={3} />)}
        <path d="M112 232h64l-10 42h-44z" fill={K.periwinkle} /><path d="M112 232c4-26 24-30 32-14c10-16 32-8 32 14z" fill={K.white} /><path d="M152 222l22-34" strokeWidth={6} fill="none" />
      </g>),
  },
  {
    id: 'fruit', title: 'The fruit bowl', alt: 'A bowl holding pears, an orange, grapes and a banana on a table.',
    art: plate(109, 'seaWash',
      <><rect x="30" y="28" width="108" height="92" fill={K.butterWash} {...line} /><path d="M84 28v92" stroke={K.ink} strokeWidth="1.5" /><circle cx="236" cy="70" r="40" fill={K.blushWash} /><rect y="224" width="300" height="76" fill={K.sageWash} />{[244, 268, 290].map((y) => <path key={y} d={`M0 ${y}h300`} stroke={K.sage} strokeWidth="2" />)}</>,
      <g {...line}>
        <path d="M60 156C44 120 62 100 74 88c-2-14 8-18 12-6c14 6 36 36 24 66c-10 22-42 26-50 8z" fill={K.butter} />
        <circle cx="146" cy="130" r="40" fill={K.mustard} /><path d="M146 92q4-16 18-18q-2 16-18 18" fill={K.sageDeep} />
        <path d="M178 150c-8-30 16-40 22-58c4-14 16-10 16 2c18 18 22 46 6 62c-16 14-36 10-44-6z" fill={K.sage} />
        {[[224, 132], [244, 134], [262, 144], [232, 150], [252, 156], [240, 170], [270, 164]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="12" fill={K.mauve} />)}
        <path d="M38 138C70 196 170 204 232 158C214 214 92 224 38 138Z" fill={K.butter} />
        <path d="M28 168H272C262 226 214 246 150 246C86 246 38 226 28 168Z" fill={K.coral} />
        <path d="M40 190q18 14 36 0t36 0t36 0t36 0t36 0t36 0" fill="none" stroke={K.white} strokeWidth={4} />
        <path d="M120 246h60l8 18h-76z" fill={K.brown} />
        <circle cx="48" cy="268" r="15" fill={K.coral} /><path d="M232 272c14-16 34-10 34 6c-16 10-28 6-34-6z" fill={K.butter} />
      </g>),
  },
  {
    id: 'breakfast', title: 'Slow breakfast', alt: 'A croissant, a cup of coffee, an egg and jam seen from above.',
    art: plate(113, 'blushWash',
      <><rect x="150" width="150" height="300" fill={K.butterWash} /><path d="M150 0v300" stroke={K.mustard} strokeWidth="2" />{[166, 182].map((x) => <path key={x} d={`M${x} 0v300`} stroke={K.coral} strokeWidth="3" />)}</>,
      <g {...line}>
        <circle cx="112" cy="118" r="82" fill={K.white} /><circle cx="112" cy="118" r="62" fill={K.cream} />
        <path d="M54 132C62 86 98 70 124 84c26-6 52 22 48 50c-12-10-24-12-30-6c-12-18-40-18-52 0c-8-6-20-6-36 4z" fill={K.mustard} />
        <path d="M82 94c6 12 8 22 8 34M124 84c-4 14-4 26-2 34M150 96c-8 12-10 20-8 32" fill="none" />
        <circle cx="226" cy="86" r="50" fill={K.periwinkle} /><circle cx="226" cy="86" r="34" fill={K.brown} /><path d="M270 62q28 6 8 34" fill="none" strokeWidth={9} />
        <path d="M212 78q14-14 28 0q-14 22-28 0z" fill={K.cream} stroke="none" />
        <path d="M44 252c-10-38 26-52 46-34c30-8 42 38 8 50c-22 16-48 6-54-16z" fill={K.white} /><circle cx="80" cy="246" r="17" fill={K.butter} />
        <rect x="190" y="178" width="66" height="74" fill={K.coral} /><rect x="184" y="164" width="78" height="18" fill={K.butter} /><rect x="204" y="200" width="38" height="30" fill={K.cream} /><circle cx="223" cy="215" r="8" fill={K.mauve} />
        <path d="M136 272l86 8" strokeWidth={7} fill="none" stroke={K.stone} /><path d="M136 272c-14-8-32-2-26 8s24 4 26-8z" fill={K.stone} />
        <path d="M30 36c14-16 36-8 34 8c-16 10-30 4-34-8z" fill={K.sage} />
      </g>),
  },
  {
    id: 'macarons', title: 'Box of macarons', alt: 'An open box with nine macarons in pastel colours tied with ribbon.',
    art: plate(127, 'sageWash',
      <><circle cx="42" cy="46" r="30" fill={K.blushWash} /><circle cx="262" cy="258" r="36" fill={K.lilacWash} /></>,
      <g {...line}>
        <path d="M40 74L60 24H240L260 74Z" fill={K.coral} /><path d="M70 62l10-24h140l10 24z" fill={K.butterWash} />
        <rect x="40" y="74" width="220" height="196" fill={K.cream} /><path d="M40 139h220M40 205h220M113 74v196M187 74v196" fill="none" stroke={K.mustard} />
        {[[K.blush, K.butter, K.lilac], [K.sage, K.coral, K.white], [K.periwinkle, K.sageWash, K.mustard]].map((row, r) => row.map((fill, c) => {
          const x = 76 + c * 74;
          const y = 106 + r * 65;
          return <g key={`${r}-${c}`}><path d={`M${x - 27} ${y - 3}c0-28 54-28 54 0z`} fill={fill} /><rect x={x - 24} y={y - 3} width="48" height="9" fill={(r + c) % 2 ? K.brown : K.cream} /><path d={`M${x - 27} ${y + 6}c0 26 54 26 54 0z`} fill={fill} />{(r * 3 + c) % 3 === 0 && <circle cx={x - 6 + r * 4} cy={y - 14} r="4" fill={K.white} />}{(r * 3 + c) % 3 === 1 && <path d={`M${x - 12} ${y - 14}l24 4`} fill="none" />}</g>;
        }))}
        <path d="M150 270v22M150 278c-26-22-44 10-6 4M150 278c26-22 44 10 6 4" fill={K.coral} />
      </g>),
  },
];
