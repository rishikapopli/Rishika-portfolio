/*
 * RESUME · "The Edition" — one document, and the few words around it.
 *
 * THE PDF
 * Put your résumé in  src/assets/resume/  (any name ending .pdf). It is picked up automatically:
 * its pages are drawn in the section, and "Open resume" and "Download PDF" switch on.
 * See the README in that folder.
 */

export const RESUME = {
  identifier: 'Personal archive / Vol. 01',
  edition: 'The document edition',
  /** the heading, one printed line each */
  title: ['The', 'Edition.'],
  line: 'A little more about the work behind the work.',
  owner: 'Rishika Popli',
  /** the name the file is saved under when someone downloads it */
  downloadName: 'Rishika_Popli_Resume.pdf',
  /** the real date this PDF was last updated, e.g. '12 December 2026'. Left empty, no date is shown. */
  updated: '',
};

/** the filing details that never change; status, page count and date are added by the section */
export const RESUME_FACTS: [label: string, value: string][] = [
  ['Document', 'Resume'],
  ['Format', 'PDF'],
  ['Archive', 'Personal'],
];
