import type { ReactNode } from 'react';
import { Butterfly, PaperHeart, torn } from './art';
import { ABOUT } from '../../data/about';

const flower = (name: string) => `/images/collage/flower-${name}.webp`;

/** One thing laid on the page: placed by the outer element, brought in by the inner one. */
function Piece({ at, lay, children }: { at: string; lay: number; children: ReactNode }) {
  return <div className={`ab-at ab-at--${at}`}><div data-lay={lay}>{children}</div></div>;
}

const Torn = ({ seed, kind, children }: { seed: number; kind: string; children?: ReactNode }) => (
  <div className={`ab-paper ab-paper--${kind}`}>
    <div className="ab-paper__face" style={{ clipPath: torn(seed) }}>{children}</div>
  </div>
);

/** The left side: a signed print over blush paper and old newsprint, with a few things stuck round it. */
export default function AboutCollage() {
  const { photo, caption, cutouts, paragraphs } = ABOUT;
  const column = paragraphs.flat().join(' ');

  return (
    <div className="ab-collage">
      <Piece at="blush" lay={0}><Torn seed={5} kind="blush" /></Piece>

      <Piece at="news" lay={0.1}>
        <Torn seed={29} kind="news">
          <div className="ab-news" aria-hidden="true">
            {Array.from({ length: 16 }, (_, i) => <p key={i}>{i % 5 === 2 && <b>{i % 2 ? 'Margins' : 'Curious'}</b>}{column.slice((i * 137) % 260)}</p>)}
          </div>
        </Torn>
      </Piece>

      <Piece at="sprig" lay={0.5}><img className="ab-flower" src={flower('sprig')} alt="" width={231} height={277} /></Piece>
      <Piece at="its" lay={0.55}><span className="ab-its" aria-hidden="true">{cutouts.before}</span></Piece>

      <Piece at="print" lay={0.2}>
        <figure className="ab-print">
          <div className="ab-print__window">
            <img src={photo.src} srcSet={photo.srcSet} sizes="(min-width:901px) 30vw, 70vw" alt={photo.alt} width={749} height={800} />
          </div>
          <figcaption><span>{caption[0]}</span><span>{caption[1]}</span></figcaption>
        </figure>
      </Piece>

      <Piece at="tape" lay={0.6}><span className="ab-tape" aria-hidden="true" style={{ clipPath: torn(61, 5) }} /></Piece>
      <Piece at="daisy" lay={0.85}><img className="ab-flower" src={flower('daisy')} alt="" width={179} height={194} /></Piece>
      <Piece at="me" lay={0.7}><span className="ab-me" aria-hidden="true">{cutouts.me}</span></Piece>
      <Piece at="heart" lay={0.8}><PaperHeart /></Piece>
      <Piece at="bloom" lay={0.9}><img className="ab-flower" src={flower('hydrangea')} alt="" width={220} height={207} /></Piece>
      <Piece at="fly" lay={0.95}><Butterfly /></Piece>
    </div>
  );
}
