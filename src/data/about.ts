/*
 * ABOUT — chapter 03, an introduction to the person. All of its copy lives here.
 * The heading, paragraphs, caption and note are your own words.
 * Projects, achievements and skills belong to their own sections, not this one.
 */
export const ABOUT = {
  kicker: 'Chapter 03 · About',
  folio: 'Page 03',
  /** shown over the cover as the page turns into About */
  bridge: { label: 'Chapter 03 · About', line: 'The person behind the pixels.' },
  /** what the hand-lettered heading says, for anyone who cannot see it */
  heading: 'Hey, it’s Rishika!',
  aside: 'the person behind the pixels',

  /** the introduction: its small title, then two passages */
  about: 'A little about me',
  passages: [
    [
      'I’m Rishika Popli, an AIFT student at Chitkara University, interested in artificial intelligence, technology, business and the ideas shaping our world.',
      'I enjoy understanding how things work, experimenting with unfamiliar technologies and exploring how an idea can turn into something tangible. I’m particularly interested in the intersection of technology and business — how products are conceived, how businesses grow, and how seemingly small ideas can create meaningful impact.',
    ],
    [
      'Outside technology, I’m curious about world affairs, psychology, human behaviour and the many ways people see the world. I love learning about different cultures, discovering unfamiliar places and understanding perspectives shaped by experiences different from my own.',
      'I’m still discovering where my interests will take me. I enjoy exploring different fields, asking questions, understanding new perspectives and staying open to experiences that challenge the way I think.',
    ],
  ],

  /** the round seal, after the stamp you sent */
  seal: 'Rishika Popli · Computer Science · Building Things · ',

  /** the handwritten caption under the portrait, and the note it tucks away or pulls out */
  caption: { words: 'Rishika Popli', hint: 'tap for a note' },
  /** the note says "coming soon" for now; the lines below are kept for when it is ready */
  note: {
    soon: true,
    title: 'A little more about me…',
    lines: ['Always curious about what’s next.', 'Usually building something.', 'Never short of ideas to experiment with.'],
  },
  /** the paper cut-outs round the portrait */
  cutouts: { before: 'It’s', me: 'ME' },

  /* your own addresses: LinkedIn as listed on your GitHub profile, and the email your earlier portfolio publishes */
  contacts: [
    { id: 'linkedin', name: 'LinkedIn', handle: 'in/rishikapopli', url: 'https://www.linkedin.com/in/rishikapopli' },
    { id: 'email', name: 'Email', handle: 'rishikapopli07@gmail.com', url: 'mailto:rishikapopli07@gmail.com' },
  ],

  photo: {
    src: '/images/about-portrait-800w.webp',
    srcSet: '/images/about-portrait-400w.webp 400w, /images/about-portrait-800w.webp 800w, /images/about-portrait-960w.webp 960w',
    alt: 'Rishika Popli in a striped top, glasses on, smiling at a night-time lookout over the lights of a valley',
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
