import { Fragment } from 'react';
import Lettering from './Lettering';
import SocialIcon from './SocialIcon';
import { CatSticker, Scribble } from './art';
import { ABOUT } from '../../data/about';

const RING = 'M146 5C86-2 12 6 4 25C-3 43 56 49 110 47C167 45 199 35 196 21C193 8 146 3 92 8';
const LINE = 'M3 7C54 2 132 2 197 5';

/** a sentence with its pen marks: a ring drawn round some words, a line under others */
function marked(text: string) {
  const found = ABOUT.marks.filter((m) => text.includes(m.words)).sort((a, b) => text.indexOf(a.words) - text.indexOf(b.words));
  let rest = text;
  const out = found.map((m, i) => {
    const [before, ...after] = rest.split(m.words);
    rest = after.join(m.words);
    return (
      <Fragment key={m.words}>
        {before}
        <span className={`ab-mark ab-mark--${m.pen} ab-mark--${i % 2 ? 'b' : 'a'}`}>
          {m.words}
          <svg viewBox={m.pen === 'ring' ? '0 0 200 50' : '0 0 200 10'} preserveAspectRatio="none" aria-hidden="true">
            <path data-draw="1" d={m.pen === 'ring' ? RING : LINE} />
          </svg>
        </span>
      </Fragment>
    );
  });
  return <>{out}{rest}</>;
}

/** The right side: a hand-lettered hello, two short passages, two ways to write back. */
export default function AboutIntro() {
  const { heading, paragraphs, contacts } = ABOUT;

  return (
    <div className="ab-words">
      <h2 className="ab-title" id="about-title" tabIndex={-1} data-focus>
        <span className="ab-sr">{heading}</span>
        <span data-rise="0.1"><Lettering /></span>
      </h2>

      {paragraphs.map((group, i) => (
        <div className="ab-passage" key={i} data-rise={0.25 + i * 0.12}>
          {group.map((p) => <p key={p}>{marked(p)}</p>)}
        </div>
      ))}

      <ul className="ab-contacts">
        {contacts.map((c, i) => (
          <li key={c.id} data-rise={0.5 + i * 0.1}>
            <a href={c.url} {...(c.url.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
              <span className={`ab-dot ab-dot--${c.id}`}><SocialIcon id={c.id} /></span>
              <span className="ab-contact"><b>{c.name}</b><span>{c.handle}</span></span>
            </a>
          </li>
        ))}
      </ul>

      <div className="ab-friend" data-rise="0.7" aria-hidden="true">
        <Scribble />
        <CatSticker />
      </div>
    </div>
  );
}
