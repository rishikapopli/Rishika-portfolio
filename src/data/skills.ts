import { PROJECTS } from './projects';

/*
 * The four folders on the desk. The tools in each are the owner's own list. Beside a tool,
 * "Used in" names the projects whose stacks (src/data/projects, which follow the repositories at
 * github.com/rishikapopli) actually include it, worked out here rather than typed; a tool no
 * project's stack names simply has none. The one-line notes describe what the tool is for.
 */

interface ToolSpec {
  name: string;
  /** what the tool is for, in a line */
  note: string;
  /** how it is written in a project's stack, when that differs from its name */
  match?: RegExp;
}
interface FolderSpec {
  id: string;
  title: string;
  /** a line of its own, written on the sheet */
  line: string;
  tone: 'lavender' | 'sage' | 'butter' | 'rose';
  tools: ToolSpec[];
}

const FOLDERS: FolderSpec[] = [
  {
    id: 'ai', title: 'AI & Intelligence', line: 'Models, retrieval and agents', tone: 'lavender',
    tools: [
      { name: 'Python', match: /python/i, note: 'The language behind my AI work: APIs, retrieval and document pipelines.' },
      { name: 'Google Gemini', match: /gemini/i, note: 'Language-model calls for things like pulling a timetable out of a document.' },
      { name: 'Ollama', note: 'Running language models locally, so a project can work without a cloud key.' },
      { name: 'Machine Learning', note: 'The foundations under the tools: learning from data, and judging the result honestly.' },
      { name: 'LangChain', note: 'Connecting models to documents, memory and tools.' },
      { name: 'LangGraph', note: 'Shaping multi-step, agent-style workflows as a graph.' },
      { name: 'OpenAI', note: 'An optional hosted model behind a local-first setup.' },
    ],
  },
  {
    id: 'development', title: 'Development', line: 'Building what people use', tone: 'sage',
    tools: [
      { name: 'React', note: 'Component-driven interfaces; the base of most of my front ends.' },
      { name: 'JavaScript', match: /javascript/i, note: 'The language of the browser, from small scripts to whole apps.' },
      { name: 'HTML', note: 'The structure under every page.' },
      { name: 'CSS', note: 'Layout, type and motion, written by hand where it matters.' },
      { name: 'FastAPI', note: 'Python APIs with typed requests and documentation that writes itself.' },
      { name: 'Java', match: /\bjava\b/i, note: 'Object-oriented programming and the data structures behind it.' },
      { name: 'TypeScript', note: 'JavaScript with types, so mistakes show up before the browser does.' },
      { name: 'Next.js', note: 'React with routing and server rendering built in.' },
      { name: 'Tailwind CSS', note: 'Utility classes for building a layout quickly and consistently.' },
      { name: 'Vite', note: 'The fast build tool and dev server under most of my front ends.' },
      { name: 'Docker', note: 'Packaging a project and its services so it runs the same anywhere.' },
      { name: 'pytest', note: 'Testing Python code so changes do not break what already works.' },
      { name: 'ESLint', note: 'Catching problems in JavaScript and TypeScript while I write.' },
      { name: 'Vercel', note: 'Hosting for front ends, deployed from a repository.' },
      { name: 'Netlify', note: 'Static hosting for the smaller front-end builds.' },
    ],
  },
  {
    id: 'data', title: 'Data & Engineering', line: 'Where information lives', tone: 'butter',
    tools: [
      { name: 'SQL', note: 'Asking precise questions of relational data.' },
      { name: 'NumPy', note: 'Fast numerical arrays, the floor of scientific Python.' },
      { name: 'Pandas', note: 'Cleaning, reshaping and exploring tabular data.' },
      { name: 'SQLite', note: 'A small, file-based database for local-first builds.' },
      { name: 'DBMS', note: 'How databases are designed: schemas, keys and transactions.' },
      { name: 'SQLAlchemy', note: 'Talking to a database from Python without hand-writing every query.' },
      { name: 'PostgreSQL', note: 'A full relational database, used as the optional step up from SQLite.' },
      { name: 'Chroma', note: 'A vector store for finding documents by meaning.' },
      { name: 'Pydantic', note: 'Checking the shape of data as it enters and leaves an API.' },
    ],
  },
  {
    id: 'creative', title: 'Creative Technology', line: 'How software should feel', tone: 'rose',
    tools: [
      { name: 'Figma', note: 'Sketching interfaces and flows before they are built.' },
      { name: 'UI/UX', match: /\bui\/ux\b/i, note: 'Hierarchy, flow and small details: the feel of a screen.' },
      { name: 'Three.js', match: /three\.js/i, note: 'Three-dimensional scenes in the browser.' },
      { name: 'Framer Motion', note: 'Animation that follows the interaction, not the other way round.' },
      { name: 'Chart.js', match: /chart\.js/i, note: 'Turning numbers into charts that read at a glance.' },
      { name: 'Canvas API', note: 'Drawing directly in the browser, such as falling petals behind a page.' },
      { name: 'Recharts', note: 'Composable React charts for dashboards.' },
      { name: 'MapLibre GL', note: 'Interactive maps in the browser.' },
      { name: 'dnd-kit', note: 'Drag and drop that feels natural and works with the keyboard.' },
      { name: 'Radix UI', note: 'Accessible interface parts to style as my own.' },
    ],
  },
];

export interface Tool { name: string; note: string; /** the projects whose stacks include it */ seenIn: { name: string; slug: string }[] }
export interface Folder { id: string; title: string; line: string; tone: FolderSpec['tone']; tools: Tool[] }

const escape = (v: string) => v.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
const seenIn = (t: ToolSpec) => {
  const re = t.match ?? new RegExp(`(^|[^a-z0-9])${escape(t.name)}([^a-z0-9]|$)`, 'i');
  return PROJECTS.filter((p) => p.stack.some((row) => re.test(row.items))).map((p) => ({ name: p.name, slug: p.slug }));
};

export const SKILL_FOLDERS: Folder[] = FOLDERS.map((f) => ({
  id: f.id, title: f.title, line: f.line, tone: f.tone,
  tools: f.tools.map((t) => ({ name: t.name, note: t.note, seenIn: seenIn(t) })),
}));

/** the projects whose stacks include at least one tool on the desk, in the order of the Projects chapter */
export const SKILL_PROJECTS = PROJECTS
  .filter((p) => SKILL_FOLDERS.some((f) => f.tools.some((t) => t.seenIn.some((x) => x.slug === p.slug))))
  .map((p) => ({ name: p.name, slug: p.slug }));

export const SKILLS_COPY = {
  label: 'Chapter 04 · Skills',
  folio: 'Page 04',
  title: ['The tools', 'I reach for.'],
  lede: 'Four folders from my desk. Open one to see what is inside, and what each tool is for.',
  hint: 'Choose a folder',
  pick: { label: 'Start from a project', all: 'All tools', none: 'Pick one and the tools it used light up inside each folder.' },
  exploring: { label: 'Currently exploring', items: ['Generative AI & Fine-Tuning', 'Agentic AI & Autonomous Systems', 'Creative Technology & Interactive Interfaces'] },
};
