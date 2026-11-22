import { ABOUT } from '../../data/about';

/** The lead photograph: a rotated Polaroid with lavender tape that lifts on hover. */
export default function AboutPolaroid() {
  const p = ABOUT.photo;
  return (
    <figure className="ap-polaroid" data-photo>
      <div className="ap-polaroid__paper">
        <span className="tape tape--tl" aria-hidden="true" />
        <div className="ap-polaroid__img">
          <img src={p.src} srcSet={p.srcSet} sizes="(min-width:900px) 34vw, 80vw" alt={p.alt} />
        </div>
        <figcaption className="mono">
          {p.caption}
          <em>{p.reveal}</em>
        </figcaption>
      </div>
    </figure>
  );
}
