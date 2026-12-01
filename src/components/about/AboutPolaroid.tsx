import { ABOUT } from '../../data/about';

/** The portrait: a large taped Polaroid, signed. The photograph is uncovered as the page arrives. */
export default function AboutPolaroid() {
  const p = ABOUT.photo;
  return (
    <figure className="ap-polaroid">
      <div className="ap-polaroid__paper">
        <span className="tape ap-polaroid__tape" aria-hidden="true" />
        <span className="tape tape--butter ap-polaroid__tape ap-polaroid__tape--corner" aria-hidden="true" />
        <div className="ap-polaroid__img">
          <div className="ap-polaroid__mask" data-mask>
            <img src={p.src} srcSet={p.srcSet} sizes="(min-width:900px) 34vw, 78vw" alt={p.alt} width={749} height={800} />
          </div>
        </div>
        <figcaption>
          <span className="ap-signature" aria-hidden="true">
            <span data-write="1.5">{ABOUT.notes.signature}</span>
            <svg viewBox="0 0 120 16" preserveAspectRatio="none">
              <path data-draw="2.1" d="M3 11C28 6 66 4 96 6c10 1 14 3 6 5-14 3-34 3-52 2" />
            </svg>
          </span>
        </figcaption>
      </div>
    </figure>
  );
}
