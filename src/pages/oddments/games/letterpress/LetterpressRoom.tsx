import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { useReducedMotion } from '../../../../hooks/useReducedMotion';
import { load, save } from '../storage';
import { ANSWERS } from './words-answers';
import { GUESSES } from './words-guesses';
import {
  MAX_ATTEMPTS, PROBLEM_TEXT, WORD_LENGTH, checkGuess, evaluate, keyboardMarks, statusOf, type Mark,
} from './logic';
import { dayNumber, editionNumber, pools } from './rotation';
import {
  STORAGE_KEY, addGuess, isSaved, newPractice, replayGame, restore, type Mode, type Saved,
} from './state';
import '../paper.css';
import './letterpress.css';

const DICTIONARY = new Set(GUESSES.split(' '));
const POOLS = pools(ANSWERS);
const isWord = (w: string) => DICTIONARY.has(w);

const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
const SAY: Record<Mark, string> = { correct: 'right place', present: 'elsewhere in the word', absent: 'not in the word' };
// spelled out: the display face draws a 1 much like a capital I
const PULLS = ['one pull', 'two pulls', 'three pulls', 'four pulls', 'five pulls', 'six pulls'];
const FLIP_STEP = 170;
const FLIP_TIME = 520;
const today = () => dayNumber(new Date());

function Tile({ letter, mark, index, flipping }: { letter: string; mark?: Mark; index: number; flipping: boolean }) {
  return (
    <span
      className={`lp-tile${letter ? ' is-set' : ''}${mark ? ` is-${mark}` : ''}${flipping ? ' is-flipping' : ''}`}
      style={{ '--i': index } as CSSProperties}
      aria-label={letter ? `${letter.toUpperCase()}${mark ? `, ${SAY[mark]}` : ''}` : 'empty'}
      role="img"
    >
      {letter}
    </span>
  );
}

export default function LetterpressRoom({ onBack }: { onBack: () => void }) {
  const reduced = useReducedMotion();
  const [saved, setSaved] = useState<Saved>(() => restore(load(STORAGE_KEY, isSaved), today(), POOLS));
  const [draft, setDraft] = useState('');
  const [note, setNote] = useState<{ text: string; bad: boolean; n: number }>({ text: '', bad: false, n: 0 });
  const [flipping, setFlipping] = useState<number | null>(null);
  const [spoken, setSpoken] = useState('');
  const timer = useRef<number>(0);
  const bed = useRef<HTMLElement>(null);

  const game = saved[saved.mode];
  const status = statusOf(game.guesses, game.answer);
  const over = status !== 'playing' && flipping === null;
  // the keyboard learns a row's colours only once that row has turned over
  const shown = flipping === null ? game.guesses : game.guesses.slice(0, flipping);
  const keys = useMemo(() => keyboardMarks(shown, game.answer), [shown, game.answer]);

  useEffect(() => { save(STORAGE_KEY, saved); }, [saved]);
  useEffect(() => { bed.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  // a tab left open overnight moves on to the new word when it is looked at again
  useEffect(() => {
    const wake = () => { if (document.visibilityState === 'visible') setSaved((s) => restore(s, today(), POOLS)); };
    document.addEventListener('visibilitychange', wake);
    return () => document.removeEventListener('visibilitychange', wake);
  }, []);

  const clearTurn = () => {
    window.clearTimeout(timer.current);
    setFlipping(null); setDraft(''); setNote({ text: '', bad: false, n: 0 }); setSpoken('');
  };
  const change = (next: (s: Saved) => Saved) => {
    clearTurn();
    setSaved(next);
    bed.current?.focus({ preventScroll: true });
  };

  const press = useCallback((key: string) => {
    if (status !== 'playing' || flipping !== null) return;
    if (key === 'backspace') { setDraft((d) => d.slice(0, -1)); setNote((n) => ({ ...n, text: '', bad: false })); return; }
    if (key === 'enter') {
      const problem = checkGuess(draft, game.guesses, game.answer, isWord);
      if (problem) { setNote((n) => ({ text: PROBLEM_TEXT[problem](draft), bad: true, n: n.n + 1 })); return; }
      const row = game.guesses.length;
      const word = draft;
      const marks = evaluate(word, game.answer);
      setSaved((s) => addGuess(s, word));
      setDraft('');
      setNote((n) => ({ ...n, text: '', bad: false }));
      const finish = () => {
        setFlipping(null);
        setSpoken(`Pull ${row + 1}: ${word.split('').map((l, i) => `${l.toUpperCase()} ${SAY[marks[i]]}`).join(', ')}.`);
      };
      if (reduced) { finish(); return; }
      setFlipping(row);
      timer.current = window.setTimeout(finish, FLIP_STEP * (WORD_LENGTH - 1) + FLIP_TIME);
      return;
    }
    if (/^[a-z]$/.test(key)) {
      setDraft((d) => (d.length < WORD_LENGTH ? d + key : d));
      setNote((n) => ({ ...n, text: '', bad: false }));
    }
  }, [status, flipping, draft, game, reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      const target = e.target as HTMLElement;
      if (target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      if (e.key === 'Enter') {
        // a button reached with the keyboard keeps its own Enter
        if (target.closest?.('button, a') && target.matches(':focus-visible')) return;
        e.preventDefault(); press('enter');
      } else if (e.key === 'Backspace') {
        e.preventDefault(); press('backspace');
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        press(e.key.toLowerCase());
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [press]);

  const edition = editionNumber(saved.day);
  const dateLabel = new Date(saved.day * 86_400_000).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const pull = Math.min(game.guesses.length + (status === 'playing' ? 1 : 0), MAX_ATTEMPTS);
  const { stats } = saved;
  const most = Math.max(1, ...stats.pulls);
  const switchTo = (mode: Mode) => { if (mode !== saved.mode) change((s) => ({ ...s, mode })); };
  // keeps pointer clicks from moving focus, so physical Enter still submits afterwards
  const holdFocus = (e: React.MouseEvent) => e.preventDefault();

  return (
    <div className="pp lp">
      <div className="pp__wrap">
        <button type="button" className="pp__back" onClick={onBack}>← Return to desk</button>

        <div className="lp__spread">
          {/* the clipping */}
          <section className="lp__bed pp__sheet" ref={bed} tabIndex={-1} aria-label="Game board">
            <header className="lp__mast">
              <p className="pp__label">
                The daily oddity · {saved.mode === 'daily' ? `Edition N° ${String(edition).padStart(3, '0')}` : 'Practice proofs'}
              </p>
              <h1>Letterpress</h1>
              <p className="lp__intro">{saved.mode === 'daily' ? `Five letters, six pulls. ${dateLabel}.` : 'Five letters, six pulls. A spare word to practise on.'}</p>
              <div className="lp__modes" role="group" aria-label="Choose a puzzle">
                <button type="button" aria-pressed={saved.mode === 'daily'} onClick={() => switchTo('daily')}>Today’s edition</button>
                <button type="button" aria-pressed={saved.mode === 'practice'} onClick={() => switchTo('practice')}>Practice proofs</button>
              </div>
            </header>

            <div className="lp__progress">
              <span>{status === 'playing' ? `Pull ${pull} of ${MAX_ATTEMPTS}` : `${game.guesses.length} of ${MAX_ATTEMPTS} pulls used`}{game.replay ? ' · replay, not recorded' : ''}</span>
              <span className="lp__pips" aria-hidden="true">
                {Array.from({ length: MAX_ATTEMPTS }, (_, i) => (
                  <i key={i} className={i < game.guesses.length ? 'is-used' : i === game.guesses.length && status === 'playing' ? 'is-now' : ''} />
                ))}
              </span>
            </div>

            <div className="lp__board">
              {Array.from({ length: MAX_ATTEMPTS }, (_, r) => {
                const done = r < game.guesses.length;
                const active = r === game.guesses.length && status === 'playing';
                const word = done ? game.guesses[r] : active ? draft : '';
                const marks = done ? evaluate(word, game.answer) : undefined;
                return (
                  <div
                    key={`${r}-${active ? note.n : 0}`}
                    className={`lp__row${active && note.bad ? ' is-refused' : ''}${status === 'won' && r === game.guesses.length - 1 && flipping === null ? ' is-winner' : ''}`}
                  >
                    <span className="lp__num" aria-hidden="true">{r + 1}</span>
                    {Array.from({ length: WORD_LENGTH }, (_, i) => (
                      <Tile key={i} index={i} letter={word[i] ?? ''} mark={marks?.[i]} flipping={flipping === r} />
                    ))}
                  </div>
                );
              })}
            </div>

            <p className={`lp__note${note.bad ? ' is-bad' : ''}`} role="status">{note.text}</p>
            <p className="pp__sr" aria-live="polite">{spoken}</p>

            {over ? (
              <div className={`lp__result is-${status}`} role="region" aria-label="Result">
                <p className="lp__verdict">{status === 'won' ? 'Pressed!' : 'Out of pulls'}</p>
                <p className="lp__line">
                  {status === 'won'
                    ? `You found it in ${PULLS[game.guesses.length - 1]}.`
                    : 'The word was'}
                </p>
                <div className="lp__answer" aria-label={`The word was ${game.answer.toUpperCase()}`} role="img">
                  {game.answer.split('').map((l, i) => <span key={i} aria-hidden="true">{l}</span>)}
                </div>
                <div className="lp__actions">
                  <button type="button" className="pp__btn pp__btn--main" onClick={() => change((s) => newPractice(s, POOLS))}>New practice word →</button>
                  <button type="button" className="pp__btn" onClick={() => change(replayGame)}>Replay this word</button>
                </div>
                {saved.mode === 'daily' && <p className="lp__line lp__line--small">A new edition arrives at midnight.</p>}
              </div>
            ) : (
              <div className="lp__keys" role="group" aria-label="Keyboard">
                {ROWS.map((row, r) => (
                  <div key={row} className="lp__keyrow">
                    {r === 2 && <button type="button" className="lp-key lp-key--wide" onMouseDown={holdFocus} onClick={() => press('enter')}>Enter</button>}
                    {row.split('').map((k) => (
                      <button
                        key={k} type="button" className={`lp-key${keys[k] ? ` is-${keys[k]}` : ''}`}
                        aria-label={`${k.toUpperCase()}${keys[k] ? `, ${SAY[keys[k]]}` : ''}`}
                        onMouseDown={holdFocus} onClick={() => press(k)}
                      >
                        {k}
                      </button>
                    ))}
                    {r === 2 && <button type="button" className="lp-key lp-key--wide" aria-label="Backspace" onMouseDown={holdFocus} onClick={() => press('backspace')}>⌫</button>}
                  </div>
                ))}
                {status === 'playing' && saved.mode === 'practice' && (
                  <button type="button" className="lp__skip" onClick={() => change((s) => newPractice(s, POOLS))}>Skip to a different word</button>
                )}
              </div>
            )}
          </section>

          <aside className="lp__margin lp__margin--key">
            <section aria-labelledby="lp-key-title">
              <h2 id="lp-key-title">Reading a proof</h2>
              <ul className="lp__legend">
                <li><Tile letter="a" mark="correct" index={0} flipping={false} /><span><b>Green.</b> Right letter, right place.</span></li>
                <li><Tile letter="b" mark="present" index={0} flipping={false} /><span><b>Yellow.</b> In the word, but somewhere else.</span></li>
                <li><Tile letter="c" mark="absent" index={0} flipping={false} /><span><b>Grey.</b> Not in the word, or no more copies of it.</span></li>
              </ul>
              <p className="lp__small">Type on your keyboard or tap the keys. Enter pulls a proof, Backspace removes a letter. Only real words are accepted.</p>
            </section>
          </aside>
          <aside className="lp__margin lp__margin--record">
            <section aria-labelledby="lp-record-title">
              <h2 id="lp-record-title">Your record</h2>
              <dl className="lp__stats">
                <div><dt>Played</dt><dd>{stats.played}</dd></div>
                <div><dt>Solved</dt><dd>{stats.played ? Math.round((stats.wins / stats.played) * 100) : 0}%</dd></div>
                <div><dt>Run</dt><dd>{stats.run}</dd></div>
                <div><dt>Best</dt><dd>{stats.best}</dd></div>
              </dl>
              {stats.wins === 0 ? (
                <p className="lp__small">Solve a word to see how many pulls you usually need.</p>
              ) : (
                <ol className="lp__dist" aria-label="Words solved by number of pulls">
                  {stats.pulls.map((count, i) => (
                    <li key={i}>
                      <span>{i + 1}</span>
                      <i style={{ width: `${(count / most) * 100}%` }} className={status === 'won' && game.guesses.length === i + 1 && !game.replay ? 'is-this' : ''} />
                      <b>{count}</b>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
