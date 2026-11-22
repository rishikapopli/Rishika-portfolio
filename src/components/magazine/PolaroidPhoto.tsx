import type { CSSProperties } from 'react';
import { m, useTransform, type MotionStyle, type MotionValue } from 'framer-motion';
import type { CollagePhoto } from '../../data/magazine';

function PaperClip() {
  return (
    <svg className="clip" viewBox="0 0 40 110" aria-hidden="true">
      <defs>
        <linearGradient id="clip-metal" x1="0" x2="1">
          <stop offset="0" stopColor="#8c8f96" />
          <stop offset=".45" stopColor="#e9ebef" />
          <stop offset="1" stopColor="#7b7e86" />
        </linearGradient>
      </defs>
      <path
        d="M12 78 V24 a9 9 0 0 1 18 0 V86 a13 13 0 0 1 -26 0 V34"
        fill="none" stroke="url(#clip-metal)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  );
}

interface Props {
  photo: CollagePhoto;
  mx: MotionValue<number>;
  my: MotionValue<number>;
}

/**
 * Layers: GSAP animates .pol-pos (entrance) → Framer animates the inner
 * wrappers (pointer depth, hover lift). Nothing fights over one transform.
 */
export default function PolaroidPhoto({ photo, mx, my }: Props) {
  const x = useTransform(mx, (v) => v * photo.depth * 20);
  const y = useTransform(my, (v) => v * photo.depth * 14);
  const tilt = parseFloat(photo.rotate) >= 0 ? 1.6 : -1.6;

  const pos = {
    '--l': photo.l,
    '--t': photo.t,
    '--w': photo.w,
    '--z': photo.z,
  } as CSSProperties;

  return (
    <div className="pol-pos" data-intro="polaroid" data-pol={photo.id} style={pos}>
      <m.div style={{ x, y }}>
        <m.figure
          className="polaroid"
          style={{ '--r': photo.rotate } as MotionStyle}
          whileHover={{ y: -12, rotate: tilt, scale: 1.025 }}
          transition={{ type: 'spring', stiffness: 150, damping: 19, mass: 0.9 }}
        >
          <span className="polaroid__photo" style={{ aspectRatio: photo.ratio }}>
            <img src={photo.src} alt={photo.alt} decoding="async" draggable={false} />
          </span>
          {photo.tapes?.map((t) => (
            <span key={t} className={`tape tape--${t}${photo.tapeTone === 'butter' ? ' tape--butter' : ''}`} aria-hidden="true" />
          ))}
          {photo.clip && <PaperClip />}
        </m.figure>
      </m.div>
    </div>
  );
}
