import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import PaperBackground from '../components/magazine/PaperBackground';
import MagazineCover from '../components/magazine/MagazineCover';
import AboutSection from '../components/about/AboutSection';
import ProjectsSection from '../components/projects/ProjectsSection';
import BeyondSection from '../components/beyond/BeyondSection';
import Chapter from '../components/magazine/Chapter';
import { CHAPTERS } from '../data/magazine';
import { useCoverIntro } from '../hooks/useCoverIntro';
import { useLetterHover } from '../hooks/useLetterHover';

export default function HomePage() {
  const root = useRef<HTMLDivElement>(null);
  useCoverIntro(root);
  const { state } = useLocation();
  // arriving from another route (e.g. back from Oddments): scroll to the requested chapter
  useEffect(() => {
    const id = (state as { scrollTo?: string } | null)?.scrollTo;
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120);
  }, [state]);
  useLetterHover(root);

  return (
    <div className="mag" ref={root} data-motion="pending">
      <PaperBackground />
      <MagazineCover />
      <AboutSection />
      <ProjectsSection />
      <BeyondSection />
      {CHAPTERS.filter((c) => c.id !== 'projects' && c.id !== 'beyond').map((c) => <Chapter key={c.id} {...c} />)}
    </div>
  );
}
