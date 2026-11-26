/** A small postage stamp, drawn: perforated paper, a flower, a value. */
export default function Stamp({ tone = 'lav', value = 'N° 001', className = '' }: { tone?: 'lav' | 'butter' | 'blush'; value?: string; className?: string }) {
  const teeth: [number, number][] = [];
  for (let x = 6; x <= 66; x += 10) teeth.push([x, 0], [x, 88]);
  for (let y = 9; y <= 79; y += 10) teeth.push([0, y], [72, y]);
  const fill = { lav: '#d9cdea', butter: '#f1d77b', blush: '#efccd2' }[tone];
  return (
    <svg className={`ct-stamp ${className}`} viewBox="-4 -4 80 96" aria-hidden="true">
      <path
        d={`M0 0H72V88H0Z ${teeth.map(([x, y]) => `M${x - 3} ${y}a3 3 0 1 0 6 0a3 3 0 1 0-6 0`).join(' ')}`}
        fill="#fffcf4" fillRule="evenodd"
      />
      <rect x="7" y="8" width="58" height="72" fill={fill} stroke="#291d29" strokeWidth="0.8" />
      <g transform="translate(36 36)">
        {[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cy="-12" rx="6.5" ry="12" fill="#fffcf4" stroke="#291d29" strokeWidth="0.8" transform={`rotate(${a})`} />)}
        <circle r="5.5" fill="#77598a" />
      </g>
      <text x="36" y="70" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="7.5" letterSpacing="1.2" fill="#291d29">{value}</text>
    </svg>
  );
}
