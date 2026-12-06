/*
 * CONTACT · "The Correspondence Desk" — addresses, links, form wiring and copy.
 * An empty string means "not supplied yet": the page says so and nothing pretends to work.
 */

/** Your public email address, e.g. 'you@example.com'. Switches on the letter, copy and email actions. */
export const CONTACT_EMAIL = 'rishikapopli07@gmail.com';

/**
 * Where the form posts to. Leave empty to hand the note to the visitor's own email app.
 * To connect a form service or your own server, put its URL here (for example a Formspree
 * endpoint). It receives JSON { name, email, subject, message } by POST and must answer with a
 * 2xx status only when the message has really been accepted.
 */
export const FORM_ENDPOINT = '';

export type SocialId = 'linkedin' | 'github' | 'instagram';
export interface Social { id: SocialId; name: string; url: string; handle: string }
/** Paste the full profile address into `url`; `handle` is the name shown beside it. */
export const SOCIALS: Social[] = [
  { id: 'linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/in/rishikapopli', handle: 'in/rishikapopli' },
  { id: 'github', name: 'GitHub', url: 'https://github.com/rishikapopli', handle: 'rishikapopli' },
  { id: 'instagram', name: 'Instagram', url: '', handle: '' },
];

export const CONTACT_COPY = {
  label: 'The correspondence desk · 001',
  title: 'Let’s make something',
  titleItalic: 'interesting.',
  lede: 'Have an idea, an opportunity, a project or simply something interesting to talk about? My inbox is open.',
  annotation: 'Good conversations usually start somewhere.',
  availability: 'Currently open to interesting conversations.',
  elsewhere: 'Elsewhere on the internet',
  formTitle: 'Write a little note',
  formIntro: 'A few lines are plenty. Tell me who you are and what is on your mind.',
  send: 'Send a little note',
};
