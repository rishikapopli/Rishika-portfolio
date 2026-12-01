import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  LIBRARY, PLAYLIST_NAME, PLAYLIST_URL, UNREAD_LINES,
  albumIndex, artistsIn, clock, openUrl, search, uriOf, type Track,
} from './spotify/collection';
import { useAccount } from './spotify/auth';
import { sameSong, usePlaylist } from './spotify/playlist';
import { usePlayback, type Playing } from './spotify/usePlayback';
import SpotifyPanel from './spotify/SpotifyPanel';
import { useCovers } from './spotify/useCovers';
import { useAlbumArt } from './spotify/useAlbumArt';
import { useAudioPlayer } from './audio/useAudioPlayer';
import './records.css';

/* ───────── helpers ───────── */

const ago = (t: number) => {
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  return h < 24 ? `${h} h ago` : `${Math.round(h / 24)} d ago`;
};
const pad = (n: number, width = 2) => String(n).padStart(width, '0');
const read = <T,>(key: string, fallback: T): T => {
  try {
    return JSON.parse(localStorage.getItem(key) || '') as T;
  } catch {
    return fallback;
  }
};
const keep = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
};

/** label colours from the room's own palette, taken in turn */
const ACCENTS = ['#C8A96B', '#D6A5B0', '#8CAAD6', '#B5A8D6', '#C98A7A', '#DFC578'];
/** how many sleeves stand behind the front one before the crate scrolls */
const SLEEVES_SHOWN = 4;

function Heart({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
      <path
        d="M12 20.5C5 15.2 3 12.3 3 9.2 3 6.8 4.8 5 7.1 5c1.9 0 3.5 1.1 4.9 3 1.4-1.9 3-3 4.9-3C19.2 5 21 6.8 21 9.2c0 3.1-2 6-9 11.3z"
        fill={on ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * A sleeve: Spotify's artwork exactly as supplied (nothing is laid over it), otherwise
 * a typographic cover.
 */
function Sleeve({ image, title, byline, loading = false, className = '' }: { image: string; title: string; byline: string; loading?: boolean; className?: string }) {
  const [broken, setBroken] = useState('');
  const [shown, setShown] = useState('');
  const showImg = image && broken !== image;
  return (
    <span className={`rec-sleeve ${className}${(showImg ? shown !== image : loading) ? ' is-loading' : ''}`} style={{ color: '#F5EEDF' }}>
      {showImg ? (
        <img
          src={image}
          alt={byline ? `${title} by ${byline}` : title}
          className={shown === image ? 'is-in' : ''}
          ref={(el) => { if (el?.complete && el.naturalWidth) setShown(image); }}
          onLoad={() => setShown(image)}
          onError={() => setBroken(image)}
          draggable={false}
        />
      ) : loading ? null : (
        <>
          <span className="rec-sleeve__type" aria-hidden="true">
            <span className="rec-sleeve__disc" />
            <span className="rec-sleeve__album">{title}</span>
            <span className="rec-sleeve__artist">{byline}</span>
          </span>
          <span className="rec-sleeve__gloss" aria-hidden="true" />
        </>
      )}
    </span>
  );
}

/* ───────── the signature record ─────────
   One label, designed for this collection: RP monogram, ring inscription,
   archival catalogue number. Not a name in big letters; a small independent-label mark. */

function SignatureLabel({ cat, accent = '#B18C55' }: { cat: string; accent?: string }) {
  return (
    <svg className="sv-label" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="sv-rose" cx="38%" cy="30%" r="80%">
          <stop offset="0" stopColor="#D9A9B4" />
          <stop offset="0.6" stopColor="#C58F9C" />
          <stop offset="1" stopColor="#A9707F" />
        </radialGradient>
        <path id="sv-arc-top" d="M 50 50 m -36.5 0 a 36.5 36.5 0 1 1 73 0" />
        <path id="sv-arc-bot" d="M 50 50 m -41 0 a 41 41 0 0 0 82 0" />
      </defs>
      <circle cx="50" cy="50" r="50" fill="url(#sv-rose)" />
      {/* the album's own colour lives in this outer band; the rose, the RP and the gold never change */}
      <circle cx="50" cy="50" r="46.6" fill="none" stroke={accent} strokeWidth="4.6" opacity="0.92" />
      <circle cx="50" cy="50" r="44.2" fill="none" stroke="#F5EFE9" strokeWidth="0.5" opacity="0.8" />
      <circle cx="50" cy="50" r="49.4" fill="none" stroke="#F5EFE9" strokeWidth="0.5" opacity="0.6" />
      <circle cx="50" cy="50" r="30.5" fill="none" stroke="#B18C55" strokeWidth="0.5" />
      <text fontFamily="'DM Mono', monospace" fontSize="4.5" letterSpacing="1.5" fill="#30212F" fontWeight="500">
        <textPath href="#sv-arc-top" startOffset="50%" textAnchor="middle">RISHIKA’S ARCHIVE</textPath>
      </text>
      <text fontFamily="'DM Mono', monospace" fontSize="3.8" letterSpacing="1.4" fill="#30212F" opacity="0.8">
        <textPath href="#sv-arc-bot" startOffset="50%" textAnchor="middle">AFTERHOURS · 33⅓ RPM</textPath>
      </text>
      <text x="50" y="41" textAnchor="middle" fontFamily="'Bodoni Moda', serif" fontStyle="italic" fontWeight="600" fontSize="21" fill="#30212F" letterSpacing="-1">RP</text>
      <line x1="38" y1="58" x2="62" y2="58" stroke="#30212F" strokeWidth="0.4" opacity="0.6" />
      <text x="50" y="65.5" textAnchor="middle" fontFamily="'DM Mono', monospace" fontSize="3.8" letterSpacing="1.4" fill="#30212F" opacity="0.85">SIDE A</text>
      <text x="50" y="72.5" textAnchor="middle" fontFamily="'DM Mono', monospace" fontSize="4" letterSpacing="1" fill="#30212F">{cat}</text>
    </svg>
  );
}

/** Is Spotify's current song this record? */
const isOn = (t: Track, now: Playing) =>
  now.ids.some((id) => uriOf(t) === `spotify:track:${id}` || t.aliases?.includes(id)) || sameSong(t, now);

/* ───────── turntable ─────────
   The record turns and the needle comes down only while sound is running (the audio element
   here, or what Spotify reports), and the arm travels inward as the song really progresses. */

interface Disc {
  key: string;
  cat: string;
  etch: string;
  accent: string;
}

function Turntable({ disc, playing, progress, ready, onKnob }: { disc: Disc; playing: boolean; progress: number; ready: boolean; onKnob: () => void }) {
  const arm = playing ? 25 + progress * 11 : -3;
  return (
    <div className={`tt${playing ? ' is-playing' : ''}`}>
      <div className="tt-body">
        <div className="tt-platter">
          <div className="tt-strobe" />
          <div className="tt-drop" key={disc.key}>
            <div className={`tt-vinyl${playing ? ' spin' : ''}`}>
              <svg className="sv-etch" viewBox="0 0 100 100" aria-hidden="true">
                <defs><path id="sv-etch" d="M 50 50 m -23.6 0 a 23.6 23.6 0 1 1 47.2 0 a 23.6 23.6 0 1 1 -47.2 0" /></defs>
                <text fontFamily="'DM Mono', monospace" fontSize="1.9" letterSpacing="0.9" fill="#C9A56B" opacity="0.55">
                  <textPath href="#sv-etch">{disc.etch}</textPath>
                </text>
              </svg>
              <SignatureLabel cat={disc.cat} accent={disc.accent} />
            </div>
          </div>
          <div className="tt-sheen" />
          <div className="tt-spindle" />
        </div>

        <div className="tt-arm-base" />
        <div className="tt-arm" style={{ transform: `rotate(${arm}deg)` }}>
          <span className="tt-arm-tube" />
          <span className="tt-counterweight" />
          <span className="tt-headshell">
            <span className="tt-needle" />
          </span>
        </div>

        <span className="tt-pitch" aria-hidden="true"><i /></span>
        <div className="tt-controls">
          <span className={`tt-led${playing ? ' on' : ''}`} />
          <button type="button" className="tt-knob" onClick={onKnob} disabled={!ready} aria-label={playing ? 'Lift the needle' : 'Drop the needle'}>
            <span />
          </button>
          <span className="tt-speed">33 · 45</span>
        </div>
      </div>
      <div className="tt-shadow" />
    </div>
  );
}

/* ───────── page ───────── */

export default function RecordsRoom({ onBack }: { onBack: () => void }) {
  const [selectedId, setSelectedId] = useState(LIBRARY[0]?.id ?? '');
  const [tab, setTab] = useState<'songs' | 'artists' | 'albums'>('songs');
  const [query, setQuery] = useState('');
  /** the album whose songs are being shown, if one was picked */
  const [albumKey, setAlbumKey] = useState('');
  const [favs, setFavs] = useState<string[]>(() => read('od-library-favs', []));
  // what has been picked up on this device (nothing here knows what was listened to)
  const [picks, setPicks] = useState<{ id: string; at: number }[]>(() => read('od-library-picks', []));

  // signed in to Spotify: the playlist's own details are laid over the catalogue
  const account = useAccount();
  const playlist = usePlaylist(account.connected, LIBRARY);
  const deck = usePlayback(account.connected);
  const catalogue = playlist.result?.tracks ?? LIBRARY;

  // Spotify's public cover (and title) for any linked song that lacks its own
  const wanted = catalogue.filter((t) => t.link && (!t.title || !t.image)).map((t) => t.link);
  const { coverOf, pending } = useCovers(catalogue.length ? wanted : [PLAYLIST_URL]);
  // recalculated on every render, as titles and covers arrive
  const linked: Track[] = catalogue.map((t) => {
    const cover = coverOf(t.link);
    return { ...t, title: t.title || cover?.title || '', image: t.image || cover?.image || '' };
  });
  // albums still without a cover (no link to take it from) are looked up by name and artist
  const bare = linked.filter((t) => !t.image && !(t.link && pending(t.link)));
  const { artOf, artPending, fromApple } = useAlbumArt(bare);
  const record = (t: Track) => `${t.album}|${t.artists[0]}`;
  const covered = new Map(linked.filter((t) => t.image && t.album).map((t) => [record(t), t.image]));
  const tracks: Track[] = linked.map((t) => ({ ...t, image: t.image || covered.get(record(t)) || artOf(t) }));
  const appleUsed = bare.some((t) => !covered.get(record(t)) && fromApple(t));
  const playlistCover = coverOf(PLAYLIST_URL);

  const listed = tracks.length > 0;
  const track = tracks.find((t) => t.id === selectedId) ?? tracks[0];
  const index = track ? tracks.indexOf(track) : -1;
  const loading = (t: Track) => (Boolean(t.link) && (!t.title || !t.image) && pending(t.link)) || (!t.image && artPending(t));
  const nameOf = (t: Track) => t.title || (loading(t) ? 'Finding the title…' : 'Spotify track');

  const { albums: allAlbums, keyOf } = albumIndex(tracks);
  const openAlbum = allAlbums.find((a) => a.key === albumKey);
  const filtered = search(openAlbum ? openAlbum.songs : tracks, query);
  const queue = filtered.length ? filtered : tracks;
  const found = search(tracks, query);
  const artists = artistsIn(tracks);
  const shownArtists = artistsIn(found);
  const shownAlbums = allAlbums.filter((a) => a.songs.some((s) => found.some((f) => f.id === s.id)));
  // the archive: every other album stands behind the sleeve of the one in hand
  const currentAlbum = track ? keyOf(track) : '';
  const behind = allAlbums.filter((a) => a.key !== currentAlbum);

  // what to do when a file plays out (assigned below, once the queue is known)
  const onEnded = useRef<() => void>(() => {});
  const player = useAudioPlayer(() => onEnded.current());
  const source = track?.audio ?? '';
  const mine = Boolean(source) && player.src === source;
  /** your own file is playing, or about to */
  const fileOn = mine && (player.status === 'playing' || player.status === 'loading');

  /* A record plays from its own file if it has one, otherwise on Spotify when that is connected. */
  const onSpotify = (t: Track) => !t.audio && deck.canControl && Boolean(uriOf(t));
  const playable = (t: Track) => Boolean(t.audio) || onSpotify(t);
  const viaSpotify = Boolean(track) && onSpotify(track);
  /** the record Spotify has on, if it is one of these */
  const spun = deck.now ? (track && isOn(track, deck.now) ? track : tracks.find((t) => isOn(t, deck.now!))) : undefined;
  const mineThere = viaSpotify && spun?.id === track.id;
  const spotifyOn = Boolean(spun) && deck.playing;

  const playing = (mine && player.status === 'playing') || (mineThere && deck.playing);
  /** playing, or about to: what the play button offers to pause */
  const engaged = fileOn || (mineThere && deck.playing);
  /** music is on, whichever record is selected */
  const sounding = fileOn || spotifyOn;
  // the selected record is on the deck, ready; nothing starts without a visitor's action
  useEffect(() => {
    player.load(source);
  }, [source, player.load]);
  // when Spotify moves on, or is already playing one of these, that record comes to the deck
  useEffect(() => {
    if (spun && !fileOn) setSelectedId(spun.id);
    // only a change of song moves the selection, so browsing stays free
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spun?.id]);

  /** Puts a record on, from wherever it can be played; only one of the two ever sounds. */
  const start = (t: Track) => {
    if (t.audio) {
      if (spotifyOn) void deck.pause();
      player.play(t.audio);
      return;
    }
    player.pause();
    // Spotify is given the list on screen, so it carries on through it in this order
    const list = (queue.some((q) => q.id === t.id) ? queue : tracks).filter(onSpotify);
    void deck.play(list.map(uriOf), list.findIndex((q) => q.id === t.id));
  };

  /** Selects a record. Music already playing carries on with it, if it can be played. */
  const select = (id: string, play = sounding) => {
    const next = tracks.find((t) => t.id === id);
    if (!next) return;
    setSelectedId(id);
    if (play && playable(next)) {
      if (id !== track?.id || !engaged) start(next);
    } else if (id !== track?.id) {
      player.pause();
      if (spotifyOn) void deck.pause();
    }
    setPicks((p) => {
      const list = [{ id, at: Date.now() }, ...p.filter((x) => x.id !== id)].slice(0, 8);
      keep('od-library-picks', list);
      return list;
    });
  };
  const toggle = () => {
    if (!track) return;
    if (viaSpotify) {
      if (!mineThere || !deck.now) start(track);
      else if (deck.playing) void deck.pause();
      // a list that has run out starts the record again
      else if (deck.now.position >= deck.now.duration - 500) start(track);
      else void deck.resume();
    } else if (source) {
      if (fileOn) player.pause();
      else start(track);
    }
  };
  /** Taking an album out of the crate shows its songs and puts the first on the deck. */
  const showAlbum = (key: string) => {
    const album = allAlbums.find((a) => a.key === key);
    if (!album) return;
    setAlbumKey(key);
    setQuery('');
    setTab('songs');
    // browsing never interrupts a song that is playing
    if (!sounding && keyOf(track) !== key) select(album.songs[0].id);
  };
  /** The next record in the list; while music is playing, the next one that can be heard. */
  const neighbour = (by: number, audible: boolean) => {
    const here = queue.findIndex((t) => t.id === track.id);
    for (let n = 1; n <= queue.length; n++) {
      const t = queue[(((here < 0 ? (by > 0 ? -1 : 0) : here) + by * n) % queue.length + queue.length) % queue.length];
      if (t.id !== track.id && (!audible || playable(t))) return t;
    }
    return undefined;
  };

  const duration = viaSpotify ? (mineThere ? (deck.now?.duration ?? 0) / 1000 : 0) : mine ? player.duration : 0;
  const time = viaSpotify ? (mineThere ? deck.position / 1000 : 0) : mine ? player.time : 0;
  const seekTo = (seconds: number) => (viaSpotify ? deck.seek(seconds * 1000) : player.seek(seconds));

  const step = (by: number) => {
    if (by < 0 && duration && time > 3) return seekTo(0);
    // while Spotify plays this record, its own next and previous are used
    if (mineThere && deck.playing) return void (by > 0 ? deck.next() : deck.previous());
    const t = neighbour(by, sounding);
    if (t) select(t.id);
  };
  const random = () => {
    const pool = queue.filter((t) => t.id !== track.id && (!sounding || playable(t)));
    if (pool.length) select(pool[Math.floor(Math.random() * pool.length)].id);
  };
  // a file that finishes leads on to the next record that can play, and the list stops at its end
  onEnded.current = () => {
    const after = queue.slice(queue.findIndex((t) => t.id === track.id) + 1).find(playable);
    if (after) select(after.id, true);
  };

  // while a Spotify seek is being dragged the bar follows the finger; the song moves on release
  const [scrub, setScrub] = useState<number | null>(null);
  const shown = scrub ?? time;
  const progress = duration ? Math.min(1, shown / duration) : 0;
  const pointAt = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    return Math.max(0, Math.min(1, (e.clientX - box.left) / box.width)) * duration;
  };
  const drag = (e: React.PointerEvent<HTMLDivElement>) => (viaSpotify ? setScrub(pointAt(e)) : player.seek(pointAt(e)));
  /** the line under the bar: the time reached, or why there is none */
  const status = viaSpotify
    ? deck.busy
      ? 'Asking Spotify…'
      : clock(Math.floor(shown))
    : !source
      ? account.connected
        ? 'Not playable here'
        : 'No audio file yet'
      : mine && player.status === 'error'
        ? player.error
        : mine && player.status === 'loading'
          ? 'Loading…'
          : clock(Math.floor(shown));
  const audible = tracks.some((t) => t.audio);
  const ready = Boolean(source) || viaSpotify;
  /** Spotify is playing something that isn't one of these records */
  const outside = deck.now && deck.playing && !spun ? deck.now.title : '';

  const toggleFav = (id: string) =>
    setFavs((f) => {
      const next = f.includes(id) ? f.filter((x) => x !== id) : [...f, id];
      keep('od-library-favs', next);
      return next;
    });

  // the crate keeps its size: beyond four sleeves it scrolls
  const strips = useRef<HTMLDivElement>(null);
  const [stripsHeight, setStripsHeight] = useState<number>();
  useLayoutEffect(() => {
    const measure = () => {
      const one = strips.current?.firstElementChild as HTMLElement | null;
      setStripsHeight(one && behind.length > SLEEVES_SHOWN ? one.offsetHeight * SLEEVES_SHOWN : undefined);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [behind.length]);
  // a song removed from the file cannot stay filtered or selected
  useEffect(() => {
    if (albumKey && !openAlbum) setAlbumKey('');
  }, [albumKey, openAlbum]);

  const number = pad(index + 1, 3);
  const byline = track?.artists.join(', ') ?? '';
  const spotify = track ? openUrl(track) : PLAYLIST_URL;
  const openLabel = !track || track.link ? 'Open on Spotify' : 'Search on Spotify';
  const sleeveName = track ? track.album || nameOf(track) : playlistCover?.title || PLAYLIST_NAME;
  const sleeveImage = track ? track.image : (playlistCover?.image ?? '');
  const sleeveLoading = track ? loading(track) : pending(PLAYLIST_URL);
  const disc: Disc = {
    key: track?.id ?? 'playlist',
    cat: track ? `NO. ${number}` : 'THE PLAYLIST',
    etch: `${track ? `AH·${number}·A · ${track.year ? `${track.year} · ` : ''}` : 'AH·A · '}RISHIKA’S ARCHIVE · RP · `,
    accent: ACCENTS[Math.max(0, index) % ACCENTS.length],
  };
  const count = (n: number) => (n ? n : '—');
  const allTimed = filtered.length > 0 && filtered.every((t) => t.seconds);
  const recent = picks.map((p) => ({ ...p, t: tracks.find((t) => t.id === p.id) })).filter((p) => p.t).slice(0, 2);
  const nothing = (
    <div className="rec-waiting">
      <p>
        The {tab} haven’t been catalogued here yet. <a href={PLAYLIST_URL} target="_blank" rel="noreferrer">Browse the playlist on Spotify ↗</a>
      </p>
    </div>
  );

  return (
    <div className="rec">
      <div className="rec-light" aria-hidden="true" />
      <div className="rec-inner">
        <header className="rec-head">
          <div className="rec-head__title">
            <button type="button" className="rec-back" onClick={onBack}>
              ← Return to desk
            </button>
            <h1 className="rec-title">AFTERHOURS</h1>
            <p className="rec-sub">Somewhere between the songs and the memories.</p>
          </div>
          <div className={`rec-now${playing ? ' is-on' : ''}`} key={track?.id ?? 'playlist'} aria-live="polite">
            <div className="rec-now__kicker">
              <i /> {track ? `${playing ? 'On the platter' : 'Selected record'} · NO. ${number}` : 'The playlist'}
            </div>
            <h2 className="rec-now__title">{track ? nameOf(track) : sleeveName}</h2>
            <div className="rec-now__artist">
              {byline}
              <span>
                {track
                  ? [track.album, track.year].filter(Boolean).map((v, i) => `${i || byline ? ' · ' : ''}${v}`).join('')
                  : 'On Spotify'}
              </span>
            </div>
            <p className="rec-now__note">
              {deck.canControl
                ? 'Connected to Spotify: these records play on the device you choose.'
                : audible
                  ? 'Records with an audio file play right here, on the turntable.'
                  : 'No audio plays here yet. Each record links to Spotify.'}
            </p>
          </div>
        </header>

        <div className="rec-grid">
          <section className="rec-crate-col" aria-label="My collection">
            <div className="rec-kicker">My collection</div>
            <div className="rec-note">
              {allAlbums.length ? `${pad(allAlbums.length)} ${allAlbums.length === 1 ? 'album' : 'albums'} · pick one up` : 'One playlist, on Spotify'}
            </div>

            <div className="crate">
              <div className="crate-stack">
                <div className="crate-strips" ref={strips} style={{ maxHeight: stripsHeight }}>
                  {behind.map((a, i) => (
                    <button key={a.key} type="button" className="crate-strip" onClick={() => showAlbum(a.key)} style={{ zIndex: i + 1 }} aria-label={`Show the songs from ${a.name || nameOf(a.songs[0])}`} title={a.name || nameOf(a.songs[0])}>
                      <Sleeve image={a.image} title={a.name || nameOf(a.songs[0])} byline={a.songs[0].artists.join(', ')} loading={loading(a.songs[0])} />
                    </button>
                  ))}
                </div>
                {track ? (
                  <button key={track.id} type="button" className="crate-front-sleeve" onClick={() => showAlbum(currentAlbum)} aria-label={`Show the songs from ${sleeveName}`}>
                    <Sleeve image={sleeveImage} title={sleeveName} byline={byline} loading={sleeveLoading} />
                  </button>
                ) : (
                  <a className="crate-front-sleeve" href={PLAYLIST_URL} target="_blank" rel="noreferrer" aria-label={`${sleeveName} on Spotify`}>
                    <Sleeve image={sleeveImage} title={sleeveName} byline="" loading={sleeveLoading} />
                  </a>
                )}
              </div>
              <div className="crate-board">
                <span className="crate-plate">{track ? `N° ${number}${track.year ? ` · ${track.year}` : ''}` : 'Side A'}</span>
              </div>
            </div>

            <p className="rec-annot">
              {listed
                ? `Archive · ${pad(tracks.length)} records · ${artists.length ? pad(artists.length) : '—'} artists · ${pad(favs.filter((id) => tracks.some((t) => t.id === id)).length)} kept`
                : 'Artwork from Spotify'}
            </p>
            <div className="rec-history">
              <div className="rec-history__h">Recently picked</div>
              {recent.length ? (
                <ol>
                  {recent.map(({ id, at, t }) => (
                    <li key={id}>
                      <button type="button" onClick={() => select(id)}>
                        <b>{nameOf(t!)}</b>
                        <small>
                          {t!.artists.length ? `${t!.artists.join(', ')} · ` : ''}
                          {ago(at)}
                        </small>
                      </button>
                    </li>
                  ))}
                </ol>
              ) : (
                <p>Pick a record and this fills in.</p>
              )}
            </div>
          </section>

          {/* ── the turntable ── */}
          <section className="rec-deck-col" aria-label="Turntable">
            <div className="rec-mat">
              <Turntable disc={disc} playing={playing} progress={progress} ready={ready} onKnob={toggle} />

              <div className="rec-player">
                <div className="rec-player__now">
                  <Sleeve image={sleeveImage} title={sleeveName} byline={byline} loading={sleeveLoading} className="rec-player__thumb" />
                  <div className="rec-player__meta">
                    <div className="rec-player__title">{track ? nameOf(track) : sleeveName}</div>
                    <div className="rec-player__artist">{track ? [byline, track.album].filter(Boolean).join(' · ') || 'On Spotify' : 'On Spotify'}</div>
                  </div>
                  {track && (
                    <button type="button" className={`rec-icon${favs.includes(track.id) ? ' on' : ''}`} onClick={() => toggleFav(track.id)} aria-pressed={favs.includes(track.id)} aria-label="Favourite this track">
                      <Heart on={favs.includes(track.id)} />
                    </button>
                  )}
                </div>

                <div
                  className="rec-bar"
                  role="slider"
                  aria-label="Track progress"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(duration)}
                  aria-valuenow={Math.round(shown)}
                  aria-valuetext={duration ? `${clock(Math.floor(shown))} of ${clock(Math.round(duration))}` : status}
                  aria-disabled={!duration}
                  tabIndex={duration ? 0 : -1}
                  onPointerDown={(e) => {
                    if (!duration) return;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    drag(e);
                  }}
                  onPointerMove={(e) => {
                    if (duration && e.currentTarget.hasPointerCapture(e.pointerId)) drag(e);
                  }}
                  onPointerUp={() => {
                    if (scrub === null) return;
                    deck.seek(scrub * 1000);
                    setScrub(null);
                  }}
                  onPointerCancel={() => setScrub(null)}
                  onKeyDown={(e) => {
                    const to = { ArrowRight: time + 5, ArrowLeft: time - 5, Home: 0, End: duration }[e.key];
                    if (to === undefined || !duration) return;
                    e.preventDefault();
                    seekTo(to);
                  }}
                >
                  {duration > 0 && <span style={{ width: `${progress * 100}%` }} />}
                </div>
                <div className="rec-times">
                  <span role="status">{status}</span>
                  {/* Spotify's own lengths are cut to whole seconds, as Spotify shows them */}
                  <span>{duration ? clock(viaSpotify ? Math.floor(duration) : Math.round(duration)) : track?.seconds ? clock(track.seconds) : ''}</span>
                </div>

                <div className="rec-controls">
                  {tracks.length > 1 && (
                    <>
                      <button type="button" className="rec-icon" onClick={random} aria-label="Choose a random record">
                        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7h3c4 0 5 10 9 10h5M3 17h3c1.6 0 2.7-1.4 3.7-3M15 7h5M17 4l3 3-3 3M17 14l3 3-3 3" /></svg>
                      </button>
                      <button type="button" className="rec-icon" onClick={() => step(-1)} aria-label="Previous track">
                        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9.5 12z" /></svg>
                      </button>
                    </>
                  )}
                  <button type="button" className="rec-play" onClick={toggle} disabled={!ready} aria-label={engaged ? 'Pause' : 'Play'} title={ready ? undefined : 'This record can’t be played here'}>
                    {engaged ? (
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>
                    ) : (
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                    )}
                  </button>
                  {tracks.length > 1 && (
                    <button type="button" className="rec-icon" onClick={() => step(1)} aria-label="Next track">
                      <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M16 5h2v14h-2zM4 5l10.5 7L4 19z" /></svg>
                    </button>
                  )}
                </div>

                <a className="rec-link" href={spotify} target="_blank" rel="noreferrer">
                  {openLabel} ↗
                </a>

                <SpotifyPanel account={account} playlist={playlist} deck={deck} outside={outside} />
              </div>
            </div>
          </section>

          {/* ── the playlist ── */}
          <section className="rec-list-col" aria-label="Playlist">
            <div className="rec-tabs">
              <div>
                {(
                  [
                    ['songs', count(tracks.length)],
                    ['artists', count(artists.length)],
                    ['albums', count(allAlbums.length)],
                  ] as const
                ).map(([k, n]) => (
                  <button
                    key={k}
                    type="button"
                    className={tab === k ? 'on' : ''}
                    onClick={() => {
                      setTab(k);
                      if (k !== 'songs') setAlbumKey('');
                    }}
                    aria-pressed={tab === k}
                  >
                    <span>{k}</span>
                    <em>{n}</em>
                  </button>
                ))}
              </div>
              <a href={PLAYLIST_URL} target="_blank" rel="noreferrer">
                The playlist ↗
              </a>
            </div>

            <input className="rec-search" type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="filter by title, artist or album" aria-label="Filter records" disabled={!listed} />
            {listed && (
              <div className="rec-count">
                {found.length === tracks.length && !openAlbum ? `${tracks.length} of ${tracks.length}` : `${tab === 'songs' ? filtered.length : found.length} of ${tracks.length}`}
              </div>
            )}

            {tab === 'songs' && openAlbum && (
              <button type="button" className="rec-chip" onClick={() => setAlbumKey('')} aria-label="Show every song again">
                <span>{openAlbum.name || nameOf(openAlbum.songs[0])}</span> <i aria-hidden="true">×</i>
              </button>
            )}

            {!listed ? (
              nothing
            ) : tab === 'songs' ? (
              <>
                <ol className="rec-tracks">
                  {filtered.map((t) => {
                    const active = t.id === track.id;
                    return (
                      <li key={t.id} className={active ? 'active' : ''}>
                        <button type="button" className="rec-row" onClick={() => select(t.id)} aria-current={active ? 'true' : undefined}>
                          <span className="rec-row__n">{pad(tracks.indexOf(t) + 1, 3)}</span>
                          <span className="rec-row__t">
                            <b title={nameOf(t)}>{nameOf(t)}</b>
                            <small title={t.artists.join(', ')}>{t.artists.join(', ')}</small>
                          </span>
                          <span className="rec-row__d">{t.seconds ? clock(t.seconds) : ''}</span>
                        </button>
                        <a className="rec-row__go" href={openUrl(t)} target="_blank" rel="noreferrer" aria-label={`${t.link ? 'Open' : 'Search for'} ${nameOf(t)} on Spotify`}>↗</a>
                        <button type="button" className={`rec-icon rec-row__fav${favs.includes(t.id) ? ' on' : ''}`} onClick={() => toggleFav(t.id)} aria-pressed={favs.includes(t.id)} aria-label={`Favourite ${nameOf(t)}`}>
                          <Heart on={favs.includes(t.id)} />
                        </button>
                      </li>
                    );
                  })}
                  {!filtered.length && <li className="rec-empty">Nothing in the crate matches that.</li>}
                </ol>
                <div className="rec-foot">
                  Side A · {filtered.length} {filtered.length === 1 ? 'track' : 'tracks'}
                  {allTimed ? ` · ${clock(filtered.reduce((a, t) => a + t.seconds, 0))}` : ''}
                </div>
              </>
            ) : tab === 'artists' ? (
              <ul className="rec-artists">
                {shownArtists.map((a) => (
                  <li key={a.name}>
                    <button
                      type="button"
                      onClick={() => {
                        setQuery(a.name);
                        setTab('songs');
                      }}
                    >
                      <span>{a.name}</span>
                      <small>
                        {a.songs} {a.songs === 1 ? 'track' : 'tracks'}
                      </small>
                    </button>
                  </li>
                ))}
                {!shownArtists.length && <li className="rec-empty">{artists.length ? 'Nothing in the crate matches that.' : 'No artist names have been added yet.'}</li>}
              </ul>
            ) : (
              <ul className="rec-albums">
                {shownAlbums.map((a) => (
                  <li key={a.key}>
                    <button type="button" className={a.key === currentAlbum ? 'on' : ''} onClick={() => showAlbum(a.key)}>
                      <Sleeve image={a.image} title={a.name || nameOf(a.songs[0])} byline={a.songs[0].artists.join(', ')} loading={loading(a.songs[0])} />
                      <b>{a.name || 'Album not named'}</b>
                      <small>{[a.name ? '' : nameOf(a.songs[0]), a.songs[0].artists.join(', '), `${a.songs.length} ${a.songs.length === 1 ? 'track' : 'tracks'}`].filter(Boolean).join(' · ')}</small>
                    </button>
                    {a.url && <a href={a.url} target="_blank" rel="noreferrer">On Spotify ↗</a>}
                  </li>
                ))}
                {!shownAlbums.length && <li className="rec-empty">{allAlbums.length ? 'Nothing in the crate matches that.' : tracks.some(loading) ? 'Covers are arriving…' : 'No album details have been added yet.'}</li>}
              </ul>
            )}

            {appleUsed && <p className="rec-credit">Some covers from Apple’s iTunes Search</p>}

            {import.meta.env.DEV && (!listed || UNREAD_LINES.length > 0) && (
              <div className="rec-owner">
                <b>Owner note (hidden on the live site).</b>{' '}
                {!listed && 'Add your songs in src/pages/oddments/spotify/music-library.txt, or save a spreadsheet beside it as music-library.csv.'}
                {UNREAD_LINES.length > 0 && ` ${UNREAD_LINES.length} line(s) were skipped: each needs a Spotify song link, or a title and an artist.`}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
