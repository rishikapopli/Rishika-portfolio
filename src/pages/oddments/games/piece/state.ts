/* THE MISSING PIECE — saved progress and records. Pure functions only. */
import { CELLS, isSolvable, isSolved, scoreFor, shuffleBoard, slide, type Board } from './slide';

export interface Game {
  picture: string;
  /** the arrangement this attempt began with, for "Restart" */
  start: Board;
  board: Board;
  moves: number;
  seconds: number;
  hints: number;
}
export interface Best { score: number; moves: number; seconds: number }
export interface Saved {
  version: 2;
  game: Game | null;
  /** best finished attempt per picture */
  records: Record<string, Best>;
}
export const STORAGE_KEY = 'oddments.missing-piece.3x3';
export const blank: Saved = { version: 2, game: null, records: {} };

/** Nine positions, each number once, and reachable from the solved picture. */
const isBoard = (b: unknown): b is Board => Array.isArray(b) && b.length === CELLS
  && [...b].sort((x, y) => x - y).every((v, i) => v === i) && isSolvable(b as Board);

function isGame(g: unknown): g is Game {
  const x = g as Game;
  return !!x && typeof x.picture === 'string' && isBoard(x.start) && isBoard(x.board)
    && typeof x.moves === 'number' && typeof x.seconds === 'number' && typeof x.hints === 'number';
}
export function isSaved(v: unknown): v is Saved {
  const s = v as Saved;
  return !!s && s.version === 2 && (s.game === null || isGame(s.game)) && !!s.records && typeof s.records === 'object';
}

const lay = (picture: string, start: Board): Game => ({ picture, start, board: start.slice(), moves: 0, seconds: 0, hints: 0 });

/** A picture, freshly shuffled. */
export const newGame = (saved: Saved, picture: string, random: () => number = Math.random): Saved => ({ ...saved, game: lay(picture, shuffleBoard(random)) });

/** The same shuffle again, from the beginning. */
export const restart = (saved: Saved): Saved => (saved.game ? { ...saved, game: lay(saved.game.picture, saved.game.start) } : saved);

export function countHint(saved: Saved): Saved {
  const game = saved.game;
  return !game || isSolved(game.board) ? saved : { ...saved, game: { ...game, hints: game.hints + 1 } };
}

/** Slide a piece. A finished board no longer moves; finishing one records the best score. */
export function move(saved: Saved, from: number, seconds: number): Saved {
  const game = saved.game;
  if (!game || isSolved(game.board)) return saved;
  const board = slide(game.board, from);
  if (!board) return saved;
  const next: Game = { ...game, board, moves: game.moves + 1, seconds };
  if (!isSolved(board)) return { ...saved, game: next };
  const result: Best = { score: scoreFor(next.moves, seconds, next.hints), moves: next.moves, seconds };
  const old = saved.records[game.picture];
  return { ...saved, game: next, records: { ...saved.records, [game.picture]: !old || result.score > old.score ? result : old } };
}

/** A picture chosen by chance: not the one named, and one not yet restored while any remain. */
export function randomPicture(ids: readonly string[], saved: Saved, except: string | null, random: () => number = Math.random): string {
  const others = ids.filter((id) => id !== except);
  const fresh = others.filter((id) => !saved.records[id]);
  const pool = fresh.length ? fresh : others;
  return pool[Math.floor(random() * pool.length)];
}
