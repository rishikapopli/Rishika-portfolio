/*
 * BEYOND THE BUILD — all copy lives here.
 * Everything below is as given: events, years and results are as printed on the certificates,
 * prizes and roles are as told, and the exchange is the write-up of the programme itself.
 * Nothing is invented. Add to a list to add to the page; an empty string is simply left off.
 */

export type ChapterId = 'hackathons' | 'communities' | 'japan';
export type HackId = 'agentic' | 'cyber' | 'sandbox';

export const OPENING = {
  title: 'Beyond the Code',
  chapter: 'Chapter 05',
  line: 'Hackathons, communities and a summer in Tokyo.',
  hint: 'Open a chapter',
};

export const CHAPTERS: { id: ChapterId; n: string; title: string; kicker: string }[] = [
  { id: 'hackathons', n: '01', title: 'Hackathons & Milestones', kicker: 'Three events · 2026' },
  { id: 'communities', n: '02', title: 'Communities & Collaborations', kicker: 'Four communities' },
  { id: 'japan', n: '03', title: 'Places & Perspectives', kicker: 'Japan Summer Exchange · Tokyo' },
];

/* ── 01 · hackathons ─────────────────────────────────── */
export interface Hackathon {
  id: HackId; event: string; organiser: string; year: string; dates: string; team: string; outcome: string;
  /** each prize stays separate */
  prizes: string[];
  certificate: { src: string; alt: string };
  /** a photograph from the event, if there is one (the Agentic AI Hackathon has none yet) */
  photo?: { src: string; alt: string };
}
const certificate = (file: string, alt: string) => ({ src: `/images/certificates/${file}.webp`, alt });

export const HACKATHONS: Hackathon[] = [
  {
    id: 'agentic', event: 'Agentic AI Hackathon 2026', organiser: 'Ulster University, UK', year: 'November 2026', dates: '21–22 November 2026',
    team: 'Team Human-made, two members', outcome: 'Runner-Up',
    prizes: ['₹5,000 cash prize', '2 months of ChatGPT Plus'],
    certificate: certificate('agentic-ai-2026-runner-up', 'Runner-Up certificate, Agentic AI Hackathon 2026'),
  },
  {
    id: 'cyber', event: 'Cyber AI Hackathon 2026', organiser: 'University of Derby, UK', year: 'October 2026', dates: '10–11 October 2026',
    team: 'Team Human-made, four members', outcome: 'Innovation Award',
    prizes: ['₹3,000 cash prize'],
    certificate: certificate('cyber-ai-2026-innovation-award', 'Innovation Award certificate, Cyber AI Hackathon 2026'),
  },
  {
    id: 'sandbox', event: 'Sandbox 4.0', organiser: 'Chitkara Design School', year: 'April 2026', dates: '17–18 April 2026',
    team: '', outcome: 'Runner Up and Social Media Star award',
    prizes: ['₹15,000 runner-up prize', '₹2,000 social media prize'],
    certificate: certificate('sandbox-4-runner-up', 'Runner Up and Social Media Star certificate, Sandbox 4.0'),
    photo: { src: '/images/beyond/hackathon-sandbox.webp', alt: 'The Sandbox 4.0 prize-winning team holding the Social Media Star and 2nd winner cheques beneath the Chitkara University sign' },
  },
];

/* ── 02 · communities ────────────────────────────────── */
export interface Community {
  id: string; name: string; role: string; domain: string; contributions: string; activities: string; events: string;
  /** a few words on what I did, as told */
  short: string;
}
const community = (id: string, name: string, more: Partial<Community> = {}): Community => ({
  id, name, role: '', domain: '', contributions: '', activities: '', events: '', short: '', ...more,
});

export const COMMUNITIES: Community[] = [
  community('evolveai', 'EvolveAI', { role: 'Content Team Member', short: 'Content, research and hackathon-related activities', contributions: 'Content, research and hackathon-related activities.' }),
  /* from the DebSoc core team contributions report */
  community('debsoc', 'DebSoc', {
    role: 'Core Team, Public Relations', short: 'Promotions, event support and outreach', domain: 'The Debating Society, Chitkara University',
    contributions: 'Promotions and event support for Dastak, and calls and follow-ups for jerseys.',
    activities: 'Brainstorming and coordination with the core team, and encouraging members to take part in IIT Ropar MUN.',
    events: 'Dastak, the LOGOS workshop and Muntazaar 2.0 (sponsor search).',
  }),
  community('ieee', 'IEEE', { role: 'Content Coordinator', short: 'Content coordination' }),
  community('ios-club', 'iOS Club', { role: 'Tech and Content', short: 'Technology and content activities' }),
];

/* ── 03 · places ─────────────────────────────────────── */
export const EXCHANGE = {
  programme: 'Japan Summer Exchange Program',
  partners: 'Chitkara University × Toyo University, Tokyo',
  place: 'Tokyo, Japan',
  dates: 'June 15 – June 29, 2026',
  summary: 'An international academic and cultural exchange that brought together students from India and Japan through language, technology, cultural exploration, and collaborative learning.',
  overview: [
    'Sometimes, the most meaningful learning happens outside the classroom.',
    'As part of Chitkara University’s Summer Program 2026, I had the opportunity to participate in an international exchange at Toyo University, Tokyo. Over two weeks, I experienced a different academic environment, explored Japanese traditions, interacted with local students, and gained a closer understanding of the cultural nuances that shape everyday life in Japan.',
    'The experience was an opportunity to step outside familiar surroundings, approach learning from a global perspective, and understand how education can connect people across cultures.',
  ],
  experiences: [
    { title: 'Learning a New Language', text: 'Participated in Japanese language and culture classes covering introductory conversations, Katakana, everyday expressions, and practical communication. Interactive sessions helped turn language learning into an experience of real-world cultural understanding.' },
    { title: 'Cultural Immersion', text: 'Explored Japanese traditions through temple and shrine visits in Yanesen, traditional Awa-odori dance, origami, Japanese paper-making, and traditional tea and sweets preparation in Kawagoe.' },
    { title: 'Technology Meets Art', text: 'Visited teamLab, an immersive digital art experience that offered a fascinating perspective on the intersection of technology, creativity, interaction, and human perception.' },
    { title: 'Cross-Cultural Collaboration', text: 'Engaged with Toyo University students through interactive sessions, shared conversations, and cultural exchange activities. Also participated in an Indian dance session, introducing a part of my own cultural background to Japanese students.' },
    { title: 'Understanding Japan Beyond Tourism', text: 'Experienced everyday life in Tokyo, navigated its public transportation system, explored local neighbourhoods, and adapted to a new environment. These everyday experiences became some of the most valuable lessons in independence and adaptability.' },
  ],
  takeaways: [
    'Developed a broader global and cross-cultural perspective.',
    'Experienced a different approach to university learning and student interaction.',
    'Improved adaptability, independence, and communication in an unfamiliar environment.',
    'Explored the relationship between technology, art, culture, and human experiences.',
    'Built connections through shared learning and cultural exchange.',
  ],
  reflection: [
    'This exchange reminded me that learning is not confined to lectures, textbooks, or university campuses. It happens when we experience unfamiliar perspectives, engage with different communities, and challenge our own ways of thinking.',
    'Japan gave me more than memories of a new country. It gave me a new lens through which to look at learning, creativity, culture, and the world beyond my immediate environment.',
  ],
  closing: 'Two weeks in Japan. A perspective that stays much longer.',
  /** the journal's route, from the write-up */
  route: [
    { place: 'Yanesen', note: 'Temple and shrine visits' },
    { place: 'Kawagoe', note: 'Traditional tea and sweets preparation' },
    { place: 'teamLab', note: 'An immersive digital art experience' },
    { place: 'Toyo University', note: 'Interactive sessions with students, and an Indian dance session' },
  ],
  pull: 'Sometimes, the most meaningful learning happens outside the classroom.',
  /** captions say only what each photograph shows */
  photos: [
    { src: '/images/beyond/japan-1.webp', caption: 'A group photograph in front of a statue', alt: 'A large group of students standing together in front of a statue outside a university building' },
    { src: '/images/beyond/japan-2.webp', caption: 'Lunch around a long table', alt: 'Students sharing a meal around a long table, some making peace signs' },
    { src: '/images/beyond/japan-3.webp', caption: 'Smiles and peace signs', alt: 'Three students smiling and making peace signs in a busy food hall' },
  ],
};

