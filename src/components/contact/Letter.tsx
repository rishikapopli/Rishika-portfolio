import { useEffect, useRef, useState } from 'react';
import { CONTACT_EMAIL } from '../../data/contact';
import { copyText } from './copyText';
import Stamp from './Stamp';

/** The envelope on the desk. Opening it unfolds a letter that holds the email actions. */
export default function Letter({ email = CONTACT_EMAIL }: { email?: string }) {
  const [open, setOpen] = useState(false);
  const [said, setSaid] = useState('');
  const opener = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  // focus follows the paper, but only after the visitor has used it
  useEffect(() => {
    if (!touched.current) return;
    (open ? sheet.current : opener.current)?.focus({ preventScroll: true });
  }, [open]);

  const turn = (to: boolean) => {
    touched.current = true;
    setSaid('');
    setOpen(to);
  };
  const copy = async () => {
    const ok = await copyText(email);
    setSaid(ok ? 'Address copied.' : 'Couldn’t copy. Select the address and copy it by hand.');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSaid(''), 6000);
  };

  return (
    <div className={`ct-desk${open ? ' is-open' : ''}`} onKeyDown={(e) => { if (e.key === 'Escape' && open) turn(false); }}>
      <div className="ct-env">
        <div className="ct-env__back" aria-hidden="true" />

        <div id="ct-letter" ref={sheet} className="ct-letter" tabIndex={-1} inert={!open} role="group" aria-label="The letter">
          <p className="ct-letter__label mono">A line to my inbox</p>
          <p className="ct-letter__hello">Dear reader, write to me at</p>
          {email ? (
            <a className="ct-letter__addr" href={`mailto:${email}`}>{email}</a>
          ) : (
            <p className="ct-letter__addr"><span className="is-todo">[Email address to be added]</span></p>
          )}
          <div className="ct-letter__actions">
            {email ? (
              <>
                <button type="button" className="ct-btn mono" onClick={copy}>Copy address</button>
                <a className="ct-btn ct-btn--main mono" href={`mailto:${email}`}>Open email app <span aria-hidden="true">↗</span></a>
              </>
            ) : (
              <>
                <button type="button" className="ct-btn mono" disabled>Copy address</button>
                <button type="button" className="ct-btn ct-btn--main mono" disabled>Open email app <span aria-hidden="true">↗</span></button>
              </>
            )}
          </div>
          <p className="ct-letter__said" role="status">{said || (email ? '' : 'Both switch on once the address is added.')}</p>
          <button type="button" className="ct-letter__fold mono" onClick={() => turn(false)}>Fold it back</button>
        </div>

        <svg className="ct-env__pocket" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="ct-fold ct-fold--side" d="M0 0L52 56L0 100Z" />
          <path className="ct-fold ct-fold--side" d="M100 0L48 56L100 100Z" />
          <path className="ct-fold ct-fold--foot" d="M0 100L44 50Q50 44 56 50L100 100Z" />
        </svg>
        <svg className="ct-env__flap" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0H100L55 92Q50 100 45 92Z" />
        </svg>
        <span className="ct-env__seal" aria-hidden="true">R</span>
        <span className="ct-env__to" aria-hidden="true">for good ideas</span>
        <Stamp tone="blush" className="ct-env__stamp" />

        <button ref={opener} type="button" className="ct-env__open" aria-expanded={open} aria-controls="ct-letter" onClick={() => turn(true)} tabIndex={open ? -1 : 0} inert={open}>
          <span className="mono">Open the letter</span>
        </button>
      </div>
    </div>
  );
}
