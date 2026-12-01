/* The Spotify strip at the foot of the player: connect, status, device, and what went wrong. */
import { signIn, signOut, type Account } from './auth';
import { CLIENT_ID } from './config';
import type { PlaylistState } from './playlist';
import type { Playback } from './usePlayback';

const list = (names: string[]) => (names.length > 3 ? `${names.slice(0, 3).join(', ')} and ${names.length - 3} more` : names.join(', '));

export default function SpotifyPanel({ account, playlist, deck, outside }: {
  account: Account;
  playlist: PlaylistState;
  deck: Playback;
  /** the title Spotify is playing when it isn't one of these records */
  outside: string;
}) {
  // an unfinished setup is the owner's business, not a visitor's
  if (!CLIENT_ID && !import.meta.env.DEV) return null;

  const { connected, connecting } = account;
  const premium = deck.status === 'premium';
  const label = connecting
    ? 'Connecting to Spotify…'
    : !connected
      ? 'Spotify not connected'
      : premium
        ? 'Connected · Premium needed to play'
        : deck.status === 'starting'
          ? 'Connected · starting the player…'
          : deck.now
            ? deck.stale
              ? `No word from ${deck.now.deviceName}`
              : `${deck.playing ? 'Playing' : 'Paused'} on ${deck.now.deviceName}`
            : deck.canControl
              ? 'Connected · ready to play'
              : 'Connected · no device to play on';
  const tone = deck.playing ? 'is-playing' : connected && deck.canControl ? 'is-ready' : '';
  const result = playlist.result;

  return (
    <div className="rec-spotify" role="group" aria-label="Spotify">
      <div className="rec-spotify__row">
        <span className={`rec-spotify__status ${tone}`} role="status">
          <i aria-hidden="true" />
          {label}
        </span>
        {connected ? (
          <button type="button" className="rec-spotify__quiet" onClick={() => signOut()}>
            Disconnect
          </button>
        ) : (
          <button type="button" className="rec-spotify__connect" onClick={() => void signIn()} disabled={connecting}>
            Connect Spotify
          </button>
        )}
      </div>

      {connected && deck.canControl && (
        <label className="rec-spotify__device">
          <span>Device</span>
          <select value={deck.target} onChange={(e) => deck.chooseDevice(e.target.value)}>
            {deck.devices.map((d) => (
              <option key={d.id} value={d.id} disabled={d.restricted}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
      )}

      <div aria-live="polite">
        {account.notice && (
          <p className="rec-spotify__alert">
            {account.notice} {account.instead && <a href={account.instead}>Open it there →</a>}
          </p>
        )}
        {!connected && !account.notice && <p>Playing songs here needs Spotify Premium. Browsing and Open in Spotify work without it.</p>}
        {premium && <p className="rec-spotify__alert">Spotify only allows websites to play or control music for Premium accounts. Browsing and Open in Spotify still work.</p>}
        {connected && deck.message && <p className="rec-spotify__alert">{deck.message}</p>}
        {connected && deck.status === 'no-browser' && !deck.canControl && <p>Open Spotify on a phone or computer and it will appear here.</p>}
        {outside && <p>Spotify is playing “{outside}”, which isn’t in this collection.</p>}
        {playlist.status === 'loading' && <p>Reading the playlist from Spotify…</p>}
        {playlist.status === 'error' && (
          <p className="rec-spotify__alert">
            {playlist.message}{' '}
            <button type="button" className="rec-spotify__quiet" onClick={playlist.retry}>
              Try again
            </button>
          </p>
        )}
        {result && (
          <p>
            Playlist read from Spotify: {result.found} of {result.tracks.length} records confirmed.
            {result.missing.length > 0 && ` Not found in it: ${list(result.missing.map((t) => t.title))}.`}
            {result.extra > 0 && ` ${result.extra} other playlist ${result.extra === 1 ? 'song isn’t' : 'songs aren’t'} listed here.`}
          </p>
        )}
      </div>

      {!CLIENT_ID && (
        <p className="rec-owner">
          <b>Owner note (hidden on the live site).</b> Add VITE_SPOTIFY_CLIENT_ID to .env.local; the steps are in .env.example.
        </p>
      )}
    </div>
  );
}
