import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { load, save } from '../storage';
import { PORTRAITS, type Portrait } from './portraits';
import { CELLS, SIDE, isSolved, neighbours, pieceMoving, type Direction } from './slide';
import { STORAGE_KEY, changePortrait, deal, isComplete, isTable, move, restart, shuffle, type Table } from './state';
import '../paper.css';
import './piece.css';

const IDS = PORTRAITS.map((p) => p.id);
/** the width of one piece on the 300-unit plate */
const STEP = 300 / SIDE;
const ARROWS: Record<string, Direction> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
const count = (n: number) => `${n} ${n === 1 ? 'move' : 'moves'}`;

const Art = ({ portrait, label }: { portrait: Portrait; label?: string }) => (
  <svg viewBox="0 0 300 300" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>{portrait.art}</svg>
);

/** where a position sits on the board, handed to the stylesheet */
const place = (at: number) => ({ '--col': at % SIDE, '--row': Math.floor(at / SIDE) }) as CSSProperties;
const sliceOf = (piece: number) => `${((piece - 1) % SIDE) * STEP} ${Math.floor((piece - 1) / SIDE) * STEP} ${STEP} ${STEP}`;

export default function MissingPieceRoom({ onBack }: { onBack: () => void }) {
  const [table, setTable] = useState<Table>(() => load(STORAGE_KEY, isTable(IDS)) ?? deal(IDS[0]));
  const [peek, setPeek] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const artId = `mp-art-${useId().replace(/:/g, '')}`;

  const portrait = PORTRAITS[IDS.indexOf(table.portrait)];
  const complete = isComplete(table);
  const whole = !table.shuffled && isSolved(table.board);
  /** the pieces can be moved */
  const open = !complete && !peek;
  const gap = table.board.indexOf(0);
  const movable = new Set(neighbours(gap));

  useEffect(() => { save(STORAGE_KEY, table); }, [table]);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: 'auto' }); }, []);

  const shift = useCallback((from: number) => setTable((t) => move(t, from)), []);
  /** a control that lays the table afresh also puts the peeked original away */
  const lay = (change: (t: Table) => Table) => { setPeek(false); setTable(change); };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      if (e.key === 'Escape') {
        if (peek) { e.preventDefault(); setPeek(false); }
        return;
      }
      const direction = ARROWS[e.key];
      if (!direction || !open) return;
      if ((e.target as HTMLElement).closest?.('input, textarea, select')) return;
      e.preventDefault();
      const from = pieceMoving(table.board, direction);
      if (from !== null) shift(from);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [peek, open, table.board, shift]);

  const down = (e: PointerEvent) => { swiped.current = false; swipe.current = { x: e.clientX, y: e.clientY }; };
  const up = (e: PointerEvent) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start || !open) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    swiped.current = true;
    const from = pieceMoving(table.board, Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
    if (from !== null) shift(from);
  };

  return (
    <div className="pp mp">
      <div className="pp__wrap">
        <button type="button" className="pp__back" onClick={onBack}>← Return to desk</button>
        <header className="mp__mast">
          <h1 ref={heading} tabIndex={-1}>The Missing Piece</h1>
          <p className="mp__intro">Slide the eight pieces until the picture is whole again.</p>
        </header>

        {/* one drawing, referenced by every piece */}
        <svg className="mp__source" width="0" height="0" aria-hidden="true"><defs><g id={artId}>{portrait.art}</g></defs></svg>

        <div className="mp__table">
          <figure className="mp__original" key={portrait.id}>
            <div className="mp__print pp__sheet"><Art portrait={portrait} label={portrait.alt} /></div>
            <figcaption>
              <span className="pp__label">The original · {portrait.category}</span>
              <span className="mp__title">{portrait.title}</span>
            </figcaption>
          </figure>

          <div className="mp__centre">
            <div className="mp__mount pp__sheet">
              <div
                key={portrait.id}
                className={`mp-board${complete ? ' is-complete' : ''}`} style={{ '--n': SIDE } as CSSProperties}
                role="group" aria-label={`Sliding puzzle, three by three: ${portrait.title}`}
                onPointerDown={down} onPointerUp={up} onPointerCancel={() => { swipe.current = null; }}
              >
                {/* kept in piece order, so each button stays put in the page while it glides across the board */}
                {Array.from({ length: CELLS - 1 }, (_, i) => i + 1).map((piece) => {
                  const at = table.board.indexOf(piece);
                  const can = open && movable.has(at);
                  return (
                    <button
                      key={piece} type="button" className={`mp-tile${can ? ' is-movable' : ''}`} style={place(at)}
                      tabIndex={can ? 0 : -1} aria-disabled={!can}
                      aria-label={`Piece ${piece}, row ${Math.floor(at / SIDE) + 1}, column ${(at % SIDE) + 1}${can ? ', can slide' : ''}`}
                      onClick={(e) => {
                        // the click that ends a swipe is not a second move; keyboard clicks (detail 0) always count
                        const endsSwipe = swiped.current && e.detail > 0;
                        swiped.current = false;
                        if (!endsSwipe && open) shift(at);
                      }}
                    >
                      <svg viewBox={sliceOf(piece)} aria-hidden="true"><use href={`#${artId}`} /></svg>
                    </button>
                  );
                })}
                {complete ? (
                  <span className="mp-tile mp-tile--last" style={place(gap)} aria-hidden="true"><svg viewBox={sliceOf(CELLS)}><use href={`#${artId}`} /></svg></span>
                ) : (
                  <span className="mp-board__gap" style={place(gap)} aria-hidden="true" />
                )}
                {/* once the pieces have closed up, the picture is laid over them in one piece, free of joins */}
                {complete && <span className="mp-board__whole" aria-hidden="true"><Art portrait={portrait} /></span>}
                {peek && <span className="mp-board__peek"><Art portrait={portrait} label={`The whole picture: ${portrait.alt}`} /></span>}
              </div>
            </div>

            <div className={`mp__status${complete ? ' is-complete' : ''}`} role="status">
              {peek ? (
                <p>The whole picture. Your pieces are waiting underneath.</p>
              ) : complete ? (
                <><p className="mp__success">The picture is whole.</p><p>Restored in {count(table.moves)}.</p></>
              ) : whole ? (
                <p>In its original order. Shuffle to begin again.</p>
              ) : null}
            </div>
          </div>

          <div className="mp__controls">
            <dl className="mp__moves"><dt className="pp__label">Moves</dt><dd>{table.moves}</dd></dl>
            <div className="mp__buttons">
              <button type="button" className="pp__btn pp__btn--main" onClick={() => lay((t) => changePortrait(t, IDS))}>Change portrait</button>
              <button type="button" className="pp__btn" onClick={() => lay(shuffle)}>Shuffle</button>
              <button type="button" className={`pp__btn${peek ? ' is-on' : ''}`} onClick={() => setPeek((v) => !v)}>{peek ? 'Hide original' : 'Peek original'}</button>
              <button type="button" className="pp__btn" onClick={() => lay(restart)}>Restart</button>
            </div>
            <p className="mp__fine">Click a piece beside the space, or use the arrow keys. Restart puts the picture back in order.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
