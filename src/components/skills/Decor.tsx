import type { CSSProperties } from 'react';

/*
 * The small things attached to each folder: stickers, a paperclip, tape, doodles and a few
 * handwritten words. Everything is drawn here as SVG or CSS (no images), and sits inside its
 * folder's own box, positioned in percentages, so it moves with the folder.
 */

const STICKER = { paintOrder: 'stroke', stroke: '#FFFDF8', strokeWidth: 2.6, strokeLinejoin: 'round' } as CSSProperties;

function Star({ className, fill }: { className: string; fill: string }) {
  return (
    <svg className={`dc dc-sticker ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1.6 14.5 9.5 22.4 12 14.5 14.5 12 22.4 9.5 14.5 1.6 12 9.5 9.5Z" fill={fill} style={STICKER} />
    </svg>
  );
}

function Flower({ className, petal, heart = '#F4E3A1' }: { className: string; petal: string; heart?: string }) {
  return (
    <svg className={`dc dc-sticker ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      <g style={STICKER} fill={petal}>
        {[0, 72, 144, 216, 288].map((d) => <circle key={d} cx="20" cy="9.5" r="7" transform={`rotate(${d} 20 20)`} />)}
      </g>
      <circle cx="20" cy="20" r="5.2" fill={heart} stroke="#C9A24B" strokeWidth="0.8" />
    </svg>
  );
}

/** 01 · AI & Intelligence, lavender */
export function DecoAI() {
  return (
    <>
      <svg className="dc dc-clip" viewBox="0 0 30 84" aria-hidden="true">
        <defs>
          <linearGradient id="dc-clip-metal" x1="0" x2="1">
            <stop offset="0" stopColor="#9A9DA6" /><stop offset=".45" stopColor="#F0F1F4" /><stop offset="1" stopColor="#868993" />
          </linearGradient>
        </defs>
        <path d="M9 60 V16 a7 7 0 0 1 14 0 V66 a10 10 0 0 1 -20 0 V24" fill="none" stroke="url(#dc-clip-metal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg className="dc dc-net" viewBox="0 0 110 64" aria-hidden="true">
        <g fill="none" stroke="#5B3D78" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 14 L46 10 M14 14 L40 38 M46 10 L82 20 M46 10 L40 38 M40 38 L78 50 M82 20 L96 44 M82 20 L78 50 M78 50 L96 44" />
          <circle cx="14" cy="14" r="5" fill="#F1E8FA" /><circle cx="46" cy="10" r="4.4" fill="#F1E8FA" /><circle cx="40" cy="38" r="5.4" fill="#F1E8FA" />
          <circle cx="82" cy="20" r="5" fill="#F1E8FA" /><circle cx="78" cy="50" r="4.6" fill="#F1E8FA" /><circle cx="96" cy="44" r="4" fill="#F1E8FA" />
        </g>
      </svg>
      <Star className="dc-star dc-star--1" fill="#F6B8D2" />
      <Star className="dc-star dc-star--2" fill="#FFF0A6" />
      <Star className="dc-star dc-star--3" fill="#CDB9F0" />
      <Flower className="dc-flower" petal="#B79BDD" />
    </>
  );
}

/** 02 · Development, sage */
export function DecoDev() {
  return (
    <>
      <span className="dc dc-washi" aria-hidden="true" />
      <svg className="dc dc-sticker dc-leaf" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M6 33 C4 16 16 5 35 5 C36 22 26 35 6 33Z" fill="#8DB48F" style={STICKER} />
        <path d="M8 31 C16 22 22 16 31 9 M17 22 L17 29 M22 17 L29 18 M14 25 L9 24" fill="none" stroke="#FFFDF8" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <span className="dc dc-code" aria-hidden="true">&lt;/&gt;</span>
      <span className="dc dc-note" aria-hidden="true">make it work, then make it better</span>
    </>
  );
}

/** 03 · Data & Engineering, butter */
export function DecoData() {
  return (
    <>
      <span className="dc dc-tab" aria-hidden="true" />
      <svg className="dc dc-sticker dc-smile" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="15" fill="#F8D44F" style={STICKER} />
        <circle cx="14.5" cy="17" r="1.9" fill="#4A2F55" /><circle cx="25.5" cy="17" r="1.9" fill="#4A2F55" />
        <path d="M12.5 23.5 Q20 31 27.5 23.5" fill="none" stroke="#4A2F55" strokeWidth="1.9" strokeLinecap="round" />
        <circle cx="10.5" cy="22" r="2.2" fill="#F3A08E" opacity=".6" /><circle cx="29.5" cy="22" r="2.2" fill="#F3A08E" opacity=".6" />
      </svg>
      <span className="dc dc-note" aria-hidden="true">details matter</span>
    </>
  );
}

/** 04 · Creative Technology, dusty rose */
export function DecoCreative() {
  return (
    <>
      <svg className="dc dc-bow" viewBox="0 0 70 44" aria-hidden="true">
        <g fill="#D9809D" stroke="#B85F7E" strokeWidth="1.1" strokeLinejoin="round">
          <path d="M35 22 C24 6 6 4 5 14 C4 26 22 28 35 22Z" /><path d="M35 22 C46 6 64 4 65 14 C66 26 48 28 35 22Z" />
          <path d="M33 25 L22 41 L30 37 L34 30Z" /><path d="M37 25 L48 41 L40 37 L36 30Z" />
        </g>
        <circle cx="35" cy="22" r="5.2" fill="#E99BB2" stroke="#B85F7E" strokeWidth="1.1" />
      </svg>
      <svg className="dc dc-sticker dc-heart" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M20 34 C6 25 3 17 7 11 C11 6 17 8 20 13 C23 8 29 6 33 11 C37 17 34 25 20 34Z" fill="#EE7BA3" style={STICKER} />
      </svg>
      <Star className="dc-star dc-star--1" fill="#FFF0A6" />
      <Star className="dc-star dc-star--2" fill="#F6B8D2" />
      <Star className="dc-star dc-star--3" fill="#FFFFFF" />
      <span className="dc dc-note" aria-hidden="true">ideas in progress</span>
    </>
  );
}

export const DECOR = { ai: DecoAI, development: DecoDev, data: DecoData, creative: DecoCreative } as const;
