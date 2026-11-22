import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STATEMENT } from '../../data/magazine';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function EditorialStatement() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const words = STATEMENT.text.split(' ');

  useLayoutEffect(() => {
    if (reduced || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.statement__rule', {
        scaleX: 0, duration: 1.4, ease: 'power3.inOut',
        scrollTrigger: { trigger: root.current, start: 'top 82%' },
      });
      gsap.from('.statement__label, .statement__more', {
        opacity: 0, y: 14, duration: 1, ease: 'power3.out', stagger: 0.2,
        scrollTrigger: { trigger: root.current, start: 'top 78%' },
      });
      gsap.from('.statement__text .w > span', {
        yPercent: 115, duration: 1.1, ease: 'power4.out', stagger: 0.032,
        scrollTrigger: { trigger: '.statement__text', start: 'top 82%' },
      });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="statement" ref={root} className="statement" aria-label="In brief">
      <div className="statement__inner">
        <span className="statement__rule" aria-hidden="true" />
        <p className="mono statement__label">{STATEMENT.label}</p>
        <div>
          <p className="statement__text">
            {words.map((w, i) => {
              const em = STATEMENT.emphasis.includes(w);
              return (
                <span key={i}>
                  <span className="w">
                    <span>{em ? <em>{w}</em> : w}</span>
                  </span>{' '}
                </span>
              );
            })}
          </p>
          <Link to={STATEMENT.cta.to} className="statement__more">
            {STATEMENT.cta.label} →
          </Link>
        </div>
      </div>
    </section>
  );
}
