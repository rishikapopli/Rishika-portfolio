import { file, repo, shot, type Project } from './types';

export const oraya: Project = {
  slug: 'oraya',
  name: 'ORAYA',
  kind: 'AI · Learning technology',
  year: '2026',
  categories: ['Artificial Intelligence', 'Full Stack'],
  projectType: 'Web application with its own API',
  tagline: 'Beyond the classroom.',
  summary: 'A personalised learning platform that brings lectures, study material, AI-assisted explanations, revision and interactive visual exploration into one workspace.',
  blurb: 'Lectures, study material and an AI tutor in one calm learning workspace.',
  tags: ['React', 'FastAPI', 'Gemini', 'Three.js'],
  tone: 'blue',
  status: 'Runs locally. AI generation needs a configured provider; the manual study tools work without one.',
  repos: [{ label: 'ORAYA-AI', url: repo('ORAYA-AI') }, { label: 'Earlier build', url: repo('oraya') }],
  docs: [
    { label: 'Test report', url: file('ORAYA-AI', 'docs/TEST_REPORT.md') },
    { label: 'Known limitations', url: file('ORAYA-AI', 'docs/KNOWN_LIMITATIONS.md') },
    { label: 'Run instructions', url: file('ORAYA-AI', 'docs/RUN_INSTRUCTIONS.md') },
  ],
  problem: {
    lead: 'Watching a lesson is not the same as understanding it.',
    body: [
      'Online lectures make knowledge easy to reach, but watching one does not by itself lead to understanding or lasting recall.',
      'The earlier build’s documentation puts the lecture at the centre and asks the study tools to gather around it.',
    ],
    who: 'Students learning from lectures and their own reading material.',
    gaps: 'Learners move between separate tools to take notes, clear doubts, prepare quizzes and revise what they studied.',
  },
  why: 'The repository states the aim: to help students understand, explore and retain what they learn.',
  research: { known: ['An earlier, video-first build in the oraya repository came before ORAYA-AI.'], supply: '[Describe the research, sketches or conversations that shaped ORAYA, and what changed between the two builds]' },
  solution: {
    vision: 'One calm workspace where a study source turns into questions, recall practice, explanations and things you can explore.',
    how: [
      'A learner adds TXT or PDF material, or works from a lecture transcript.',
      'From that source they can ask the tutor, make notes and cards, take quizzes and schedule revision.',
      'Revision runs as answer, reveal, rate, and the rating decides when a card returns.',
      'A topic or excerpt can also become a narrated, subtitled video, or an interactive 3D scene.',
    ],
    distinct: [
      { title: 'Honest about AI', text: 'When a provider is unavailable the application says so, rather than passing a mock response off as live output.' },
      { title: 'Generated data, not generated code', text: 'Videos and 3D scenes are built from validated structured data by renderers the application controls.' },
    ],
  },
  features: [
    { title: 'Learning library', text: 'Upload supported TXT and PDF material and keep it beside lecture transcripts.' },
    { title: 'AI tutor', text: 'Questions about a lecture are answered from retrieved passages, with references.' },
    { title: 'Notes, cards and quizzes', text: 'Generated with AI or written by hand; quiz attempts and history are kept.' },
    { title: 'Smart revision', text: 'Answer, reveal and rate, with saved progress and SM-2 spaced repetition.' },
    { title: 'Explainer videos', text: 'A script or source excerpt becomes a narrated, subtitled MP4 that can be tracked, retried and downloaded.' },
    { title: 'Spatial Studio', text: 'Interactive Three.js scenes with object inspection, guided steps and challenges.' },
    { title: 'Planner and dashboard', text: 'Study plans and activity drawn from stored application data.' },
  ],
  architecture: {
    intro: 'A React client talks to a FastAPI service. The service owns the data, checks who owns each resource, and reaches AI providers through a single gateway. Slow work runs on bounded background workers.',
    tiers: [
      { label: 'Client', nodes: [{ name: 'React workspace', detail: 'Vite, React Router, Tailwind CSS' }, { name: 'Scene renderer', detail: 'Fixed Three.js vocabulary' }], via: 'REST over HTTP, with a signed access token' },
      { label: 'API', nodes: [{ name: 'FastAPI routers', detail: 'Lectures, tutor, notes, quizzes, revision, videos, spatial, planner' }, { name: 'Auth and ownership', detail: 'PBKDF2 passwords, JWT' }], via: 'Service calls' },
      { label: 'Services', nodes: [{ name: 'AI gateway', detail: 'Ordered model chain, quota cooldowns' }, { name: 'Retrieval', detail: 'Gemini embeddings or TF-IDF' }, { name: 'Revision', detail: 'SM-2 scheduler' }, { name: 'Video worker', detail: '1 background thread' }, { name: 'Scene worker', detail: '2 background threads' }], via: 'Reads and writes' },
      { label: 'Data and tools', nodes: [{ name: 'SQLite', detail: 'Through SQLAlchemy' }, { name: 'Private media storage' }, { name: 'Google Gemini', detail: 'Optional local Ollama' }, { name: 'FFmpeg and speech', detail: 'Render and verify video' }] },
    ],
    flows: [
      { title: 'Asking the tutor', steps: ['Question', 'Retrieve transcript or document passages', 'Build a prompt with that context', 'Gateway picks an available model', 'Validate the structured reply', 'Answer with references'], note: 'With no embedding key, retrieval falls back to an in-process TF-IDF search.' },
      { title: 'Making an explainer video', steps: ['Script or source excerpt', 'Validate against a schema', 'Draw the scenes', 'Narrate with text-to-speech', 'Assemble with subtitles in FFmpeg', 'Check the file with FFprobe', 'Mark the job complete'] },
    ],
  },
  code: {
    file: 'backend/app/services/srs.py',
    url: file('ORAYA-AI', 'backend/app/services/srs.py'),
    caption: 'Revision scheduling follows SuperMemo-2: the rating moves a card’s ease, and the ease sets the next gap.',
    text: `new_ease = max(MIN_EASE, ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)))
if q < 3:  # failed recall: start the repetition sequence again
    return Schedule(reps=0, ease=new_ease, interval_days=0.0, lapsed=True)
new_reps = reps + 1
if new_reps == 1:
    interval = 1.0
elif new_reps == 2:
    interval = 6.0
else:
    interval = max(interval_days, 1.0) * new_ease`,
  },
  stack: [
    { role: 'Frontend', items: 'React 19, Vite, React Router 7, Tailwind CSS 4, Three.js, Lucide' },
    { role: 'Backend', items: 'Python, FastAPI, Uvicorn, Pydantic, SQLAlchemy' },
    { role: 'Database', items: 'SQLite, with a versioned migration runner' },
    { role: 'AI and retrieval', items: 'Google Gemini (google-genai), optional Ollama, embeddings with a lexical fallback' },
    { role: 'Documents and media', items: 'pypdf, Pillow, ReportLab, gTTS or macOS speech, FFmpeg, FFprobe' },
    { role: 'Deployment', items: 'A Render blueprint for the API and a Vercel configuration for the client are included' },
    { role: 'Development', items: 'pytest, ESLint, TypeScript checks' },
  ],
  role: {
    summary: 'ORAYA-AI is my own repository: every commit in it is mine.',
    points: ['An earlier, video-first build lives in the oraya repository, which has commits from me and from one other account.'],
    supply: '[Describe which parts you designed and built yourself, and which tools or help you used]',
  },
  challenges: {
    items: [
      { title: 'AI providers fail in different ways', challenge: 'Rate limits, quota errors and timeouts were first treated alike and retried against the same model.', approach: 'A central gateway reads the provider’s error details, keeps cooldowns per model, moves down an ordered chain and limits retries. Credential and malformed-request errors stop at once.' },
      { title: 'Never running model output', challenge: 'Generated lessons and 3D scenes could easily become a route for arbitrary code.', approach: 'Models return data only. It is validated against schemas, then drawn by a fixed renderer and a controlled video pipeline.' },
      { title: 'Long jobs that can be interrupted', challenge: 'Video and scene generation outlive a request, and a restart can strand them.', approach: 'Jobs are persisted, recovered on start-up, retryable, and videos are verified before being marked complete.' },
      { title: 'Working without a key', challenge: 'A learning tool should not become useless when AI is unavailable.', approach: 'Manual tools and lexical search keep working, and AI features report the exact missing configuration.' },
    ],
    supply: '[In your words: the hardest part of building ORAYA, and what you would do differently]',
  },
  outcomes: {
    verified: [
      'The repository’s test report (15 November 2026) records 102 backend tests passing, with the frontend lint, type check and build passing.',
      'The same report records a narrated MP4 validated with video, audio and subtitle streams, and layout checks at six screen sizes.',
      'Live Gemini generation is stated there as not yet verified.',
    ],
    supply: ['[Add a live deployment link, if you publish one]', '[Add any hackathon, award or user feedback, if any]'],
  },
  learnings: '[What building ORAYA taught you]',
  shots: [
    shot('oraya-landing', 1280, 672, 'Landing', 'ORAYA landing page: “Learning should take you further”'),
    shot('oraya-tutor', 1280, 719, 'AI tutor', 'ORAYA lecture workspace with a video, transcript and AI tutor'),
    shot('oraya-spatial', 1280, 719, 'Spatial Studio', 'ORAYA Spatial Studio showing an interactive solar system'),
  ],
};
