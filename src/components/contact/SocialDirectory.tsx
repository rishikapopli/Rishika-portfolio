import { Github, Instagram, Linkedin } from 'lucide-react';
import { SOCIALS, type Social, type SocialId } from '../../data/contact';

const ICONS: Record<SocialId, typeof Github> = { linkedin: Linkedin, github: Github, instagram: Instagram };

/** A directory, one line per profile. A profile without an address is listed, but is not a link. */
export default function SocialDirectory({ socials = SOCIALS }: { socials?: Social[] }) {
  return (
    <ol className="ct-dir">
      {socials.map((s, i) => {
        const Icon = ICONS[s.id];
        const inside = (
          <>
            <span className="ct-dir__n mono" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <Icon className="ct-dir__icon" size={26} strokeWidth={1.4} aria-hidden="true" />
            <span className="ct-dir__name">{s.name}</span>
            <span className="ct-dir__handle mono">{s.url ? s.handle || 'View profile' : <span className="is-todo">[Link to be added]</span>}</span>
            <span className="ct-dir__arrow" aria-hidden="true">{s.url ? '↗' : '·'}</span>
          </>
        );
        return (
          <li key={s.id} data-rise>
            {s.url ? (
              <a className="ct-dir__row" href={s.url} target="_blank" rel="noopener noreferrer">{inside}<span className="sr-only"> (opens in a new tab)</span></a>
            ) : (
              <div className="ct-dir__row is-waiting">{inside}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
