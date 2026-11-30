import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import { m, useTransform, type MotionStyle, type MotionValue } from 'framer-motion';
import gsap from 'gsap';
import { COVER_NOTES, type CollagePhoto } from '../../data/magazine';
import type { OpenNote } from './CoverDiscovery';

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

/** Brushing past a print sets it swinging from its top edge: harder if the pointer was quick. */
function swing(e: ReactPointerEvent<HTMLDivElement>) {
  if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const el = e.currentTarget;
  const box = el.getBoundingClientRect();
  const side = e.clientX < box.left + box.width / 2 ? -1 : 1;
  const push = 2 + Math.min(24, Math.abs(e.movementX) + Math.abs(e.movementY)) * 0.16;
  gsap.timeline()
    .to(el, { rotation: side * push, duration: 0.22, ease: 'power2.out', overwrite: true })
    .to(el, { rotation: 0, duration: 1.7, ease: 'elastic.out(1, 0.28)' });
}

interface Props {
  photo: CollagePhoto;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  onOpen: OpenNote;
}

/**
 * Layers, outermost first, one owner per transform:
 * .pol-pos scroll transition · .pol-in entrance · .pol-swing hover physics ·
 * .pol-par pointer depth · .pol-drift idle motion · figure hover lift.
 */
export default function PolaroidPhoto({ photo, mx, my, onOpen }: Props) {
  const x = useTransform(mx, (v) => v * photo.depth * 28);
  const y = useTransform(my, (v) => v * photo.depth * 19);
  const tilt = parseFloat(photo.rotate) >= 0 ? 1.6 : -1.6;
  const note = COVER_NOTES[photo.id];

  const pos = {
    '--l': photo.l,
    '--t': photo.t,
    '--w': photo.w,
    '--z': photo.z,
  } as CSSProperties;

  return (
    <div className="pol-pos" data-pol={photo.id} style={pos}>
      <div className="pol-in" data-intro="polaroid">
        <div className="pol-swing" onPointerEnter={swing}>
          <m.div className="pol-par" style={{ x, y }}>
            <div className={`pol-drift pol-drift--${photo.id}`}>
              <m.figure
                className="polaroid"
                style={{ '--r': photo.rotate } as MotionStyle}
                whileHover={{ y: -12, rotate: tilt, scale: 1.045 }}
                transition={{ type: 'spring', stiffness: 150, damping: 17, mass: 0.9 }}
              >
                <span className="polaroid__photo" style={{ aspectRatio: photo.ratio }}>
                  <img src={photo.src} alt={photo.alt} decoding="async" draggable={false} />
                </span>
                {photo.tapes?.map((t) => (
                  <span key={t} className={`tape tape--${t}${photo.tapeTone === 'butter' ? ' tape--butter' : ''}`} aria-hidden="true" />
                ))}
                {photo.clip && <PaperClip />}
                <span className="polaroid__note" aria-hidden="true">
                  {note.title} <i>turn me over</i>
                </span>
                <button
                  type="button"
                  className="pol-open"
                  data-cursor="open"
                  aria-haspopup="dialog"
                  aria-label={`Look closer: ${photo.alt}. A note is written on the back.`}
                  onClick={(e) => onOpen(photo.id, e.currentTarget, parseFloat(photo.rotate))}
                />
              </m.figure>
            </div>
          </m.div>
        </div>
      </div>
    </div>
  );
}
