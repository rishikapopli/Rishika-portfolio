/**
 * Where the reader was on the homepage when they opened a case study, so that coming back
 * lands them there. Kept for this visit only: a reload starts fresh.
 */
export const homeReturn: { y: number | null; slug: string; filter: string } = { y: null, slug: '', filter: 'All' };
