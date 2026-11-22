import MagazineFrame from './MagazineFrame';
import MagazineHeader from './MagazineHeader';
import HeroTitle from './HeroTitle';
import BotanicalElement from './BotanicalElement';
import PhotoCollage from './PhotoCollage';
import IntroCopy from './IntroCopy';
import MagazineFooter from './MagazineFooter';
import { BOTANICALS } from '../../data/magazine';

/** The cover: masthead + botanicals left, scrapbook right. */
export default function MagazineCover() {
  return (
    <section className="cover" aria-label="Cover">
      <div className="cover__stripes" aria-hidden="true" />
      <MagazineFrame />
      <div className="cover__inner">
        <MagazineHeader />
        <div className="hero">
          <div className="hero__left">
            <HeroTitle>
              {BOTANICALS.map((b) => (
                <BotanicalElement key={b.id} spec={b} />
              ))}
            </HeroTitle>
            <IntroCopy />
          </div>
          <div className="hero__right">
            <PhotoCollage />
          </div>
        </div>
        <MagazineFooter />
      </div>
    </section>
  );
}
