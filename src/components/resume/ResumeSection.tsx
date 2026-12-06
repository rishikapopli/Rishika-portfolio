import { useCallback, useRef, useState } from 'react';
import { RESUME, RESUME_FACTS } from '../../data/resume';
import { useEditorialReveal } from '../../hooks/useEditorialReveal';
import Actions from './Actions';
import DocumentViewer from './DocumentViewer';
import { RESUME_PDF } from './resumeFile';
import '../../styles/closing.css';
import '../../styles/resume.css';

/** Chapter 06 of the continuous scroll: "The Edition" — the résumé document, presented as a publication. */
export default function ResumeSection({ pdf = RESUME_PDF }: { pdf?: string | null }) {
  const root = useRef<HTMLElement>(null);
  const [pages, setPages] = useState(0);
  const counted = useCallback((n: number) => setPages(n), []);
  useEditorialReveal(root);

  const facts: [string, string][] = [
    ...RESUME_FACTS,
    ['Status', pdf ? 'Filed' : 'Not yet filed'],
    ...(pdf && pages ? [['Pages', String(pages)] as [string, string]] : []),
    ...(pdf && RESUME.updated ? [['Updated', RESUME.updated] as [string, string]] : []),
  ];

  return (
    <section id="resume" ref={root} className={`rs${pdf ? ' is-filed' : ''}`} aria-labelledby="rs-title">
      <header className="rs-intro">
        <p className="rs-intro__id mono" data-rise><span>{RESUME.identifier}</span><span>{RESUME.edition}</span></p>
        <h2 id="rs-title" className="rs-intro__title" data-lines data-focus tabIndex={-1}>
          {RESUME.title.map((word, i) => (
            <span key={word} className={`c-ln rs-ln--${i + 1}`}><span data-ln>{word}</span>{' '}</span>
          ))}
        </h2>
        <p className="rs-intro__line" data-rise>{RESUME.line}</p>
      </header>

      <div className="rs-plate">
        <div className="rs-plate__inner" data-rise>
          <DocumentViewer pdf={pdf} onPages={counted} />
        </div>
      </div>

      <div className="rs-rail">
        <Actions pdf={pdf} />
        <dl className="rs-facts" data-rise>
          {facts.map(([label, value]) => (
            <div key={label} className={label === 'Status' ? 'rs-facts__status' : undefined}><dt className="mono">{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
