import type { CSSProperties } from 'react';
import type { BotanicalSpec } from '../../data/magazine';

export default function BotanicalElement({ spec }: { spec: BotanicalSpec }) {
  const style = {
    '--l': spec.l,
    '--t': spec.t,
    '--w': spec.w,
    '--z': spec.z,
    '--sway': spec.sway,
    '--dur': spec.dur,
    '--delay': spec.delay,
    rotate: spec.rotate,
  } as CSSProperties;
  return (
    <div className="botanical" data-intro="botanical" style={style}>
      <img src={spec.src} alt="" decoding="async" draggable={false} />
    </div>
  );
}
