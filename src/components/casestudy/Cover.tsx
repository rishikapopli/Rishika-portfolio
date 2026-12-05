import { forwardRef, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { standing } from './palette';
import { lookOf } from '../projects/looks';
import { numberOf, two, type Project } from '../../data/projects';

/** where the two colours meet, as a share of the opening screen */
export const SPLIT = 0.62;
/** how much of the last line's capitals sinks below that meeting */
const SUNK = 0.36;
/** how far past the page the lettering runs, so its outer serifs are trimmed by the edge */
const BLEED = 1.012;

/** a wide page takes the name on one line; an upright one stacks a two-part name */
function useUpright() {
  const query = '(max-aspect-ratio: 1 / 1)';
  const [upright, setUpright] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setUpright(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return upright;
}

/**
 * The opening of a chapter: nothing but the name, set from edge to edge across two colours.
 * The lettering is printed twice in the same place, once for each ground, and the lower
 * printing is cut off at the meeting line.
 */
const Cover = forwardRef<HTMLHeadingElement, { project: Project }>(function Cover({ project: p }, heading) {
  const root = useRef<HTMLElement>(null);
  const n = numberOf(p);
  const upright = useUpright();
  const lines = upright ? lookOf(p.slug, p.name, n).parts : [p.name];

  useLayoutEffect(() => {
    const box = root.current;
    if (!box) return;
    const fit = () => {
      const faces = [...box.querySelectorAll<HTMLElement>('.cv-face')];
      const first = [...faces[0].querySelectorAll<HTMLElement>('.cv-line')];
      const W = box.clientWidth, H = box.clientHeight;
      const bar = parseFloat(getComputedStyle(box).paddingTop) || 70;
      const foot = box.querySelector<HTMLElement>('.cv-foot')!.offsetHeight;
      const pen = document.createElement('canvas').getContext('2d')!;
      pen.font = '700 100px "Bodoni Moda", Didot, serif';
      const cap = pen.measureText('H').actualBoundingBoxAscent / 100 || 0.72;

      const set = first.map((line) => {
        line.style.fontSize = '100px';
        const mark = line.querySelector<HTMLElement>('i')!;
        return { size: (100 * W * BLEED) / line.offsetWidth, base: mark.offsetTop / 100 };
      });
      const gap = 0.14; // of the cap height, between stacked lines
      const split = Math.round(H * SPLIT);
      const last = set[set.length - 1];
      const rest = () => set.slice(0, -1).reduce((sum, l) => sum + l.size * cap * (1 + gap), 0);
      // the foot of the last line: sunk into the lower colour, but never onto the particulars
      const floor = () => Math.min(split + last.size * cap * SUNK, H - foot - 18);
      // if the stack is too tall for the page, every line gives way equally
      for (let i = 0; i < 4; i++) {
        const need = rest() + last.size * cap;
        const room = floor() - bar - 18;
        if (need <= room) break;
        set.forEach((l) => { l.size *= (room / need) * 0.998; });
      }
      let baseline = floor();
      const places = set.map((l) => ({ ...l, top: 0 }));
      for (let i = places.length - 1; i >= 0; i--) {
        places[i].top = baseline - places[i].base * places[i].size;
        baseline -= places[i].size * cap * (1 + gap);
      }
      faces.forEach((face) => face.querySelectorAll<HTMLElement>('.cv-line').forEach((line, i) => {
        line.style.fontSize = `${places[i].size}px`;
        line.style.top = `${places[i].top}px`;
      }));
      box.style.setProperty('--split', `${split}px`);
    };
    fit();
    document.fonts?.load('700 100px "Bodoni Moda"').then(fit);
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [p, upright]);

  const lettering = (
    <div className="cv-title">
      {lines.map((line, i) => (
        <span className="cv-line" key={line} style={{ animationDelay: `${0.28 + i * 0.1}s` }}>{line}<i /></span>
      ))}
    </div>
  );

  return (
    <header id="cs-cover" className="cv-case" ref={root} data-chapter>
      <h1 className="cs-sr" ref={heading} tabIndex={-1}>{p.name}</h1>
      <div className="cv-face cv-face--top" aria-hidden="true">{lettering}</div>
      <div className="cv-face cv-face--low" aria-hidden="true">{lettering}</div>

      <div className="cv-foot">
        <p className="cv-foot__line">{p.tagline}</p>
        <dl className="cv-foot__facts">
          <div><dt>Project</dt><dd>No. {two(n)}</dd></div>
          <div><dt>Category</dt><dd>{p.categories.join(' / ')}</dd></div>
          <div><dt>Year</dt><dd>{p.year}</dd></div>
          <div><dt>Status</dt><dd>{standing(p)}</dd></div>
        </dl>
      </div>
    </header>
  );
});

export default Cover;
