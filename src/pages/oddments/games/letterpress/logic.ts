/* LETTERPRESS — game rules. Pure functions only: no React, no storage, no word lists. */

export const WORD_LENGTH = 5;
export const MAX_ATTEMPTS = 6;

export type Mark = 'correct' | 'present' | 'absent';
export type Status = 'playing' | 'won' | 'lost';
export type GuessProblem = 'short' | 'unknown' | 'repeat' | 'finished';

/**
 * Colour a guess against the answer.
 * Exact positions are claimed first; each remaining letter of the answer can then satisfy only one
 * misplaced letter, working left to right. So a repeated letter is never marked more often than
 * it occurs in the answer.
 */
export function evaluate(guess: string, answer: string): Mark[] {
  const marks: Mark[] = Array(answer.length).fill('absent');
  const unclaimed: Record<string, number> = {};
  for (let i = 0; i < answer.length; i += 1) {
    if (guess[i] === answer[i]) marks[i] = 'correct';
    else unclaimed[answer[i]] = (unclaimed[answer[i]] ?? 0) + 1;
  }
  for (let i = 0; i < answer.length; i += 1) {
    const letter = guess[i];
    if (marks[i] !== 'correct' && unclaimed[letter] > 0) {
      marks[i] = 'present';
      unclaimed[letter] -= 1;
    }
  }
  return marks;
}

const RANK: Record<Mark, number> = { absent: 0, present: 1, correct: 2 };

/** The best thing learnt about each letter so far, for the on-screen keyboard. */
export function keyboardMarks(guesses: readonly string[], answer: string): Record<string, Mark> {
  const keys: Record<string, Mark> = {};
  for (const guess of guesses) {
    evaluate(guess, answer).forEach((mark, i) => {
      const letter = guess[i];
      if (!(letter in keys) || RANK[mark] > RANK[keys[letter]]) keys[letter] = mark;
    });
  }
  return keys;
}

export function statusOf(guesses: readonly string[], answer: string): Status {
  if (guesses.includes(answer)) return 'won';
  return guesses.length >= MAX_ATTEMPTS ? 'lost' : 'playing';
}

/** Why a guess cannot be submitted, or null if it can. */
export function checkGuess(
  word: string, guesses: readonly string[], answer: string, isWord: (w: string) => boolean,
): GuessProblem | null {
  if (statusOf(guesses, answer) !== 'playing') return 'finished';
  if (word.length !== WORD_LENGTH) return 'short';
  if (!isWord(word)) return 'unknown';
  if (guesses.includes(word)) return 'repeat';
  return null;
}

export const PROBLEM_TEXT: Record<GuessProblem, (word: string) => string> = {
  short: () => 'Five letters are needed.',
  unknown: (w) => `${w.toUpperCase()} is not in the word list.`,
  repeat: (w) => `You have already pulled ${w.toUpperCase()}.`,
  finished: () => 'This edition is finished.',
};
