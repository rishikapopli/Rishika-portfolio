import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LazyMotion, domAnimation } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Grain from './components/layout/Grain';
import PageShell from './components/magazine/PageShell';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';

// the existing Oddments page, loaded only when visited
const OddmentsPage = lazy(() => import('./pages/oddments/OddmentsPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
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
        <div id="main-content">
        <Suspense fallback={<div style={{ minHeight: '100svh', background: '#0b0a0d' }} />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/oddments" element={<OddmentsPage />} />
          <Route path="/projects" element={<ProjectsPlaceholder />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/beyond" element={<ComingSoon title="Beyond" />} />
          <Route path="/resume" element={<ComingSoon title="Resume" />} />
          <Route path="/contact" element={<ComingSoon title="Contact" />} />
          <Route path="/projects/:slug" element={<ProjectsPlaceholder />} />
        </Routes>
        </Suspense>
      </div>
        <Grain />
      </HashRouter>
      </LazyMotion>
    </ThemeProvider>
  );
}

function ProjectsPlaceholder() {
  return <ComingSoon title="Projects" />;
}

function ComingSoon({ title }: { title: string }) {
  return (
    <PageShell>
      <h1 className="shell__title">{title}</h1>
      <p className="mono">Designed next. The cover comes first.</p>
    </PageShell>
  );
}
