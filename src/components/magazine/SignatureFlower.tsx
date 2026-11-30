import type { CSSProperties } from 'react';
import {
  m,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import type { BotanicalSpec } from '../../data/magazine';
import type { OpenNote } from './CoverDiscovery';

const IDLE_DEG_PER_S = 5;
const HOVER_DEG_PER_S = 70;

/**
 * The pressed purple flower. Slow continuous turn + a barely-there float.
 * Hovering spins it up and makes it bloom; a note is tucked behind it. Speed
 * and size go through springs, so every change of pace is organic rather than a switch.
 * The drop shadow sits on a non-rotating wrapper so light stays put.
 */
export default function SignatureFlower({ spec, onOpen }: { spec: BotanicalSpec; onOpen: OpenNote }) {
  const reduce = useReducedMotion();
  const angle = useMotionValue(parseFloat(spec.rotate));
  const speedTarget = useMotionValue(IDLE_DEG_PER_S);
  const speed = useSpring(speedTarget, { stiffness: 38, damping: 14 });
  const bloomTarget = useMotionValue(0);
  const bloom = useSpring(bloomTarget, { stiffness: 140, damping: 9 });
  const y = useMotionValue(0);
  const scale = useTransform(bloom, (v) => 1 + v * 0.2);

  useAnimationFrame((t, delta) => {
    if (reduce || window.scrollY > window.innerHeight * 2) return; // rests once the cover is far behind
    angle.set(angle.get() + (speed.get() * delta) / 1000);
    y.set(Math.sin(t / 2600) * 3.5 - bloom.get() * 8);
  });

  const style = {
    '--l': spec.l,
    '--t': spec.t,
    '--w': spec.w,
    '--z': spec.z,
  } as CSSProperties;

  const open = () => {
    speedTarget.set(HOVER_DEG_PER_S);
    bloomTarget.set(1);
  };
  const rest = () => {
    speedTarget.set(IDLE_DEG_PER_S);
    bloomTarget.set(0);
  };

  return (
    <div className="botanical botanical--signature" data-bot={spec.id} style={style}>
      <div className="bot-exit">
        <div className="bot-par" data-depth={spec.depth}>
          <div className="bot-in" data-intro="botanical">
            <button
              type="button"
              className="sf-btn"
              data-cursor="open"
              aria-haspopup="dialog"
              aria-label="A pressed purple flower with a note tucked behind it"
              onPointerEnter={open}
              onPointerLeave={rest}
              onFocus={open}
              onBlur={rest}
              onClick={(e) => onOpen('lavender', e.currentTarget, 0)}
            >
              <m.div className="sf" style={reduce ? undefined : { y, scale }}>
                <m.img src={spec.src} alt="" decoding="async" draggable={false} style={{ rotate: angle }} />
              </m.div>
            </button>
            <span className="bot-note" aria-hidden="true">{spec.note}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
