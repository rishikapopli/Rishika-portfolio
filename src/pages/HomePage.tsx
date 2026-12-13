import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { homeReturn } from '../hooks/homeReturn';
import PaperBackground from '../components/magazine/PaperBackground';
import MagazineCover from '../components/magazine/MagazineCover';
import SpineCover from '../components/magazine/SpineCover';
import { usePhone } from '../hooks/usePhone';
import AboutSection from '../components/about/AboutSection';
import ProjectsSection from '../components/projects/ProjectsSection';
import SkillsSection from '../components/skills/SkillsSection';
import BeyondSection from '../components/beyond/BeyondSection';
import ResumeSection from '../components/resume/ResumeSection';
import ContactSection from '../components/contact/ContactSection';
import SiteFooter from '../components/footer/SiteFooter';
import { useCoverIntro } from '../hooks/useCoverIntro';
import { useLetterHover } from '../hooks/useLetterHover';

export default function HomePage() {
  const root = useRef<HTMLDivElement>(null);
  const { state } = useLocation();
  const how = useNavigationType();
  const phone = usePhone();
  const asked = state as { scrollTo?: string; returnTo?: string; instant?: boolean; covered?: boolean } | null;
  // coming back from a case study, by the browser's Back or the page's own link
  const [back] = useState(() => {
    if (how === 'POP' && homeReturn.y !== null) return { slug: homeReturn.slug, y: homeReturn.y };
    if (asked?.returnTo) return { slug: asked.returnTo, y: asked.returnTo === homeReturn.slug ? homeReturn.y : null };
    return null;
  });
  useCoverIntro(root, phone || Boolean(asked?.scrollTo) || Boolean(asked?.covered) || back !== null);
  // arriving from another route (e.g. back from Oddments): scroll to the requested chapter
  useEffect(() => {
    const id = asked?.scrollTo;
    if (!id || back) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: asked?.instant ? 'instant' : 'smooth' });
    const soon = window.setTimeout(go, asked?.instant ? 0 : 120);
    // a straight arrival is placed again once the sections above have settled their heights
    const settled = asked?.instant
      ? window.setTimeout(() => {
          ScrollTrigger.refresh();
          go();
        }, 600)
      : undefined;
    return () => {
      window.clearTimeout(soon);
      window.clearTimeout(settled);
    };
  }, [state]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!back) return;
    const place = () => {
      const line = document.querySelector<HTMLElement>(`[data-project="${back.slug}"]`);
      if (back.y !== null) window.scrollTo({ top: back.y, behavior: 'instant' });
      else line?.scrollIntoView({ block: 'center', behavior: 'instant' });
      line?.focus({ preventScroll: true });
    };
    const soon = window.setTimeout(place, 60);
    // once more when the cover and fonts have settled the page's height
    const settled = window.setTimeout(() => {
      ScrollTrigger.refresh();
      place();
      homeReturn.y = null;
    }, 420);
    return () => {
      window.clearTimeout(soon);
      window.clearTimeout(settled);
    };
  }, [back]);
  useLetterHover(root);

  return (
    <div className="mag" ref={root} data-motion="pending">
      <PaperBackground />
      {phone ? <SpineCover /> : <MagazineCover />}
      <ProjectsSection />
      <AboutSection />
      <SkillsSection />
      <BeyondSection />
      <ResumeSection />
      <ContactSection />
      <SiteFooter />
    </div>
  );
}
