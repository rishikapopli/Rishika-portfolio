import { useState, type ReactNode } from 'react';
import { PaperHeart, torn } from './art';
import { ABOUT } from '../../data/about';

const art = (name: string) => `/images/collage/${name}.webp`;

/** One thing laid on the page: placed by the outer element, brought in by the inner one. */
function Piece({ at, lay, children }: { at: string; lay: number; children: ReactNode }) {
  return <div className={`ab-at ab-at--${at}`}><div data-lay={lay}>{children}</div></div>;
}

const Torn = ({ seed, kind, children }: { seed: number; kind: string; children?: ReactNode }) => (
  <div className={`ab-paper ab-paper--${kind}`}>
    <div className="ab-paper__face" style={{ clipPath: torn(seed) }}>{children}</div>
  </div>
);

/**
 * The left side: a taped print over blush paper and old newsprint, with a few things pasted
 * round it. The handwriting under the photograph pulls a note out from behind the print.
 */
export default function AboutCollage() {
  const { photo, caption, note, cutouts, passages } = ABOUT;
  const [open, setOpen] = useState(false);
  const column = passages.flat().join(' ');

  return (
    <div
      className="ab-collage"
      data-open={open || undefined}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !open) return;
        setOpen(false);
        e.currentTarget.querySelector<HTMLElement>('.ab-caption')?.focus({ preventScroll: true });
      }}
    >
      <div className="ab-board">
      <Piece at="blush" lay={0}><Torn seed={5} kind="blush" /></Piece>
      <Piece at="scrap" lay={0.06}><Torn seed={17} kind="scrap" /></Piece>

      <Piece at="news" lay={0.1}>
        <Torn seed={29} kind="news">
          <div className="ab-news" aria-hidden="true">
            {Array.from({ length: 16 }, (_, i) => <p key={i}>{i % 5 === 2 && <b>{i % 2 ? 'Margins' : 'Curious'}</b>}{column.slice((i * 137) % 300)}</p>)}
          </div>
        </Torn>
      </Piece>

      <Piece at="sprig" lay={0.5}><img className="ab-flower" src={art('flower-sprig')} alt="" width={231} height={277} /></Piece>
      <Piece at="its" lay={0.55}><span className="ab-its" aria-hidden="true">{cutouts.before}</span></Piece>

      <Piece at="print" lay={0.2}>
        <figure className="ab-print">
          <div className="ab-print__window">
            <img src={photo.src} srcSet={photo.srcSet} sizes="(min-width:901px) 30vw, 70vw" alt={photo.alt} width={749} height={800} />
          </div>
          <figcaption>
            <button type="button" className="ab-caption" aria-expanded={open} aria-controls="ab-note" onClick={() => setOpen((o) => !o)}>
              <span className="ab-caption__words">{caption.words}</span>
              <span className="ab-caption__hint">{caption.hint}</span>
            </button>
          </figcaption>
          <span className="ab-tape" aria-hidden="true"><i style={{ clipPath: torn(61, 5) }} /></span>
        </figure>
      </Piece>

      {/* the note waits behind the print and slides out from under its lower edge */}
      <div className="ab-slot">
        <div className="ab-note" id="ab-note">
          {note.soon ? <p>Coming soon</p> : (
            <>
              <p>{note.title}</p>
              <ul>{note.lines.map((l) => <li key={l}>{l}</li>)}</ul>
            </>
          )}
        </div>
      </div>

      <Piece at="daisy" lay={0.85}><img className="ab-flower" src={art('flower-daisy')} alt="" width={179} height={194} /></Piece>
      <Piece at="rp" lay={0.6}><img className="ab-rp" src="/images/rp-emblem-clear.webp" alt="" width={110} height={110} loading="lazy" aria-hidden="true" /></Piece>
      <Piece at="me" lay={0.7}><span className="ab-me" aria-hidden="true">{cutouts.me}</span></Piece>
      <Piece at="heart" lay={0.8}><PaperHeart /></Piece>
      <Piece at="bloom" lay={0.9}><img className="ab-flower" src={art('flower-hydrangea')} alt="" width={220} height={207} /></Piece>
      <Piece at="fly" lay={0.95}><img className="ab-fly" src={art('butterfly-vintage')} alt="" width={820} height={524} /></Piece>
      </div>
    </div>
  );
}
