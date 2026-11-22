import { Fragment, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AboutPolaroid from './AboutPolaroid';
import PersonalityCard from './PersonalityCard';
import NumberedNotes from './NumberedNotes';
import InlineNote from './InlineNote';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ABOUT } from '../../data/about';
import '../../styles/about.css';

gsap.registerPlugin(ScrollTrigger);

const Ln = ({ children, className = '' }: { children: string; className?: string }) => (
  <span className={`ap-ln ${className}`}><span data-ln>{children}</span></span>
);

/** Chapter 02. Sits below the cover in the continuous scroll; the shared fixed header stays above it. */
export default function AboutSection() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const ctx = gsap.context(() => {
      const st = { trigger: el, start: 'top 70%' };
      gsap.from('.ap-title [data-ln]', { yPercent: 115, duration: 1.3, ease: 'power4.out', scrollTrigger: st });
      gsap.from('.ap-sub, .ap-label', { opacity: 0, y: 16, duration: 1, ease: 'power3.out', delay: 0.5, stagger: 0.1, scrollTrigger: st });
      // the photograph arrives with a slight turn, then settles into its resting angle
      gsap.from('[data-photo]', { opacity: 0, y: 50, rotation: -9, duration: 1.5, ease: 'power3.out', delay: 0.25, scrollTrigger: st });
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((n) =>
        gsap.from(n, { opacity: 0, y: 28, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 88%' } }),
      );
      gsap.utils.toArray<HTMLElement>('[data-rule]').forEach((n) =>
        gsap.from(n, { scaleX: 0, transformOrigin: 'left', duration: 1.4, ease: 'power3.inOut', scrollTrigger: { trigger: n, start: 'top 92%' } }),
      );
      gsap.from('.ap-quote__text', {
        clipPath: 'inset(0 100% 0 0)', duration: 1.6, ease: 'power3.inOut',
        scrollTrigger: { trigger: '.ap-quote', start: 'top 78%' },
      });
      gsap.from('.ap-quote__by', { opacity: 0, y: 12, duration: 1, delay: 0.6, scrollTrigger: { trigger: '.ap-quote', start: 'top 78%' } });
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  // botanical details drift very slightly with the pointer (fine pointers only; CSS gates it)
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    e.currentTarget.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  // introduction with {word} markers turned into hover notes
  const parts = ABOUT.intro.split(/(\{[a-z]+\})/);

  return (
    <section id="about" className="ap" ref={root} aria-label="About" onPointerMove={onMove}>
      <div className="ap-main">
        <div className="ap-grid">
          <div className="ap-left">
            <div className="ap-photo-wrap">
              <AboutPolaroid />
              <img className="ap-bot ap-bot--lav" src="/images/collage/flower-lavender.webp" alt="" aria-hidden="true" />
            </div>
            <PersonalityCard />
          </div>

          <div className="ap-right">
            <header className="ap-head">
              <p className="mono ap-label">{ABOUT.label}</p>
              <img className="ap-bot ap-bot--sprig" src="/images/collage/flower-sprig.webp" alt="" aria-hidden="true" />
              <h1 className="ap-title"><span className="ap-ln"><span data-ln><em>About</em> Rishika</span></span></h1>
              <p className="ap-sub">{ABOUT.subtitle}</p>
            </header>

            <div className="ap-story">
              <div className="ap-story__main">
                <p className="ap-intro" data-reveal>
                  {parts.map((p, i) => {
                    const m = p.match(/^\{([a-z]+)\}$/);
                    const n = m && ABOUT.inline[m[1]];
                    return n ? <InlineNote key={i} text={n.text} note={n.note} /> : <Fragment key={i}>{p}</Fragment>;
                  })}
                </p>
                <NumberedNotes />
                <div className="ap-cols">
                  {ABOUT.columns.map((c) => (
                    <article key={c.n} data-reveal>
                      <h2 className="mono"><b>{c.n}</b> — {c.h}</h2>
                      {c.text.map((t, i) => <p key={i}>{t}</p>)}
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="ap-quote" aria-label="Signature quote">
          <span className="ap-rule" data-rule aria-hidden="true" />
          <blockquote className="ap-quote__text">“{ABOUT.quote.text}”</blockquote>
          <p className="mono ap-quote__by">— {ABOUT.quote.by}</p>
        </section>

        <dl className="ap-strip" data-reveal>
          {ABOUT.strip.map((s) => (
            <div key={s.k}><dt className="mono">{s.k}</dt><dd>{s.v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
