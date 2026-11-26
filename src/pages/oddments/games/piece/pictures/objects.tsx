/* Drawer I · Everyday objects   and   Drawer II · Architecture & places */
import { K, line, plate, Tube, type Picture } from './kit';

const checks = (top: number, a: string, size = 25) => Array.from({ length: Math.ceil((300 - top) / size) }, (_, r) =>
  Array.from({ length: Math.ceil(300 / size) }, (_, c) => ((r + c) % 2 ? null : <rect key={`${r}-${c}`} x={c * size} y={top + r * size} width={size} height={size} fill={a} />)));

const cloud = (x: number, y: number, fill: string = K.white) => <path d={`M${x} ${y}h58a15 15 0 0 0-22-17a22 22 0 0 0-38 17z`} fill={fill} {...line} strokeWidth={1.4} />;

const wheel = (cx: number, cy: number, r: number) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={K.paper} fillOpacity="0.5" stroke={K.ink} strokeWidth="8" />
    <circle cx={cx} cy={cy} r={r - 8} fill="none" stroke={K.stone} strokeWidth="3" />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={cx} y1={cy} x2={cx + (r - 8) * Math.cos((i * Math.PI) / 4)} y2={cy + (r - 8) * Math.sin((i * Math.PI) / 4)} stroke={K.ink} strokeWidth="2" />)}
    <circle cx={cx} cy={cy} r="7" fill={K.butter} {...line} />
  </g>
);

export const EVERYDAY: Picture[] = [
  {
    id: 'teacup', title: 'Tea and lemon', alt: 'A steaming teacup on a saucer beside a slice of lemon, on a checked cloth.',
    art: plate(11, 'sageWash',
      <><circle cx="62" cy="62" r="44" fill={K.lilacWash} /><rect x="196" y="22" width="74" height="96" fill={K.blushWash} {...line} /><path d="M233 22v96M196 70h74" stroke={K.ink} strokeWidth="1.5" /><rect y="188" width="300" height="112" fill={K.cream} />{checks(188, K.blush, 28)}</>,
      <>
        <ellipse cx="136" cy="226" rx="100" ry="26" fill={K.white} {...line} />
        <Tube d="M204 150C246 140 248 196 192 200" colour={K.periwinkle} width={11} />
        <path d="M70 138H206C204 188 186 220 138 220C90 220 72 188 70 138Z" fill={K.periwinkle} {...line} />
        <path d="M76 168C108 182 168 182 200 168" fill="none" stroke={K.white} strokeWidth="9" />
        <ellipse cx="138" cy="138" rx="68" ry="13" fill={K.white} {...line} />
        <ellipse cx="138" cy="139" rx="56" ry="8" fill={K.brown} />
        <path d="M108 112C92 90 126 80 108 52M140 112C124 88 160 74 140 38M170 112C156 94 186 84 172 62" fill="none" stroke={K.mauve} strokeWidth="4" strokeLinecap="round" />
        <circle cx="236" cy="206" r="36" fill={K.butter} {...line} />
        <circle cx="236" cy="206" r="28" fill={K.butterWash} />
        {[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M236 206L228 182A26 26 0 0 1 244 182Z" fill={K.butter} transform={`rotate(${a + 15} 236 206)`} />)}
        <path d="M22 250l70 22" stroke={K.stone} strokeWidth="7" strokeLinecap="round" /><ellipse cx="102" cy="276" rx="16" ry="9" fill={K.stone} {...line} transform="rotate(18 102 276)" />
      </>),
  },
  {
    id: 'teapot', title: 'The pink teapot', alt: 'A pink teapot with a yellow knob on a table below two shelves.',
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
    id: 'bicycle', title: 'Sunday bicycle', alt: 'A coral bicycle with a flower basket in front of a wall and shopfront.',
    art: plate(37, 'lilacWash',
      <><rect x="18" y="30" width="96" height="142" fill={K.seaWash} {...line} /><path d="M18 62h96M66 62v110" stroke={K.ink} strokeWidth="1.6" /><path d="M18 30h96v32H18z" fill={K.coral} />{[18, 42, 66, 90].map((x) => <path key={x} d={`M${x} 62a12 11 0 0 0 24 0z`} fill={K.coral} />)}<rect x="196" y="44" width="68" height="84" fill={K.butterWash} {...line} /><circle cx="230" cy="86" r="22" fill={K.mustard} /><rect y="248" width="300" height="52" fill={K.stone} /><path d="M0 268h300M40 248v20M130 268v32M220 248v20" stroke={K.cream} strokeWidth="2.5" /></>,
      <g>
        {wheel(72, 200, 48)}{wheel(228, 200, 48)}
        <Tube d="M72 200L138 200L114 128L72 200M138 200L206 126L114 128M206 126L228 200" colour={K.coral} width={7} />
        <Tube d="M114 128L108 108M206 126L196 94L222 86" colour={K.dusk} width={5} />
        <path d="M86 104H132C128 118 100 118 86 104Z" fill={K.brown} {...line} />
        <circle cx="138" cy="200" r="13" fill={K.butter} {...line} /><path d="M138 200L156 222M146 224H168" stroke={K.ink} strokeWidth="5" strokeLinecap="round" />
        <path d="M208 98h46l-8 30h-30z" fill={K.mustard} {...line} />
        {[[218, 86], [234, 76], [248, 90]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="10" fill={K.blush} {...line} /><circle cx={x} cy={y} r="3.5" fill={K.butter} /></g>)}
      </g>),
  },
  {
    id: 'umbrella', title: 'April shower', alt: 'A periwinkle umbrella with a curved handle in the rain above a puddle.',
    art: plate(41, 'seaWash',
      <>{cloud(24, 56)}{cloud(196, 44, K.lilacWash)}{cloud(236, 112)}<path d="M0 250C60 228 120 262 180 244S260 236 300 252V300H0Z" fill={K.sageWash} /><ellipse cx="150" cy="268" rx="104" ry="20" fill={K.sea} /><ellipse cx="150" cy="268" rx="68" ry="11" fill="none" stroke={K.white} strokeWidth="2.5" /></>,
      <g {...line}>
        <path d="M40 142C44 48 256 48 260 142C240 126 220 126 205 144C190 126 168 126 150 144C132 126 110 126 95 144C80 126 60 126 40 142Z" fill={K.periwinkle} />
        <path d="M150 74C110 84 96 108 95 144C110 126 132 126 150 144Z" fill={K.lilac} /><path d="M150 74C190 84 204 108 205 144C220 126 240 126 260 142C252 96 210 70 150 74Z" fill={K.mauve} />
        <path d="M150 74V54" fill="none" strokeWidth={6} /><path d="M150 142V214" fill="none" strokeWidth={6} />
        <Tube d="M150 212V240C150 262 122 262 122 240V232" colour={K.coral} width={9} />
        {[[44, 182], [70, 214], [246, 188], [222, 226], [94, 168], [196, 172], [268, 236], [34, 118], [262, 30], [142, 28], [92, 24], [206, 104]].map(([x, y]) => <path key={`${x}-${y}`} d={`M${x} ${y - 12}C${x + 9} ${y} ${x + 8} ${y + 9} ${x} ${y + 9}C${x - 8} ${y + 9} ${x - 9} ${y} ${x} ${y - 12}Z`} fill={K.sea} />)}
      </g>),
  },
  {
    id: 'chair', title: 'The reading chair', alt: 'A green chair with banded legs beside a lamp, a framed print and a plant.',
    art: plate(53, 'blushWash',
      <><rect x="22" y="28" width="58" height="72" fill={K.cream} {...line} /><path d="M30 90l18-34l14 20l8-10l4 24z" fill={K.sage} /><circle cx="62" cy="48" r="7" fill={K.mustard} /><rect y="232" width="300" height="68" fill={K.butterWash} />{[252, 276].map((y) => <path key={y} d={`M0 ${y}h300`} stroke={K.mustard} strokeWidth="1.6" />)}<path d="M60 232l-20 68M150 232v68M240 232l20 68" stroke={K.mustard} strokeWidth="1.6" /></>,
      <g {...line}>
        <path d="M262 96v150M244 248h36" fill="none" strokeWidth={5} /><path d="M238 52h48l12 46h-72z" fill={K.butter} />
        {[[112, 150, 232], [226, 150, 232], [76, 176, 262], [202, 176, 262]].map(([x, t, b]) => <g key={x}><path d={`M${x - 7} ${t}H${x + 7}L${x + 5} ${b - 8}H${x - 5}Z`} fill={K.brown} /><rect x={x - 11} y={t + 22} width="22" height="8" fill={K.butter} /><rect x={x - 11} y={b - 36} width="22" height="8" fill={K.butter} /><circle cx={x} cy={b - 2} r="8" fill={K.dusk} /></g>)}
        <path d="M100 46H232V152H100Z" fill={K.sage} /><path d="M120 66H212V132H120Z" fill={K.cream} /><circle cx="166" cy="99" r="20" fill={K.coral} />
        <path d="M70 176L104 148H236L214 176Z" fill={K.coral} /><path d="M66 176H214V190H66Z" fill={K.brown} /><path d="M214 190L236 162V148L214 176Z" fill={K.brown} />
        <path d="M18 218h38l-6 34H24z" fill={K.coral} /><path d="M37 218C20 196 14 178 20 160C36 176 42 196 37 218C44 190 56 176 70 174C68 196 56 210 37 218" fill={K.sageDeep} />
      </g>),
  },
];

const house = plate(61, 'seaWash',
  <><circle cx="52" cy="54" r="28" fill={K.butter} />{cloud(196, 56)}<path d="M0 214C70 180 190 250 300 196V300H0Z" fill={K.sage} /></>,
  <g {...line}>
    <rect x="188" y="78" width="22" height="46" fill={K.brown} />
    <rect x="86" y="140" width="136" height="100" fill={K.cream} />
    <path d="M68 146L154 72L240 146Z" fill={K.coral} />
    <rect x="104" y="184" width="36" height="56" fill={K.mauve} /><circle cx="132" cy="213" r="3.5" fill={K.butter} stroke="none" />
    <rect x="160" y="162" width="46" height="40" fill={K.butter} /><path d="M183 162V202M160 182H206" />
    <rect x="252" y="166" width="13" height="70" fill={K.brown} /><circle cx="258" cy="148" r="36" fill={K.sageDeep} />
    <circle cx="246" cy="142" r="6" fill={K.coral} /><circle cx="266" cy="164" r="6" fill={K.coral} />
    <path d="M122 240C118 262 86 270 70 300H134C134 276 142 258 140 240Z" fill={K.butterWash} />
    <path d="M24 236v-22M40 242v-22M56 246v-22M16 224l52 12" fill="none" />
  </g>, 'cream');

const skyline = (() => {
  const block = (x: number, y: number, w: number, fill: string, lit: string) => (
    <g key={x}>
      <rect x={x} y={y} width={w} height={300 - y} fill={fill} {...line} />
      {Array.from({ length: Math.floor((300 - y - 20) / 20) }, (_, r) => Array.from({ length: Math.floor((w - 8) / 16) }, (_, c) => (
        <rect key={`${r}-${c}`} x={x + 8 + c * 16} y={y + 10 + r * 20} width="8" height="11" fill={lit[(r * 5 + c * 3 + x) % lit.length] === '1' ? K.butter : K.stone} />
      )))}
    </g>
  );
  return plate(67, 'dusk',
    <><path d="M232 30a34 34 0 1 0 30 52a28 28 0 0 1-30-52z" fill={K.cream} />{cloud(44, 64, K.mauve)}</>,
    <>
      {block(10, 128, 58, K.mauve, '1101001')}{block(68, 96, 46, K.sea, '10110')}{block(114, 156, 64, K.brown, '0110101')}{block(178, 118, 48, K.periwinkle, '100111')}{block(226, 172, 66, K.coral, '11001010')}
      <path d="M91 96V66" {...line} /><path d="M91 66L108 72L91 80" fill={K.coral} stroke={K.cream} strokeWidth="2" />
      <path d="M126 156v-16h40v16" fill={K.coral} {...line} /><path d="M0 262C60 226 120 226 180 262S270 290 300 266" fill="none" stroke={K.blush} strokeWidth="8" />
    </>, 'lilac');
})();

const polar = (r: number, deg: number) => `${(150 + r * Math.cos((deg * Math.PI) / 180)).toFixed(1)} ${(232 + r * Math.sin((deg * Math.PI) / 180)).toFixed(1)}`;

export const PLACES: Picture[] = [
  { id: 'cottage', title: 'Cottage and apple tree', alt: 'A cottage with a coral roof beside an apple tree on a green hill.', art: house },
  { id: 'skyline', title: 'Evening windows', alt: 'A row of buildings with lit windows under a crescent moon.', art: skyline },
  {
    id: 'lighthouse', title: 'The coast light', alt: 'A striped lighthouse on rocks above the sea with boats and gulls.',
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
    id: 'bridge', title: 'The stone arch', alt: 'A stone arch bridge over water with trees on both banks.',
    art: plate(73, 'butterWash',
      <><circle cx="240" cy="58" r="30" fill={K.coral} />{cloud(40, 52)}<path d="M0 190C40 130 90 150 110 190zM180 190C220 120 280 140 300 170V190Z" fill={K.sageWash} /><rect y="232" width="300" height="68" fill={K.sea} /></>,
      <g {...line}>
        {[180, 205, 230, 255, 270, 290, 315].map((a, i, all) => { const to = all[i + 1] ?? 360; return <path key={a} d={`M${polar(78, a)}A78 78 0 0 1 ${polar(78, to)}L${polar(128, to)}A128 128 0 0 0 ${polar(128, a)}Z`} fill={[K.coral, K.blush, K.stone, K.butter, K.cream, K.coral, K.blush][i]} />; })}
        <rect x="8" y="228" width="72" height="22" fill={K.brown} /><rect x="220" y="228" width="72" height="22" fill={K.brown} />
        <path d="M38 228v-44M262 228v-56" strokeWidth={6} fill="none" /><circle cx="38" cy="166" r="26" fill={K.sageDeep} /><path d="M262 108l30 74h-60z" fill={K.sage} />
        <path d="M60 266q14-9 28 0t28 0M170 280q14-9 28 0t28 0M118 244q10-7 20 0t20 0" fill="none" stroke={K.white} />
        <path d="M130 268h42l-10 14h-22zM150 268v-22l16 18z" fill={K.white} />
      </g>),
  },
  {
    id: 'windmill', title: 'Mill on the hill', alt: 'A windmill with four lattice sails on a hill above tulip fields.',
    art: plate(79, 'lilacWash',
      <>{cloud(30, 64)}{cloud(214, 128)}<circle cx="262" cy="44" r="22" fill={K.butter} /><path d="M0 216C80 170 210 184 300 220V300H0Z" fill={K.sageWash} /><path d="M0 252C90 226 200 262 300 244V300H0Z" fill={K.sage} /></>,
      <g {...line}>
        <path d="M122 128H178L196 244H104Z" fill={K.cream} /><path d="M116 130C122 90 178 90 184 130Z" fill={K.mauve} /><rect x="138" y="208" width="24" height="36" fill={K.brown} /><circle cx="150" cy="176" r="10" fill={K.sea} />
        {[18, 108, 198, 288].map((a, i) => <g key={a} transform={`rotate(${a} 150 116)`}><path d="M150 116L152 26H180L158 106Z" fill={i % 2 ? K.blush : K.butter} /><path d="M154 44h22M155 62h18M156 80h14" fill="none" strokeWidth={1.4} /></g>)}
        <circle cx="150" cy="116" r="9" fill={K.dusk} />
        {[[30, 268], [58, 282], [88, 264], [214, 272], [244, 284], [270, 262]].map(([x, y], i) => <g key={x}><path d={`M${x} ${y}v16`} fill="none" /><path d={`M${x - 8} ${y - 12}l5 5l3-8l3 8l5-5v8a8 8 0 0 1-16 0z`} fill={[K.coral, K.butter, K.blush][i % 3]} /></g>)}
      </g>),
  },
];
