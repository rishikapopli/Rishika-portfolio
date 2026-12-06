import { useCallback, useRef, useState } from 'react';
import MagazineFrame from './MagazineFrame';
import HeroTitle from './HeroTitle';
import BotanicalElement from './BotanicalElement';
import SignatureFlower from './SignatureFlower';
import PhotoCollage from './PhotoCollage';
import IntroCopy from './IntroCopy';
import MagazineFooter from './MagazineFooter';
import CoverCursor from './CoverCursor';
import CoverDiscovery, { type Found, type OpenNote } from './CoverDiscovery';
import { BOTANICALS, COLLAGE } from '../../data/magazine';
import { ABOUT } from '../../data/about';
import { useCoverScroll } from '../../hooks/useCoverScroll';
import { useCoverParallax } from '../../hooks/useCoverParallax';

/** 'prints' = row of photographs under the line; 'wash' = coloured wash with drifting flowers only */
const HANDOVER: 'prints' | 'wash' = 'prints';

/**
 * The cover: masthead + botanicals left, scrapbook right.
 * The outer track gives the scroll transition its length; it carries the `home` anchor
 * because the cover itself holds still inside it.
 */
export default function MagazineCover() {
  const track = useRef<HTMLDivElement>(null);
  const [found, setFound] = useState<Found | null>(null);
  const openNote = useCallback<OpenNote>((id, opener, rotate) => setFound({ id, opener, rotate }), []);
  const closeNote = useCallback(() => setFound(null), []);
  useCoverScroll(track);
  useCoverParallax(track);

  return (
    <div id="home" className="cv-track" ref={track} data-handover={HANDOVER}>
      <section className="cover" aria-label="Cover">
        <div className="cover__wash" aria-hidden="true" />
        <div className="cover__stripes" aria-hidden="true" />
        <MagazineFrame />
        <div className="cover__inner">
          <div className="hero">
            <div className="hero__left">
              <HeroTitle>
                {BOTANICALS.map((b) =>
                  b.signature ? <SignatureFlower key={b.id} spec={b} onOpen={openNote} /> : <BotanicalElement key={b.id} spec={b} />,
                )}
              </HeroTitle>
              <IntroCopy />
            </div>
            <div className="hero__right">
              <PhotoCollage onOpen={openNote} />
            </div>
          </div>
          <MagazineFooter />
        </div>
        {/* shown only while the chosen photograph fills the page, on the way into About */}
        <div className="cv-veil" aria-hidden="true" />
        <div className="cv-bridge" aria-hidden="true">
          <p className="mono">{ABOUT.bridge.label}</p>
          <p className="cv-bridge__line">{ABOUT.bridge.line}</p>
        </div>
        {/* the prints settle into a quiet row under the line, with pressed flowers drifting behind */}
        <div className="cv-strip" aria-hidden="true">
          {['hydrangea', 'daisy', 'sprig', 'lavender', 'daisy', 'hydrangea', 'lavender', 'sprig'].map((n) => `/images/collage/flower-${n}.webp`).map((src, i) => (
            <img key={src + i} className={`cv-strip__flower cv-strip__flower--${i}`} src={src} alt="" />
          ))}
          <div className="cv-strip__row">
            {COLLAGE.map((c) => (
              <span key={c.id} className="cv-strip__print"><img src={c.src} alt="" loading="lazy" /></span>
            ))}
          </div>
        </div>
      </section>
      <CoverCursor host={track} />
      {found && <CoverDiscovery found={found} onClosed={closeNote} />}
    </div>
  );
}
