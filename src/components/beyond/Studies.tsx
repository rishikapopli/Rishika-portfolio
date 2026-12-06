import { useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { CHAPTERS, COMMUNITIES, EXCHANGE, HACKATHONS, type ChapterId, type Hackathon } from '../../data/beyond';

export type Tone = 'a' | 'b' | 'c';
const TONES: Record<ChapterId, Tone> = { hackathons: 'a', communities: 'b', japan: 'c' };
export const toneOf = (id: ChapterId) => TONES[id];
export const titleOf = (id: ChapterId) => CHAPTERS.find((c) => c.id === id)!.title;

type Go = (id: ChapterId) => void;
const d = (ms: number) => ({ '--d': `${ms}ms` } as CSSProperties);

/** a block that settles into view as the chapter is scrolled */
const R = ({ delay = 0, className = '', children }: { delay?: number; className?: string; children: ReactNode }) => (
  <div className={`bd-r ${className}`} data-r style={d(delay)}>{children}</div>
);
/** a framed picture whose image drifts against its frame as it scrolls */
const Pf = ({ src, alt, ratio, speed = 0.08, className = '', pos, whole = false }: { src: string; alt: string; ratio?: string; speed?: number; className?: string; pos?: string; whole?: boolean }) => (
  <span className={`bd-pf${whole ? ' bd-pf--whole' : ''} ${className}`} data-pf={speed} data-pfw={whole || undefined} style={ratio ? { aspectRatio: ratio } : undefined}>
    <img src={src} alt={alt} loading="lazy" decoding="async" style={pos ? { objectPosition: pos } : undefined} />
  </span>
);

function Next({ id, go }: { id: ChapterId; go: Go }) {
  const next = CHAPTERS[(CHAPTERS.findIndex((c) => c.id === id) + 1) % CHAPTERS.length];
  return (
    <R className="bd-next">
      <button type="button" onClick={() => go(next.id)}>
        <span className="mono">Next chapter · {next.n}</span>
        <strong>{next.title}</strong>
        <i aria-hidden="true" />
      </button>
    </R>
  );
}

function Prizes({ h }: { h: Hackathon }) {
  return (
    <ul className="bd-pz2">
      {h.prizes.map((p) => {
        const m = p.match(/^(₹[\d,]+|\d+ months?)\s+(.*)$/);
        return <li key={p}>{m ? <><strong>{m[1]}</strong><span>{m[2]}</span></> : <span>{p}</span>}</li>;
      })}
    </ul>
  );
}

/* ═══ 01 · a visual archive of competitions ═════════════════════ */
function Hackathons({ go }: { go: Go }) {
  const [agentic, cyber, sandbox] = ['agentic', 'cyber', 'sandbox'].map((id) => HACKATHONS.find((h) => h.id === id)!);
  const dated = [sandbox, cyber, agentic];
  return (
    <>
      <header className="bd-hero bd-hero--a" data-hero>
        <div className="bd-hero__text">
          <p className="mono" data-h style={d(380)}>Chapter 01 / 03</p>
          <h2 id="bd-study-title" data-h style={d(480)}>Hackathons <em>&amp;</em> Milestones</h2>
          <p className="bd-hero__lead" data-h style={d(600)}>Three hackathons in 2026, and what came home from each of them.</p>
          <ol className="bd-line" data-h style={d(760)} aria-label="Timeline of 2026">
            <li className="bd-line__rule" aria-hidden="true" />
            {dated.map((h, i) => (
              <li key={h.id} style={{ '--i': i } as CSSProperties}>
                <span className="bd-line__dot" aria-hidden="true" />
                <span className="mono">{h.dates.replace(' 2026', '')}</span>
                <strong>{h.event}</strong>
              </li>
            ))}
          </ol>
        </div>
        <div className="bd-hero__collage" aria-hidden="true">
          <span className="bd-lay bd-lay--1"><img data-hpar src={agentic.certificate.src} alt="" /></span>
          <span className="bd-lay bd-lay--2"><img data-hpar2 src={sandbox.photo!.src} alt="" /></span>
          <span className="bd-lay bd-lay--3"><img data-hpar src={cyber.certificate.src} alt="" /></span>
        </div>
      </header>

      <section className="bd-band bd-band--ivory">
        <div className="bd-band__in bd-split">
          <R className="bd-split__pic"><Pf src={agentic.certificate.src} alt={agentic.certificate.alt} ratio="1600 / 1131" speed={0.05} whole /></R>
          <R className="bd-split__text" delay={100}>
            <p className="mono bd-kick">{agentic.dates} / {agentic.organiser}</p>
            <h3>{agentic.event}</h3>
            <p className="bd-result">{agentic.outcome}</p>
            <Prizes h={agentic} />
            <p className="bd-team mono">{agentic.team}</p>
          </R>
        </div>
      </section>

      <section className="bd-band bd-band--lilac">
        <div className="bd-band__in bd-split bd-split--flip">
          <R className="bd-split__text">
            <p className="mono bd-kick">{cyber.dates} / {cyber.organiser}</p>
            <h3>{cyber.event}</h3>
            <p className="bd-result">{cyber.outcome}</p>
            <Prizes h={cyber} />
            <p className="bd-team mono">{cyber.team}</p>
          </R>
          <R className="bd-split__pic" delay={100}><Pf src={cyber.certificate.src} alt={cyber.certificate.alt} ratio="1600 / 1131" speed={0.05} whole /></R>
        </div>
      </section>

      <section className="bd-band bd-band--butter">
        <div className="bd-band__in bd-collage">
          <R className="bd-collage__photo"><Pf src={sandbox.photo!.src} alt={sandbox.photo!.alt} ratio="3 / 4" pos="50% 60%" speed={0.07} /></R>
          <R className="bd-collage__cert" delay={140}><Pf src={sandbox.certificate.src} alt={sandbox.certificate.alt} ratio="1600 / 1131" speed={0.04} whole /></R>
          <R className="bd-collage__text" delay={80}>
            <p className="mono bd-kick">{sandbox.dates} / {sandbox.organiser}</p>
            <h3>{sandbox.event}</h3>
            <p className="bd-result">{sandbox.outcome}</p>
            <Prizes h={sandbox} />
          </R>
        </div>
      </section>

      <div className="bd-after"><Next id="hackathons" go={go} /></div>
    </>
  );
}

/* ═══ 02 · "Better together." an editorial feature with an expanding reader ═══ */
const LETTERS = (name: string) => name.split('').map((ch, k) => <span key={k} style={{ '--k': k } as CSSProperties}>{ch}</span>);

function Communities({ go }: { go: Go }) {
  const [sel, setSel] = useState<string>(COMMUNITIES[0].id);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = COMMUNITIES.find((c) => c.id === sel)!;
  const keys = (e: KeyboardEvent<HTMLElement>, k: number) => {
    const to = ['ArrowRight', 'ArrowDown'].includes(e.key) ? k + 1 : ['ArrowLeft', 'ArrowUp'].includes(e.key) ? k - 1 : null;
    if (to === null) return;
    e.preventDefault();
    const n = (to + COMMUNITIES.length) % COMMUNITIES.length;
    setSel(COMMUNITIES[n].id);
    tabs.current[n]?.focus({ preventScroll: true });
  };
  const details: [string, string][] = [['From', cur.domain], ['Contributed', cur.id === 'evolveai' ? '' : cur.contributions], ['Activities', cur.activities], ['Events', cur.events]];

  return (
    <>
      <header className="bd-hero bd-hero--b" data-hero>
        <div className="bd-hero__text">
          <p className="mono" data-h style={d(380)}>Chapter 02 / 03 · Communities <span aria-hidden="true">&amp;</span> Collaborations</p>
          <h2 id="bd-study-title" data-h style={d(480)} aria-label="Better together. Ideas grow in good company.">
            <span className="bd-co__line">Better<br />together.</span>
          </h2>
          <p className="bd-co__sub" data-h style={d(700)}>Ideas grow in good company.</p>
        </div>
      </header>

      <section className="bd-co" aria-label="The communities">
        <R className="bd-co__intro">
          <p className="mono bd-kick">The company I keep</p>
          <p className="bd-co__lead">Four communities, four ways of working with people. Choose one to see my role.</p>
        </R>

        <R className="bd-co__poster-wrap" delay={80}>
          <div className="bd-co__poster" role="tablist" aria-label="Communities" data-sel={sel}>
            {COMMUNITIES.map((m, k) => (
              <button
                key={m.id} ref={(el) => { tabs.current[k] = el; }} type="button" role="tab" id={`bd-co-tab-${m.id}`}
                aria-selected={sel === m.id} aria-controls="bd-co-panel" tabIndex={sel === m.id ? 0 : -1}
                className={`bd-co__name bd-co__name--${m.id}${sel === m.id ? ' is-on' : ''}`}
                onClick={() => setSel(m.id)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setSel(m.id); }} onFocus={() => setSel(m.id)} onKeyDown={(e) => keys(e, k)}
              >
                <span className="bd-co__word" aria-label={m.name}>{m.id === 'evolveai' ? LETTERS(m.name) : m.name}</span>
                <span className="bd-co__tag mono">{m.role}</span>
              </button>
            ))}
          </div>
        </R>

        <R className="bd-co__reader-wrap" delay={140}>
          <div id="bd-co-panel" role="tabpanel" aria-labelledby={`bd-co-tab-${cur.id}`} className={`bd-co__reader bd-co__reader--${cur.id}`} key={cur.id}>
            <p className="mono bd-co__who">{cur.name}</p>
            <p className="bd-co__role">{cur.role}</p>
            {cur.short && <p className="bd-co__short">{cur.short}.</p>}
            {details.some(([, v]) => v) && (
              <dl className="bd-notes bd-co__notes">
                {details.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>)}
              </dl>
            )}
            <p className="bd-co__soon mono">A longer story is coming soon</p>
          </div>
        </R>
      </section>

      <div className="bd-after"><Next id="communities" go={go} /></div>
    </>
  );
}

/* ═══ 03 · a travel journal ═════════════════════════════════ */
function Japan({ go }: { go: Go }) {
  const [i, setI] = useState(0);
  const n = EXCHANGE.photos.length;
  const step = (x: number) => setI((v) => (v + x + n) % n);
  const [p1, p2, p3] = EXCHANGE.photos;
  return (
    <>
      <header className="bd-hero bd-hero--c" data-hero>
        <span className="bd-hero__bg" aria-hidden="true"><img data-hpar src={p1.src} alt="" /></span>
        <span className="bd-hero__kanji" lang="ja" aria-hidden="true" data-h style={d(900)}>東京</span>
        <div className="bd-hero__paper">
          <p className="mono" data-h style={d(380)}>Chapter 03 / 03 · {EXCHANGE.dates}</p>
          <h2 id="bd-study-title" data-h style={d(480)}>Places <em>&amp;</em> Perspectives</h2>
          <p className="bd-hero__lead" data-h style={d(600)}>{EXCHANGE.programme}<br />{EXCHANGE.partners}</p>
          <p className="bd-hero__stamp mono" data-h style={d(720)}><span lang="ja">東京</span> {EXCHANGE.place}</p>
        </div>
      </header>

      <section className="bd-journal">
        <div className="bd-journal__notes">
          <R><p className="bd-lede">{EXCHANGE.summary}</p></R>
          {EXCHANGE.overview.map((p, k) => <R key={p} delay={k * 80}><p className="bd-prose">{p}</p></R>)}
          <R>
            <p className="mono bd-kick">The route</p>
            <ul className="bd-routes">{EXCHANGE.route.map((r) => <li key={r.place}><em>{r.place}</em><span>{r.note}</span></li>)}</ul>
          </R>
        </div>
        <div className="bd-journal__prints">
          <R className="bd-polaroid bd-polaroid--a"><Pf src={p2.src} alt={p2.alt} ratio="4 / 3" speed={0.08} /><span className="bd-polaroid__cap">Lunch around a long table</span><span className="mono bd-polaroid__no">No. 02</span></R>
          <R className="bd-polaroid bd-polaroid--b" delay={140}><Pf src={p3.src} alt={p3.alt} ratio="4 / 5" pos="50% 42%" speed={0.12} /><span className="bd-polaroid__cap">Smiles and peace signs</span><span className="mono bd-polaroid__no">No. 03</span></R>
        </div>
      </section>

      <section className="bd-entries">
        <R className="bd-entries__head"><p className="mono bd-kick">What the two weeks held</p></R>
        {EXCHANGE.experiences.map((x, k) => (
          <R key={x.title} className={`bd-entry bd-entry--${k % 2 ? 'r' : 'l'}`}>
            <span className="bd-entry__n mono" aria-hidden="true">{String(k + 1).padStart(2, '0')}</span>
            <h4>{x.title}</h4>
            <p>{x.text}</p>
          </R>
        ))}
      </section>

      <section className="bd-reel" onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
        <R>
          <figure className="bd-gallery">
            <div className="bd-gallery__frame"><img key={i} src={EXCHANGE.photos[i].src} alt={EXCHANGE.photos[i].alt} /></div>
            <figcaption>
              <button type="button" className="mono bd-btn" onClick={() => step(-1)} aria-label="Previous photograph">←</button>
              <span className="mono" aria-live="polite">Plate {['I', 'II', 'III'][i]} · {EXCHANGE.photos[i].caption}</span>
              <button type="button" className="mono bd-btn" onClick={() => step(1)} aria-label="Next photograph">Next →</button>
            </figcaption>
          </figure>
        </R>
      </section>

      <section className="bd-home">
        <R className="bd-home__note">
          <p className="mono bd-kick">Key takeaways</p>
          <ul className="bd-list">{EXCHANGE.takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
        </R>
        <R className="bd-home__words" delay={100}>
          <p className="mono bd-kick">Reflection</p>
          {EXCHANGE.reflection.map((p) => <p key={p} className="bd-prose">{p}</p>)}
        </R>
      </section>
      <R className="bd-closing"><p>{EXCHANGE.closing}</p></R>
      <div className="bd-after"><Next id="japan" go={go} /></div>
    </>
  );
}

export default function StudyBody({ id, go }: { id: ChapterId; go: Go }) {
  if (id === 'communities') return <Communities go={go} />;
  if (id === 'japan') return <Japan go={go} />;
  return <Hackathons go={go} />;
}
