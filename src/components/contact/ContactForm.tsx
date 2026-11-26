import { useRef, useState, type FormEvent } from 'react';
import { CONTACT_COPY, CONTACT_EMAIL, FORM_ENDPOINT } from '../../data/contact';
import { EMPTY, FIELDS, LIMITS, asText, deliver, mailtoHref, validate, type Errors, type Field, type Note } from './form';
import { copyText } from './copyText';

type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'handoff' | 'unready';
const LABELS: Record<Field, string> = { name: 'Your name', email: 'Your email', subject: 'Subject', message: 'Your message' };
const AUTO: Partial<Record<Field, string>> = { name: 'name', email: 'email' };
/** mail links longer than this are cut off by some email apps */
const LONG_LINK = 1800;

/**
 * Three honest ways to send, decided by data/contact.ts:
 * a form service (FORM_ENDPOINT) · the visitor's email app (CONTACT_EMAIL) · neither yet.
 */
export default function ContactForm({ endpoint = FORM_ENDPOINT, email = CONTACT_EMAIL }: { endpoint?: string; email?: string }) {
  const way = endpoint ? 'service' : email ? 'mail' : 'none';
  const [note, setNote] = useState<Note>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState('');
  const [long, setLong] = useState(false);
  const tried = useRef(false);
  const busy = useRef(false);
  const form = useRef<HTMLFormElement>(null);

  const change = (f: Field, value: string) => {
    const next = { ...note, [f]: value };
    setNote(next);
    if (tried.current) setErrors(validate(next));
    if (status !== 'sending') { setStatus('idle'); setCopied(''); }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy.current) return;
    tried.current = true;
    setCopied('');
    const found = validate(note);
    setErrors(found);
    const first = FIELDS.find((f) => found[f]);
    if (first) {
      setStatus('idle');
      (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    if (way === 'none') { setStatus('unready'); return; }
    if (way === 'mail') {
      const href = mailtoHref(email, note);
      const link = document.createElement('a');
      link.href = href;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setLong(href.length > LONG_LINK);
      setStatus('handoff');
      return;
    }
    busy.current = true;
    setStatus('sending');
    const ok = await deliver(endpoint, note);
    busy.current = false;
    if (ok) {
      setNote(EMPTY);
      tried.current = false;
    }
    setStatus(ok ? 'sent' : 'failed');
  };

  const copy = async () => setCopied((await copyText(asText(note))) ? 'Note copied.' : 'Couldn’t copy. Select your words and copy them by hand.');

  const sending = status === 'sending';
  const missing = Object.keys(errors).length;

  return (
    <form ref={form} className="ct-form" onSubmit={submit} noValidate aria-busy={sending}>
      {FIELDS.map((f) => {
        const props = {
          id: `ct-${f}`, name: f, value: note[f], maxLength: LIMITS[f], required: true, readOnly: sending,
          'aria-invalid': !!errors[f], 'aria-describedby': errors[f] ? `ct-${f}-err` : undefined,
          onChange: (e: { target: { value: string } }) => change(f, e.target.value),
        };
        return (
          <div key={f} className={`ct-field ct-field--${f}${errors[f] ? ' is-bad' : ''}`}>
            <label className="mono" htmlFor={`ct-${f}`}>{LABELS[f]}</label>
            {f === 'message' ? <textarea rows={6} {...props} /> : <input type={f === 'email' ? 'email' : 'text'} autoComplete={AUTO[f] ?? 'off'} {...props} />}
            {errors[f] && <p className="ct-field__err" id={`ct-${f}-err`}>{errors[f]}</p>}
          </div>
        );
      })}

      <div className="ct-form__foot">
        <button type="submit" className="ct-send mono" disabled={sending}>
          {sending ? <>Sending<span className="ct-dots" aria-hidden="true"><i /><i /><i /></span></> : <>{CONTACT_COPY.send} <span className="ct-send__arrow" aria-hidden="true">↗</span></>}
        </button>
        <p className="ct-form__how">
          {way === 'service' && 'Your note is sent from this page.'}
          {way === 'mail' && 'This opens your email app with the note filled in. Press send there to deliver it.'}
          {way === 'none' && 'Sending isn’t set up yet, so this form can’t deliver a note. You can still write one and copy it.'}
        </p>
      </div>

      <div className={`ct-result is-${status}`} role="status">
        {missing > 0 && status === 'idle' && <p className="ct-result__warn">{missing === 1 ? 'One field needs' : `${missing} fields need`} a second look.</p>}
        {status === 'sent' && <><p className="ct-result__head">Your note has been delivered.</p><p>Thank you for writing.</p></>}
        {status === 'failed' && <><p className="ct-result__head">That didn’t go through.</p><p>Nothing was confirmed as sent. Your words are still here, so you can try again or copy them.</p></>}
        {status === 'handoff' && <><p className="ct-result__head">Over to your email app.</p><p>If it opened, the note is ready there. It isn’t sent until you press send.{long ? ' It is a long one: if the app cut it off, copy it instead.' : ' If nothing opened, copy the note instead.'}</p></>}
        {status === 'unready' && <><p className="ct-result__head">Nothing was sent.</p><p>Your note is complete, but sending isn’t set up yet.</p></>}
        {(status === 'failed' || status === 'handoff' || status === 'unready') && (
          <p className="ct-result__copy"><button type="button" className="c-link mono" onClick={copy}>Copy your note</button> <span>{copied}</span></p>
        )}
      </div>
    </form>
  );
}
