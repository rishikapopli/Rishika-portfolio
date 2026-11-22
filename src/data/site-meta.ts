export const SITE_META = {
  name: 'Rishika Popli',
  edition: 'Vol. 01 · Issue 01',
  editionDate: 'November 2026',
  email: 'hello@rishikapopli.com',
  emailIsPlaceholder: true,
  social: {
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/',
  },
  socialIsPlaceholder: true,
};

export const PORTRAIT_CONFIG = {
  cover: '/images/portrait-800w.webp',
  coverSrcSet: '/images/portrait-400w.webp 400w, /images/portrait-800w.webp 800w, /images/portrait-1200w.webp 1200w',
  coverFallback: '/images/portrait-800w.png',
  coverFallbackSrcSet: '/images/portrait-400w.png 400w, /images/portrait-800w.png 800w, /images/portrait-1200w.png 1200w',
  letter: null as string | null,
  beyond: null as string | null,
  detail: null as string | null,
};

export const NAV_ITEMS = [
  { label: 'Rishika', target: '/', type: 'route' as const },
  { label: 'About', target: 'about', type: 'section' as const },
  { label: 'Projects', target: 'projects', type: 'section' as const },
  { label: 'Oddments', target: '/oddments', type: 'route' as const },
  { label: 'Beyond', target: 'beyond', type: 'section' as const },
  { label: 'Résumé', target: 'resume', type: 'section' as const },
  { label: 'Contact', target: 'contact', type: 'section' as const },
] as const;
