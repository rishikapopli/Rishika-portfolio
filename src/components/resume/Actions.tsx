import { useEffect, useRef, useState } from 'react';
import { RESUME } from '../../data/resume';

type Which = 'open' | 'get';

/** The two things to do with the file. Without a file they are plainly unavailable, and are not links. */
export default function Actions({ pdf }: { pdf: string | null }) {
  /** which action was just used, for a brief movement of its arrow (no claim that anything finished) */
  const [pressed, setPressed] = useState<Which | null>(null);
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const press = (which: Which) => () => {
    window.clearTimeout(timer.current);
    setPressed(which);
    timer.current = window.setTimeout(() => setPressed(null), 700);
  };

  /* The PDF opens in this tab, so the browser's Back is right there. The address is first set to the
     resume's own, so coming back lands on this section and not on the cover. */
  const open = () => {
    press('open')();
    window.history.replaceState(window.history.state, '', '#/resume');
  };

  const face = (label: string, detail: string, arrow: string) => (
    <>
      <span className="rs-act__label">{label}</span>
      <span className="rs-act__detail">{detail}</span>
      <i className="rs-act__arrow" aria-hidden="true">{arrow}</i>
    </>
  );

  return (
    <div className="rs-actions" data-rise>
      {pdf ? (
        <>
          <a className={`rs-act rs-act--open${pressed === 'open' ? ' is-pressed' : ''}`} href={pdf} onClick={open}>
            {face('Open resume', 'Press back to return', '↗')}
          </a>
          <a className={`rs-act rs-act--get${pressed === 'get' ? ' is-pressed' : ''}`} href={pdf} download={RESUME.downloadName} onClick={press('get')}>
            {face('Download PDF', RESUME.downloadName, '↓')}
          </a>
        </>
      ) : (
        <>
          <button type="button" className="rs-act rs-act--open" disabled>{face('Open resume', 'Unavailable until filed', '↗')}</button>
          <button type="button" className="rs-act rs-act--get" disabled>{face('Download PDF', 'Unavailable until filed', '↓')}</button>
        </>
      )}
    </div>
  );
}
