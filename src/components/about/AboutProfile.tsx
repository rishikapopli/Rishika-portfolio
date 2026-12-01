import AboutInterests from './AboutInterests';
import AboutSyllabus from './AboutSyllabus';
import { ABOUT } from '../../data/about';

/** The right page: who I am, then the little things, then where I study. */
export default function AboutProfile({ reduced }: { reduced: boolean }) {
  const { heading: h } = ABOUT;
  const word = (w: string) => (
    <span className="ap-word"><span data-word>{w}</span></span>
  );

  return (
    <div className="ap-profile">
      <p className="ap-folio mono" data-rise="0">
        <span>{ABOUT.kicker}</span>
        <i aria-hidden="true" />
        <span>{ABOUT.folio}</span>
      </p>

      <h2 className="ap-title" id="about-title" tabIndex={-1} data-focus aria-label={[...h.first, ...h.second, h.marked].join(' ')}>
        <span className="ap-line" aria-hidden="true">
          {h.first.map((w) => <span key={w}>{word(w)} </span>)}
        </span>
        <span className="ap-line ap-line--second" aria-hidden="true">
          {h.second.map((w) => <span key={w}>{word(w)} </span>)}
          <span className="ap-word ap-word--marked"><span data-word><mark>{h.marked}</mark></span></span>
        </span>
      </h2>

      <p className="ap-intro" data-rise="0.55">{ABOUT.intro}</p>

      <AboutInterests reduced={reduced} />

      <AboutSyllabus />
    </div>
  );
}
