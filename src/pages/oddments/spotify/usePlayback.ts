/*
 * Playback on Spotify, driven by the room's own controls.
 *
 *  · This browser joins as a device through the Web Playback SDK (Premium only).
 *  · Playback on any other device is read and controlled through the Web API (Connect).
 *
 * What the room shows as playing, and how far in, is what Spotify reports, never a guess
 * made from a button press.
 * https://developer.spotify.com/documentation/web-playback-sdk/reference
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { spotify, SpotifyError } from './api';
import { accessToken, signOut } from './auth';
import { SDK_URL } from './config';

export const BROWSER_NAME = 'AFTERHOURS (this browser)';
/** how often another device is asked what it is doing */
const POLL_MS = 3000;
/** with no word for this long, another device is no longer shown as playing */
const STALE_MS = 10_000;

export interface Playing {
  deviceId: string;
  deviceName: string;
  /** Spotify's id for the song, and the id it was asked for under, if different */
  ids: string[];
  title: string;
  artists: string[];
  paused: boolean;
  /** milliseconds, as of `at` */
  position: number;
  duration: number;
  at: number;
}
export interface Device {
  id: string;
  name: string;
  active: boolean;
  /** Spotify accepts no commands for it */
  restricted: boolean;
}
export type PlayerStatus = 'off' | 'starting' | 'ready' | 'no-browser' | 'premium';

/* ───────── the parts of Spotify's player that are used ───────── */

interface SdkTrack {
  id: string | null;
  name: string;
  duration_ms?: number;
  linked_from?: { id?: string | null };
  artists: { name: string }[];
}
interface SdkState {
  paused: boolean;
  position: number;
  duration?: number;
  track_window: { current_track: SdkTrack | null };
}
interface SdkPlayer {
  connect(): Promise<boolean>;
  disconnect(): void;
  addListener(event: string, fn: (detail: never) => void): void;
  getCurrentState(): Promise<SdkState | null>;
  pause(): Promise<void>;
  resume(): Promise<void>;
  seek(ms: number): Promise<void>;
  nextTrack(): Promise<void>;
  previousTrack(): Promise<void>;
  activateElement?(): Promise<void>;
}
interface Sdk {
  Player: new (options: { name: string; volume: number; getOAuthToken: (give: (token: string) => void) => void }) => SdkPlayer;
}
declare global {
  interface Window {
    Spotify?: Sdk;
    onSpotifyWebPlaybackSDKReady?: () => void;
  }
}

let loading: Promise<Sdk> | null = null;
function loadSdk() {
  if (window.Spotify) return Promise.resolve(window.Spotify);
  return (loading ??= new Promise<Sdk>((resolve, reject) => {
    const script = document.createElement('script');
    window.onSpotifyWebPlaybackSDKReady = () => resolve(window.Spotify!);
    script.src = SDK_URL;
    script.async = true;
    script.onerror = () => {
      loading = null;
      script.remove();
      reject(new Error('sdk'));
    };
    document.body.appendChild(script);
  }));
}

function fromSdk(state: SdkState | null, deviceId: string): Playing | null {
  const track = state?.track_window?.current_track;
  if (!state || !track) return null;
  return {
    deviceId,
    deviceName: BROWSER_NAME,
    ids: [track.id, track.linked_from?.id].filter((v): v is string => Boolean(v)),
    title: track.name,
    artists: track.artists.map((a) => a.name),
    paused: state.paused,
    position: state.position,
    duration: state.duration || track.duration_ms || 0,
    at: Date.now(),
  };
}

interface ApiState {
  device?: { id: string | null; name: string };
  is_playing: boolean;
  progress_ms: number | null;
  item?: { id: string | null; name: string; duration_ms: number; linked_from?: { id?: string }; artists?: { name: string }[] } | null;
}
interface ApiDevices {
  devices: { id: string | null; name: string; is_active: boolean; is_restricted: boolean }[];
}

export function usePlayback(connected: boolean) {
  const [status, setStatus] = useState<PlayerStatus>('off');
  const [message, setMessage] = useState('');
  const [browserId, setBrowserId] = useState('');
  const [others, setOthers] = useState<Device[]>([]);
  const [choice, setChoice] = useState('');
  /** what this browser is playing; null when playback isn't here */
  const [here, setHere] = useState<Playing | null>(null);
  /** what another device is playing */
  const [away, setAway] = useState<Playing | null>(null);
  const [busy, setBusy] = useState(false);
  const [, beat] = useState(0);
  const player = useRef<SdkPlayer | null>(null);
  const browser = useRef('');
  const premium = useRef(false);

  const needsPremium = useCallback(() => {
    premium.current = true;
    player.current?.disconnect();
    player.current = null;
    browser.current = '';
    setStatus('premium');
    setMessage('');
    setBrowserId('');
    setHere(null);
    setAway(null);
  }, []);

  const report = useCallback(
    (e: unknown) => {
      if (!(e instanceof SpotifyError)) return setMessage('Spotify didn’t respond. Try again.');
      if (e.status === 403 && (e.reason === 'PREMIUM_REQUIRED' || /premium/i.test(e.message))) return needsPremium();
      if (e.status === 404) return setMessage('Spotify can’t reach that device. Choose another, or open Spotify on it.');
      setMessage(e.status === 403 ? `Spotify refused: ${e.message}` : e.message);
    },
    [needsPremium],
  );

  /* ── this browser as a device ── */
  useEffect(() => {
    premium.current = false;
    setMessage('');
    if (!connected) {
      setStatus('off');
      setChoice('');
      setOthers([]);
      setAway(null);
      return;
    }
    let live = true;
    let mine: SdkPlayer | null = null;
    setStatus('starting');
    /** carry on without a player in this browser; other devices may still work */
    const without = (why: string) => {
      if (!live || premium.current) return;
      setStatus('no-browser');
      setMessage(why);
    };
    const slow = window.setTimeout(() => without('The player in this browser didn’t start. Other Spotify devices can still be used.'), 15_000);
    const settled = () => window.clearTimeout(slow);

    loadSdk()
      .then((sdk) => {
        if (!live || premium.current) return;
        const p = new sdk.Player({
          name: BROWSER_NAME,
          volume: 0.8,
          getOAuthToken: (give) => void accessToken().then(give).catch(() => {}),
        });
        mine = player.current = p;
        const on = <T,>(event: string, fn: (detail: T) => void) => p.addListener(event, ((detail: T) => live && fn(detail)) as (d: never) => void);
        on<{ device_id: string }>('ready', ({ device_id }) => {
          settled();
          browser.current = device_id;
          setBrowserId(device_id);
          setStatus('ready');
          setMessage('');
        });
        on('not_ready', () => {
          browser.current = '';
          setBrowserId('');
          setHere(null);
          without('This browser dropped off Spotify. It rejoins when the connection returns.');
        });
        on<SdkState | null>('player_state_changed', (state) => setHere(fromSdk(state, browser.current)));
        on('initialization_error', () => {
          settled();
          without('This browser can’t play Spotify (it lacks protected playback).');
        });
        on('authentication_error', () => signOut('Spotify refused the sign-in for playback. Connect again.'));
        on('account_error', () => {
          settled();
          needsPremium();
        });
        on<{ message: string }>('playback_error', (e) => setMessage(`Spotify couldn’t play that: ${e.message}`));
        on('autoplay_failed', () => setMessage('The browser held the sound back. Press play again.'));
        void p.connect().then((ok) => !ok && without('The player in this browser couldn’t connect to Spotify.'));
      })
      .catch(() => {
        settled();
        without('Spotify’s player couldn’t be loaded. Check the connection or any content blocker.');
      });

    return () => {
      // leaving the room (or disconnecting): this browser stops being a device
      live = false;
      settled();
      mine?.disconnect();
      player.current = null;
      browser.current = '';
      setBrowserId('');
      setHere(null);
    };
  }, [connected, needsPremium]);

  /* ── the other devices ── */
  const listDevices = useCallback(async () => {
    try {
      const answer = await spotify<ApiDevices>('/me/player/devices');
      setOthers(
        (answer?.devices ?? [])
          .filter((d) => d.id && d.id !== browser.current && d.name !== BROWSER_NAME)
          .map((d) => ({ id: d.id!, name: d.name, active: d.is_active, restricted: d.is_restricted })),
      );
    } catch (e) {
      if (e instanceof SpotifyError && e.status === 403) report(e);
    }
  }, [report]);

  const look = useCallback(async () => {
    try {
      const state = await spotify<ApiState>('/me/player');
      const item = state?.item;
      setAway(
        state && item && state.device?.id
          ? {
              deviceId: state.device.id,
              deviceName: state.device.id === browser.current ? BROWSER_NAME : state.device.name,
              ids: [item.id, item.linked_from?.id].filter((v): v is string => Boolean(v)),
              title: item.name,
              artists: (item.artists ?? []).map((a) => a.name),
              paused: !state.is_playing,
              position: state.progress_ms ?? 0,
              duration: item.duration_ms,
              at: Date.now(),
            }
          : null,
      );
    } catch (e) {
      // a missed check is silent; the display goes quiet if they keep failing
      if (e instanceof SpotifyError && e.status === 403) report(e);
    }
  }, [report]);

  const inBrowser = Boolean(here);
  const watching = (status === 'ready' || status === 'no-browser') && !inBrowser;
  useEffect(() => {
    if (!watching) return;
    let round = 0;
    const poll = () => {
      if (document.hidden) return;
      void look();
      if (round++ % 4 === 0) void listDevices();
    };
    poll();
    const id = window.setInterval(poll, POLL_MS);
    document.addEventListener('visibilitychange', poll);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', poll);
    };
  }, [watching, look, listDevices]);

  /* ── where things stand ── */
  const now = here ?? away;
  const rolling = Boolean(now && !now.paused);
  useEffect(() => {
    if (!rolling) return;
    const id = window.setInterval(() => {
      // this browser's player is asked for its real position; another device's is carried
      // forward from its last report
      if (inBrowser) void player.current?.getCurrentState().then((s) => setHere(fromSdk(s, browser.current)));
      else beat((n) => n + 1);
    }, 500);
    return () => window.clearInterval(id);
  }, [rolling, inBrowser]);

  const age = now ? Date.now() - now.at : 0;
  const stale = !inBrowser && rolling && age > STALE_MS;
  const position = !now ? 0 : now.paused || inBrowser ? now.position : Math.min(now.duration, now.position + Math.min(age, STALE_MS));

  const devices: Device[] = [
    ...(status === 'ready' && browserId ? [{ id: browserId, name: BROWSER_NAME, active: inBrowser, restricted: false }] : []),
    ...others,
  ];
  const usable = devices.filter((d) => !d.restricted);
  // wherever music is playing now; otherwise the visitor's choice, else this browser
  const sounding = rolling && !stale ? now!.deviceId : '';
  const target =
    (
      usable.find((d) => d.id === sounding) ??
      usable.find((d) => d.id === choice) ??
      usable.find((d) => d.id === browserId) ??
      usable.find((d) => d.active) ??
      usable[0]
    )?.id ?? '';
  const canControl = (status === 'ready' || status === 'no-browser') && Boolean(target);

  /* ── commands (call each from a visitor's action) ── */

  /** Lets the browser make sound later: it must happen during the tap itself (iPhone, iPad). */
  const wake = () => void player.current?.activateElement?.()?.catch(() => {});

  const run = async (job: () => Promise<unknown>) => {
    setMessage('');
    setBusy(true);
    try {
      await job();
    } catch (e) {
      report(e);
    } finally {
      setBusy(false);
    }
    // ask what actually happened, rather than assuming the command worked
    window.setTimeout(() => {
      if (!premium.current) void look();
    }, 700);
  };

  const transfer = (id: string, play: boolean) => spotify('/me/player', 'PUT', { device_ids: [id], play });

  /** Plays `uris` on the chosen device, starting with the one at `index`. */
  const play = (uris: string[], index: number) => {
    wake();
    const device = target;
    const start = () => spotify(`/me/player/play?device_id=${encodeURIComponent(device)}`, 'PUT', { uris, offset: { position: index }, position_ms: 0 });
    return run(async () => {
      try {
        await start();
      } catch (e) {
        // a device that has only just joined may need playback handed to it first
        if (!(e instanceof SpotifyError && e.status === 404)) throw e;
        await transfer(device, false);
        await start();
      }
      if (device !== browser.current) setHere(null);
    });
  };

  /** A control for whatever holds playback: the player here, or the device elsewhere. */
  const control = (local: (p: SdkPlayer) => Promise<void>, method: string, action: string, accepted?: () => void) => {
    wake();
    const p = player.current;
    if (inBrowser && p) return run(() => local(p));
    const device = encodeURIComponent(away?.deviceId ?? target);
    return run(async () => {
      await spotify(`/me/player/${action}${action.includes('?') ? '&' : '?'}device_id=${device}`, method);
      accepted?.();
    });
  };

  const seek = (ms: number) => {
    if (!now) return;
    const to = Math.round(Math.max(0, Math.min(now.duration, ms)));
    void control(
      async (p) => {
        await p.seek(to);
        setHere((h) => h && { ...h, position: to, at: Date.now() });
      },
      'PUT',
      `seek?position_ms=${to}`,
      () => setAway((a) => a && { ...a, position: to, at: Date.now() }),
    );
  };

  const chooseDevice = (id: string) => {
    wake();
    setChoice(id);
    // move what is on now across, playing or paused as it was
    if (now && id !== now.deviceId) {
      void run(async () => {
        await transfer(id, !now.paused);
        if (id !== browser.current) setHere(null);
      });
    }
  };

  return {
    status,
    message,
    devices,
    target,
    canControl,
    now,
    /** sound is coming out of a Spotify device, as far as Spotify last said */
    playing: rolling && !stale,
    /** it was playing, but nothing has been heard from Spotify for a while */
    stale,
    position,
    busy,
    play,
    pause: () => control((p) => p.pause(), 'PUT', 'pause'),
    resume: () => control((p) => p.resume(), 'PUT', 'play'),
    next: () => control((p) => p.nextTrack(), 'POST', 'next'),
    previous: () => control((p) => p.previousTrack(), 'POST', 'previous'),
    seek,
    chooseDevice,
  };
}

export type Playback = ReturnType<typeof usePlayback>;
