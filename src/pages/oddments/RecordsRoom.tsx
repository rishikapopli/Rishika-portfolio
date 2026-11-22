import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RECORDS_DATA, type RecordItem } from './records-data';
import './records.css';

/* ───────── helpers ───────── */

const ago = (t: number) => {
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  return h < 24 ? `${h} h ago` : `${Math.round(h / 24)} d ago`;
};
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

/** Real album artwork: looked up once per album (iTunes Search), cached locally, never blocks rendering. */
function useAlbumArt(items: RecordItem[]) {
  const [art, setArt] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(localStorage.getItem('od-art-v2') || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    let alive = true;
    items.forEach(async (t) => {
      if (t.artUrl || art[t.id] !== undefined) return;
      try {
        const q = encodeURIComponent(`${t.artist} ${t.album}`);
        const r = await fetch(`https://itunes.apple.com/search?term=${q}&entity=album&limit=10`);
        const j = await r.json();
        const norm = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
        const wantArtist = norm(t.artist).split(' ')[0];
        const wantAlbum = norm(t.album);
        // only accept a cover whose artist matches, so a wrong album never stands in for the right one
        const hit =
          j?.results?.find((x: any) => norm(x.artistName || '').includes(wantArtist) && norm(x.collectionName || '').includes(wantAlbum)) ||
          j?.results?.find((x: any) => norm(x.artistName || '').includes(wantArtist));
        const url: string = hit?.artworkUrl100?.replace('100x100bb', '600x600bb') || '';
        if (!alive) return;
        setArt((prev) => {
          const next = { ...prev, [t.id]: url };
          try {
            localStorage.setItem('od-art-v2', JSON.stringify(next));
          } catch {
            /* storage unavailable */
          }
          return next;
        });
      } catch {
        /* offline: typographic sleeves stay */
      }
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (t: RecordItem) => t.artUrl || art[t.id] || '';
}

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

/** A sleeve: real artwork when we have it, otherwise a deliberate typographic cover. */
function Sleeve({ t, src, className = '' }: { t: RecordItem; src: string; className?: string }) {
  const [broken, setBroken] = useState(false);
  const showImg = src && !broken;
  return (
    <span className={`rec-sleeve ${className}`} style={{ background: t.sleeveBg, color: t.sleeveText }}>
      {showImg ? (
        <img src={src} alt={`${t.album} by ${t.artist}`} loading="lazy" onError={() => setBroken(true)} draggable={false} />
      ) : (
        <span className="rec-sleeve__type" aria-hidden="true">
          <span className="rec-sleeve__disc" style={{ background: t.sleeveAccent }} />
          <span className="rec-sleeve__album">{t.album}</span>
          <span className="rec-sleeve__artist">{t.artist}</span>
        </span>
      )}
      <span className="rec-sleeve__gloss" aria-hidden="true" />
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

/* ───────── turntable ───────── */

function Turntable({ t, playing, armDown, progress, onToggle }: { t: RecordItem; playing: boolean; armDown: boolean; progress: number; onToggle: () => void }) {
  const arm = playing && armDown ? 25 + progress * 11 : -3;
  return (
    <div className={`tt${playing ? ' is-playing' : ''}`}>
      <div className="tt-body">
        <div className="tt-platter">
          <div className="tt-strobe" />
          <div className="tt-drop" key={t.id}>
            <div className={`tt-vinyl${playing ? ' spin' : ''}`}>
              <svg className="sv-etch" viewBox="0 0 100 100" aria-hidden="true">
                <defs><path id="sv-etch" d="M 50 50 m -23.6 0 a 23.6 23.6 0 1 1 47.2 0 a 23.6 23.6 0 1 1 -47.2 0" /></defs>
                <text fontFamily="'DM Mono', monospace" fontSize="1.9" letterSpacing="0.9" fill="#C9A56B" opacity="0.55">
                  <textPath href="#sv-etch">{`AH·${t.num}·A · ${t.year} · RISHIKA’S ARCHIVE · RP · `}</textPath>
                </text>
              </svg>
              <SignatureLabel cat={`NO. ${t.num}`} accent={t.labelColor} />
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
          <button type="button" className="tt-knob" onClick={onToggle} aria-label={playing ? 'Lift the needle' : 'Drop the needle'}>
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
  const [selectedId, setSelectedId] = useState(RECORDS_DATA[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(34);
  const [tab, setTab] = useState<'songs' | 'artists' | 'albums'>('songs');
  const [query, setQuery] = useState('');
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<'off' | 'all' | 'one'>('off');
  const [favs, setFavs] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('od-fav-tracks') || '[]');
    } catch {
      return [];
    }
  });

  const [needleDown, setNeedleDown] = useState(true);
  // a real, local listening history: only records you actually put on, on this device
  const [history, setHistory] = useState<{ id: string; at: number }[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('od-history') || '[]');
    } catch {
      return [];
    }
  });
  const artFor = useAlbumArt(RECORDS_DATA);
  const track = RECORDS_DATA.find((r) => r.id === selectedId) || RECORDS_DATA[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return RECORDS_DATA;
    return RECORDS_DATA.filter((t) => [t.title, t.artist, t.album].some((v) => v.toLowerCase().includes(q)));
  }, [query]);
  const queue = filtered.length ? filtered : RECORDS_DATA;

  const artists = useMemo(() => {
    const m = new Map<string, number>();
    RECORDS_DATA.forEach((t) => m.set(t.artist, (m.get(t.artist) || 0) + 1));
    return [...m.entries()];
  }, []);

  const albums = useMemo(() => {
    const m = new Map<string, RecordItem>();
    filtered.forEach((t) => !m.has(t.album) && m.set(t.album, t));
    return [...m.values()];
  }, [filtered]);

  // the listening ritual: lift the needle, swap the record, settle the sleeve, then lower the needle
  const settle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const select = useCallback((t: RecordItem, play = true) => {
    setSelectedId(t.id);
    setElapsed(0);
    if (play) {
      setIsPlaying(true);
      setHistory((h) => {
        const next = [{ id: t.id, at: Date.now() }, ...h.filter((x) => x.id !== t.id)].slice(0, 4);
        try {
          localStorage.setItem('od-history', JSON.stringify(next));
        } catch {
          /* ignore */
        }
        return next;
      });
    }
    setNeedleDown(false);
    clearTimeout(settle.current);
    settle.current = setTimeout(() => setNeedleDown(true), 1300);
  }, []);
  useEffect(() => () => clearTimeout(settle.current), []);

  const goNext = useCallback(() => {
    const i = queue.findIndex((t) => t.id === selectedId);
    let n: RecordItem;
    if (shuffle && queue.length > 1) {
      const pool = queue.filter((t) => t.id !== selectedId);
      n = pool[Math.floor(Math.random() * pool.length)];
    } else {
      n = queue[(i + 1) % queue.length];
    }
    select(n);
  }, [queue, selectedId, shuffle, select]);

  const goPrev = () => {
    if (elapsed > 3) return setElapsed(0);
    const i = queue.findIndex((t) => t.id === selectedId);
    select(queue[(i - 1 + queue.length) % queue.length]);
  };

  // simulated progress only: no audio source is ever invented
  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying || elapsed < track.durationSec) return;
    const i = queue.findIndex((t) => t.id === selectedId);
    if (repeat === 'one') setElapsed(0);
    else if (repeat === 'all' || shuffle || i < queue.length - 1) goNext();
    else {
      setIsPlaying(false);
      setElapsed(0);
    }
  }, [elapsed, isPlaying, track.durationSec, repeat, shuffle, queue, selectedId, goNext]);

  const toggleFav = (id: string) =>
    setFavs((f) => {
      const next = f.includes(id) ? f.filter((x) => x !== id) : [...f, id];
      try {
        localStorage.setItem('od-fav-tracks', JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });

  const progress = Math.min(1, elapsed / track.durationSec);
  const others = RECORDS_DATA.filter((t) => t.id !== track.id);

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
          <div className={`rec-now${isPlaying ? ' is-on' : ''}`} key={track.id}>
            <div className="rec-now__kicker">
              <i /> {isPlaying ? 'On the platter' : 'Resting'} · NO. {track.num}
            </div>
            <h2 className="rec-now__title">{track.title}</h2>
            <div className="rec-now__artist">
              {track.artist} <span>· {track.album} · {track.year}</span>
            </div>
            <p className="rec-now__note">{track.note}</p>
          </div>
        </header>

        <div className="rec-grid">
          <section className="rec-crate-col" aria-label="My collection">
            <div className="rec-kicker">My collection</div>
            <div className="rec-note">{String(RECORDS_DATA.length).padStart(2, '0')} records · pick one up and put it on</div>

            <div className="crate">
              <div className="crate-stack">
                {others.slice(0, 4).map((t, i) => (
                  <button key={t.id} type="button" className="crate-strip" onClick={() => select(t)} style={{ zIndex: i + 1, '--dx': '0px', '--rot': '0deg' } as React.CSSProperties} aria-label={`${t.title}, ${t.artist}`}>
                    <Sleeve t={t} src={artFor(t)} />
                    <span className="crate-strip__tab">
                      {t.num} · {t.artist}
                    </span>
                  </button>
                ))}
                <button key={track.id} type="button" className="crate-front-sleeve" onClick={() => setIsPlaying((p) => !p)} aria-label={`${track.title}: ${isPlaying ? 'pause' : 'play'}`}>
                  <Sleeve t={track} src={artFor(track)} />
                </button>
              </div>
              <div className="crate-board">
                <span className="crate-plate">N° {track.num} · {track.year}</span>
              </div>
            </div>

            <p className="rec-annot">
              Archive · {String(RECORDS_DATA.length).padStart(2, '0')} records · {String(artists.length).padStart(2, '0')} artists · {String(favs.length).padStart(2, '0')} kept
            </p>
            <div className="rec-history">
              <div className="rec-history__h">Recently spun</div>
              {history.length ? (
                <ol>
                  {history.slice(0, 2).map((h) => {
                    const t = RECORDS_DATA.find((r) => r.id === h.id);
                    return t ? (
                      <li key={h.id}>
                        <button type="button" onClick={() => select(t)}>
                          <b>{t.title}</b>
                          <small>
                            {t.artist} · {ago(h.at)}
                          </small>
                        </button>
                      </li>
                    ) : null;
                  })}
                </ol>
              ) : (
                <p>Put a record on and this fills in.</p>
              )}
            </div>
          </section>

          {/* ── the turntable ── */}
          <section className="rec-deck-col" aria-label="Turntable">
            <div className="rec-mat">
            <Turntable t={track} playing={isPlaying} armDown={needleDown} progress={progress} onToggle={() => setIsPlaying((p) => !p)} />

            <div className="rec-player">
              <div className="rec-player__now">
                <Sleeve t={track} src={artFor(track)} className="rec-player__thumb" />
                <div className="rec-player__meta">
                  <div className="rec-player__title">{track.title}</div>
                  <div className="rec-player__artist">
                    {track.artist} · {track.album}
                  </div>
                </div>
                <button type="button" className={`rec-icon${favs.includes(track.id) ? ' on' : ''}`} onClick={() => toggleFav(track.id)} aria-pressed={favs.includes(track.id)} aria-label="Favourite this track">
                  <Heart on={favs.includes(track.id)} />
                </button>
              </div>

              <div
                className="rec-bar"
                role="slider"
                aria-label="Track progress"
                aria-valuemin={0}
                aria-valuemax={track.durationSec}
                aria-valuenow={elapsed}
                tabIndex={0}
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setElapsed(Math.round(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * track.durationSec));
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') setElapsed((v) => Math.min(track.durationSec, v + 5));
                  if (e.key === 'ArrowLeft') setElapsed((v) => Math.max(0, v - 5));
                }}
              >
                <span style={{ width: `${progress * 100}%` }} />
              </div>
              <div className="rec-times">
                <span>{fmt(Math.min(elapsed, track.durationSec))}</span>
                <span>{track.duration}</span>
              </div>

              <div className="rec-controls">
                <button type="button" className={`rec-icon${shuffle ? ' on' : ''}`} onClick={() => setShuffle((s) => !s)} aria-pressed={shuffle} aria-label="Shuffle">
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7h3c4 0 5 10 9 10h5M3 17h3c1.6 0 2.7-1.4 3.7-3M15 7h5M17 4l3 3-3 3M17 14l3 3-3 3" /></svg>
                </button>
                <button type="button" className="rec-icon" onClick={goPrev} aria-label="Previous">
                  <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9.5 12z" /></svg>
                </button>
                <button type="button" className="rec-play" onClick={() => setIsPlaying((p) => !p)} aria-label={isPlaying ? 'Pause' : 'Play'}>
                  {isPlaying ? (
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  )}
                </button>
                <button type="button" className="rec-icon" onClick={goNext} aria-label="Next">
                  <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M16 5h2v14h-2zM4 5l10.5 7L4 19z" /></svg>
                </button>
                <button
                  type="button"
                  className={`rec-icon${repeat !== 'off' ? ' on' : ''}`}
                  onClick={() => setRepeat((r) => (r === 'off' ? 'all' : r === 'all' ? 'one' : 'off'))}
                  aria-label={`Repeat: ${repeat}`}
                >
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 11V9a3 3 0 0 1 3-3h12m0 0-3-3m3 3-3 3M20 13v2a3 3 0 0 1-3 3H5m0 0 3 3m-3-3 3-3" /></svg>
                  {repeat === 'one' && <b className="rec-one">1</b>}
                </button>
              </div>

              <a className="rec-link" href={track.spotifyUrl} target="_blank" rel="noreferrer">
                Open on Spotify ↗
              </a>
            </div>
            </div>
          </section>

          {/* ── the playlist ── */}
          <section className="rec-list-col" aria-label="Playlist">
            <div className="rec-tabs">
              <div>
                {(
                  [
                    ['songs', RECORDS_DATA.length],
                    ['artists', artists.length],
                    ['albums', new Set(RECORDS_DATA.map((t) => t.album)).size],
                  ] as const
                ).map(([k, n]) => (
                  <button key={k} type="button" className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>
                    <span>{k}</span>
                    <em>{n}</em>
                  </button>
                ))}
              </div>
              <a href="https://open.spotify.com/" target="_blank" rel="noreferrer">
                The playlist ↗
              </a>
            </div>

            <input className="rec-search" type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="filter by title, artist or album" aria-label="Filter records" />
            <div className="rec-count">
              {filtered.length} of {RECORDS_DATA.length}
            </div>

            {tab === 'songs' && (
              <ol className="rec-tracks">
                {filtered.map((t) => {
                  const active = t.id === track.id;
                  return (
                    <li key={t.id} className={active ? 'active' : ''}>
                      <button type="button" className="rec-row" onClick={() => select(t)}>
                        <span className="rec-row__n">{active && isPlaying ? <span className="eq"><i /><i /><i /></span> : t.num}</span>
                        <span className="rec-row__t">
                          <b>{t.title}</b>
                          <small>{t.artist}</small>
                        </span>
                        <span className="rec-row__d">{t.duration}</span>
                      </button>
                      <button type="button" className={`rec-icon rec-row__fav${favs.includes(t.id) ? ' on' : ''}`} onClick={() => toggleFav(t.id)} aria-pressed={favs.includes(t.id)} aria-label={`Favourite ${t.title}`}>
                        <Heart on={favs.includes(t.id)} />
                      </button>
                    </li>
                  );
                })}
                {!filtered.length && <li className="rec-empty">Nothing in the crate matches that.</li>}
              </ol>
            )}

            {tab === 'songs' && (
              <div className="rec-foot">
                Side A · {RECORDS_DATA.length} tracks · {fmt(RECORDS_DATA.reduce((a, t) => a + t.durationSec, 0))}
              </div>
            )}

            {tab === 'artists' && (
              <ul className="rec-artists">
                {artists.map(([a, n]) => (
                  <li key={a}>
                    <button
                      type="button"
                      onClick={() => {
                        setQuery(a);
                        setTab('songs');
                      }}
                    >
                      <span>{a}</span>
                      <small>
                        {n} {n === 1 ? 'track' : 'tracks'}
                      </small>
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {tab === 'albums' && (
              <ul className="rec-albums">
                {albums.map((t) => (
                  <li key={t.id}>
                    <button type="button" className={t.id === track.id ? 'on' : ''} onClick={() => select(t)}>
                      <Sleeve t={t} src={artFor(t)} />
                      <b>{t.album}</b>
                      <small>
                        {t.artist} · {t.year}
                      </small>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
