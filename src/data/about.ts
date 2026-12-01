/*
 * ABOUT — page 03. All of its copy lives here.
 * The introduction, the greeting, the one-line notes, the postcard and the back of the study
 * card are drafted wording: change them to sound the way you would say them. Facts about experiences or achievements are yours to add.
 */
export const ABOUT = {
  /** the hand-off at the foot of Projects, leading into this page */
  label: 'From the editor · Page 03',
  subtitle: 'A student, builder and curious mind.',

  kicker: 'Chapter 03 · About',
  folio: 'Page 03',

  /** three parts; the last word is set in italic and marked in butter */
  heading: { first: ['The', 'person', 'behind'], second: ['the'], marked: 'pixels.' },

  /** keep it short and in your own voice */
  intro:
    'I’m Rishika, and I study computer science with a focus on AI. I’m drawn to how people make up their minds: across a negotiating table, in a good debate, or in the second it takes to figure out an unfamiliar screen.',

  /** handwritten notes */
  notes: {
    photo: 'hello, that’s me',
    signature: 'Rishika',
    interests: 'little things I keep coming back to',
  },

  /*
   * The little things. Each opens into a note: `topics` are your interests as you listed
   * them; `line` is a one-sentence caption you can rewrite ('' hides it).
   */
  interests: [
    { id: 'tech', title: 'New technology', topics: ['Artificial intelligence', 'Emerging technologies', 'Technological innovation'], line: 'The moment an idea leaves the lab and starts to change ordinary days.' },
    { id: 'world', title: 'World affairs', topics: ['International relations', 'Geopolitics', 'Diplomacy and global affairs'], line: 'How countries talk, bargain, and sometimes fail to.' },
    { id: 'ideas', title: 'Big questions', topics: ['Critical thinking', 'Intellectual discourse', 'Philosophical debates'], line: 'A good argument leaves both sides thinking.' },
    { id: 'ventures', title: 'New ventures', topics: ['Entrepreneurship', 'Product innovation', 'Strategic thinking'], line: 'From a hunch to something people would choose to use.' },
    { id: 'design', title: 'Design & people', topics: ['Human–computer interaction', 'Design thinking', 'Creative expression'], line: 'Technology is only as good as it feels to use.' },
    { id: 'culture', title: 'Other places', topics: ['Cultural exploration', 'Literature and travel', 'Understanding diverse perspectives'], line: 'Other streets, other pages, other ways of seeing.' },
  ],

  /** the postcard behind the portrait: a note to whoever is reading, with a way to answer */
  postcard: {
    label: 'Post card',
    teaser: 'a note for you',
    stamp: 'RP',
    greeting: 'Hello, you.',
    message: 'If one of these little things is yours too, or you disagree with me about one, I’d like to hear it.',
    signature: 'Rishika',
    to: 'Whoever is reading',
    from: 'Page 03',
    reply: 'Write back',
  },

  /** the two-sided study card: the front is your degree, the back what you follow on your own */
  education: {
    on: 'On the syllabus',
    off: 'Off the syllabus',
    turn: 'Turn it over',
    turnBack: 'Turn it back',
    university: 'Chitkara University',
    degree: 'B.Tech Computer Science and Engineering in Artificial Intelligence and Future Technologies (AI & FT)',
    unofficial: ['How a hunch becomes a venture', 'Which questions deserve an argument', 'How other places see the same thing'],
  },

  photo: {
    src: '/images/portrait-800w.webp',
    srcSet: '/images/portrait-400w.webp 400w, /images/portrait-800w.webp 800w, /images/portrait-1200w.webp 1200w',
    alt: 'Portrait of Rishika Popli',
  },

  /** the sentences behind the cover's pinned notes */
  personality: {
    words: [
      { k: 'Builds.', d: 'Turns an idea into something that works, then keeps refining it until it also feels right.' },
      { k: 'Learns.', d: 'Goes underneath the surface first. One idea properly understood beats ten half-known ones.' },
      { k: 'Explores.', d: 'Follows curiosity across AI, design, music and places, and looks for what connects them.' },
      { k: 'Experiments.', d: 'Makes a small, slightly wrong version first, and learns from whatever breaks.' },
    ],
  },

  /** the note behind the cover's pressed lavender */
  inline: {
    ai: { note: 'ORAYA and JurisAI, two AI projects, live on my Projects page.' },
  },
};
