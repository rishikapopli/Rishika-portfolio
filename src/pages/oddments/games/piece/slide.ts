/*
 * THE MISSING PIECE — the 3 × 3 sliding puzzle. Pure functions only.
 * A board lists nine positions, row by row, holding piece numbers 1 … 8 and 0 for the empty space.
 * Solved: the pieces in reading order with the space last, bottom right.
 */
export const SIDE = 3;
export const CELLS = SIDE * SIDE;
export type Board = number[];

export const solvedBoard = (): Board => Array.from({ length: CELLS }, (_, i) => (i + 1) % CELLS);
export const isSolved = (board: Board) => board.every((v, i) => v === (i + 1) % CELLS);
const rowOf = (at: number) => Math.floor(at / SIDE);
const colOf = (at: number) => at % SIDE;

/** Positions beside `at` (never wrapping from one row to the next). */
export function neighbours(at: number): number[] {
  const out: number[] = [];
  if (rowOf(at) > 0) out.push(at - SIDE);
  if (rowOf(at) < SIDE - 1) out.push(at + SIDE);
  if (colOf(at) > 0) out.push(at - 1);
  if (colOf(at) < SIDE - 1) out.push(at + 1);
  return out;
}

/** Slide the piece at `from` into the space, or null if it is not beside the space. */
export function slide(board: Board, from: number): Board | null {
  const gap = board.indexOf(0);
  if (!neighbours(gap).includes(from)) return null;
  const next = board.slice();
  next[gap] = board[from];
  next[from] = 0;
  return next;
}

export type Direction = 'up' | 'down' | 'left' | 'right';
/** The position whose piece would travel in `direction` into the space (arrow keys and swipes). */
export function pieceMoving(board: Board, direction: Direction): number | null {
  const gap = board.indexOf(0);
  if (direction === 'up') return rowOf(gap) < SIDE - 1 ? gap + SIDE : null;
  if (direction === 'down') return rowOf(gap) > 0 ? gap - SIDE : null;
  if (direction === 'left') return colOf(gap) < SIDE - 1 ? gap + 1 : null;
  return colOf(gap) > 0 ? gap - 1 : null;
}

/** Which way the piece at `from` will travel when it slides into the space. */
export function directionOf(board: Board, from: number): Direction {
  const step = board.indexOf(0) - from;
  if (step === -SIDE) return 'up';
  if (step === SIDE) return 'down';
  return step === -1 ? 'left' : 'right';
}

/** How far the pieces are from home, counted in single steps. */
export function distance(board: Board): number {
  let sum = 0;
  for (let i = 0; i < CELLS; i += 1) {
    const home = board[i] - 1;
    if (home >= 0) sum += Math.abs(rowOf(home) - rowOf(i)) + Math.abs(colOf(home) - colOf(i));
  }
  return sum;
}

/** Parity test: true if legal slides can reach the solved board. */
export function isSolvable(board: Board): boolean {
  const pieces = board.filter((v) => v !== 0);
  let inversions = 0;
  for (let i = 0; i < pieces.length; i += 1) {
    for (let j = i + 1; j < pieces.length; j += 1) if (pieces[i] > pieces[j]) inversions += 1;
  }
  return inversions % 2 === 0;
}

/**
 * Shuffle by making real moves from the solved board, so every shuffle can be solved.
 * It keeps going until the pieces are properly scattered.
 */
export function shuffleBoard(random: () => number = Math.random): Board {
  let board = solvedBoard();
  let came = -1;
  for (let step = 0; step < 180 || distance(board) < CELLS; step += 1) {
    const gap = board.indexOf(0);
    const choices = neighbours(gap).filter((p) => p !== came);
    board = slide(board, choices[Math.floor(random() * choices.length)])!;
    came = gap;
  }
  return board;
}

/**
 * The next move on a shortest route home: the position of the piece to slide, or null if the board
 * is already solved (or could never be). Searches deeper and deeper, pruned by `distance`.
 */
export function hint(board: Board): number | null {
  if (isSolved(board) || !isSolvable(board)) return null;
  const work = board.slice();
  const route: number[] = [];
  /* returns true on reaching home, otherwise the smallest estimate that went over the limit */
  const search = (gap: number, travelled: number, came: number, limit: number): true | number => {
    const away = distance(work);
    if (travelled + away > limit) return travelled + away;
    if (away === 0) return true;
    let over = Infinity;
    for (const from of neighbours(gap)) {
      if (from === came) continue;
      work[gap] = work[from];
      work[from] = 0;
      route.push(from);
      const found = search(from, travelled + 1, gap, limit);
      if (found === true) return true;
      route.pop();
      work[from] = work[gap];
      work[gap] = 0;
      over = Math.min(over, found);
    }
    return over;
  };
  let limit = distance(board);
  for (;;) {
    const found = search(board.indexOf(0), 0, -1, limit);
    if (found === true) return route[0];
    limit = found;
  }
}

export const START_SCORE = 1000;
/** 1000, less 4 for every move, 2 for every second and 25 for every hint; never below 100. */
export const scoreFor = (moves: number, seconds: number, hints: number) => Math.max(100, START_SCORE - 4 * moves - 2 * seconds - 25 * hints);

export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
