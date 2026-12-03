/**
 * PROJECTS — the content of the Projects section. Edit here only.
 *
 * Source of truth: the public repositories at github.com/rishikapopli (READMEs, manifests,
 * source files and commit history), read in December 2026. A live link is listed only where the
 * address answered when checked.
 *
 * TO ADD A PROJECT: copy one object into PROJECTS. It appears in the index and on the stage by
 * itself; new fields become filters. Screenshots go in /public/images/projects/. A project
 * without any takes a drawn plate (`art`).
 */
export const GITHUB = 'https://github.com/rishikapopli';
const repo = (name: string) => `${GITHUB}/${name}`;

export interface Shot { src: string; width: number; height: number; label: string; alt: string }
const shot = (file: string, width: number, height: number, label: string, alt: string): Shot => ({ src: `/images/projects/${file}.webp`, width, height, label, alt });

export type Field = 'AI' | 'Full stack' | 'Front end' | 'Team build';
/** the ground each project is shown on */
export type Tone = 'espresso' | 'wine' | 'butter' | 'rose' | 'cocoa' | 'blush' | 'paper';

export interface Project {
  slug: string;
  name: string;
  /** a line from the project itself where it has one */
  tagline: string;
  summary: string;
  fields: Field[];
  year: string;
  features: string[];
  stack: { layer: string; items: string }[];
  /** how a part of it actually works */
  notes?: string[];
  /** what a visitor should know about how finished it is */
  status?: string;
  /** my part, only as far as the repository shows it */
  part: string;
  repos: { label: string; url: string }[];
  live?: string;
  shots: Shot[];
  art?: 'workflow' | 'route';
  tone: Tone;
}

/** the cover shows these two lines on the way into this chapter */
export const PROJECTS_BRIDGE = { label: 'Page 02 · Selected work', line: 'A short, honest ledger.' };

export const PROJECTS_INTRO =
  'Learning, law, hiring, campus travel, interview practice and the open web. Pick a name; everything opens right here.';

export const PROJECTS: Project[] = [
  {
    slug: 'oraya',
    name: 'ORAYA',
    tagline: 'Beyond the classroom.',
    summary: 'A personalised learning platform that brings lectures, study material, AI-assisted explanations, revision and interactive visual exploration into one workspace.',
    fields: ['AI', 'Full stack'],
    year: '2026',
    features: [
      'A learning library for TXT and PDF material and lecture transcripts',
      'An AI tutor that answers questions about a lecture with references',
      'Notes, flashcards, quizzes and spaced-repetition revision (SM-2)',
      'Narrated, subtitled explainer videos built from a script or source excerpt',
      'Spatial Studio: interactive 3D learning scenes with guided steps',
      'A study planner and activity dashboard',
    ],
    stack: [
      { layer: 'Interface', items: 'React 19, Vite, React Router, Tailwind CSS, Three.js' },
      { layer: 'Server', items: 'Python, FastAPI, SQLAlchemy, SQLite' },
      { layer: 'AI', items: 'Google Gemini, optional local Ollama' },
      { layer: 'Video and tests', items: 'Pillow, text-to-speech, FFmpeg, pytest' },
    ],
    notes: [
      'Explainer videos come from a controlled pipeline (script, scenes, narration, subtitles, FFmpeg) and are checked before a job is marked done.',
      '3D scenes are structured data, validated and drawn by a fixed Three.js renderer; model output is never run as code.',
    ],
    status: 'AI features need a configured provider; the manual study tools work without one.',
    part: 'My own repository: every commit in ORAYA-AI is mine. An earlier, video-first build lives in the shared oraya repository.',
    repos: [{ label: 'ORAYA-AI', url: repo('ORAYA-AI') }, { label: 'Earlier build', url: repo('oraya') }],
    shots: [
      shot('oraya-landing', 1280, 672, 'Landing', 'ORAYA landing page: “Learning should take you further”'),
      shot('oraya-tutor', 1280, 719, 'AI tutor', 'ORAYA lecture workspace with a video, transcript and AI tutor'),
      shot('oraya-spatial', 1280, 719, 'Spatial Studio', 'ORAYA Spatial Studio showing an interactive solar system'),
    ],
    tone: 'espresso',
  },
  {
    slug: 'jurisai',
    name: 'JurisAI',
    tagline: 'Understand your legal documents. Trust the evidence behind every answer.',
    summary: 'A local-first legal document intelligence platform: every upload passes a security gate before any AI reads it, and answers cite the clauses they come from.',
    fields: ['AI', 'Full stack'],
    year: '2026',
    features: [
      'A multi-stage security gate: file integrity, embedded threats, prompt injection and sensitive identifiers',
      'Clause, obligation, date and issue extraction from PDF, DOCX and TXT',
      'Comparison across documents to flag possible contradictions',
      'Clauses mapped to statutes and case law for the UK, India and the US',
      'Question answering with clause-level citations',
      'Reports, a review workflow and a hash-chained audit log',
    ],
    stack: [
      { layer: 'Interface', items: 'Vanilla JavaScript, HTML, CSS' },
      { layer: 'Server', items: 'Python 3.12, FastAPI, SQLAlchemy, SQLite (PostgreSQL optional)' },
      { layer: 'AI', items: 'Ollama on the device, with a deterministic fallback' },
      { layer: 'Documents and security', items: 'pypdf, pdfplumber, python-docx, Argon2, CSRF protection' },
    ],
    notes: [
      'Uploads are quarantined first: they end up blocked, held for a person to review, or verified.',
      'Each audit event hashes the one before it (SHA-256), so the whole chain can be verified.',
    ],
    status: 'A research and demonstration prototype: not security-audited, and not legal advice.',
    part: 'My own repository: every commit is mine.',
    repos: [{ label: 'JurisAI', url: repo('JurisAI') }],
    shots: [
      shot('juris-landing', 1600, 912, 'Landing', 'JurisAI landing page: “Secure. Understand. Verify.”'),
      shot('juris-dashboard', 1600, 910, 'Dashboard', 'JurisAI home dashboard listing documents and their security status'),
      shot('juris-research', 1600, 907, 'Research', 'JurisAI research view answering a question with numbered citations'),
    ],
    tone: 'wine',
  },
  {
    slug: 'hireflow',
    name: 'HireFlow',
    tagline: 'Smarter hiring. Better decisions. Faster onboarding.',
    summary: 'An AI-assisted HR platform with three workflows: answering candidate questions, screening a résumé against a job description, and booking interviews.',
    fields: ['AI', 'Full stack'],
    year: '2026',
    features: [
      'Candidate FAQ answered from the company’s own documents',
      'Résumé screening with a match score, recommendation, and matched and missing skills',
      'Interview slot booking with confirmation, against a mock calendar',
      'A history of past activity',
    ],
    stack: [
      { layer: 'Interface', items: 'Next.js 15, React 19, TypeScript, TanStack Query, Zustand' },
      { layer: 'Server', items: 'Python, FastAPI' },
      { layer: 'AI', items: 'LangGraph, LangChain, Chroma, Ollama (llama3.2, nomic-embed-text)' },
      { layer: 'Running it', items: 'Docker Compose' },
    ],
    notes: ['A LangGraph ReAct agent works with two tools: interview slot lookup and booking, and résumé-to-job matching.'],
    status: 'Runs locally with mock company documents and calendar data.',
    part: 'My own repository, published as a single initial commit.',
    repos: [{ label: 'HireFlow', url: repo('HireFlow') }],
    shots: [],
    art: 'workflow',
    tone: 'butter',
  },
  {
    slug: 'campusride',
    name: 'CampusRide',
    tagline: 'Built for students.',
    summary: 'A ride-sharing platform for college students to find, offer and share rides within the campus community.',
    fields: ['AI', 'Full stack', 'Team build'],
    year: '2026',
    features: [
      'Offering and finding rides, with the fare split per seat',
      'A live map with location search',
      'Email verification with a one-time code',
      'Timetable upload, read by Gemini to help match rides to class timings',
      'An emergency SOS action',
    ],
    stack: [
      { layer: 'Interface', items: 'React, TypeScript, TanStack Start, Tailwind CSS, shadcn/ui' },
      { layer: 'Maps', items: 'MapLibre GL, Photon search, OpenRouteService and OSRM routing' },
      { layer: 'Services', items: 'Gemini 2.5 Flash, Nodemailer, Zod' },
    ],
    status: 'A hackathon and educational project; one-time codes and SOS alerts are held in memory.',
    part: 'A team of four. In the team repository my commits added offering and finding rides, and location search with autocomplete.',
    repos: [{ label: 'Campus-carpool', url: repo('Campus-carpool') }, { label: 'Team history', url: repo('campus-ride') }],
    shots: [],
    art: 'route',
    tone: 'rose',
  },
  {
    slug: 'careermate',
    name: 'CareerMate',
    tagline: 'Prepare smarter. Interview better.',
    summary: 'An interview preparation web app that gathers practice areas, mock interview setup and progress into one dashboard.',
    fields: ['Front end', 'Team build'],
    year: '2026',
    features: [
      'Practice areas for data structures and algorithms, Java, React and HR rounds',
      'Mock interview setup by role, difficulty, type and duration',
      'Quizzes, progress views and a leaderboard',
      'Sign-up and login in front of a protected dashboard',
    ],
    stack: [
      { layer: 'Interface', items: 'React 19, Vite, React Router, Framer Motion' },
      { layer: 'Charts and icons', items: 'Chart.js, Phosphor Icons' },
      { layer: 'Hosting', items: 'Vercel' },
    ],
    status: 'A front-end build: practice data ships with the app, and live résumé analysis is not yet connected.',
    part: 'A shared repository with other contributors. I made the initial commit of the app and later added the interview and HR-interview data services.',
    repos: [{ label: 'CareerMate', url: repo('CareerMate') }],
    live: 'https://career-mate-lovat.vercel.app',
    shots: [shot('careermate-home', 1600, 1000, 'Landing', 'CareerMate landing page: “Prepare smarter. Interview better.”')],
    tone: 'cocoa',
  },
  {
    slug: 'lumerie',
    name: 'Lumerie',
    tagline: 'Light your moments. Elevate your space.',
    summary: 'A candle shop experience with a soft, luxurious identity, from browsing to a demonstration checkout.',
    fields: ['Front end'],
    year: '2026',
    features: [
      'A candle collection with quick view, cart and wishlist',
      'Customising a candle and building a hamper',
      'A mood-based candle suggester and a chat helper, both running in the browser',
      'A checkout with simulated payment, success and failure screens',
    ],
    stack: [
      { layer: 'Interface', items: 'React, Vite, React Router, CSS' },
      { layer: 'Motion and interaction', items: 'Framer Motion, dnd-kit' },
      { layer: 'Hosting', items: 'Netlify' },
    ],
    status: 'Payments are a demonstration; nothing is charged.',
    part: 'My own repository: every commit is mine.',
    repos: [{ label: 'Lumerie', url: repo('Lumerie') }],
    live: 'https://lumerie.netlify.app',
    shots: [shot('lumerie-home', 1600, 1000, 'Home', 'Lumerie home page: “Hand-poured candles for cozy moments”')],
    tone: 'blush',
  },
  {
    slug: 'folio-one',
    name: 'Folio One',
    tagline: 'The portfolio before this one.',
    summary: 'My first portfolio: a minimal blush and lavender site with a drawn petal animation and project case studies that expand in place.',
    fields: ['Front end'],
    year: '2026',
    features: [
      'A floating petal animation on canvas and a custom cursor',
      'A filterable skills grid',
      'Expandable project case studies: problem, approach, impact',
      'Certification cards and a contact form',
    ],
    stack: [
      { layer: 'Interface', items: 'React 18, Vite, Tailwind CSS' },
      { layer: 'Motion and icons', items: 'Framer Motion, Canvas API, Lucide' },
      { layer: 'Hosting', items: 'Netlify' },
    ],
    part: 'My own repository: every commit is mine.',
    repos: [{ label: 'rishikapopli-portfolio', url: repo('rishikapopli-portfolio') }],
    live: 'https://rishikapopli.netlify.app',
    shots: [shot('folio-one-home', 1600, 1000, 'Home', 'My earlier portfolio’s home page')],
    tone: 'paper',
  },
];
