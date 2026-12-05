import { file, repo, shot, type Project } from './types';

export const jurisai: Project = {
  slug: 'jurisai',
  name: 'JurisAI',
  kind: 'AI · Legal technology',
  year: '2026',
  categories: ['Artificial Intelligence', 'Full Stack'],
  projectType: 'Local-first web application',
  tagline: 'Understand your legal documents. Trust the evidence behind every answer.',
  summary: 'A legal document intelligence platform in which every upload passes a security gate before any AI reads it, and answers cite the clauses they come from.',
  blurb: 'Documents pass a security gate before AI reads them, and answers cite their clauses.',
  tags: ['FastAPI', 'Python', 'Ollama', 'SQLite'],
  tone: 'mint',
  status: 'A prototype for research and demonstration: not production-hardened, not security-audited, and not legal advice.',
  repos: [{ label: 'JurisAI', url: repo('JurisAI') }],
  docs: [{ label: 'README', url: file('JurisAI', 'README.md') }, { label: 'End-to-end tests', url: file('JurisAI', 'backend/tests/test_e2e_flows.py') }],
  problem: {
    lead: 'Contracts contradict each other, and most tools answer without showing why.',
    body: [
      'A single contract can hold dozens of interdependent clauses, and notice periods, confidentiality terms and covenants often conflict across related documents.',
      'Legal language is also hard to read for anyone who is not a lawyer.',
    ],
    who: 'Legal researchers, analysts and professionals who need to understand, compare and audit complex documents.',
    gaps: 'Feeding unscreened documents to AI exposes users to prompt injection and data leaks, and answers often arrive without traceable evidence.',
  },
  why: 'To make legal documents understandable without sending sensitive content to outside cloud services, with evidence behind every answer.',
  research: { known: [], supply: '[Describe how you researched the legal and security problem, and the options you considered]' },
  solution: {
    vision: 'Screen first, ground every answer in evidence, and keep the documents on your own machine.',
    how: [
      'Each upload is quarantined and scanned before any AI component reads it.',
      'Verified documents are analysed for clauses, obligations, dates and issues.',
      'Clauses are compared across documents and linked to law for a chosen jurisdiction.',
      'Questions are answered with citations back to specific clauses, and each action is logged.',
    ],
    distinct: [
      { title: 'A gate before the model', text: 'Threats and injection attempts are blocked; sensitive identifiers hold a document for a person to decide.' },
      { title: 'On-device by default', text: 'AI runs through Ollama, with a deterministic fallback. No cloud key is needed for the core features.' },
      { title: 'A record that can be checked', text: 'Audit events are chained by hash, so a break in the chain can be found.' },
    ],
  },
  features: [
    { title: 'Security gateway', text: 'Integrity, embedded-threat, prompt-injection and sensitive-data checks, ending in blocked, review or verified.' },
    { title: 'Analysis', text: 'Rule-based extraction of clauses, dates, obligations, definitions and governing law from PDF, DOCX and TXT.' },
    { title: 'Contradiction detection', text: 'Compares documents and records severity, quoted evidence from both sides and an explanation. Detection is keyword-based.' },
    { title: 'Legal context', text: 'Clauses mapped to statutes and case law for the UK, India and the United States.' },
    { title: 'Grounded research', text: 'Answers with clause-level citations and a grounding level.' },
    { title: 'Reports and review', text: 'Shareable reports and a review workflow for findings.' },
    { title: 'Translation and voice', text: 'Hindi and Spanish translation, and the browser’s own speech features.' },
    { title: 'Accounts', text: 'Argon2 password hashing, HttpOnly session cookies, CSRF protection and session management.' },
  ],
  architecture: {
    intro: 'FastAPI serves both the API and a build-free JavaScript client. Documents move between quarantine and verified storage, and only verified ones reach analysis.',
    tiers: [
      { label: 'Client', nodes: [{ name: 'Single-page app', detail: 'Vanilla JavaScript, HTML, CSS' }], via: 'HTTP with session cookie and CSRF token' },
      { label: 'API', nodes: [{ name: 'FastAPI routers', detail: 'Documents, security, analysis, compare, legal, research, reviews, reports, audit' }], via: 'Service calls' },
      { label: 'Services', nodes: [{ name: 'Security scanner' }, { name: 'Parser', detail: 'pypdf, pdfplumber, python-docx' }, { name: 'Analysis and contradiction engine' }, { name: 'Research', detail: 'Similarity search over clause embeddings' }, { name: 'Audit', detail: 'SHA-256 chain' }], via: 'Reads, writes and model calls' },
      { label: 'Data and models', nodes: [{ name: 'SQLite', detail: 'PostgreSQL with pgvector optional' }, { name: 'Quarantine and verified storage' }, { name: 'Ollama', detail: 'OpenAI optional; heuristic fallback' }] },
    ],
    flows: [
      { title: 'The life of an upload', steps: ['Upload', 'Check type and content', 'Quarantine', 'Threat screening', 'Prompt-injection screening', 'Sensitive-data scan', 'Verified storage', 'Analysis and embeddings'], note: 'A threat or injection match blocks the file. Sensitive data sends it to a person, who can redact, release, hold or escalate.' },
    ],
  },
  code: {
    file: 'backend/app/services/audit_service.py',
    url: file('JurisAI', 'backend/app/services/audit_service.py'),
    caption: 'Each audit event is hashed together with the hash before it.',
    text: `prev_hash = cls.get_last_hash(db, org_id)
payload = f"{prev_hash}|{org_id}|{action}|{title}|{object_label}|{datetime.datetime.utcnow().isoformat()}"
event_hash = hashlib.sha256(payload.encode("utf-8")).hexdigest()`,
  },
  stack: [
    { role: 'Frontend', items: 'Vanilla JavaScript, HTML, CSS' },
    { role: 'Backend', items: 'Python 3.12, FastAPI, Uvicorn, Pydantic' },
    { role: 'Database', items: 'SQLAlchemy with SQLite; PostgreSQL and pgvector optional' },
    { role: 'AI', items: 'Ollama, optional OpenAI, heuristic fallback, local hash-based embeddings without Ollama' },
    { role: 'Documents and security', items: 'pypdf, pdfplumber, python-docx, Argon2, CSRF protection' },
    { role: 'Infrastructure', items: 'Docker; optional Redis, Mailpit and MinIO through Docker Compose' },
    { role: 'Development', items: 'pytest' },
  ],
  role: {
    summary: 'JurisAI is my own repository: every commit in it is mine.',
    points: ['The licence names me as copyright holder (MIT).'],
    supply: '[Describe which parts you designed and built yourself, and which tools or help you used]',
  },
  challenges: {
    items: [
      { title: 'Documents that try to instruct the model', challenge: 'Text inside an upload can attempt to override the system’s instructions.', approach: 'Pattern-based screening runs on extracted text before analysis, and matches are blocked. The project notes this lowers risk without guaranteeing against it.' },
      { title: 'Useful without a model', challenge: 'A local model may not be running.', approach: 'A deterministic heuristic engine and hash-based embeddings take over, with reduced quality stated plainly.' },
      { title: 'Making history tamper-evident', challenge: 'A legal workflow needs a record that cannot be quietly rewritten.', approach: 'Each event stores the previous hash; verification walks the chain and reports the first broken link.' },
    ],
    supply: '[In your words: the hardest part of building JurisAI, and what you would do differently]',
  },
  outcomes: {
    verified: [
      'The repository includes an end-to-end test suite covering authentication, the security gate, analysis, comparison, legal context, research, reports and audit verification.',
      'Its documentation lists what is not finished: multi-factor login, rate limiting, background processing and semantic contradiction detection.',
    ],
    supply: ['[Add a test result or demo link, if you have one]', '[Add any hackathon, award or recognition, if any]'],
  },
  learnings: '[What building JurisAI taught you]',
  shots: [
    shot('juris-landing', 1600, 912, 'Landing', 'JurisAI landing page: “Secure. Understand. Verify.”'),
    shot('juris-dashboard', 1600, 910, 'Dashboard', 'JurisAI home dashboard listing documents and their security status'),
    shot('juris-research', 1600, 907, 'Research', 'JurisAI research view answering a question with numbered citations'),
  ],
};
