/*
 * Finds the résumé in src/assets/resume/ when the site is built. Nothing is requested at
 * run time, so a missing file never produces a broken link or a console error.
 */
const pdfs = import.meta.glob('../../assets/resume/*.pdf', { eager: true, query: '?url&no-inline', import: 'default' }) as Record<string, string>;

const key = Object.keys(pdfs).sort()[0];
export const RESUME_PDF: string | null = key ? pdfs[key] : null;
