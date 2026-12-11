import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, animate, m, useMotionValue } from 'framer-motion';
import { SKILL_FOLDERS, SKILL_PROJECTS, SKILLS_COPY as COPY, type Folder } from '../../data/skills';
import { DECOR } from './Decor';
import { useEditorialReveal } from '../../hooks/useEditorialReveal';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import '../../styles/skills.css';

const no = (i: number) => String(i + 1).padStart(2, '0');
const useNarrow = () => {
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)');
    const on = () => setNarrow(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return narrow;
};

/** a gentle spring: settles without bouncing about */
const SPRING = { type: 'spring', stiffness: 190, damping: 27, mass: 0.9 } as const;

/**
 * The paper that comes out of an open folder. It begins as the folder it came from (same place,
 * same size) and grows into the large sheet, so the folder seems to open into it.
 */
const usedBy = (f: Folder, slug: string | null) => (slug ? f.tools.filter((t) => t.seenIn.some((p) => p.slug === slug)).length : 0);

function Sheet({ folder, index, from, onClose, still, pick }: { folder: Folder; index: number; from: DOMRect | null; onClose: () => void; still: boolean; pick: string | null }) {
  const sheet = useRef<HTMLElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useMotionValue(1);
  const sy = useMotionValue(1);
  const fade = useMotionValue(still ? 1 : 0);

  useLayoutEffect(() => {
    const el = sheet.current;
    if (still || !el || !from) { fade.set(1); return; }
    // measured from layout (offset sizes and positions), so a transform already on the sheet cannot skew it
    const holder = el.offsetParent?.getBoundingClientRect() ?? el.getBoundingClientRect();
    const to = { left: holder.left + el.offsetLeft, top: holder.top + el.offsetTop, width: el.offsetWidth, height: el.offsetHeight };
    x.set(from.left + from.width / 2 - (to.left + to.width / 2));
    y.set(from.top + from.height / 2 - (to.top + to.height / 2));
    sx.set(Math.max(0.2, from.width / to.width));
    sy.set(Math.max(0.12, from.height / to.height));
    const run = [animate(x, 0, SPRING), animate(y, 0, SPRING), animate(sx, 1, SPRING), animate(sy, 1, SPRING), animate(fade, 1, { duration: 0.22 })];
    return () => run.forEach((c) => c.stop());
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    head.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <m.section
      ref={sheet}
      id={`sk-sheet-${folder.id}`}
      className={`sk-sheet sk-sheet--${folder.tone}${still ? ' is-still' : ''}`}
      aria-labelledby={`sk-sheet-h-${folder.id}`}
      style={{ x, y, scaleX: sx, scaleY: sy, opacity: fade, transformOrigin: '50% 50%' }}
      exit={still ? undefined : { opacity: 0, y: 14, transition: { duration: 0.2 } }}
    >
      <span className="sk-sheet__tab mono" aria-hidden="true">No. {no(index)}</span>
      <div className="sk-sheet__body">
        <header className="sk-sheet__head">
          <div>
            <p className="mono sk-sheet__no">{pick ? `${usedBy(folder, pick)} of ${folder.tools.length} used in ${SKILL_PROJECTS.find((p) => p.slug === pick)?.name}` : `${folder.tools.length} tools`}</p>
            <h3 id={`sk-sheet-h-${folder.id}`} ref={head} tabIndex={-1} className="sk-sheet__title">{folder.title}</h3>
            <p className="sk-sheet__line">{folder.line}</p>
          </div>
          <button type="button" className="mono sk-sheet__close" onClick={onClose}>← Back to the folders</button>
        </header>
        <ul className="sk-tools">
          {folder.tools.map((tool, i) => (
            <li key={tool.name} className={pick ? (tool.seenIn.some((p) => p.slug === pick) ? 'is-on' : 'is-off') : undefined} style={{ '--d': `${0.2 + i * 0.05}s` } as CSSProperties}>
              <b className="sk-tool__name">{tool.name}</b>
              <span className="sk-tool__note">{tool.note}</span>
              <span className="sk-tool__seen">
                <i>Used in</i>
                {tool.seenIn.length > 0
                  ? tool.seenIn.map((p) => <Link key={p.slug} to={`/projects/${p.slug}`}>{p.name}</Link>)
                  : <em>not in a project yet</em>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </m.section>
  );
}

/** Chapter 04: four folders on a desk; one opens at a time. */
export default function SkillsSection() {
  const root = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const narrow = useNarrow();
  const [openId, setOpenId] = useState<string | null>(null);
  const [pick, setPick] = useState<string | null>(null);
  useEditorialReveal(root);

  const open = SKILL_FOLDERS.find((f) => f.id === openId) ?? null;
  const openIndex = open ? SKILL_FOLDERS.indexOf(open) : -1;

  // where the folder that was pressed sits, so the sheet can grow out of it
  const origin = useRef<DOMRect | null>(null);
  // closing returns keyboard focus to the folder that was open
  const last = useRef<string | null>(null);
  useEffect(() => {
    if (openId) last.current = openId;
    else if (last.current) root.current?.querySelector<HTMLElement>(`.fd[data-id="${last.current}"]`)?.focus({ preventScroll: true });
  }, [openId]);

  // opening, closing or switching folders never moves the page: the board below has a fixed height
  const toggle = (id: string, from: HTMLElement) => {
    origin.current = from.getBoundingClientRect();
    setOpenId((cur) => (cur === id ? null : id));
  };
  const sheet = open && <Sheet key={open.id} folder={open} index={openIndex} from={origin.current} onClose={() => setOpenId(null)} still={still} pick={pick} />;

  return (
    <section id="skills" ref={root} className={`sk${open ? ' sk--open' : ''}`} aria-labelledby="sk-title">
      <div className="sk__wrap">
        <p className="sk__label mono"><span>{COPY.label}</span><span aria-hidden="true">{COPY.folio}</span></p>

        <div className="sk-open">
          <h2 id="sk-title" className="sk-open__title" data-lines data-focus tabIndex={-1}>
            <span className="c-ln"><span data-ln>{COPY.title[0]}</span></span>
            <span className="c-ln sk-open__it"><span data-ln>{COPY.title[1]}</span></span>
          </h2>
          <div className="sk-open__side" data-rise>
            <p className="sk-open__lede">{COPY.lede}</p>
            <aside className="sk-note" aria-label={COPY.exploring.label}>
              <span className="sk-note__pin" aria-hidden="true" />
              <p className="mono sk-note__label">{COPY.exploring.label}</p>
              <ul>{COPY.exploring.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </aside>
          </div>
        </div>

        <div className="sk-pick" role="group" aria-label={COPY.pick.label}>
          <p className="mono sk-pick__label">{COPY.pick.label}</p>
          <div className="sk-pick__chips">
            {SKILL_PROJECTS.map((p) => (
              <button key={p.slug} type="button" className="sk-chip" aria-pressed={pick === p.slug} onClick={() => setPick((c) => (c === p.slug ? null : p.slug))}>{p.name}</button>
            ))}
          </div>
          <p className="sk-pick__note" aria-live="polite">{pick ? <>The tools <b>{SKILL_PROJECTS.find((p) => p.slug === pick)?.name}</b> used are lit in each folder. <button type="button" className="sk-pick__clear" onClick={() => setPick(null)}>{COPY.pick.all}</button></> : COPY.pick.none}</p>
        </div>

        <div className="sk-board">
          {!narrow && <div className="sk-stage"><AnimatePresence mode="wait" initial={false}>{sheet}</AnimatePresence></div>}

          <div className={`sk-desk${open && !narrow ? ' is-compact' : ''}`} data-rise>
            {SKILL_FOLDERS.map((f, i) => {
              const isOpen = f.id === openId;
              const Decor = DECOR[f.id as keyof typeof DECOR];
              return (
                <div key={f.id} className={`sk-slot sk-slot--${i + 1}${openId && !isOpen ? ' is-away' : ''}`}>
                  {narrow && <AnimatePresence initial={false}>{isOpen && sheet}</AnimatePresence>}
                  <button
                    type="button"
                    className={`fd fd--${f.tone}${isOpen ? ' is-open' : ''}${pick && usedBy(f, pick) > 0 ? ' is-lit' : ''}`}
                    aria-expanded={isOpen}
                    aria-controls={`sk-sheet-${f.id}`}
                    data-id={f.id}
                    onClick={(e) => toggle(f.id, e.currentTarget)}
                  >
                    <span className="fd__back" aria-hidden="true" />
                    <span className="fd__tab mono" aria-hidden="true">No. {no(i)}</span>
                    <span className="fd__paper fd__paper--b" aria-hidden="true" />
                    <span className="fd__paper fd__paper--a" aria-hidden="true">
                      <b className="fd__scrawl">{f.tools.slice(0, 3).map((t) => t.name).join(' · ')}</b>
                      <i /><i />
                    </span>
                    <span className="fd__front">
                      <span className="fd__title">{f.title}</span>
                      <span className="mono fd__count">{pick ? `${usedBy(f, pick)} of ${f.tools.length} lit` : `${f.tools.length} tools`}<em className="fd__cue"> · {isOpen ? 'open' : 'open it'}</em></span>
                    </span>
                    <span className="fd__decor" aria-hidden="true"><Decor /></span>
                  </button>
                </div>
              );
            })}
          </div>

          {!open && <p className="mono sk-hint" aria-hidden="true">{COPY.hint} ↑</p>}
        </div>
      </div>
    </section>
  );
}
