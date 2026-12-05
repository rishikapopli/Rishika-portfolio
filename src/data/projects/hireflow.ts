import { file, repo, type Project } from './types';

export const hireflow: Project = {
  slug: 'hireflow',
  name: 'HireFlow',
  kind: 'AI · Hiring',
  year: '2026',
  categories: ['Artificial Intelligence', 'Full Stack'],
  projectType: 'Web application with a local AI backend',
  tagline: 'Smarter hiring. Better decisions. Faster onboarding.',
  summary: 'An AI-assisted HR platform with three workflows: answering candidate questions, screening a résumé against a job description, and booking interviews.',
  blurb: 'Candidate questions, résumé screening and interview booking, run on a local model.',
  tags: ['Next.js', 'FastAPI', 'LangGraph', 'Chroma'],
  tone: 'butter',
  status: 'Runs locally with Ollama, using mock company documents and a mock calendar.',
  repos: [{ label: 'HireFlow', url: repo('HireFlow') }],
  docs: [{ label: 'README and test walkthroughs', url: file('HireFlow', 'README.md') }],
  problem: {
    lead: 'Hiring repeats the same three tasks for every candidate.',
    body: ['Candidates ask about policies and benefits, recruiters compare résumés with job descriptions, and interviews have to be booked.'],
    who: 'Candidates and recruiters.',
    gaps: '[Describe what is slow or unreliable about how this is usually done, in your experience or research]',
  },
  why: 'To streamline hiring with three assisted workflows: candidate questions, résumé screening and interview scheduling.',
  research: { known: [], supply: '[Describe what you looked into before choosing these three workflows]' },
  solution: {
    vision: 'Put the three workflows in one interface, and ground the answers in the company’s own documents.',
    how: [
      'Company policies, job descriptions and résumés are PDFs, split into chunks and stored in a vector database.',
      'A candidate’s question retrieves policy passages, and the model is told to answer only from them.',
      'Screening retrieves one résumé and one job description and asks the model for a structured comparison.',
      'Scheduling reads open slots and records a booking in a calendar file.',
    ],
    distinct: [
      { title: 'Runs on a local model', text: 'Language and embedding models are served by Ollama.' },
      { title: 'Structured screening', text: 'The comparison comes back as defined fields, with the score held between 0 and 100.' },
    ],
  },
  features: [
    { title: 'Candidate FAQ', text: 'Natural-language questions about policies, benefits, leave, onboarding and culture.' },
    { title: 'Résumé screening', text: 'Match score, recommendation, matched and missing skills, strengths, gaps and next steps.' },
    { title: 'Interview scheduling', text: 'Available slots, booking and a confirmation, against a mock calendar.' },
    { title: 'History and dashboard', text: 'Views of past activity.' },
  ],
  architecture: {
    intro: 'A Next.js client calls a FastAPI backend. Documents are indexed into Chroma at start-up, and every answer is built from what retrieval returns.',
    tiers: [
      { label: 'Client', nodes: [{ name: 'Next.js app', detail: 'TypeScript, TanStack Query, Zustand' }], via: 'REST API' },
      { label: 'API', nodes: [{ name: 'FastAPI routes', detail: 'FAQ, résumés, screening, interviews, history, jobs' }], via: 'Service calls' },
      { label: 'AI layer', nodes: [{ name: 'LangChain tools', detail: 'Résumé match, slot lookup and booking' }, { name: 'LangGraph ReAct agent', detail: 'Defined over those tools; the current routes do not call it' }, { name: 'Retrievers', detail: 'Filtered by document type and ID' }], via: 'Retrieval and generation' },
      { label: 'Data and models', nodes: [{ name: 'Chroma', detail: 'Persisted vector store' }, { name: 'Ollama', detail: 'llama3.2, nomic-embed-text' }, { name: 'JSON and PDF files', detail: 'Registries, calendar, seed documents' }] },
    ],
    flows: [
      { title: 'Screening a résumé', steps: ['Pick candidate and role', 'Retrieve résumé chunks', 'Retrieve job description chunks', 'Prompt for a fixed JSON shape', 'Parse and clamp the score', 'Show the result'] },
      { title: 'Answering a question', steps: ['Question', 'Retrieve top policy chunks', 'Prompt: answer only from this context', 'Return the answer'] },
    ],
  },
  code: {
    file: 'backend/app/agent/agent.py',
    url: file('HireFlow', 'backend/app/agent/agent.py'),
    caption: 'A LangGraph agent is defined over two tools. The services call retrieval and the résumé tool directly.',
    text: `def get_agent(vectorstore=None):
    llm = get_llm()
    tools = [interview_slot_lookup_booking, resume_to_jd_match]
    agent = create_react_agent(llm, tools, state_modifier=SYSTEM_PROMPT)
    return agent`,
  },
  stack: [
    { role: 'Frontend', items: 'Next.js 15, React 19, TypeScript, TanStack Query, Zustand, Framer Motion, Radix UI' },
    { role: 'Backend', items: 'Python, FastAPI, Pydantic' },
    { role: 'Data', items: 'Chroma vector store, JSON registries and calendar, PDF documents' },
    { role: 'AI', items: 'LangChain, LangGraph, Ollama with llama3.2 and nomic-embed-text' },
    { role: 'Infrastructure', items: 'Dockerfiles and Docker Compose' },
    { role: 'Development', items: 'Seed script that generates the mock PDFs' },
  ],
  role: {
    summary: 'HireFlow is my own repository, published as a single initial commit.',
    points: [],
    supply: '[Describe which parts you designed and built yourself, and which tools or help you used]',
  },
  challenges: {
    items: [
      { title: 'Keeping answers inside the documents', challenge: 'A model will happily answer from general knowledge.', approach: 'Questions retrieve policy passages first, and the prompt restricts the answer to them, saying so when they do not cover it.' },
      { title: 'Getting structure from free text', challenge: 'Models often wrap or bend the JSON they were asked for.', approach: 'The reply is unwrapped, parsed, and the score converted and clamped; failures return an explicit error result.' },
      { title: 'Not mixing candidates', challenge: 'One vector store holds many résumés and job descriptions.', approach: 'Retrieval filters by document type and by candidate or job ID.' },
    ],
    supply: '[In your words: the hardest part of building HireFlow, and what you would do differently]',
  },
  outcomes: {
    verified: ['The README documents three walkthroughs, one for each workflow, and a Docker Compose setup for the whole system.'],
    supply: ['[Add a demo link or recording, if you have one]', '[Add any hackathon, award or recognition, if any]'],
  },
  learnings: '[What building HireFlow taught you]',
  shots: [],
};
