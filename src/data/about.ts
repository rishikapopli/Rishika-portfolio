/*
 * ABOUT — chapter 03, one scrapbook spread. All of its copy lives here.
 * The heading and paragraphs are your own words; the portrait caption and cut-outs are
 * drafted, so change them to sound the way you would say them.
 */
export const ABOUT = {
  /** the hand-off at the foot of Projects, leading into this page */
  label: 'From the editor · Page 03',
  subtitle: 'A student, builder and curious mind.',

  /** what the hand-lettered heading says, for anyone who cannot see it */
  heading: 'Hey, me!',

  /** paragraphs; each mark must appear word for word in one of them */
  paragraphs: [
    [
      'Hi, I’m Rishika Popli — a Computer Science student at UPES, exploring the world of artificial intelligence, technology and product building.',
      'I love experimenting with ideas, participating in hackathons and creating products that solve interesting problems. I’m especially interested in the intersection of AI, creativity and thoughtful product experiences.',
    ],
    ['I enjoy learning by building, exploring unfamiliar technologies and constantly challenging myself to think beyond the obvious.'],
  ],
  marks: [
    { words: 'UPES', pen: 'ring' },
    { words: 'product building', pen: 'line' },
    { words: 'hackathons', pen: 'ring' },
    { words: 'learning by building', pen: 'line' },
  ],

  /** handwritten under the portrait */
  caption: ['Rishika Popli', 'curious builder'],
  /** the paper cut-outs round it */
  cutouts: { before: 'It’s', me: 'ME' },

  /* your own addresses: LinkedIn as listed on your GitHub profile, and the email your earlier portfolio publishes */
  contacts: [
    { id: 'linkedin', name: 'LinkedIn', handle: 'linkedin.com/in/rishikapopli', url: 'https://www.linkedin.com/in/rishikapopli' },
    { id: 'email', name: 'Email', handle: 'rishikapopli07@gmail.com', url: 'mailto:rishikapopli07@gmail.com' },
  ],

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
