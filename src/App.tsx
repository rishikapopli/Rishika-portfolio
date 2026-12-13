import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation, useNavigationType } from 'react-router-dom';
import { LazyMotion, domAnimation } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Grain from './components/layout/Grain';
import SiteHeader from './components/magazine/SiteHeader';
import HomePage from './pages/HomePage';
import CaseStudyPage from './pages/CaseStudyPage';
import Curtain from './components/casestudy/Curtain';
import PageTransition from './components/transition/PageTransition';
import { homeReturn } from './hooks/homeReturn';

// the app decides where each page opens (see ScrollToTop and HomePage)
if (typeof window !== 'undefined') window.history.scrollRestoration = 'manual';

// the existing Oddments page, loaded only when visited
const OddmentsPage = lazy(() => import('./pages/oddments/OddmentsPage'));

function ScrollToTop() {
  const { pathname, state } = useLocation();
  const how = useNavigationType();
  useEffect(() => {
    const asked = state as { scrollTo?: string; returnTo?: string } | null;
    if (asked?.scrollTo || asked?.returnTo) return;
    // going back to the homepage from a case study: it returns the reader to their place
    if (pathname === '/' && how === 'POP' && homeReturn.y !== null) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, state]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <LazyMotion features={domAnimation} strict>
      <HashRouter>
        <a
          href="#main-content"
          className="skip-to-content"
          onClick={(e) => {
            // the router owns the address, so move there without changing it
            e.preventDefault();
            const main = document.getElementById('main-content');
            main?.setAttribute('tabindex', '-1');
            main?.focus();
          }}
        >
          Skip to content
        </a>
        <ScrollToTop />
        <SiteHeader />
        <div id="main-content">
        <Suspense fallback={<div style={{ minHeight: '100svh', background: '#0b0a0d' }} />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/oddments" element={<OddmentsPage />} />
          {/* the old page paths now land on their chapter of the continuous scroll */}
          {['about', 'projects', 'beyond', 'resume', 'contact'].map((id) => (
            <Route key={id} path={`/${id}`} element={<Navigate to="/" state={{ scrollTo: id, instant: id === 'resume' }} replace />} />
          ))}
          {/* each project's case study has a page of its own */}
          <Route path="/projects/:slug" element={<CaseStudyPage />} />
        </Routes>
        </Suspense>
      </div>
        <Grain />
        <Curtain />
        <PageTransition />
      </HashRouter>
      </LazyMotion>
    </ThemeProvider>
  );
}

