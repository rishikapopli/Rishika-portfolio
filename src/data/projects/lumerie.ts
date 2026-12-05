import { file, repo, shot, type Project } from './types';

export const lumerie: Project = {
  slug: 'lumerie',
  name: 'Lumerie',
  kind: 'Creative commerce',
  year: '2026',
  categories: ['Frontend'],
  projectType: 'Front-end storefront',
  tagline: 'Light your moments. Elevate your space.',
  summary: 'A candle shop experience with a soft, luxurious identity, from browsing and customising to a demonstration checkout.',
  blurb: 'A candle storefront where you can customise, build hampers and try the checkout.',
  tags: ['React', 'Framer Motion', 'dnd-kit'],
  tone: 'coral',
  status: 'Deployed. Payments are simulated; nothing is charged.',
  repos: [{ label: 'Lumerie', url: repo('Lumerie') }],
  live: 'https://lumerie.netlify.app',
  docs: [{ label: 'README', url: file('Lumerie', 'README.md') }],
  problem: {
    lead: 'An online shop can feel like a list. This one set out to feel like a place.',
    body: ['The aim in the repository is to turn online shopping into an immersive experience through refined interface design, responsive layouts and modern front-end work.'],
    who: '[Name who shops here, and whether Lumerie is a real or a concept brand]',
    gaps: '[Describe what ordinary storefronts get wrong for this product]',
  },
  why: 'To turn online shopping into a more immersive experience through refined interface design, responsive layouts and modern front-end work.',
  research: { known: ['The README lists candle customisation, hampers, filtering and checkout as future improvements; the code now includes customisation, hampers and checkout.'], supply: '[Describe your visual references and how the brand took shape]' },
  solution: {
    vision: 'A candle brand with its own atmosphere, where choosing and personalising is part of the pleasure.',
    how: [
      'Visitors browse the collection, open a quick view and keep a wishlist and cart.',
      'They can design a candle or assemble a hamper by dragging items into order.',
      'A mood picker suggests a candle, and a chat helper answers in the browser.',
      'Checkout ends on a simulated payment with success and failure screens.',
    ],
    distinct: [
      { title: 'Make your own', text: 'Size, wax colour, scent, packaging, ribbon and a label, priced as you choose.' },
      { title: 'Mood to scent', text: 'The suggestion comes from a hand-made map of moods to products, not from a model.' },
    ],
  },
  features: [
    { title: 'Shop', text: 'Collection, quick view, recommendations and limited editions.' },
    { title: 'Cart and wishlist', text: 'Shared across pages through React context.' },
    { title: 'Candle customiser', text: 'Live preview and price.' },
    { title: 'Hamper builder', text: 'Drag-and-drop ordering.' },
    { title: 'Checkout', text: 'Validation, simulated payment, success and failure.' },
  ],
  architecture: {
    intro: 'A single-page React storefront. Products and options are data files; cart, wishlist and drafts persist in the browser.',
    tiers: [
      { label: 'Pages', nodes: [{ name: 'Home', detail: 'Shop and story sections' }, { name: 'Customise and hamper' }, { name: 'Wishlist and checkout' }], via: 'React context' },
      { label: 'State and logic', nodes: [{ name: 'Cart context' }, { name: 'Wishlist context' }, { name: 'Pricing and validation' }], via: 'Reads and writes' },
      { label: 'Data', nodes: [{ name: 'Product and option files' }, { name: 'Browser localStorage', detail: 'Drafts, presets, recently viewed' }] },
    ],
    flows: [{ title: 'From idea to order', steps: ['Customise', 'Price from chosen options', 'Add to cart', 'Validate checkout details', 'Simulate payment', 'Show success or failure'] }],
  },
  stack: [
    { role: 'Frontend', items: 'React, Vite, React Router, CSS, Framer Motion' },
    { role: 'Interaction', items: 'dnd-kit, react-hot-toast' },
    { role: 'Backend', items: 'None' },
    { role: 'Data', items: 'Local data files and browser localStorage' },
    { role: 'Deployment', items: 'Netlify' },
  ],
  role: { summary: 'Lumerie is my own repository: every commit in it is mine.', points: [], supply: '[Describe the design decisions you made, and which tools or help you used]' },
  challenges: {
    items: [
      { title: 'Prices that stay right', challenge: 'Custom candles combine many options and quantities.', approach: 'Pricing lives in one module, which computes each line from unit price and quantity so it is not counted twice.' },
      { title: 'Not losing a design', challenge: 'A half-made candle disappears on reload.', approach: 'Drafts and presets are saved in the browser.' },
    ],
    supply: '[In your words: the hardest part of building Lumerie]',
  },
  outcomes: { verified: ['Deployed on Netlify; the address responded when checked in December 2026.'], supply: ['[Add any feedback or recognition, if any]'] },
  learnings: '[What building Lumerie taught you]',
  shots: [shot('lumerie-home', 1600, 1000, 'Home', 'Lumerie home page: “Hand-poured candles for cozy moments”')],
};
