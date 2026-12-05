import { useRef } from 'react';
import AboutCollage from './AboutCollage';
import AboutIntro from './AboutIntro';
import { useAboutMotion } from './useAboutMotion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import '../../styles/about.css';

/** Chapter 03: an editorial spread about the person — the photograph on the left, the words on the right. */
export default function AboutSection() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useAboutMotion(root, reduced);

  return (
    <section id="about" className="ab" ref={root} aria-labelledby="about-title">
      <div className="ab-page">
        <AboutCollage />
        <AboutIntro />
      </div>
    </section>
  );
}
