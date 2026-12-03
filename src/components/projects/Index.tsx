import { useRef, useState } from 'react';
import type { Project } from '../../data/projects';

const two = (n: number) => String(n).padStart(2, '0');

/**
 * Every project as a name in one running poster. Choosing one puts it on the stage; with a
 * mouse, a small print of it follows the pointer while you read along the names.
 */
export default function Index({ list, numberOf, chosen, onChoose }: {
  list: Project[];
  numberOf: (p: Project) => number;
  chosen: string;
  onChoose: (slug: string) => void;
}) {
  const [over, setOver] = useState<Project | null>(null);
  const print = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);

  return (
    <div
      className="pj-index"
      ref={box}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !print.current || !box.current) return;
        const r = box.current.getBoundingClientRect();
        const x = Math.min(e.clientX - r.left + 22, r.width - print.current.offsetWidth);
        print.current.style.translate = `${x}px ${e.clientY - r.top + 22}px`;
      }}
      onPointerLeave={() => setOver(null)}
    >
      <ul>
        {list.map((p) => (
          <li key={p.slug}>
            <button
              type="button"
              aria-pressed={p.slug === chosen}
              aria-controls="pj-theatre"
              onClick={() => { setOver(null); onChoose(p.slug); }}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setOver(p)}
              onPointerLeave={() => setOver(null)}
            >
              <sup className="mono">{two(numberOf(p))}</sup>
              <span>{p.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <div ref={print} className={`pj-print pj-tone--${over?.tone ?? 'paper'}`} data-on={over && over.slug !== chosen ? true : undefined} aria-hidden="true">
        {over && (over.shots[0] ? <img src={over.shots[0].src} alt="" /> : <em>{over.tagline}</em>)}
        {over && <span className="mono">{over.fields.join(' · ')}</span>}
      </div>
    </div>
  );
}
