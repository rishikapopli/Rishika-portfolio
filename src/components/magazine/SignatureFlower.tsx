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

const IDLE_DEG_PER_S = 5;
const HOVER_DEG_PER_S = 24;

/**
 * The pressed purple flower. Slow continuous turn + a barely-there float.
 * Hovering eases the turn faster and lifts it. Speed and lift go through
 * springs, so every change of pace is organic rather than a switch.
 * The drop shadow sits on a non-rotating wrapper so light stays put.
 */
export default function SignatureFlower({ spec }: { spec: BotanicalSpec }) {
  const reduce = useReducedMotion();
  const angle = useMotionValue(parseFloat(spec.rotate));
  const speedTarget = useMotionValue(IDLE_DEG_PER_S);
  const speed = useSpring(speedTarget, { stiffness: 38, damping: 14 });
  const liftTarget = useMotionValue(0);
  const lift = useSpring(liftTarget, { stiffness: 70, damping: 15 });
  const y = useMotionValue(0);
  const scale = useTransform(lift, (v) => 1 - v * 0.004);

  useAnimationFrame((t, delta) => {
    if (reduce) return;
    angle.set(angle.get() + (speed.get() * delta) / 1000);
    y.set(Math.sin(t / 2600) * 3.5 + lift.get());
  });

  const style = {
    '--l': spec.l,
    '--t': spec.t,
    '--w': spec.w,
    '--z': spec.z,
  } as CSSProperties;

  return (
    <div className="botanical botanical--signature" data-intro="botanical" style={style}>
      <m.div
        className="sf"
        style={{ y, scale }}
        onHoverStart={() => {
          speedTarget.set(HOVER_DEG_PER_S);
          liftTarget.set(-8);
        }}
        onHoverEnd={() => {
          speedTarget.set(IDLE_DEG_PER_S);
          liftTarget.set(0);
        }}
      >
        <m.img src={spec.src} alt="" decoding="async" draggable={false} style={{ rotate: angle }} />
      </m.div>
    </div>
  );
}
