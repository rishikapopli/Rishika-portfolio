/*
 * Reads the playlist from the Web API and lays its details over the catalogue. The catalogue
 * keeps its songs and their order; Spotify only corrects and completes what is already there.
 * Nothing is saved: the details live in memory while the page is open.
 * https://developer.spotify.com/documentation/web-api/reference/get-playlists-items
 */
import { useEffect, useState } from 'react';
import { spotify, SpotifyError } from './api';
import { fold, PLAYLIST_ID, type Track } from './collection';

interface ApiTrack {
  type?: string;
  id: string | null;
  uri: string;
  name: string;
  duration_ms: number;
  is_local?: boolean;
  external_urls?: { spotify?: string };
  linked_from?: { id?: string };
  artists?: { name: string }[];
  album?: { name?: string; release_date?: string; external_urls?: { spotify?: string }; images?: { url: string }[] };
}
interface Page {
  items: { item?: ApiTrack | null; track?: ApiTrack | null }[];
  next: string | null;
}

function toTrack(t: ApiTrack): Track {
  return {
    id: t.id ?? t.uri,
    // a local file in a playlist has no Spotify page and can't be streamed
    uri: t.is_local || !t.id ? '' : t.uri,
    aliases: t.linked_from?.id ? [t.linked_from.id] : [],
    link: t.external_urls?.spotify ?? '',
    title: t.name,
    artists: (t.artists ?? []).map((a) => a.name).filter(Boolean),
    album: t.album?.name ?? '',
    year: t.album?.release_date?.slice(0, 4) ?? '',
    seconds: Math.floor(t.duration_ms / 1000),
    albumUrl: t.album?.external_urls?.spotify ?? '',
    image: t.album?.images?.[0]?.url ?? '', // widest first
  };
}

export async function fetchPlaylist(id: string) {
  const tracks: Track[] = [];
  for (let offset = 0; ; ) {
    const page = await spotify<Page>(`/playlists/${id}/items?limit=50&offset=${offset}`);
    if (!page?.items) throw new SpotifyError(200, 'Spotify sent no songs for this playlist.');
    page.items.forEach((entry) => {
      const t = entry.item ?? entry.track;
      if (t && (t.type ?? 'track') === 'track') tracks.push(toTrack(t));
    });
    offset += page.items.length;
    if (!page.next || !page.items.length) return tracks;
  }
}

/** A title without "(feat. …)" / "(with …)", a cut-off ending, case, accents or punctuation. */
const titleKey = (v: string) =>
  fold(v)
    .replace(/\s*[([](?:feat|ft|with)\b.*$/, '')
    .replace(/[^\p{L}\p{N}]+/gu, '');

export function sameSong(a: { title: string; artists: string[] }, b: { title: string; artists: string[] }) {
  const cut = a.title.endsWith('…');
  const [x, y] = [titleKey(a.title), titleKey(b.title)];
  const titles = x !== '' && (x === y || (cut && y.startsWith(x)));
  return titles && a.artists.some((one) => b.artists.some((two) => fold(one) === fold(two)));
}

export interface Verified {
  /** the catalogue, in its own order, corrected wherever the playlist has the song */
  tracks: Track[];
  found: number;
  /** catalogue songs the playlist doesn't have */
  missing: Track[];
  /** playlist songs the catalogue doesn't list (left out) */
  extra: number;
}

export function mergePlaylist(catalogue: Track[], playlist: Track[]): Verified {
  const free = new Set(playlist);
  const match = new Map<Track, Track>();
  const claim = (mine: Track, theirs: Track | undefined) => {
    if (!theirs) return;
    free.delete(theirs);
    match.set(mine, theirs);
  };
  // by Spotify id first, so a title match can't take a song that has its own link
  catalogue.forEach((t) => claim(t, [...free].find((p) => p.id === t.id || p.aliases?.includes(t.id))));
  catalogue
    .filter((t) => !match.has(t))
    .forEach((t) => {
      const closeness = (p: Track) => (fold(p.album) === fold(t.album) ? 0 : 1000) + Math.abs(p.seconds - t.seconds);
      claim(t, [...free].filter((p) => sameSong(t, p)).sort((a, b) => closeness(a) - closeness(b))[0]);
    });
  const tracks = catalogue.map((t) => {
    const p = match.get(t);
    if (!p) return t;
    // the id stays, so favourites and the selection keep pointing at the same record
    return { ...p, id: t.id, aliases: [p.id, ...(p.aliases ?? [])], audio: t.audio, image: (t.audio && t.image) || p.image || t.image };
  });
  return { tracks, found: match.size, missing: catalogue.filter((t) => !match.has(t)), extra: free.size };
}

export interface PlaylistState {
  status: 'off' | 'loading' | 'ready' | 'error';
  result: Verified | null;
  message: string;
  retry: () => void;
}

export function usePlaylist(connected: boolean, catalogue: Track[]): PlaylistState {
  const [state, setState] = useState<Omit<PlaylistState, 'retry'>>({ status: 'off', result: null, message: '' });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!connected) {
      setState({ status: 'off', result: null, message: '' });
      return;
    }
    let live = true;
    setState({ status: 'loading', result: null, message: '' });
    fetchPlaylist(PLAYLIST_ID)
      .then((songs) => live && setState({ status: 'ready', result: mergePlaylist(catalogue, songs), message: '' }))
      .catch((e: SpotifyError) => {
        if (!live) return;
        const message =
          e.status === 403
            ? `Spotify wouldn’t share the playlist with this account (${e.message}). Only its owner or a collaborator can read it.`
            : e.status === 404
              ? 'Spotify couldn’t find the playlist for this account.'
              : e.message;
        setState({ status: 'error', result: null, message });
      });
    return () => {
      live = false;
    };
  }, [connected, catalogue, attempt]);
  return { ...state, retry: () => setAttempt((n) => n + 1) };
}
