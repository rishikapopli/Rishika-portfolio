/*
 * Covers for albums that have no Spotify link to take one from: looked up in Apple's public
 * iTunes Search (no account or key), as the room's first version did. A cover is used only
 * when both the album name and one of the song's artists agree; otherwise the sleeve stays
 * typographic, so a wrong cover never stands in for the right one. Kept in memory only.
 */
import { useEffect, useState } from 'react';
import type { Track } from './collection';

/** Letters, digits and symbols (so "÷" survives), without case, accents or punctuation. */
const plain = (v: string) => v.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}\p{S}]+/gu, '');
/** An album name without its edition: "(Deluxe)", "- Single", or a cut-off "(Special…". */
const core = (v: string) => plain(v.replace(/\s*[([].*$/, '').replace(/\s+-\s+(single|ep)$/i, '').replace(/…$/, ''));

interface Result {
  artistName?: string;
  collectionName?: string;
  artworkUrl100?: string;
}

export function pickCover(results: Result[], album: string, artists: string[]) {
  const wanted = core(album);
  const fits = results.filter(
    (r) => r.collectionName && core(r.collectionName) === wanted && artists.some((a) => plain(r.artistName ?? '').includes(plain(a))),
  );
  // the edition named in the library first, if it is there
  const best = fits.find((r) => plain(r.collectionName!) === plain(album)) ?? fits[0];
  return best?.artworkUrl100?.replace('100x100bb', '600x600bb') ?? '';
}

const known = new Map<string, string>();
const asking = new Map<string, Promise<void>>();
const keyFor = (t: Track) => `${core(t.album)}|${plain(t.artists[0] ?? '')}`;

function find(term: string, t: Track) {
  return fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=album&limit=25`)
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((j: { results?: Result[] }) => pickCover(j.results ?? [], t.album, t.artists));
}

function ask(t: Track) {
  const key = keyFor(t);
  let pending = asking.get(key);
  if (!pending) {
    const name = t.album.replace(/\s*[([].*$/, '').replace(/…$/, '');
    // first with the artist; soundtracks are often filed under someone else, so then by name alone
    // (the match still requires one of the song's artists)
    pending = find(`${t.artists[0]} ${name}`, t)
      .then((cover) => cover || find(name, t))
      .then((cover) => {
        known.set(key, cover);
      })
      .catch(() => {
        asking.delete(key); // offline or busy: a later visit may ask again
        known.set(key, '');
      });
    asking.set(key, pending);
  }
  return pending;
}

/** Looks up, a few at a time, every album among `tracks`; re-renders as covers arrive. */
export function useAlbumArt(tracks: Track[]) {
  const [, redraw] = useState(0);
  const askable = tracks.filter((t) => t.album && t.artists.length);
  const key = askable.map(keyFor).join(' ');

  useEffect(() => {
    let live = true;
    const queue = askable.filter((t) => !known.get(keyFor(t)));
    const worker = async () => {
      for (let t = queue.shift(); t && live; t = queue.shift()) {
        await ask(t);
        if (live) redraw((n) => n + 1);
      }
    };
    for (let i = 0; i < 3; i++) void worker();
    return () => {
      live = false;
    };
    // the list is rebuilt on every render; its albums are what matter
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return {
    artOf: (t: Track) => (t.album && t.artists.length ? known.get(keyFor(t)) ?? '' : ''),
    artPending: (t: Track) => Boolean(t.album && t.artists.length) && !known.has(keyFor(t)),
    /** true when this song's cover came from Apple */
    fromApple: (t: Track) => Boolean(known.get(keyFor(t))),
  };
}
