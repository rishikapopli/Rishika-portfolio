import { HashRouter, Routes, Route } from 'react-router-dom';
import { LazyMotion, domAnimation } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Grain from './components/layout/Grain';
import PageShell from './components/magazine/PageShell';
import HomePage from './pages/HomePage';

export default function App() {
  return (
    <ThemeProvider>
      <LazyMotion features={domAnimation} strict>
      <HashRouter>
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <div id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/oddments" element={<OddmentsPlaceholder />} />
          <Route path="/projects" element={<ProjectsPlaceholder />} />
          <Route path="/about" element={<ComingSoon title="About" />} />
          <Route path="/beyond" element={<ComingSoon title="Beyond" />} />
          <Route path="/resume" element={<ComingSoon title="Resume" />} />
          <Route path="/contact" element={<ComingSoon title="Contact" />} />
          <Route path="/projects/:slug" element={<ProjectsPlaceholder />} />
        </Routes>
      </div>
        <Grain />
      </HashRouter>
      </LazyMotion>
    </ThemeProvider>
  );
}

function OddmentsPlaceholder() {
  return (
    <div
      className="oddments-root min-h-screen flex items-center justify-center"
      style={{ backgroundColor: '#1a1625', color: '#F5EEDF' }}
    >
      <div className="text-center px-6">
        <h1 className="font-display text-5xl md:text-7xl font-bold mb-4">Oddments</h1>
        <p className="font-mono-ed text-[11px] mb-6" style={{ color: '#6A6072' }}>
          THE TACTILE DIGITAL SCRAPBOOK
        </p>
        <span
          className="ed-placeholder"
          style={{ color: '#F5EEDF', borderColor: '#F5EEDF', backgroundColor: 'rgba(245, 238, 223, 0.08)' }}
        >
          Pass 4 — Full Oddments integration
        </span>
      </div>
    </div>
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
