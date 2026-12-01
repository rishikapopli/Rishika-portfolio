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
import { BOTANICALS } from '../../data/magazine';
import { PROJECTS_BRIDGE } from '../../data/projects';
import { useCoverScroll } from '../../hooks/useCoverScroll';
import { useCoverParallax } from '../../hooks/useCoverParallax';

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
    <div id="home" className="cv-track" ref={track}>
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
        {/* shown only while the chosen photograph fills the page, on the way into Projects */}
        <div className="cv-veil" aria-hidden="true" />
        <div className="cv-bridge" aria-hidden="true">
          <p className="mono">{PROJECTS_BRIDGE.label}</p>
          <p className="cv-bridge__line">{PROJECTS_BRIDGE.line}</p>
        </div>
      </section>
      <CoverCursor host={track} />
      {found && <CoverDiscovery found={found} onClosed={closeNote} />}
    </div>
  );
}
