import SocialIcon from './SocialIcon';
import Lettering from './Lettering';
import { Seal } from './art';
import Folio from '../magazine/Folio';
import { ABOUT } from '../../data/about';

/** The right side: the person, in their own words. */
export default function AboutIntro() {
  const a = ABOUT;

  return (
    <div className="ab-words">
      <Folio className="ab-folio" label={a.kicker} page={a.folio} data-rise="0" />

      <header className="ab-open">
        <p className="ab-aside" data-rise="0.3">{a.aside}</p>
        <h2 className="ab-title" id="about-title" tabIndex={-1} data-focus data-rise="0.08">
          <span className="ab-sr">{a.heading}</span>
          <Lettering />
        </h2>
      </header>

      <h3 className="ab-sub" data-rise="0.1">{a.about}</h3>

      {a.passages.map((group, i) => (
        <div className="ab-passage" key={i} data-rise="0.1">
          {group.map((p) => <p key={p}>{p}</p>)}
        </div>
      ))}

      <div className="ab-foot" data-rise="0">
        <ul className="ab-contacts">
          {a.contacts.map((c) => (
            <li key={c.id}>
              <a href={c.url} {...(c.url.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                <span className={`ab-dot ab-dot--${c.id}`}><SocialIcon id={c.id} /></span>
                <span className="ab-contact"><b>{c.name}</b><span>{c.handle}</span></span>
              </a>
            </li>
          ))}
        </ul>
        <Seal words={a.seal} />
      </div>
    </div>
  );
}
