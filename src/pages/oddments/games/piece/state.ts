/* THE MISSING PIECE — the one puzzle on the table. Pure functions only. */
import { CELLS, isSolvable, isSolved, shuffleBoard, slide, solvedBoard, type Board } from './slide';

export interface Table {
  version: 3;
  /** id of the one portrait on the table */
  portrait: string;
  board: Board;
  moves: number;
  /** true for a shuffled puzzle; "Restart" lays the picture out whole and clears it */
  shuffled: boolean;
}
export const STORAGE_KEY = 'oddments.missing-piece.portrait';

/** A shuffled puzzle that the player has put back together. */
export const isComplete = (t: Table) => t.shuffled && isSolved(t.board);

/** A portrait laid out and shuffled. `avoid` is an arrangement not to deal again. */
export function deal(portrait: string, random: () => number = Math.random, avoid?: Board): Table {
  let board = shuffleBoard(random);
  while (avoid && board.join() === avoid.join()) board = shuffleBoard(random);
  return { version: 3, portrait, board, moves: 0, shuffled: true };
}

/** Same portrait, new arrangement. */
export const shuffle = (t: Table, random: () => number = Math.random): Table => deal(t.portrait, random, t.board);

/** The next portrait in turn, already shuffled. */
export const changePortrait = (t: Table, ids: readonly string[], random: () => number = Math.random): Table =>
  deal(ids[(ids.indexOf(t.portrait) + 1) % ids.length], random);

/** Same portrait, whole again. */
export const restart = (t: Table): Table => ({ ...t, board: solvedBoard(), moves: 0, shuffled: false });

/** Slide the piece at `from`. A completed puzzle stays as it is. */
export function move(t: Table, from: number): Table {
  if (isComplete(t)) return t;
  const board = slide(t.board, from);
  return board ? { ...t, board, moves: t.moves + 1 } : t;
}

/** Saved progress is accepted only for a known portrait and a reachable nine-place board. */
export function isTable(ids: readonly string[]) {
  return (v: unknown): v is Table => {
    const t = v as Table;
    return !!t && t.version === 3 && ids.includes(t.portrait)
      && Array.isArray(t.board) && t.board.length === CELLS
      && [...t.board].sort((a, b) => a - b).every((n, i) => n === i) && isSolvable(t.board)
      && Number.isInteger(t.moves) && t.moves >= 0 && typeof t.shuffled === 'boolean';
  };
}
