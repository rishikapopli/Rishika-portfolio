/*
 * ABOUT — page 02. All copy lives here.
 * [Square brackets] are placeholders: replace them, or delete the line.
 * Nothing is invented: personal facts, achievements and dates are yours to add.
 */
export const ABOUT = {
  label: 'From the editor · Page 02',
  title: 'About Rishika',
  subtitle: 'A student, builder and curious mind.',

  photo: {
    src: '/images/portrait-800w.webp',
    srcSet: '/images/portrait-400w.webp 400w, /images/portrait-800w.webp 800w, /images/portrait-1200w.webp 1200w',
    alt: 'Portrait of Rishika Popli',
    caption: 'FIG. 02 — RISHIKA',
    reveal: '[Add where and when this was taken]',
  },

  personality: {
    lead: 'Rishika is someone who…',
    words: [
      { k: 'Builds.', d: 'Turns an idea into something that works, then keeps refining it until it also feels right.' },
      { k: 'Learns.', d: 'Goes underneath the surface first. One idea properly understood beats ten half-known ones.' },
      { k: 'Explores.', d: 'Follows curiosity across AI, design, music and places, and looks for what connects them.' },
      { k: 'Experiments.', d: 'Makes a small, slightly wrong version first, and learns from whatever breaks.' },
    ],
  },

  /** Words in the intro that reveal a small note on hover or focus. Use {word} markers in `intro`. */
  intro: 'I’m studying Computer Science at Chitkara University, with a focus on {ai}. Most of my time goes into turning ideas into {products}, exploring technologies I don’t understand yet, and finding ways to make them feel considered and human. I like knowing how {systems} work, and I learn best through small, quick {experiments}.',
  inline: {
    ai: { text: 'AI', note: 'ORAYA and JurisAI, two AI projects, live on my Projects page.' },
    products: { text: 'products', note: '[Add a note about a product you built or admire]' },
    systems: { text: 'systems', note: '[Add a note about what you like about how systems work]' },
    experiments: { text: 'experiments', note: '[Add a note about an experiment you enjoyed]' },
  } as Record<string, { text: string; note: string }>,

  columns: [
    {
      n: '01', h: 'The builder',
      text: [
        'Computer science is where my curiosity has the most room to move. I like the moment a vague problem turns into pieces I can see, and then into something that works.',
        'AI interests me most right now: partly for what it can do, partly for how it explains itself. I’m drawn to building products because they have to survive contact with real people.',
      ],
    },
    {
      n: '02', h: 'Beyond the screen',
      text: [
        'Away from the keyboard I’m interested in photography, travel, music, reading and design. [Add a sentence about what you photograph, or somewhere you’ve travelled.]',
        'None of it feels separate from the rest. The things I notice outside technology are usually the things that end up in what I build.',
      ],
    },
  ],

  /** Three numbered notes under the introduction. Click to open. */
  notes: [
    { n: '01', h: 'A small habit', text: '[Add a short personal detail]' },
    { n: '02', h: 'A firm opinion', text: '[Add a short personal detail]' },
    { n: '03', h: 'A recent obsession', text: '[Add a short personal detail]' },
  ],

  quote: {
    text: 'Clarity is a form of care: in code architecture, in how an AI system explains itself, and in the whitespace around a headline.',
    by: 'A working principle',
  },

  strip: [
    { k: 'Discipline', v: 'Computer Science Engineering (Artificial Intelligence), Chitkara University' },
    { k: 'Interests', v: 'Music, photography, travel, reading, design' },
    { k: 'Always curious about', v: 'How systems work, and how they feel to use' },
    { k: 'Currently exploring', v: '[Add what you’re exploring]' },
  ],
};
