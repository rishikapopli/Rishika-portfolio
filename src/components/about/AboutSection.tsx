import { useRef } from 'react';
import AboutVisual from './AboutVisual';
import AboutProfile from './AboutProfile';
import { useAboutMotion } from './useAboutMotion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import '../../styles/about.css';

/** Chapter 03: one magazine spread — the portrait on the left page, the person on the right. */
export default function AboutSection() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useAboutMotion(root, reduced);

  return (
    <section id="about" className="ap" ref={root} aria-labelledby="about-title">
      <div className="ap-page">
        <AboutVisual reduced={reduced} />
        <AboutProfile reduced={reduced} />
      </div>
    </section>
  );
}
