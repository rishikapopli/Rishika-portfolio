import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { load, save } from '../storage';
import { DRAWERS, PICTURES, type Picture } from './pictures';
import { SIDE, START_SCORE, clock, directionOf, hint, isSolved, neighbours, pieceMoving, scoreFor, type Direction } from './slide';
import { STORAGE_KEY, blank, countHint, isSaved, move, newGame, randomPicture, restart, type Saved } from './state';
import '../paper.css';
import './piece.css';

const BY_ID = new Map(PICTURES.map((p) => [p.id, p]));
const plateNo = (p: Picture) => `N° ${String(PICTURES.indexOf(p) + 1).padStart(2, '0')}`;
const drawerOf = (p: Picture) => DRAWERS.find((d) => d.pictures.includes(p))!;
const IDS = PICTURES.map((p) => p.id);
/** the width of one piece on the 300-unit plate */
const STEP = 300 / SIDE;
const count = (n: number, noun: string) => `${n} ${noun}${n === 1 ? '' : 's'}`;
const ARROWS: Record<string, Direction> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
type Screen = 'gallery' | 'plate' | 'play';

const Art = ({ picture, label }: { picture: Picture; label?: string }) => (
  <svg viewBox="0 0 300 300" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>{picture.art}</svg>
);

function restore(): Saved {
  const s = load(STORAGE_KEY, isSaved) ?? blank;
  // a saved puzzle whose picture has since been removed is dropped
  return s.game && !BY_ID.has(s.game.picture) ? { ...s, game: null } : s;
}

export default function MissingPieceRoom({ onBack }: { onBack: () => void }) {
  const [saved, setSaved] = useState<Saved>(restore);
  const [screen, setScreen] = useState<Screen>('gallery');
  const [chosen, setChosen] = useState<string>(PICTURES[0].id);
  const [peek, setPeek] = useState(false);
  /** the position suggested by the last hint, until a piece moves */
  const [hinted, setHinted] = useState<number | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const artId = `mp-art-${useId().replace(/:/g, '')}`;

  const { game, records } = saved;
  const picture = game ? BY_ID.get(game.picture)! : null;
  const solved = !!game && isSolved(game.board);
  const playing = screen === 'play' && !!game;

  useEffect(() => { save(STORAGE_KEY, saved); }, [saved]);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: 'auto' }); }, [screen, solved, chosen]);

  /* The clock runs from the first move, only while the puzzle is on screen and the tab is visible. */
  const banked = useRef(0);
  const since = useRef<number | null>(null);
  const running = playing && !solved && !!game && game.moves > 0;
  const elapsed = useCallback(() => banked.current + (since.current === null ? 0 : (Date.now() - since.current) / 1000), []);
  useEffect(() => {
    if (!running) return;
    banked.current = game!.seconds;
    // whole seconds are saved as they pass, so leaving the page loses nothing
    const record = () => {
      const seconds = Math.floor(elapsed());
      setSaved((s) => (s.game && !isSolved(s.game.board) && s.game.seconds < seconds ? { ...s, game: { ...s.game, seconds } } : s));
    };
    const start = () => { if (since.current === null && document.visibilityState === 'visible') since.current = Date.now(); };
    const stop = () => { banked.current = elapsed(); since.current = null; record(); };
    const visible = () => (document.visibilityState === 'visible' ? start() : stop());
    start();
    const tick = window.setInterval(record, 250);
    document.addEventListener('visibilitychange', visible);
    return () => {
      window.clearInterval(tick);
      document.removeEventListener('visibilitychange', visible);
      stop();
    };
    // restarted only when the clock starts or stops, or a different puzzle is laid out
  }, [running, game?.picture, game?.start]);
  const seconds = game?.seconds ?? 0;

  const shift = useCallback((from: number) => {
    setHinted(null);
    setSaved((s) => move(s, from, Math.floor(s.game && s.game.moves > 0 ? Math.max(s.game.seconds, elapsed()) : 0)));
  }, [elapsed]);

  /** lay the puzzle out afresh: the clock and any hint are cleared first */
  const lay = (change: (s: Saved) => Saved) => {
    banked.current = 0; since.current = null; setPeek(false); setHinted(null);
    setSaved(change);
    setScreen('play');
  };
  const begin = (id: string) => lay((s) => newGame(s, id));
  const open = (id: string) => { setChosen(id); setScreen('plate'); };
  const surprise = () => {
    // never hand back the picture already in front of the player
    const showing = screen === 'play' ? game?.picture ?? null : screen === 'plate' ? chosen : null;
    open(randomPicture(IDS, saved, showing));
  };
  const resume = () => { setPeek(false); setHinted(null); setScreen('play'); };
  const askHint = () => {
    if (!game || solved) return;
    const from = hint(game.board);
    if (from === null) return;
    setPeek(false);
    // asking again for the same move costs nothing more
    if (hinted !== from) setSaved(countHint);
    setHinted(from);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      if (e.key === 'Escape') {
        if (screen !== 'gallery') { e.preventDefault(); setScreen('gallery'); }
        return;
      }
      const direction = ARROWS[e.key];
      if (!direction || !playing || solved || peek) return;
      if ((e.target as HTMLElement).closest?.('input, textarea, select')) return;
      e.preventDefault();
      const from = pieceMoving(game!.board, direction);
      if (from !== null) shift(from);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, playing, solved, peek, game, shift]);

  const down = (e: PointerEvent) => { swiped.current = false; swipe.current = { x: e.clientX, y: e.clientY }; };
  const up = (e: PointerEvent) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start || !game || solved || peek) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    swiped.current = true;
    const from = pieceMoving(game.board, Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
    if (from !== null) shift(from);
  };

  const done = useMemo(() => PICTURES.filter((p) => records[p.id]).length, [records]);
  const unfinished = game && !isSolved(game.board) ? game : null;

  /* ── the cabinet ──────────────────────────── */
  const gallery = (
    <>
      <header className="mp__mast">
        <p className="pp__label">A cabinet of illustrations · {PICTURES.length} pressed plates</p>
        <h1 ref={heading} tabIndex={-1}>The Missing Piece</h1>
        <p className="mp__intro">Choose a picture, or leave it to chance, then slide the eight pieces home.</p>
        <button type="button" className="pp__btn pp__btn--main mp__chance" onClick={surprise}>Choose a random picture</button>
        <p className="pp__label mp__tally">{done} of {PICTURES.length} restored</p>
      </header>

      {unfinished && (
        <div className="mp__resume">
          <span className="mp__thumb"><Art picture={BY_ID.get(unfinished.picture)!} /></span>
          <p><span className="pp__label">On the table</span><b>{BY_ID.get(unfinished.picture)!.title}</b> {count(unfinished.moves, 'move')} · {clock(unfinished.seconds)}</p>
          <button type="button" className="pp__btn pp__btn--main" onClick={resume}>Resume</button>
          <button type="button" className="pp__btn" onClick={() => setSaved((s) => ({ ...s, game: null }))}>Put away</button>
        </div>
      )}

      <nav className="mp__index" aria-label="Drawers">
        {DRAWERS.map((d) => (
          <button key={d.id} type="button" onClick={() => document.getElementById(`mp-${d.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
            <i>{d.numeral}</i> {d.name}
          </button>
        ))}
      </nav>

      {DRAWERS.map((d) => (
        <section key={d.id} id={`mp-${d.id}`} className={`mp-drawer mp-drawer--${d.id}`} aria-labelledby={`mp-${d.id}-title`}>
          <header>
            <p className="pp__label">Drawer {d.numeral}</p>
            <h2 id={`mp-${d.id}-title`}>{d.name}</h2>
            <p className="mp-drawer__note">{d.note}</p>
          </header>
          <ul>
            {d.pictures.map((p) => {
              const restored = !!records[p.id];
              return (
                <li key={p.id}>
                  <button type="button" className="mp-print" onClick={() => open(p.id)} aria-label={`${p.title}${restored ? ', restored' : ''}`}>
                    <span className="mp-print__frame"><Art picture={p} /></span>
                    <span className="pp__label">{plateNo(p)}{restored && <em> · ✓ Restored</em>}</span>
                    <span className="mp-print__title">{p.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );

  /* ── one picture ──────────────────────────── */
  let detail = null;
  if (screen === 'plate') {
    const p = BY_ID.get(chosen)!;
    const same = unfinished && unfinished.picture === p.id;
    const best = records[p.id];
    detail = (
      <>
        <button type="button" className="pp__back mp__return" onClick={() => setScreen('gallery')}>← All plates</button>
        <div className="mp__detail">
          <figure className="mp__mount pp__sheet"><Art picture={p} label={p.alt} /></figure>
          <div className="mp__choose">
            <p className="pp__label">Plate {plateNo(p)} · {drawerOf(p).name}</p>
            <h2 ref={heading} tabIndex={-1}>{p.title}</h2>
            <p className="mp__line">Nine squares: eight pieces and one empty space.</p>
            <p className="pp__label mp__best">{best ? `Best ${best.score} · ${count(best.moves, 'move')} · ${clock(best.seconds)}` : 'Not yet restored'}</p>
            <div className="mp__row">
              {same && <button type="button" className="pp__btn pp__btn--main" onClick={resume}>Resume this plate</button>}
              <button type="button" className={`pp__btn${same ? '' : ' pp__btn--main'}`} onClick={() => begin(p.id)}>{same ? 'Shuffle afresh' : 'Shuffle the pieces →'}</button>
              <button type="button" className="pp__btn" onClick={surprise}>Another at random</button>
            </div>
            {unfinished && !same && <p className="mp__fine">Starting this will put away your unfinished {BY_ID.get(unfinished.picture)!.title.toLowerCase()}.</p>}
          </div>
        </div>
      </>
    );
  }

  /* ── the puzzle ───────────────────────────── */
  let table = null;
  if (playing && picture) {
    const gap = game.board.indexOf(0);
    const movable = new Set(neighbours(gap));
    const best = records[picture.id];
    const next = PICTURES[(PICTURES.indexOf(picture) + 1) % PICTURES.length];
    const score = scoreFor(game.moves, seconds, game.hints);
    table = (
      <>
        <button type="button" className="pp__back mp__return" onClick={() => setScreen('gallery')}>← All plates</button>
        <header className="mp__head">
          <div>
            <p className="pp__label">Pressed plate {plateNo(picture)} · 3×3 study</p>
            <h2 ref={heading} tabIndex={-1}>{picture.title}</h2>
          </div>
          <dl className="mp__figures">
            <div><dt className="pp__label">Moves</dt><dd>{game.moves}</dd></div>
            <div><dt className="pp__label">Time</dt><dd>{clock(seconds)}</dd></div>
            <div><dt className="pp__label">Score</dt><dd>{score}</dd></div>
          </dl>
        </header>

        {/* one drawing, referenced by every piece */}
        <svg className="mp__source" width="0" height="0" aria-hidden="true"><defs><g id={artId}>{picture.art}</g></defs></svg>

        <div className="mp__table">
          <div className="mp__mount pp__sheet">
            <div
              className={`mp-board${solved ? ' is-solved' : ''}`} style={{ '--n': SIDE } as CSSProperties}
              role="group" aria-label={solved ? picture.alt : 'Sliding puzzle, three by three'}
              onPointerDown={down} onPointerUp={up} onPointerCancel={() => { swipe.current = null; }}
            >
              {solved || peek ? (
                <span className="mp-board__whole"><Art picture={picture} /></span>
              ) : (
                game.board.map((piece, at) => ({ piece, at })).filter((x) => x.piece !== 0).sort((a, b) => a.piece - b.piece).map(({ piece, at }) => (
                  <button
                    key={piece} type="button" className={`mp-tile${movable.has(at) ? ' is-movable' : ''}${hinted === at ? ' is-hint' : ''}`}
                    style={{ '--col': at % SIDE, '--row': Math.floor(at / SIDE) } as CSSProperties}
                    tabIndex={movable.has(at) ? 0 : -1} aria-disabled={!movable.has(at)}
                    aria-label={`Piece ${piece}, row ${Math.floor(at / SIDE) + 1}, column ${(at % SIDE) + 1}${movable.has(at) ? ', can slide' : ''}${hinted === at ? ', suggested' : ''}`}
                    onClick={(e) => {
                      // the click that ends a swipe is not a second move; keyboard clicks (detail 0) always count
                      const endsSwipe = swiped.current && e.detail > 0;
                      swiped.current = false;
                      if (!endsSwipe) shift(at);
                    }}
                  >
                    <svg viewBox={`${((piece - 1) % SIDE) * STEP} ${Math.floor((piece - 1) / SIDE) * STEP} ${STEP} ${STEP}`} aria-hidden="true"><use href={`#${artId}`} /></svg>
                  </button>
                ))
              )}
              {!solved && !peek && <span className="mp-board__gap" style={{ '--col': gap % SIDE, '--row': Math.floor(gap / SIDE) } as CSSProperties} aria-hidden="true" />}
            </div>
          </div>

          <aside className="mp__side">
            {solved ? (
              <div className="mp__done" role="status">
                <p className="pp__label">Plate restored</p>
                <p className="mp__done-score">{scoreFor(game.moves, game.seconds, game.hints)}</p>
                <p>{count(game.moves, 'move')} in {clock(game.seconds)}{game.hints ? `, with ${count(game.hints, 'hint')}` : ''}.</p>
                {best && <p className="mp__fine">{best.score === scoreFor(game.moves, game.seconds, game.hints) ? 'Your best for this picture.' : `Your best for this picture is ${best.score}.`}</p>}
                <div className="mp__stack">
                  <button type="button" className="pp__btn pp__btn--main" onClick={() => open(next.id)}>Next plate →</button>
                  <button type="button" className="pp__btn" onClick={surprise}>Random picture</button>
                  <button type="button" className="pp__btn" onClick={() => lay(restart)}>Restart this one</button>
                  <button type="button" className="pp__btn" onClick={() => setScreen('gallery')}>Back to the cabinet</button>
                </div>
              </div>
            ) : (
              <>
                <figure className="mp__reference">
                  <Art picture={picture} label={`The finished picture: ${picture.alt}`} />
                  <figcaption className="pp__label">The original</figcaption>
                </figure>
                <div className="mp__tools">
                  <button type="button" className="pp__btn pp__btn--main" onClick={askHint}>Hint</button>
                  <button type="button" className="pp__btn" aria-pressed={peek} onClick={() => { setHinted(null); setPeek((v) => !v); }}>{peek ? 'Hide original' : 'Peek original'}</button>
                  <button type="button" className="pp__btn" onClick={() => lay(restart)}>Restart</button>
                  <button type="button" className="pp__btn" onClick={() => begin(picture.id)}>Reshuffle</button>
                </div>
                <p className="mp__hint" role="status">
                  {hinted !== null && !peek ? `Hint: slide piece ${game.board[hinted]} ${directionOf(game.board, hinted)}.` : ''}
                </p>
                <p className="mp__fine">Tap a piece beside the gap, swipe the board, or use the arrow keys.</p>
                <p className="mp__fine">Score starts at {START_SCORE}, less 4 a move, 2 a second and 25 a hint. Restart repeats this shuffle; Reshuffle deals a new one.</p>
              </>
            )}
          </aside>
        </div>
      </>
    );
  }

  return (
    <div className="pp mp">
      <div className="pp__wrap">
        {screen === 'gallery' && <button type="button" className="pp__back" onClick={onBack}>← Return to desk</button>}
        {table ?? detail ?? gallery}
      </div>
    </div>
  );
}
