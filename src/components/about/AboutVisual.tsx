import AboutPolaroid from './AboutPolaroid';
import AboutPostcard from './AboutPostcard';
import { ABOUT } from '../../data/about';

const flower = (name: string) => `/images/collage/flower-${name}.webp`;

/**
 * The left page: the signed portrait on lavender paper, a postcard behind it, two pressed
 * flowers and a greeting.
 * The jobs of each layer are on separate elements so they never fight: [data-depth] follows
 * the pointer, [data-pop] and [data-layer] arrive, [data-parallax] drifts as the page scrolls.
 */
export default function AboutVisual({ reduced }: { reduced: boolean }) {
  return (
    <div className="ap-visual">
      {/* paper underneath */}
      <span className="ap-sheet" data-sheet aria-hidden="true" />

      <div className="ap-stage">
        <span className="ap-layer ap-layer--lav" data-depth="8" aria-hidden="true">
          <span data-parallax="14"><i data-layer="0.2" /></span>
        </span>

        <div className="ap-postcard" data-depth="10">
          <div data-parallax="18">
            <AboutPostcard reduced={reduced} />
          </div>
        </div>

        <span className="ap-bloom ap-bloom--hydrangea" data-depth="14" aria-hidden="true">
          <span data-pop="0.7"><img data-parallax="18" data-turn="16" src={flower('hydrangea')} alt="" width={220} height={207} /></span>
        </span>

        <div className="ap-portrait" data-depth="4">
          <div data-photo>
            <div className="ap-tilt" data-tilt>
              <AboutPolaroid />
            </div>
          </div>
        </div>

        <p className="ap-hello" data-depth="16">
          <span>
            <span data-write="1.1">{ABOUT.notes.photo}</span>
            <svg viewBox="0 0 70 46" aria-hidden="true">
              <path data-draw="1.6" d="M6 6c26-2 48 8 52 32M49 31l9 8 6-11" />
            </svg>
          </span>
        </p>

        <span className="ap-bloom ap-bloom--lavender" data-depth="24" aria-hidden="true">
          <span data-pop="0.95"><img data-parallax="12" data-turn="22" src={flower('lavender')} alt="" width={614} height={576} /></span>
        </span>
      </div>
    </div>
  );
}
