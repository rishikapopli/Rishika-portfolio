import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import PaperBackground from '../components/magazine/PaperBackground';
import MagazineCover from '../components/magazine/MagazineCover';
import AboutSection from '../components/about/AboutSection';
import ProjectsSection from '../components/projects/ProjectsSection';
import BeyondSection from '../components/beyond/BeyondSection';
import ResumeSection from '../components/resume/ResumeSection';
import ContactSection from '../components/contact/ContactSection';
import SiteFooter from '../components/footer/SiteFooter';
import { useCoverIntro } from '../hooks/useCoverIntro';
import { useLetterHover } from '../hooks/useLetterHover';

export default function HomePage() {
  const root = useRef<HTMLDivElement>(null);
  const { state } = useLocation();
  useCoverIntro(root, Boolean((state as { scrollTo?: string } | null)?.scrollTo));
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
      <ResumeSection />
      <ContactSection />
      <SiteFooter />
    </div>
  );
}
