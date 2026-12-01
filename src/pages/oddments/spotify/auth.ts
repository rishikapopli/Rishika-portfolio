/*
 * Spotify sign-in: Authorization Code with PKCE.
 * https://developer.spotify.com/documentation/web-api/tutorials/code-pkce-flow
 *
 * Tokens are never written into the source or the address bar. They are kept in this tab's
 * sessionStorage, so closing the tab forgets them, and "Disconnect" removes them at once.
 */
import { useSyncExternalStore } from 'react';
import { ACCOUNTS, CLIENT_ID, SCOPES, redirectUri } from './config';

const SESSION = 'ah-spotify-session';
const PENDING = 'ah-spotify-signin';
/** refresh this long before the hour is up */
const EARLY_MS = 60_000;

interface Session {
  access: string;
  refresh: string;
  expiresAt: number;
}
interface Pending {
  verifier: string;
  state: string;
  redirect: string;
}

const store = {
  get<T>(key: string): T | null {
    try {
      return JSON.parse(sessionStorage.getItem(key) ?? 'null') as T | null;
    } catch {
      return null;
    }
  },
  set(key: string, value: unknown) {
    try {
      if (value === null) sessionStorage.removeItem(key);
      else sessionStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable: sign-in will say so */
    }
  },
};

/* ───────── what the room can watch ───────── */

export interface Account {
  connected: boolean;
  connecting: boolean;
  /** why the last attempt failed or the session ended; empty otherwise */
  notice: string;
  /** an address to open instead, when sign-in can't work from this one */
  instead: string;
}

let session = store.get<Session>(SESSION);
let connecting = false;
let notice = '';
let instead = '';
let snapshot: Account = { connected: Boolean(session), connecting, notice, instead };
/** goes up whenever the sign-in changes hands, so late answers are dropped */
let generation = 0;
const listeners = new Set<() => void>();

function publish() {
  snapshot = { connected: Boolean(session), connecting, notice, instead };
  listeners.forEach((fn) => fn());
}
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => void listeners.delete(fn);
};
export const useAccount = () => useSyncExternalStore(subscribe, () => snapshot);

function keep(next: Session | null) {
  session = next;
  store.set(SESSION, next);
}

export function signOut(why = '') {
  generation += 1;
  keep(null);
  store.set(PENDING, null);
  connecting = false;
  notice = why;
  instead = '';
  publish();
}

/* ───────── step 1: send the visitor to Spotify ───────── */

const base64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
const random = (bytes: number) => base64url(crypto.getRandomValues(new Uint8Array(bytes)));

function refuse(why: string, open = '') {
  notice = why;
  instead = open;
  publish();
}

export async function signIn() {
  if (!CLIENT_ID) return refuse('Spotify sign-in isn’t set up for this site yet.');
  const { hostname, port, pathname } = window.location;
  // Spotify accepts http only for the loopback address, and not under the name "localhost"
  if (hostname === 'localhost' || hostname.endsWith('.localhost')) {
    return refuse('Spotify doesn’t accept “localhost”. Open the room at 127.0.0.1 and connect there.', `http://127.0.0.1:${port}${pathname}#/oddments`);
  }
  if (!window.isSecureContext || !crypto.subtle) return refuse('Spotify sign-in needs an https address.');

  const verifier = random(64);
  const state = random(16);
  const redirect = redirectUri();
  const challenge = base64url(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))));
  store.set(PENDING, { verifier, state, redirect } satisfies Pending);
  if (!store.get(PENDING)) return refuse('This browser is blocking site storage, which sign-in needs.');

  const query = new URLSearchParams({
    client_id: CLIENT_ID,
    response_type: 'code',
    redirect_uri: redirect,
    state,
    scope: SCOPES.join(' '),
    code_challenge_method: 'S256',
    code_challenge: challenge,
  });
  window.location.assign(`${ACCOUNTS}/authorize?${query}`);
}

/* ───────── step 2: the visitor comes back ───────── */

class TokenError extends Error {
  constructor(public code: string) {
    super(code);
  }
}

async function askForTokens(fields: Record<string, string>) {
  const response = await fetch(`${ACCOUNTS}/api/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ ...fields, client_id: CLIENT_ID }),
  });
  const body = (await response.json().catch(() => ({}))) as { access_token?: string; refresh_token?: string; expires_in?: number; error?: string };
  if (!response.ok || !body.access_token) throw new TokenError(body.error ?? `http_${response.status}`);
  return body;
}

let exchange: Promise<void> | null = null;
let returned = false;
/** true on the page load that follows a trip to Spotify, so the music room can reopen */
export const returningFromSpotify = () => returned;
export const returnHandled = () => {
  returned = false;
};

/** Run once, before the app renders: takes Spotify's answer out of the address and acts on it. */
export function completeSignIn() {
  const query = new URLSearchParams(window.location.search);
  const code = query.get('code');
  const error = query.get('error');
  const state = query.get('state');
  if (!state || !(code || error)) return;
  const pending = store.get<Pending>(PENDING);
  store.set(PENDING, null);
  // the one-time code doesn't stay in the address or the history
  window.history.replaceState(null, '', `${window.location.pathname}#/oddments`);
  returned = true;

  if (!pending || pending.state !== state) return refuse('That sign-in couldn’t be verified. Please connect again.');
  if (!code) return refuse(error === 'access_denied' ? 'You didn’t allow access, so nothing was connected.' : `Spotify refused the sign-in (${error}).`);

  connecting = true;
  publish();
  const mine = ++generation;
  exchange = askForTokens({ grant_type: 'authorization_code', code, redirect_uri: pending.redirect, code_verifier: pending.verifier })
    .then((body) => {
      if (mine !== generation) return;
      keep({ access: body.access_token!, refresh: body.refresh_token ?? '', expiresAt: Date.now() + (body.expires_in ?? 3600) * 1000 });
      connecting = false;
      notice = '';
      publish();
    })
    .catch((e) => {
      if (mine !== generation) return;
      signOut(e instanceof TokenError ? `Spotify couldn’t complete the sign-in (${e.code}). Please connect again.` : 'Couldn’t reach Spotify. Please connect again.');
    });
}

/* ───────── keeping the token fresh ───────── */

let refreshing: Promise<string> | null = null;

async function renew() {
  const mine = generation;
  const old = session!;
  if (!old.refresh) {
    signOut('Your Spotify session ended. Connect again.');
    throw new TokenError('no_refresh_token');
  }
  try {
    const body = await askForTokens({ grant_type: 'refresh_token', refresh_token: old.refresh });
    if (mine !== generation) throw new TokenError('signed_out');
    // Spotify may or may not send a new refresh token; keep the old one if not
    keep({ access: body.access_token!, refresh: body.refresh_token ?? old.refresh, expiresAt: Date.now() + (body.expires_in ?? 3600) * 1000 });
    return body.access_token!;
  } catch (e) {
    // refused for good (revoked or six months old); a network hiccup keeps the session
    if (mine === generation && e instanceof TokenError && e.code === 'invalid_grant') signOut('Your Spotify session ended. Connect again.');
    throw e;
  }
}

/**
 * A token that is good to use. Pass the token Spotify has just rejected to force a new one;
 * many callers at once share a single refresh.
 */
export async function accessToken(rejected = ''): Promise<string> {
  if (exchange) await exchange;
  if (!session) throw new TokenError('not_connected');
  const stale = rejected ? session.access === rejected : Date.now() > session.expiresAt - EARLY_MS;
  if (!stale) return session.access;
  refreshing ??= renew().finally(() => {
    refreshing = null;
  });
  return refreshing;
}
