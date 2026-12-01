/*
 * One door to the Spotify Web API: adds the token, renews it once if Spotify rejects it,
 * waits out a short rate limit, and turns every failure into a SpotifyError.
 */
import { accessToken, signOut } from './auth';
import { API } from './config';

export class SpotifyError extends Error {
  constructor(
    /** HTTP status; 0 when Spotify couldn't be reached */
    public status: number,
    message: string,
    public reason = '',
  ) {
    super(message);
  }
}

const pause = (ms: number) => new Promise((done) => setTimeout(done, ms));

export async function spotify<T>(path: string, method = 'GET', body?: unknown): Promise<T | null> {
  let rejected = '';
  let waited = false;
  for (;;) {
    let token: string;
    let response: Response;
    try {
      token = await accessToken(rejected);
      response = await fetch(`${API}${path}`, {
        method,
        headers: { Authorization: `Bearer ${token}`, ...(body ? { 'Content-Type': 'application/json' } : {}) },
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch {
      throw new SpotifyError(0, 'Couldn’t reach Spotify. Check the connection and try again.');
    }
    if (response.status === 401) {
      if (!rejected) {
        rejected = token; // once more, with a new token
        continue;
      }
      signOut('Your Spotify session ended. Connect again.');
      throw new SpotifyError(401, 'Your Spotify session ended.');
    }
    if (response.status === 429) {
      const wait = Number(response.headers.get('Retry-After')) || 2;
      if (!waited && wait <= 5) {
        waited = true;
        await pause(wait * 1000);
        continue;
      }
      throw new SpotifyError(429, `Spotify asked for a pause. Try again in ${wait} seconds.`);
    }
    const text = await response.text();
    let json: unknown = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      /* some player commands answer with plain text */
    }
    if (!response.ok) {
      const error = (json as { error?: { message?: string; reason?: string } } | null)?.error;
      // an app in development answers 403 in plain text to accounts it hasn't listed
      throw new SpotifyError(response.status, error?.message || text.slice(0, 200) || `Spotify error ${response.status}`, error?.reason);
    }
    return json as T | null;
  }
}
