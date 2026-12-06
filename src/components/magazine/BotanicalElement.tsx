import type { CSSProperties } from 'react';
import type { BotanicalSpec } from '../../data/magazine';

/**
 * A pressed flower. Layers: scroll exit → pointer depth → bloom entrance →
 * hover bloom → the slow CSS sway on the image itself.
 */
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
    <div className="botanical" data-bot={spec.id} style={style}>
      <div className="bot-exit">
        <div className="bot-par" data-depth={spec.depth}>
          <div className="bot-in" data-intro="botanical">
            <div className="bot-react">
              <img src={spec.src} alt="" decoding="async" draggable={false} />
            </div>
            {spec.note && <span className="bot-note" aria-hidden="true">{spec.note}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
