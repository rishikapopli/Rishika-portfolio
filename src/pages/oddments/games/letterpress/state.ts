/* LETTERPRESS — saved progress and its transitions. */
import { MAX_ATTEMPTS, statusOf } from './logic';
import { dailyWord, nextPracticeWord } from './rotation';

export type Mode = 'daily' | 'practice';
export interface Game {
  answer: string;
  guesses: string[];
  /** a replayed word is for fun: it never changes the record */
  replay: boolean;
}
export interface Stats { played: number; wins: number; run: number; best: number; pulls: number[] }
export interface Saved {
  version: 1;
  mode: Mode;
  day: number;
  daily: Game;
  practice: Game;
  practiced: string[];
  counted: string[];
  stats: Stats;
}

export const STORAGE_KEY = 'oddments.letterpress.v1';
export const emptyStats = (): Stats => ({ played: 0, wins: 0, run: 0, best: 0, pulls: Array(MAX_ATTEMPTS).fill(0) });
const fresh = (answer: string): Game => ({ answer, guesses: [], replay: false });

export interface Pools { daily: string[]; practice: string[] }

const isGame = (g: unknown): g is Game => {
  const x = g as Game;
  return !!x && typeof x.answer === 'string' && x.answer.length === 5 && Array.isArray(x.guesses)
    && x.guesses.length <= MAX_ATTEMPTS && x.guesses.every((w) => typeof w === 'string' && w.length === 5);
};
export function isSaved(v: unknown): v is Saved {
  const s = v as Saved;
  return !!s && s.version === 1 && (s.mode === 'daily' || s.mode === 'practice') && typeof s.day === 'number'
    && isGame(s.daily) && isGame(s.practice) && Array.isArray(s.practiced) && Array.isArray(s.counted)
    && !!s.stats && Array.isArray(s.stats.pulls) && s.stats.pulls.length === MAX_ATTEMPTS;
}

/** Restore a visit: keep progress, and move on to the new daily word if the date has changed. */
export function restore(saved: Saved | null, day: number, pools: Pools, random: () => number = Math.random): Saved {
  if (!saved) {
    const first = nextPracticeWord(pools.practice, [], random);
    return {
      version: 1, mode: 'daily', day, daily: fresh(dailyWord(day, pools.daily)),
      practice: fresh(first.word), practiced: first.played, counted: [], stats: emptyStats(),
    };
  }
  const answer = dailyWord(day, pools.daily);
  if (saved.day === day && saved.daily.answer === answer) return saved;
  return { ...saved, day, daily: fresh(answer) };
}

/** Add an accepted guess to the active game, counting the result the first time a word is finished. */
export function addGuess(saved: Saved, word: string): Saved {
  const game = saved[saved.mode];
  if (statusOf(game.guesses, game.answer) !== 'playing') return saved;
  const next: Game = { ...game, guesses: [...game.guesses, word] };
  const status = statusOf(next.guesses, next.answer);
  const out: Saved = { ...saved, [saved.mode]: next };
  const id = saved.mode === 'daily' ? `d${saved.day}` : `p${next.answer}`;
  if (status === 'playing' || next.replay || saved.counted.includes(id)) return out;

  const stats: Stats = { ...saved.stats, pulls: saved.stats.pulls.slice() };
  stats.played += 1;
  if (status === 'won') {
    stats.wins += 1;
    stats.run += 1;
    stats.best = Math.max(stats.best, stats.run);
    stats.pulls[next.guesses.length - 1] += 1;
  } else {
    stats.run = 0;
  }
  return { ...out, stats, counted: [...saved.counted.slice(-400), id] };
}

export function replayGame(saved: Saved): Saved {
  return { ...saved, [saved.mode]: { answer: saved[saved.mode].answer, guesses: [], replay: true } };
}

export function newPractice(saved: Saved, pools: Pools, random: () => number = Math.random): Saved {
  const next = nextPracticeWord(pools.practice, saved.practiced, random);
  return { ...saved, mode: 'practice', practice: fresh(next.word), practiced: next.played };
}
