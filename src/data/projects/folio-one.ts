import { file, repo, shot, type Project } from './types';

export const folioOne: Project = {
  slug: 'folio-one',
  name: 'Folio One',
  kind: 'Creative development',
  year: '2026',
  categories: ['Frontend'],
  projectType: 'Personal portfolio website',
  tagline: 'The portfolio before this one.',
  summary: 'My first portfolio: a minimal blush and lavender site with a drawn petal animation and project case studies that expand in place.',
  blurb: 'My first portfolio: petals on canvas and project stories that open in place.',
  tags: ['React', 'Tailwind CSS', 'Canvas'],
  tone: 'navy',
  status: 'Deployed, and since succeeded by this publication. The contact form only simulates sending.',
  repos: [{ label: 'rishikapopli-portfolio', url: repo('rishikapopli-portfolio') }],
  live: 'https://rishikapopli.netlify.app',
  docs: [{ label: 'README', url: file('rishikapopli-portfolio', 'README.md') }],
  problem: {
    lead: 'A first place of one’s own on the web.',
    body: ['[Say why you built your first portfolio, and what you wanted it to do]'],
    who: 'Visitors who want to know who I am and what I have made.',
    gaps: '[What a template or a profile page could not say]',
  },
  why: '[Say why you built your first portfolio]',
  research: { known: [], supply: '[Describe the references and ideas behind the first version]' },
  solution: {
    vision: 'A premium minimal portfolio with a soft pastel identity.',
    how: ['One page of sections: introduction, about, skills, projects, certifications and contact.', 'The navigation follows the section in view, and content fades up as it arrives.'],
    distinct: [{ title: 'Petals on canvas', text: 'A floating petal animation drawn frame by frame, with a custom cursor.' }],
  },
  features: [
    { title: 'Skills', text: 'A filterable grid with animated bars.' },
    { title: 'Project stories', text: 'Cards that expand into problem, approach and impact.' },
    { title: 'Certifications', text: 'Cards with a hover reveal.' },
    { title: 'Contact', text: 'A form with loading and success states (simulated) and an email link.' },
  ],
  architecture: {
    intro: 'A static single-page React site, composed of one component per section.',
    tiers: [
      { label: 'Page', nodes: [{ name: 'Navigation' }, { name: 'Sections', detail: 'Hero, about, skills, projects, certifications, contact' }, { name: 'Footer' }], via: 'Hooks and animation' },
      { label: 'Behaviour', nodes: [{ name: 'IntersectionObserver hook' }, { name: 'Framer Motion' }, { name: 'Canvas petal loop' }] },
    ],
    flows: [],
  },
  stack: [
    { role: 'Frontend', items: 'React 18, Vite 5, Tailwind CSS 3, Framer Motion, Lucide, Canvas API' },
    { role: 'Backend', items: 'None' },
    { role: 'Deployment', items: 'Netlify' },
  ],
  role: { summary: 'My own repository: every commit in it is mine.', points: [], supply: '[Describe which tools or help you used]' },
  challenges: {
    items: [{ title: 'Motion without clutter', challenge: 'A decorative canvas has to run behind real content.', approach: 'Petals are drawn on one canvas driven by animation frames, behind the page.' }],
    supply: '[In your words: what you learned from the first version]',
  },
  outcomes: { verified: ['Deployed on Netlify; the address responded when checked in December 2026.'], supply: ['[Add anything this site led to, if you wish]'] },
  learnings: '[What the first version taught you]',
  shots: [shot('folio-one-home', 1600, 1000, 'Home', 'My earlier portfolio’s home page')],
};
