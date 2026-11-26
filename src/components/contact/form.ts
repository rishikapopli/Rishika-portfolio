/*
 * The note form's rules, kept apart from the screen.
 * Checking a note (here) is not delivering it: only `deliver` talks to a service, and it
 * reports success only when that service confirms it.
 */
export interface Note { name: string; email: string; subject: string; message: string }
export type Field = keyof Note;
export type Errors = Partial<Record<Field, string>>;

export const FIELDS: Field[] = ['name', 'email', 'subject', 'message'];
export const EMPTY: Note = { name: '', email: '', subject: '', message: '' };
export const LIMITS: Record<Field, number> = { name: 80, email: 254, subject: 140, message: 4000 };

export const isEmail = (value: string) => /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\.]+(\.[^\s@<>(),;:"\\.]+)*\.[^\s@<>(),;:"\\.]{2,}$/.test(value);

export const clean = (note: Note): Note => ({ name: note.name.trim(), email: note.email.trim(), subject: note.subject.trim(), message: note.message.trim() });

const MISSING: Record<Field, string> = {
  name: 'Please add your name.',
  email: 'Please add your email, so a reply can find you.',
  subject: 'Please give your note a subject.',
  message: 'The note is still blank.',
};

export function validate(note: Note): Errors {
  const n = clean(note);
  const errors: Errors = {};
  for (const f of FIELDS) {
    if (!n[f]) errors[f] = MISSING[f];
    else if (n[f].length > LIMITS[f]) errors[f] = `Please keep this under ${LIMITS[f]} characters.`;
  }
  if (!errors.email && !isEmail(n.email)) errors.email = 'That email address doesn’t look complete.';
  return errors;
}

const signed = (n: Note) => `${n.message}\n\n— ${n.name} (${n.email})`;

/** A link that opens the visitor's email app with the note filled in. It sends nothing by itself. */
export function mailtoHref(to: string, note: Note): string {
  const n = clean(note);
  const body = signed(n).replace(/\r?\n/g, '\r\n');
  return `mailto:${to}?subject=${encodeURIComponent(n.subject)}&body=${encodeURIComponent(body)}`;
}

/** The note as plain text, for copying by hand. */
export const asText = (note: Note) => {
  const n = clean(note);
  return `Subject: ${n.subject}\n\n${signed(n)}`;
};

/** Posts the note to a form service. True only if the service answers that it accepted it. */
export async function deliver(endpoint: string, note: Note, fetcher: typeof fetch = fetch, timeout = 15000): Promise<boolean> {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), timeout);
  try {
    const res = await fetcher(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(clean(note)),
      signal: stop.signal,
    });
    if (!res.ok) return false;
    // some services answer 200 and say "no" in the body
    const reply = await res.json().catch(() => null);
    return !(reply && (reply.ok === false || reply.success === false || reply.success === 'false'));
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
