/*
 * One HTML5 audio element for the room. Every value reported here comes from the element
 * itself: "playing" only once sound is running, and time only as far as it has got.
 */
import { useCallback, useEffect, useRef, useState } from 'react';

export type AudioStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

export interface AudioState {
  src: string;
  status: AudioStatus;
  /** seconds */
  time: number;
  /** seconds; 0 until the file has said */
  duration: number;
  error: string;
}
const EMPTY: AudioState = { src: '', status: 'idle', time: 0, duration: 0, error: '' };

export function useAudioPlayer(onEnded: () => void) {
  const element = useRef<HTMLAudioElement | null>(null);
  const loaded = useRef('');
  const ended = useRef(onEnded);
  ended.current = onEnded;
  const [state, setState] = useState<AudioState>(EMPTY);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    element.current = audio;
    const set = (patch: Partial<AudioState>) => setState((s) => ({ ...s, ...patch }));
    const length = () => (Number.isFinite(audio.duration) ? audio.duration : 0);
    const handlers: Record<string, () => void> = {
      playing: () => set({ status: 'playing', error: '' }),
      // stalled for data while meant to be playing: not "playing" until sound resumes
      waiting: () => !audio.paused && set({ status: 'loading' }),
      pause: () => setState((s) => (s.status === 'error' ? s : { ...s, status: 'paused' })),
      timeupdate: () => set({ time: audio.currentTime }),
      seeked: () => set({ time: audio.currentTime }),
      loadedmetadata: () => set({ duration: length() }),
      durationchange: () => set({ duration: length() }),
      ended: () => {
        set({ status: 'paused', time: length() });
        ended.current();
      },
      error: () => {
        if (!loaded.current) return;
        set({
          status: 'error',
          error: audio.error?.code === MediaError.MEDIA_ERR_NETWORK ? 'The connection dropped' : 'This audio file couldn’t be loaded',
        });
      },
    };
    Object.entries(handlers).forEach(([name, fn]) => audio.addEventListener(name, fn));
    return () => {
      // leaving the room: stop the sound and let the file go
      Object.entries(handlers).forEach(([name, fn]) => audio.removeEventListener(name, fn));
      audio.pause();
      loaded.current = '';
      audio.removeAttribute('src');
      audio.load();
      element.current = null;
    };
  }, []);

  /** Puts a file on without starting it. An empty address clears the deck. */
  const load = useCallback((src: string) => {
    const audio = element.current;
    if (!audio || loaded.current === src) return;
    loaded.current = src;
    audio.pause();
    if (src) audio.src = src;
    else audio.removeAttribute('src');
    audio.load();
    setState({ ...EMPTY, src });
  }, []);

  /** Call from a visitor's action. */
  const play = useCallback(
    (src: string) => {
      const audio = element.current;
      if (!audio || !src) return;
      load(src);
      if (audio.error) audio.load(); // a failed file gets another try
      setState((s) => ({ ...s, status: 'loading', error: '' }));
      audio.play().catch((e: DOMException) => {
        if (loaded.current !== src || e.name === 'AbortError') return; // another record was put on
        setState((s) => ({
          ...s,
          status: 'error',
          error: e.name === 'NotAllowedError' ? 'Press play once more' : 'This audio file couldn’t be loaded',
        }));
      });
    },
    [load],
  );

  const pause = useCallback(() => element.current?.pause(), []);

  const seek = useCallback((seconds: number) => {
    const audio = element.current;
    if (!audio || !Number.isFinite(audio.duration)) return;
    audio.currentTime = Math.max(0, Math.min(audio.duration, seconds));
    setState((s) => ({ ...s, time: audio.currentTime }));
  }, []);

  return { ...state, load, play, pause, seek };
}
