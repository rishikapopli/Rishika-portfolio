import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { LazyMotion, domAnimation } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Grain from './components/layout/Grain';
import SiteHeader from './components/magazine/SiteHeader';
import HomePage from './pages/HomePage';

// the existing Oddments page, loaded only when visited
const OddmentsPage = lazy(() => import('./pages/oddments/OddmentsPage'));

function ScrollToTop() {
  const { pathname, state } = useLocation();
  useEffect(() => {
    if ((state as { scrollTo?: string } | null)?.scrollTo) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, state]);
  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <LazyMotion features={domAnimation} strict>
      <HashRouter>
        <a href="#main-content" className="skip-to-content">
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
            <Route key={id} path={`/${id}`} element={<Navigate to="/" state={{ scrollTo: id }} replace />} />
          ))}
          <Route path="/projects/:slug" element={<Navigate to="/" state={{ scrollTo: 'projects' }} replace />} />
        </Routes>
        </Suspense>
      </div>
        <Grain />
      </HashRouter>
      </LazyMotion>
    </ThemeProvider>
  );
}

