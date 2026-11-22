import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagazineHeader from '../components/magazine/MagazineHeader';
import PaperBackground from '../components/magazine/PaperBackground';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ACADEMIC, CLOSING, CURRENTLY, OPENING, OUTSIDE, STORY, type PhotoSlot } from '../data/about';
import '../styles/about.css';

gsap.registerPlugin(ScrollTrigger);

/** A labelled placeholder until a real photograph is supplied. */
function Photo({ p }: { p: PhotoSlot }) {
  return (
    <figure
      className="a-photo"
      style={{ width: p.w, left: p.l, top: p.t, zIndex: p.z, rotate: p.rot, aspectRatio: undefined }}
      data-reveal
    >
      <div className="a-photo__img" style={{ aspectRatio: p.ratio }}>
        {p.src ? (
          <img src={p.src} alt={p.caption} loading="lazy" />
        ) : (
          <span className="a-photo__ph">
            <b>{p.label}</b>
            <i>[Add photograph]</i>
          </span>
        )}
      </div>
      <figcaption>{p.caption}</figcaption>
      {p.note && <span className="a-hand">{p.note}</span>}
    </figure>
  );
}

const Lines = ({ lines, className = '' }: { lines: string[]; className?: string }) => (
  <>
    {lines.map((l, i) => (
      <span key={i} className={`a-ln ${className}`}>
        <span data-ln>{l}</span>
      </span>
    ))}
  </>
);

export default function AboutPage() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const ctx = gsap.context(() => {
      // opening: masked line-by-line rise
      gsap.from('.a-open [data-ln]', { yPercent: 115, duration: 1.3, ease: 'power4.out', stagger: 0.12, delay: 0.15 });
      gsap.from('.a-open [data-pop]', { opacity: 0, y: 24, duration: 1.1, ease: 'power3.out', stagger: 0.14, delay: 0.7 });

      // everything else reveals as it enters
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((n) => {
        gsap.from(n, { opacity: 0, y: 34, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 90%' } });
      });
      gsap.utils.toArray<HTMLElement>('.a-section [data-ln]').forEach((n) => {
        gsap.from(n, { yPercent: 112, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: n, start: 'top 92%' } });
      });

      // image parallax
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((n) => {
        const k = parseFloat(n.dataset.parallax || '1');
        gsap.fromTo(n, { yPercent: 7 * k }, { yPercent: -7 * k, ease: 'none', scrollTrigger: { trigger: n, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
      });

      // discreet progress line
      gsap.to('.a-progress i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.3 } });
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <div className="mag about" ref={root}>
      <PaperBackground />
      <div className="a-progress" aria-hidden="true"><i /></div>

      <div className="a-wrap">
        <MagazineHeader />

        {/* ── OPENING SPREAD ── */}
        <section className="a-open" aria-label="Opening">
          <div className="a-open__type">
            <p className="mono a-label" data-pop>{OPENING.label}</p>
            <h1 className="a-hello" aria-label="Hello, I’m Rishika.">
              <Lines lines={['HELLO,']} />
              <span className="a-ln a-ln--it"><span data-ln>I’M</span></span>
              <Lines lines={['RISHIKA.']} className="a-ln--name" />
            </h1>
            <p className="a-intro" data-pop>{OPENING.intro}</p>
            <p className="mono a-scroll" data-pop>Scroll — it gets more personal ↓</p>
          </div>
          <figure className="a-portrait" data-pop>
            <span className="a-portrait__block" aria-hidden="true" />
            <div className="a-portrait__frame">
              <img data-parallax="0.5" src={OPENING.portrait.src} srcSet={OPENING.portrait.srcSet} sizes="(min-width:1000px) 38vw, 90vw" alt={OPENING.portrait.alt} />
            </div>
            <figcaption className="mono">{OPENING.portrait.caption}</figcaption>
          </figure>
        </section>

        {/* ── STORY ── */}
        <section className="a-section a-story" aria-label="My story">
          <aside className="a-story__margin" data-reveal>
            <p className="mono a-label">{STORY.label}</p>
            <div className="a-story__thumb"><img data-parallax="0.8" src={OPENING.portrait.src} alt="" /></div>
            <p className="mono a-fine">Detail, fig. 02</p>
          </aside>
          <div className="a-story__body">
            <blockquote className="a-quote" data-reveal>“{STORY.pullQuote}”</blockquote>
            {STORY.chapters.map((c) => (
              <article key={c.tag} className="a-chapter" data-reveal>
                <h2 className="mono a-tag">{c.tag}</h2>
                {c.text.map((t, i) => (
                  <p key={i} className={i === 0 ? 'a-dropcap' : ''}>{t}</p>
                ))}
              </article>
            ))}
          </div>
        </section>

        {/* ── ACADEMIC ── */}
        <section className="a-band a-academic" aria-label="Academic chapter">
          <div className="a-section a-academic__grid">
            <div className="a-cgpa" data-reveal>
              <p className="mono a-label">{ACADEMIC.label}</p>
              <div className={`a-cgpa__n${ACADEMIC.cgpa.startsWith('[') ? ' is-ph' : ''}`}>{ACADEMIC.cgpa}</div>
              <p className="mono a-fine">CGPA · {ACADEMIC.cgpaNote}</p>
            </div>
            <div className="a-record" data-reveal>
              <h2 className="a-inst">{ACADEMIC.institution}</h2>
              <p className="a-prog">{ACADEMIC.programme}</p>
              <dl className="a-dl">
                <div><dt className="mono">Year</dt><dd>{ACADEMIC.year}</dd></div>
                <div><dt className="mono">Semester</dt><dd>{ACADEMIC.semester}</dd></div>
              </dl>
              <div className="a-schools">
                {ACADEMIC.schools.map((s) => (
                  <div key={s.level} className="a-school">
                    <h3 className="a-school__h">{s.level}</h3>
                    <p>{s.school}</p>
                    <p className="mono a-fine">{s.board} · {s.year} · {s.result}</p>
                  </div>
                ))}
              </div>
              <p className="mono a-label a-int-h">Interests in the classroom</p>
              <ul className="a-ints">{ACADEMIC.interests.map((i) => <li key={i}>{i}</li>)}</ul>
              <p className="a-ach">{ACADEMIC.achievements}</p>
            </div>
          </div>
        </section>

        {/* ── OUTSIDE ── */}
        <section className="a-section a-outside" aria-label="Outside academics">
          <div className="a-outside__head" data-reveal>
            <p className="mono a-label">{OUTSIDE.label}</p>
            <h2 className="a-h2"><Lines lines={[OUTSIDE.title]} /></h2>
            <p className="a-lede">{OUTSIDE.lede}</p>
          </div>
          <div className="a-outside__body">
            <div className="a-collage">
              {OUTSIDE.photos.map((p) => <Photo key={p.id} p={p} />)}
            </div>
            <dl className="a-list" data-reveal>
              {OUTSIDE.items.map((it) => (
                <div key={it.k} className="a-list__row">
                  <dt className="mono">{it.k}</dt>
                  <dd>{it.v}{it.note && <small>{it.note}</small>}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── CURRENTLY ── */}
        <section className="a-section a-now" aria-label="Currently">
          <div className="a-now__head" data-reveal>
            <h2 className="a-h2 a-h2--sm"><Lines lines={[CURRENTLY.label]} /></h2>
            <p className="mono a-fine">Updated {CURRENTLY.updated}</p>
          </div>
          <div className="a-now__cols">
            {CURRENTLY.columns.map((c) => (
              <div key={c.h} className="a-now__col" data-reveal>
                <h3 className="mono a-tag">{c.h}</h3>
                <ul>{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── CLOSING ── */}
        <section className="a-section a-close" aria-label="Closing">
          <h2 className="a-statement">
            <Lines lines={[CLOSING.statement[0]]} />
            <Lines lines={[CLOSING.statement[1]]} className="a-ln--it" />
          </h2>
          <div className="a-close__foot" data-reveal>
            <p>{CLOSING.note}</p>
            <Link className="a-cta" to={CLOSING.cta.to}>{CLOSING.cta.label} →</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
