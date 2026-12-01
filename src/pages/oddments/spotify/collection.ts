/*
 * The one music library behind AFTERHOURS. Everything the room shows comes from here:
 * music-library.txt (edited by hand) and, if you add one, music-library.csv (any
 * spreadsheet or playlist export). Nothing is made up: a field appears only if you
 * supplied it, or (title and cover of a Spotify link) Spotify's public oEmbed gave it.
 * Signing in to Spotify is optional and happens elsewhere (auth.ts, playlist.ts).
 */
import typedSource from './music-library.txt?raw';
import { AUDIO_LIBRARY, type AudioEntry } from '../audio/audio-library';

// optional: this is simply empty while no spreadsheet has been saved beside the text file
const sheets = import.meta.glob<string>('./music-library.csv', { query: '?raw', import: 'default', eager: true });

export const PLAYLIST_ID = '3YWi9kL7Ebspnb9XXgCBS9';
export const PLAYLIST_NAME = 'Portfolio Playlist';
export const PLAYLIST_URL = `https://open.spotify.com/playlist/${PLAYLIST_ID}`;

export interface Track {
  /** Spotify's track id, or one made from the title and artist when no link was given */
  id: string;
  /** the song's Spotify address; empty when none was given */
  link: string;
  title: string;
  artists: string[];
  album: string;
  year: string;
  /** 0 when not given */
  seconds: number;
  albumUrl: string;
  /** artwork address; when empty, Spotify's own cover for the link is used */
  image: string;
  /** the owner's own audio file for this song; empty when there is none */
  audio?: string;
  /** Spotify's address for playback, once the playlist has been read; see uriOf */
  uri?: string;
  /** other Spotify ids that mean this same song */
  aliases?: string[];
}

const TRACK = /(?:open\.spotify\.com\/(?:intl-[a-z-]+\/)?track\/|spotify:track:)([A-Za-z0-9]{10,})/;
const ALBUM = /(?:open\.spotify\.com\/(?:intl-[a-z-]+\/)?album\/|spotify:album:)([A-Za-z0-9]+)/;

export const fold = (v: string) => v.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const albumAddress = (v: string) => {
  const id = v.match(ALBUM)?.[1];
  return id ? `https://open.spotify.com/album/${id}` : '';
};
const toSeconds = (v: string) => {
  const t = v.match(/^(?:(\d+):)?(\d{1,2}):([0-5]\d)$/);
  return t ? Number(t[1] ?? 0) * 3600 + Number(t[2]) * 60 + Number(t[3]) : 0;
};

interface Fields {
  link: string;
  title: string;
  artists: string[];
  album: string;
  year: string;
  seconds: number;
  albumUrl: string;
  image: string;
}

/** A usable record needs a Spotify track link, or at least a title and an artist. */
function record(f: Fields): Track | null {
  const spotify = f.link.match(TRACK)?.[1];
  if (!spotify && !(f.title && f.artists.length)) return null;
  return {
    ...f,
    id: spotify ?? `named-${fold(`${f.title} ${f.artists.join(' ')}`).replace(/[^\p{L}\p{N}]+/gu, '-')}`,
    link: spotify ? `https://open.spotify.com/track/${spotify}` : '',
  };
}

/* ───────── music-library.txt: one song per line, parts separated by | or a tab ───────── */

export function parseText(text: string) {
  const entries: Track[] = [];
  const unread: string[] = [];
  text.split(/\r?\n/).forEach((line) => {
    if (!line.trim() || line.trim().startsWith('#')) return;
    const cells = line.split(/\||\t/).map((v) => v.trim());
    const linked = TRACK.test(cells[0]);
    // with a link the details follow it; without one the line may start with an empty first part
    const rest = linked || !cells[0] ? cells.slice(1) : cells;
    // title, artists, album come in that order; addresses, lengths and years are recognised where they sit
    const words = rest.slice(0, 3).map((v) => (/^(https?:|spotify:)/.test(v) ? '' : v));
    const extras = [...rest.slice(0, 3).filter((v) => /^(https?:|spotify:)/.test(v)), ...rest.slice(3)];
    const track = record({
      link: linked ? cells[0] : '',
      title: words[0] ?? '',
      artists: (words[1] ?? '').split(';').map((a) => a.trim()).filter(Boolean),
      album: words[2] ?? '',
      year: extras.find((v) => /^(19|20)\d{2}$/.test(v)) ?? '',
      seconds: extras.map(toSeconds).find(Boolean) ?? 0,
      albumUrl: extras.map(albumAddress).find(Boolean) ?? '',
      image: extras.find((v) => v.startsWith('https://') && !ALBUM.test(v) && !TRACK.test(v)) ?? '',
    });
    if (track) entries.push(track);
    else unread.push(line.trim());
  });
  return { entries, unread };
}

/* ───────── music-library.csv: a header row, then one song per row ───────── */

/** Quoted fields, doubled quotes, commas and line breaks inside quotes. */
function rowsOf(text: string) {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') field += c;
      else if (text[i + 1] === '"') field += text[++i];
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      rows.push([...row, field]);
      row = [];
      field = '';
    } else field += c;
  }
  if (field || row.length) rows.push([...row, field]);
  return rows.filter((r) => r.some((v) => v.trim()));
}

/** "A; B" or "A, B" (a comma inside one name is written "\,"). */
function names(value: string) {
  const separator = value.includes(';') && !/(?<!\\),/.test(value) ? /;/ : /(?<!\\),/;
  return value.split(separator).map((v) => v.replace(/\\,/g, ',').trim()).filter(Boolean);
}

export function parseSheet(text: string) {
  const entries: Track[] = [];
  const unread: string[] = [];
  const [header, ...rows] = rowsOf(text.replace(/^﻿/, ''));
  if (!header) return { entries, unread };
  const keys = header.map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
  rows.forEach((row) => {
    const get = (...aliases: string[]) => {
      for (const alias of aliases) {
        const value = row[keys.indexOf(alias)]?.trim();
        if (value) return value;
      }
      return '';
    };
    const image = get('albumimageurl', 'artworkurl', 'artwork', 'albumartworkurl', 'albumartwork', 'image', 'cover');
    const track = record({
      link: get('trackuri', 'spotifyuri', 'trackurl', 'spotifyurl', 'spotifylink', 'link', 'url'),
      title: get('trackname', 'title', 'songtitle', 'song', 'name'),
      artists: names(get('artistnames', 'artistname', 'artists', 'artist')),
      album: get('albumname', 'album'),
      year: get('albumreleasedate', 'releasedate', 'year').match(/(19|20)\d{2}/)?.[0] ?? '',
      seconds: Math.round(Number(get('trackdurationms', 'durationms')) / 1000) || toSeconds(get('duration', 'length', 'time')),
      albumUrl: albumAddress(get('albumuri', 'albumurl', 'albumlink')),
      image: image.startsWith('https://') ? image : '',
    });
    if (track) entries.push(track);
    else unread.push(row.join(', '));
  });
  return { entries, unread };
}

/** One entry per song. Later sources fill gaps; earlier ones (what you typed) win. */
export function combine(...sources: Track[][]) {
  const all = new Map<string, Track>();
  sources.flat().forEach((next) => {
    const had = all.get(next.id);
    if (!had) all.set(next.id, next);
    else
      all.set(next.id, {
        ...had,
        title: had.title || next.title,
        artists: had.artists.length ? had.artists : next.artists,
        album: had.album || next.album,
        year: had.year || next.year,
        seconds: had.seconds || next.seconds,
        albumUrl: had.albumUrl || next.albumUrl,
        image: had.image || next.image,
      });
  });
  return [...all.values()];
}

/**
 * Attaches each audio file to the catalogue song with the same title and artist (or Spotify
 * link); a file for a song that is not listed becomes a record of its own.
 */
export function withAudio(tracks: Track[], files: AudioEntry[], base: string) {
  const list = tracks.map((t) => ({ ...t }));
  // names inside public/, or complete web addresses as they are
  const address = (value: string, folder: string) =>
    !value ? '' : /^https:\/\//.test(value) ? value : `${base}${folder}/${value.split('/').map(encodeURIComponent).join('/')}`;
  files.forEach((f) => {
    if (!f.file?.trim()) return;
    const artists = names((f.artist ?? '').replace(/,/g, '\\,'));
    const spotify = f.spotify?.match(TRACK)?.[1];
    const own = {
      audio: address(f.file.trim(), 'audio'),
      image: address(f.artwork?.trim() ?? '', 'audio/art'),
    };
    const match = list.find(
      (t) => !t.audio && ((spotify && t.id === spotify) || (fold(t.title) === fold(f.title) && artists.some((a) => t.artists.some((b) => fold(a) === fold(b))))),
    );
    if (match) {
      match.audio = own.audio;
      match.image = own.image || match.image;
      match.album = match.album || f.album || '';
      match.year = match.year || f.year || '';
      if (!match.link && spotify) match.link = `https://open.spotify.com/track/${spotify}`;
    } else {
      list.push({
        id: spotify ?? `audio-${f.file}`,
        link: spotify ? `https://open.spotify.com/track/${spotify}` : '',
        title: f.title,
        artists,
        album: f.album ?? '',
        year: f.year ?? '',
        seconds: 0,
        albumUrl: '',
        ...own,
      });
    }
  });
  return list;
}

const typed = parseText(typedSource);
const sheet = parseSheet(Object.values(sheets)[0] ?? '');
// the spreadsheet sets the order when there is one
const order = new Map(sheet.entries.map((t, i) => [t.id, i]));
const catalogue = combine(typed.entries, sheet.entries).sort((a, b) => (order.get(a.id) ?? 1e9) - (order.get(b.id) ?? 1e9));
export const LIBRARY = withAudio(catalogue, AUDIO_LIBRARY, import.meta.env.BASE_URL);
export const UNREAD_LINES = [...typed.unread, ...sheet.unread];

/* ───────── what the room derives from the library ───────── */

/** The song itself on Spotify, or, without a link, a Spotify search for it. */
export const openUrl = (t: Track) => t.link || `https://open.spotify.com/search/${encodeURIComponent(`${t.title} ${t.artists[0] ?? ''}`.trim())}`;

/** What Spotify's player needs to play this song; empty when it isn't known. */
export const uriOf = (t: Track) => {
  if (t.uri !== undefined) return t.uri;
  const id = t.link.match(TRACK)?.[1];
  return id ? `spotify:track:${id}` : '';
};

export const clock = (seconds: number) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = String(seconds % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
};

/** Every artist in the library, with how many songs each appears on. */
export function artistsIn(tracks: Track[]) {
  const found = new Map<string, { name: string; songs: number }>();
  tracks.forEach((t) =>
    t.artists.forEach((name) => {
      const entry = found.get(fold(name)) ?? { name, songs: 0 };
      entry.songs += 1;
      found.set(fold(name), entry);
    }),
  );
  return [...found.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export interface Album {
  key: string;
  /** empty when no album name was given */
  name: string;
  image: string;
  url: string;
  songs: Track[];
}

/**
 * Every album once, in library order. Songs share an album when they name it (two different
 * album addresses keep same-named albums apart); with no name, when their cover is the same.
 */
export function albumIndex(tracks: Track[]) {
  const addresses = new Map<string, Set<string>>();
  tracks.forEach((t) => {
    if (t.album && t.albumUrl) addresses.set(fold(t.album), (addresses.get(fold(t.album)) ?? new Set()).add(t.albumUrl));
  });
  const keyOf = (t: Track) => {
    if (t.album) {
      const split = (addresses.get(fold(t.album))?.size ?? 0) > 1;
      return split ? `${fold(t.album)}|${t.albumUrl || t.artists[0] || ''}` : `name:${fold(t.album)}`;
    }
    if (t.albumUrl) return `url:${t.albumUrl}`;
    return t.image ? `cover:${t.image}` : '';
  };
  const found = new Map<string, Track[]>();
  tracks.forEach((t) => {
    const key = keyOf(t);
    if (key) found.set(key, [...(found.get(key) ?? []), t]);
  });
  const albums: Album[] = [...found].map(([key, songs]) => ({
    key,
    songs,
    name: songs.find((s) => s.album)?.album ?? '',
    image: songs.find((s) => s.image)?.image ?? '',
    url: songs.find((s) => s.albumUrl)?.albumUrl ?? '',
  }));
  return { albums, keyOf };
}

/** Search ignores case and accents, and looks at titles, artists and albums. */
export function search(tracks: Track[], query: string) {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (!words.length) return tracks;
  return tracks.filter((t) => {
    const text = fold([t.title, t.album, ...t.artists].join(' '));
    // one or two letters must start a word, or "b" would match every "album"
    return words.every((w) => (w.length > 2 ? text.includes(w) : ` ${text}`.includes(` ${w}`)));
  });
}
