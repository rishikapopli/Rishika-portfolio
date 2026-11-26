/* LETTERPRESS — which word comes next. */
import { mulberry32, shuffle } from '../storage';

/** The answer list is shuffled once, always the same way. */
const SEED = 20261126;
/** The first DAILY_POOL words of that shuffle are dailies; the rest are kept for practice. */
export const DAILY_POOL = 1000;
/** Edition N° 1. */
const FIRST_DAY = Date.UTC(2026, 10, 26) / 86_400_000;

export function pools(answers: readonly string[]) {
  const order = shuffle(answers, mulberry32(SEED));
  const cut = Math.min(DAILY_POOL, Math.ceil(order.length * 0.6));
  return { daily: order.slice(0, cut), practice: order.slice(cut) };
}

/** Whole days in the player's own time zone, so the word changes at their midnight. */
export function dayNumber(date: Date): number {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000;
}

export const editionNumber = (day: number) => day - FIRST_DAY + 1;

export function dailyWord(day: number, daily: readonly string[]): string {
  const n = daily.length;
  return daily[(((day - FIRST_DAY) % n) + n) % n];
}

/**
 * A practice word that has not been played. Once every one has been used the record starts over,
 * still avoiding the word just finished.
 */
export function nextPracticeWord(
  practice: readonly string[], played: readonly string[], random: () => number = Math.random,
): { word: string; played: string[] } {
  const seen = new Set(played);
  let history = played.slice();
  let open = practice.filter((w) => !seen.has(w));
  if (open.length === 0) {
    const last = played[played.length - 1];
    open = practice.filter((w) => w !== last);
    history = [];
  }
  const word = open[Math.floor(random() * open.length)];
  return { word, played: [...history, word] };
}
