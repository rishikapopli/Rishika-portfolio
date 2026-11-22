// @ts-nocheck
/*
 * ODDMENTS — the original page, copied unchanged from
 * Rishika_Popli_Portfolio_Redesign/02_Existing_Implementation/oddments_tactile_digital_scrapbook_with_margins.tsx
 *
 * Integration edits only (search "INTEGRATION"):
 *  1. default export renamed App → OddmentsPage
 *  2. "← Portfolio" now navigates to "/" (it previously showed a placeholder toast)
 *  3. the shared theme switch sits beside "Reset Desk"
 *  4. root element also carries .oddments-root (existing isolation hook in global.css)
 * `@ts-nocheck` keeps the untyped original as it was written.
 */
import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom'; // INTEGRATION
import ThemeToggle from '../../components/magazine/ThemeToggle'; // INTEGRATION

/* ============================================================================
   1. CENTRALIZED EDITABLE ARCHIVE DATA
   Swap in your real tracks, films, photographs, notes, and prompts here.
   ============================================================================ */

const RECORDS_DATA = [
  {
    id: 'rec-01',
    num: '001',
    title: 'Like Real People Do',
    artist: 'Hozier',
    album: 'Hozier',
    duration: '3:18',
    durationSec: 198,
    year: '2014',
    labelColor: '#C8A96B',
    sleeveBg: '#232834',
    sleeveAccent: '#D9A76A',
    sleeveText: '#F5EEDF',
    sleeveStyle: 'painterly',
    spotifyUrl: 'https://open.spotify.com/search/Like%20Real%20People%20Do%20Hozier',
    note: 'Quiet fingerpicking that slows the room down after midnight.',
  },
  {
    id: 'rec-02',
    num: '002',
    title: 'Dog Days Are Over',
    artist: 'Florence + The Machine',
    album: 'Lungs',
    duration: '4:13',
    durationSec: 253,
    year: '2009',
    labelColor: '#D6A5B0',
    sleeveBg: '#19171C',
    sleeveAccent: '#E7DDD0',
    sleeveText: '#F5EEDF',
    sleeveStyle: 'editorial',
    spotifyUrl: 'https://open.spotify.com/search/Dog%20Days%20Are%20Over%20Florence',
    note: 'A reminder that momentum can arrive all at once.',
  },
  {
    id: 'rec-03',
    num: '003',
    title: 'Mystery of Love',
    artist: 'Sufjan Stevens',
    album: 'Call Me by Your Name',
    duration: '4:09',
    durationSec: 249,
    year: '2017',
    labelColor: '#8CAAD6',
    sleeveBg: '#2C5C99',
    sleeveAccent: '#F0D578',
    sleeveText: '#F5EEDF',
    sleeveStyle: 'cinema',
    spotifyUrl: 'https://open.spotify.com/search/Mystery%20of%20Love%20Sufjan%20Stevens',
    note: 'Sunlight through linen curtains and summer afternoon stillness.',
  },
  {
    id: 'rec-04',
    num: '004',
    title: 'Je te laisserai des mots',
    artist: 'Patrick Watson',
    album: 'Single',
    duration: '2:41',
    durationSec: 161,
    year: '2010',
    labelColor: '#B5A8D6',
    sleeveBg: '#2A2334',
    sleeveAccent: '#C7B8E8',
    sleeveText: '#F5EEDF',
    sleeveStyle: 'minimal',
    spotifyUrl: 'https://open.spotify.com/search/Je%20te%20laisserai%20des%20mots%20Patrick%20Watson',
    note: 'Two minutes of piano that feels like finding a folded note.',
  },
  {
    id: 'rec-05',
    num: '005',
    title: 'The Beach',
    artist: 'The Neighbourhood',
    album: 'Wiped Out!',
    duration: '4:15',
    durationSec: 255,
    year: '2015',
    labelColor: '#9E97A8',
    sleeveBg: '#141317',
    sleeveAccent: '#F5EEDF',
    sleeveText: '#F5EEDF',
    sleeveStyle: 'monochrome',
    spotifyUrl: 'https://open.spotify.com/search/The%20Beach%20The%20Neighbourhood',
    note: 'Monochrome late-drive atmosphere when focus needs a steady pulse.',
  },
  {
    id: 'rec-06',
    num: '006',
    title: 'Apocalypse',
    artist: 'Cigarettes After Sex',
    album: 'Cigarettes After Sex',
    duration: '4:50',
    durationSec: 290,
    year: '2017',
    labelColor: '#D4CFC7',
    sleeveBg: '#111013',
    sleeveAccent: '#B8B2A6',
    sleeveText: '#F5EEDF',
    sleeveStyle: 'noir',
    spotifyUrl: 'https://open.spotify.com/search/Apocalypse%20Cigarettes%20After%20Sex',
    note: 'Reverb-soaked guitars made for rain on window glass.',
  },
  {
    id: 'rec-07',
    num: '007',
    title: 'Afraid',
    artist: 'The Neighbourhood',
    album: 'I Love You.',
    duration: '4:11',
    durationSec: 251,
    year: '2013',
    labelColor: '#C98A7A',
    sleeveBg: '#201B1E',
    sleeveAccent: '#E3B4A8',
    sleeveText: '#F5EEDF',
    sleeveStyle: 'monochrome',
    spotifyUrl: 'https://open.spotify.com/search/Afraid%20The%20Neighbourhood',
    note: 'Sharp percussion and honest tension for late-night debugging.',
  },
  {
    id: 'rec-08',
    num: '008',
    title: 'Vienna',
    artist: 'Billy Joel',
    album: 'The Stranger',
    duration: '3:34',
    durationSec: 214,
    year: '1977',
    labelColor: '#DFC578',
    sleeveBg: '#2A241E',
    sleeveAccent: '#E8D28C',
    sleeveText: '#F5EEDF',
    sleeveStyle: 'editorial',
    spotifyUrl: 'https://open.spotify.com/search/Vienna%20Billy%20Joel',
    note: 'Required listening whenever ambition starts moving faster than peace.',
  },
];

const CINEMA_DATA = [
  {
    id: 'film-01',
    title: 'In the Mood for Love',
    director: 'Wong Kar-wai',
    year: '2000',
    runtime: '98 MIN',
    mood: 'Longing',
    palette: ['#5D1D24', '#B57B43', '#161114'],
    frameCaption: '35MM · HONG KONG, 1962',
    note: 'Every corridor, glance, and slow-motion staircase says more than a page of dialogue ever could.',
  },
  {
    id: 'film-02',
    title: 'Past Lives',
    director: 'Celine Song',
    year: '2023',
    runtime: '106 MIN',
    mood: 'Stillness',
    palette: ['#263547', '#C8A98E', '#14161D'],
    frameCaption: '35MM · SEOUL / NEW YORK',
    note: 'Quietly devastating restraint about the versions of ourselves we leave in other cities.',
  },
  {
    id: 'film-03',
    title: 'Before Sunrise',
    director: 'Richard Linklater',
    year: '1995',
    runtime: '101 MIN',
    mood: 'Dialogue',
    palette: ['#3B3549', '#D6B06C', '#18151F'],
    frameCaption: '35MM · VIENNA, OVERNIGHT',
    note: 'Proof that walking through an unfamiliar city with the right conversation is an entire world.',
  },
  {
    id: 'film-04',
    title: 'Call Me by Your Name',
    director: 'Luca Guadagnino',
    year: '2017',
    runtime: '132 MIN',
    mood: 'Summer',
    palette: ['#2F5478', '#D9C27A', '#1B241E'],
    frameCaption: '35MM · LOMBARDY, 1983',
    note: 'Sun-bleached afternoons, bicycles on gravel, and an ending that refuses to cut away.',
  },
  {
    id: 'film-05',
    title: 'Lost in Translation',
    director: 'Sofia Coppola',
    year: '2003',
    runtime: '102 MIN',
    mood: 'Stillness',
    palette: ['#292038', '#C98A9E', '#121017'],
    frameCaption: '35MM · TOKYO, 03:00 AM',
    note: 'Jet lag, neon reflections on taxi windows, and the strange comfort of temporary company.',
  },
  {
    id: 'film-06',
    title: 'The Grand Budapest Hotel',
    director: 'Wes Anderson',
    year: '2014',
    runtime: '99 MIN',
    mood: 'Craft',
    palette: ['#8C5A6C', '#C4B3DF', '#231A26'],
    frameCaption: '1.37:1 · ZUBROWKA',
    note: 'Precision art direction treated with genuine affection—every frame composed like a print plate.',
  },
];

const CONTACT_SHEET_DATA = [
  {
    id: 'frame-01',
    code: '01A',
    title: 'Late afternoon shadow across warm paper',
    location: 'CHANDIGARH',
    date: 'OCT 2026',
    imageUrl: null,
    tone: ['#2A2333', '#C7B8E8', '#F5EEDF'],
    caption: 'Swap `imageUrl` in CONTACT_SHEET_DATA with a real photograph from your roll.',
  },
  {
    id: 'frame-02',
    code: '02A',
    title: 'Quiet street signage after rain',
    location: 'NEW DELHI',
    date: 'SEP 2026',
    imageUrl: null,
    tone: ['#242029', '#D6B06C', '#EAE0D0'],
    caption: 'Street typography and wet asphalt—kept for colour and pacing reference.',
  },
  {
    id: 'frame-03',
    code: '03A',
    title: 'Desk notes before a morning presentation',
    location: 'STUDIO DESK',
    date: 'NOV 2026',
    imageUrl: null,
    tone: ['#1F1B24', '#DFB2BC', '#F5EEDF'],
    caption: 'Half-finished diagrams and margin annotations right before everything clicked.',
  },
  {
    id: 'frame-04',
    code: '04A',
    title: 'Window seat above cloud cover',
    location: 'IN TRANSIT',
    date: 'AUG 2026',
    imageUrl: null,
    tone: ['#212B38', '#9EB4CC', '#F5EEDF'],
    caption: 'The particular quiet of having no signal for two hours.',
  },
  {
    id: 'frame-05',
    code: '05A',
    title: 'Bookshop aisle, second floor',
    location: 'ARCHIVE WALK',
    date: 'JUL 2026',
    imageUrl: null,
    tone: ['#29221F', '#C9A86A', '#F3E9D8'],
    caption: 'Collected for the serif spines and worn linen covers.',
  },
  {
    id: 'frame-06',
    code: '06A',
    title: 'Blue hour through a train window',
    location: 'EVENING LINE',
    date: 'NOV 2026',
    imageUrl: null,
    tone: ['#181624', '#8E84C8', '#E6DFF0'],
    caption: 'Replace with a favourite candid frame and two honest lines.',
  },
];

const CURRENTLY_DATA = [
  { label: 'READING', value: 'Essays on editorial systems & quiet software' },
  { label: 'WATCHING', value: 'Early 2000s atmospheric cinema' },
  { label: 'BUILDING', value: 'AI workflows & independently art-directed web tools' },
  { label: 'LISTENING', value: 'Hozier, Patrick Watson & late-night acoustics' },
  { label: 'COLLECTING', value: 'Transit stubs, serif specimen sheets & 35mm frames' },
];

const NOTES_DATA = [
  {
    id: 'note-01',
    index: 'I',
    title: 'On keeping a separate room',
    date: '19 NOV 2026',
    body: [
      'A portfolio is necessarily edited for clarity—projects, architecture, decisions, outcomes. That discipline matters, but it leaves out the textures that actually inform your taste.',
      'This archive is the quiet desk next door: the records on repeat while writing code, the films whose framing lingers for weeks, and small objects kept because they carry a specific mood.',
    ],
  },
  {
    id: 'note-02',
    index: 'II',
    title: 'When a problem refuses to untangle',
    date: '04 NOV 2026',
    body: [
      'Almost every stubborn engineering or design problem softens once you stop staring at it at 100% zoom. Write down the exact sentence of what is broken on a scrap of paper, close the laptop, and walk for fifteen minutes.',
      'Clarity usually arrives as subtraction—removing one unnecessary layer rather than adding a clever workaround.',
    ],
  },
  {
    id: 'note-03',
    index: 'III',
    title: 'Notes on visual restraint',
    date: '22 OCT 2026',
    body: [
      'Good art direction rarely announces itself with effects. It lives in the proportion of a margin, the contrast between a sharp serif and quiet mono metadata, and knowing when to leave a dark surface empty.',
      'Whether designing a model interface or a printed zine, legibility and atmosphere should reinforce one another.',
    ],
  },
];

// The Margins: add only Rishika's own writing here. Keep empty until real pieces are supplied.
const MARGINS_CATEGORIES = ['ALL', 'ESSAYS', 'FRAGMENTS', 'POETRY', 'LETTERS', 'FIELD NOTES'];
const MARGINS_DATA = [
  // Add real writing using this structure; do not publish placeholder copy:
  // { id: 'margin-01', title: 'Title', category: 'ESSAYS', date: '19 NOV 2026',
  //   excerpt: 'A short excerpt...', body: ['Paragraph one...', 'Paragraph two...'], imageUrl: null },
];

const SLIPS_DATA = [
  {
    category: 'LITERARY LINE',
    title: 'On Attention',
    text: '“Attention is the rarest and purest form of generosity.” — Simone Weil',
  },
  {
    category: 'COLOUR STUDY',
    title: 'Obsidian, Ivory & Champagne',
    swatches: [
      { name: 'Obsidian', hex: '#0B0A0D' },
      { name: 'Warm Ivory', hex: '#F5EEDF' },
      { name: 'Champagne', hex: '#D6B06C' },
    ],
    text: 'Let the dark ground hold the room; reserve warm gold strictly for the single sentence you want remembered.',
  },
  {
    category: 'QUIET PROMPT',
    title: 'Edit by Removal',
    text: 'Open the last thing you built and remove one decorative element. Notice how much more intentional what remains feels.',
  },
  {
    category: 'COLOPHON NOTE',
    title: 'On Print Permanence',
    text: 'The best digital spaces borrow the pacing of physical print: deliberate margins, clear hierarchy, and zero urgency.',
  },
  {
    category: 'COLOUR STUDY',
    title: 'Velvet Aubergine & Wisteria',
    swatches: [
      { name: 'Velvet', hex: '#110D16' },
      { name: 'Wisteria', hex: '#B4A7DE' },
      { name: 'Peony', hex: '#E5B2BC' },
    ],
    text: 'Soft botanical tones against deep plum-black keep dark interfaces warm rather than clinical.',
  },
  {
    category: 'QUIET PROMPT',
    title: 'Three-Frame Story',
    text: 'Tell today’s story using only three details: a sound you noticed, a shadow, and one line someone said.',
  },
];

const WORD_BANK = [
  'SERIF',
  'PRINT',
  'VINYL',
  'FOLIO',
  'PROSE',
  'FRAME',
  'LINEN',
  'DRAFT',
  'QUIET',
  'GRAIN',
  'PLATE',
  'SCENE',
];

/* Responsive percentage positions for the 10 flat-lay desk objects (desktop >= 900px) */
const INITIAL_POSITIONS = {
  // INTEGRATION: deterministic default desk, matched to the supplied reference screenshot
  beads: { x: 5.4, y: 15.0, rot: -4, z: 12 },
  mustardNote: { x: 24.9, y: 5.0, rot: -12, z: 14 },
  envelope: { x: 52.1, y: 4.2, rot: 7, z: 13 },
  pressedFlower: { x: 77.2, y: 5.6, rot: 8, z: 15 },
  camera: { x: 11.8, y: 37.4, rot: 6, z: 18 },
  vinyl: { x: 79.7, y: 44.3, rot: -5, z: 17 },
  dish: { x: 4.75, y: 65.9, rot: -3, z: 15 },
  travelcard: { x: 23.25, y: 73.4, rot: -11, z: 19 },
  cinemaStub: { x: 38.7, y: 78.8, rot: 10, z: 20 },
  cherries: { x: 50.6, y: 70.0, rot: 4, z: 21 },
  crossword: { x: 65.1, y: 72.3, rot: 8, z: 16 },
};

/* ============================================================================
   2. EDITORIAL STYLES & DESIGN SYSTEM
   ============================================================================ */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=DM+Mono:wght@400;500&family=Schibsted+Grotesk:wght@400;500;600&display=swap');

/* INTEGRATION: tokens live on .oddments-root so the site-wide :root[data-theme] tokens can never override them */
.oddments-root {
  --obsidian: #0B0A0D;
  --velvet: #110D16;
  --ivory: #F5EEDF;
  --paper: #FBF7EC;
  --ink: #2B2233;
  --graphite: #6A6072;
  --gold: #D6B06C;
  --lav: #C7B8E8;
  --blush: #E8B5BF;
  --sage: #7F9A74;
  --hairline-dark: rgba(245, 238, 223, 0.16);
  --od-fg-rgb: 245, 238, 223;
  --od-header-bg: rgba(11, 10, 13, 0.86);
  --od-shadow-rgb: 0, 0, 0;
  --od-shadow-a: 0.55;
  --hairline-light: rgba(43, 34, 51, 0.18);
  --display: "Bodoni Moda", Didot, "Times New Roman", serif;
  --sans: "Schibsted Grotesk", system-ui, -apple-system, "Segoe UI", sans-serif;
  --mono: "DM Mono", ui-monospace, Menlo, monospace;
}

* { box-sizing: border-box; }

html, body {
  margin: 0;
  padding: 0;
  background-color: #0B0A0D;
  color: #F5EEDF;
  font-family: var(--sans);
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

.oddments-root :focus-visible {
  outline: 1px solid var(--gold);
  outline-offset: 3px;
}

.font-display { font-family: var(--display); }
.font-sans-ed { font-family: var(--sans); }
.font-mono-ed {
  font-family: var(--mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.oddments-root { color: var(--ivory); }

/* Obsidian flat-lay surface with quiet radial vignette */
.archive-desk-bg {
  background-color: #0B0A0D;
  background-image: radial-gradient(ellipse at 50% 45%, #17141C 0%, #0B0A0D 68%, #060508 100%);
}

/* Velvet aubergine Records room */
.records-room-bg {
  background-color: #110D16;
  background-image: radial-gradient(ellipse at 48% 42%, #1C1526 0%, #110D16 66%, #0A080E 100%);
}

/* Faint fixed SVG film grain */
.film-grain {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 90;
  opacity: 0.05;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* Flat-lay draggable item physics */
.desk-object {
  position: absolute;
  touch-action: none;
  user-select: none;
  filter: drop-shadow(0 18px 36px rgba(0, 0, 0, 0.65)) drop-shadow(0 4px 10px rgba(0, 0, 0, 0.45));
  transition: filter 0.25s ease;
}

.desk-object:not(.is-dragging) { cursor: grab; }
.desk-object.is-dragging {
  cursor: grabbing !important;
  filter: drop-shadow(0 28px 46px rgba(0, 0, 0, 0.8)) drop-shadow(0 8px 16px rgba(0, 0, 0, 0.5));
}

.desk-object-smooth {
  transition: left 0.55s cubic-bezier(0.22, 1, 0.36, 1), top 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), filter 0.25s ease;
}

.desk-object-inner {
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.desk-object:not(.is-dragging):hover .desk-object-inner {
  transform: translateY(-5px);
}

/* Quiet refined obsidian/ivory micro-caption on hover */
.object-caption {
  opacity: 0;
  transform: translate(-50%, 6px);
  transition: opacity 0.22s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

.desk-object:hover .object-caption,
.desk-object:focus-within .object-caption {
  opacity: 1;
  transform: translate(-50%, 0);
}

/* Vinyl spin for Records room turntable (smooth, only while playing) */
@keyframes platterSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.platter-spinning {
  animation: platterSpin 4.2s linear infinite;
}

/* Crate sleeve hover lift */
.crate-sleeve {
  transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.32s ease;
}

.crate-sleeve:hover {
  transform: translateY(-10px) translateX(6px);
}

/* Quiet hairline interactive buttons */
.hairline-btn-dark {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 8px 14px;
  border: 1px solid rgba(var(--od-fg-rgb), 0.22);
  background: transparent;
  color: var(--ivory);
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
  text-decoration: none;
}

.hairline-btn-dark:hover {
  border-color: var(--gold);
  color: var(--gold);
  background: rgba(214, 176, 108, 0.06);
}

.hairline-btn-light {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 8px 14px;
  border: 1px solid rgba(43, 34, 51, 0.24);
  background: transparent;
  color: var(--ink);
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
  text-decoration: none;
}

.hairline-btn-light:hover {
  border-color: var(--ink);
  background: rgba(43, 34, 51, 0.05);
}

/* ---------------------------------------------------------------------------
   LIGHT THEME (follows the site-wide theme switch: html[data-theme='light'])
   Same layout, same objects: only the desk surface, ink and shadows change.
   .od-dark keeps a card in its original after-dark palette.
   --------------------------------------------------------------------------- */
html[data-theme='light'],
html[data-theme='light'] body { background-color: #F2EBDD; }

html[data-theme='light'] .oddments-root {
  --obsidian: #F2EBDD;
  --velvet: #EFE4E4;
  --ivory: #2B2233;
  --gold: #8C6B33;
  --hairline-dark: rgba(43, 34, 51, 0.16);
  --od-fg-rgb: 43, 34, 51;
  --od-header-bg: rgba(247, 242, 233, 0.88);
  --od-shadow-rgb: 74, 52, 44;
  --od-shadow-a: 0.3;
}
html[data-theme='light'] .oddments-root .od-dark {
  --ivory: #F5EEDF;
  --gold: #D6B06C;
  --hairline-dark: rgba(245, 238, 223, 0.16);
  --od-fg-rgb: 245, 238, 223;
}

html[data-theme='light'] .archive-desk-bg {
  background-color: #F2EBDD;
  background-image:
    radial-gradient(ellipse at 88% 8%, rgba(241, 229, 230, 0.9) 0%, transparent 46%),
    radial-gradient(ellipse at 6% 96%, rgba(232, 224, 235, 0.7) 0%, transparent 44%),
    radial-gradient(ellipse at 50% 45%, #F9F4E9 0%, #F2EBDD 62%, #E7DDC9 100%);
}
html[data-theme='light'] .records-room-bg {
  background-color: #EFE6E6;
  background-image: radial-gradient(ellipse at 48% 42%, #F8F0F1 0%, #EFE6E6 60%, #E2D6DD 100%);
}
html[data-theme='light'] .film-grain { mix-blend-mode: multiply; opacity: 0.06; }

html[data-theme='light'] .desk-object {
  filter: drop-shadow(0 14px 22px rgba(74, 52, 44, 0.26)) drop-shadow(0 2px 4px rgba(74, 52, 44, 0.3)) drop-shadow(0 0 0.6px rgba(43, 34, 51, 0.35));
}
html[data-theme='light'] .desk-object.is-dragging {
  filter: drop-shadow(0 24px 34px rgba(74, 52, 44, 0.32)) drop-shadow(0 6px 10px rgba(74, 52, 44, 0.3)) drop-shadow(0 0 0.6px rgba(43, 34, 51, 0.35));
}
html[data-theme='light'] .od-mobile-obj > :first-child {
  filter: drop-shadow(0 12px 18px rgba(74, 52, 44, 0.24)) drop-shadow(0 2px 3px rgba(74, 52, 44, 0.3)) drop-shadow(0 0 0.6px rgba(43, 34, 51, 0.35));
}
html[data-theme='dark'] .od-mobile-obj > :first-child,
.od-mobile-obj > :first-child {
  filter: drop-shadow(0 12px 22px rgba(0, 0, 0, 0.55)) drop-shadow(0 3px 6px rgba(0, 0, 0, 0.4));
}
html[data-theme='light'] .hairline-btn-dark:hover { background: rgba(140, 107, 51, 0.08); }

@media (prefers-reduced-motion: reduce) {
  .platter-spinning { animation: none !important; }
  .desk-object-smooth, .desk-object-inner, .crate-sleeve, .object-caption { transition: none !important; }
}
`;

/* ============================================================================
   3. ART-DIRECTED REALISTIC FLAT-LAY OBJECTS (ZERO CARTOON OUTLINES)
   ============================================================================ */

/* 1. Acrylic Letter Beads (R I S H I K A) + Pressed Lavender Flowers */
function BeadsAndLavenderObject({ shifted }) {
  const row1 = [
    { ch: 'R', x: 20, y: 26, r: -12 },
    { ch: 'I', x: 54, y: 18, r: 7 },
    { ch: 'S', x: 90, y: 20, r: -6 },
    { ch: 'H', x: 126, y: 30, r: 10 },
    { ch: 'I', x: 160, y: 42, r: -8 },
    { ch: 'K', x: 194, y: 56, r: 9 },
    { ch: 'A', x: 228, y: 66, r: -7 },
  ];
  const row2 = [
    { kind: 'heart', x: 54, y: 56, r: -14 },
    { kind: 'star', x: 92, y: 60, r: 12 },
    { kind: 'heart', x: 130, y: 68, r: -8 },
  ];

  const dx = shifted ? 4 : 0;

  return (
    <div className="relative" style={{ width: 'clamp(195px, 18vw, 250px)' }}>
      <svg viewBox="0 0 256 210" className="w-full h-auto block" style={{ overflow: 'visible' }}>
        <defs>
          <radialGradient id="acrylic-bead" cx="32%" cy="28%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="68%" stopColor="#EFECE6" />
            <stop offset="100%" stopColor="#C9C3B9" />
          </radialGradient>
          <radialGradient id="petal-lav-1" cx="45%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#B8ACE3" stopOpacity="0.92" />
            <stop offset="68%" stopColor="#8E84C8" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#655C9C" stopOpacity="0.85" />
          </radialGradient>
          <radialGradient id="petal-lav-2" cx="45%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#CFC6EE" stopOpacity="0.9" />
            <stop offset="75%" stopColor="#9A90D0" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#7268AA" stopOpacity="0.82" />
          </radialGradient>
        </defs>

        {/* Pressed Periwinkle / Wisteria Flowers resting below beads */}
        <g transform={`translate(62 128) rotate(${shifted ? -10 : -18})`} style={{ transition: 'transform 0.5s ease' }}>
          {[0, 90, 180, 270].map((deg) => (
            <ellipse key={deg} cy="-20" rx="13" ry="20" fill="url(#petal-lav-1)" transform={`rotate(${deg})`} />
          ))}
          <circle r="4.5" fill="#DFCA88" />
        </g>
        <g transform={`translate(38 176) rotate(${shifted ? 24 : 16})`} style={{ transition: 'transform 0.5s ease' }}>
          {[0, 90, 180, 270].map((deg) => (
            <ellipse key={deg} cy="-16" rx="11" ry="16" fill="url(#petal-lav-2)" transform={`rotate(${deg})`} />
          ))}
          <circle r="3.8" fill="#DFCA88" />
        </g>

        {/* Glossy White Acrylic Beads */}
        {row1.map((b, i) => (
          <g
            key={`b1-${i}`}
            transform={`translate(${b.x + (i % 2 === 0 ? dx : -dx)}, ${b.y}) rotate(${b.r + (shifted ? 5 : 0)})`}
            style={{ transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            <circle r="15.5" fill="url(#acrylic-bead)" />
            <ellipse cx="-4" cy="-5" rx="4.5" ry="2.2" fill="rgba(255,255,255,0.85)" transform="rotate(-25 -4 -5)" />
            <text
              y="5"
              textAnchor="middle"
              fill="#19161E"
              style={{ fontFamily: 'var(--sans)', fontWeight: 600, fontSize: '13.5px' }}
            >
              {b.ch}
            </text>
          </g>
        ))}

        {row2.map((b, i) => (
          <g
            key={`b2-${i}`}
            transform={`translate(${b.x - dx}, ${b.y + (shifted ? 3 : 0)}) rotate(${b.r})`}
            style={{ transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            <circle r="14.5" fill="url(#acrylic-bead)" />
            {b.kind === 'heart' ? (
              <path
                d="M0 5.5 C -6 1 -8 -4.5 -3.6 -6.2 C -1.4 -7 0 -4.4 0 -4.4 C 0 -4.4 1.4 -7 3.6 -6.2 C 8 -4.5 6 1 0 5.5Z"
                fill="#19161E"
              />
            ) : (
              <path
                d="M0 -6.8 L1.9 -2 L7 -1.6 L3.1 1.6 L4.3 6.6 L0 3.8 L-4.3 6.6 L-3.1 1.6 L-7 -1.6 L-1.9 -2Z"
                fill="#19161E"
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

/* 2. Tilted Mustard / Butter Paper Note */
function MustardPaperNoteObject() {
  return (
    <div
      className="relative"
      style={{
        width: 'clamp(140px, 13.5vw, 188px)',
        aspectRatio: '1 / 1',
        background: 'linear-gradient(148deg, #D9C36E 0%, #C9B35C 58%, #B29A45 100%)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -10px 22px rgba(45, 34, 8, 0.16)',
      }}
    >
      {/* Subtle paper fiber lines & curled lower-right sheen */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 92% 92%, rgba(255,248,214,0.26) 0%, transparent 45%)',
        }}
      />
      <div className="p-4 h-full flex flex-col justify-between" style={{ color: '#2B2218' }}>
        <span className="font-mono-ed text-[8.5px]" style={{ opacity: 0.68 }}>
          CURRENTLY
        </span>
        <div className="font-display italic text-[14px] leading-snug" style={{ opacity: 0.85 }}>
          quiet systems,
          <br />
          35mm frames &amp;
          <br />
          late-night notes.
        </div>
      </div>
    </div>
  );
}

/* 3. Translucent Pink Vellum Envelope + Cream Card + Draped Terracotta Ribbon */
function VellumEnvelopeObject() {
  return (
    <div className="relative" style={{ width: 'clamp(175px, 16.5vw, 232px)' }}>
      <svg viewBox="0 0 240 218" className="w-full h-auto block" style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="vellum-pink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5C9D1" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#DEA3B1" stopOpacity="0.74" />
          </linearGradient>
          <linearGradient id="cream-card" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FAF6EC" />
            <stop offset="100%" stopColor="#E9E2D4" />
          </linearGradient>
        </defs>

        {/* Draped thin terracotta-crimson silk ribbon along top */}
        <path
          d="M-38 22 C 26 56 126 62 214 14"
          fill="none"
          stroke="#CF6B68"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M-10 34 C -24 12 -42 26 -18 38 C -32 48 -14 54 -10 34 C 0 18 14 26 -10 34Z"
          fill="none"
          stroke="#CF6B68"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M196 22 C 212 4 234 18 208 32 C 224 44 202 52 196 22Z"
          fill="none"
          stroke="#CF6B68"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Opened translucent back flap */}
        <path d="M22 92 L120 18 L218 92 Z" fill="rgba(243, 191, 200, 0.56)" />

        {/* Crisp warm-ivory letter card emerging at an angle */}
        <g transform="rotate(-12 120 100)">
          <rect x="44" y="24" width="144" height="128" fill="url(#cream-card)" />
          <line x1="60" y1="54" x2="144" y2="54" stroke="rgba(43,34,51,0.14)" strokeWidth="1" />
          <line x1="60" y1="68" x2="164" y2="68" stroke="rgba(43,34,51,0.14)" strokeWidth="1" />
          <line x1="60" y1="82" x2="130" y2="82" stroke="rgba(43,34,51,0.14)" strokeWidth="1" />
        </g>

        {/* Frosted translucent front envelope pocket */}
        <rect x="22" y="90" width="196" height="114" fill="url(#vellum-pink)" />
        {/* Inner folded paper shadow lines visible through vellum */}
        <path d="M22 90 L120 160 L218 90" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1" />
        <path d="M22 204 L102 146 M218 204 L138 146" stroke="rgba(120, 62, 74, 0.18)" strokeWidth="1" />
      </svg>
    </div>
  );
}

/* The Margins: clothbound notebook entrance to the writing archive */
function MarginsNotebookObject() {
  return (
    <div className="relative" style={{ width: 'clamp(150px, 14vw, 196px)', aspectRatio: '1.18 / 1', transform: 'rotate(-5deg)', filter: 'drop-shadow(0 12px 18px rgba(0,0,0,.35))' }}>
      <div className="absolute left-2 top-1 bottom-1 w-3 rounded-l-sm" style={{ background: 'linear-gradient(90deg,#5A405A,#241B2B)' }} />
      <div className="absolute inset-y-0 left-4 right-0 rounded-sm p-3 flex flex-col justify-between"
        style={{ background: 'linear-gradient(135deg,#E9D8C9 0%,#CBB6A6 100%)', color: '#302532', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.55), inset 0 -5px 12px rgba(67,43,48,.12)' }}>
        <div className="flex justify-between items-center font-mono-ed" style={{ fontSize: '7px', opacity: .72 }}><span>PERSONAL PAPERS</span><span>VOL. 01</span></div>
        <div className="text-center">
          <div className="font-display italic leading-none" style={{ fontSize: 'clamp(24px,2.3vw,32px)' }}>The</div>
          <div className="font-display leading-none" style={{ fontSize: 'clamp(27px,2.6vw,36px)' }}>Margins</div>
          <div className="font-mono-ed mt-2" style={{ fontSize: '6px', letterSpacing: '.2em', opacity: .7 }}>THINGS LEFT IN INK</div>
        </div>
        <div className="flex items-center justify-between"><span className="font-mono-ed" style={{ fontSize: '7px', opacity: .65 }}>R.P.</span><span className="block rounded-full" style={{ width: 17, height: 17, border: '1px solid rgba(48,37,50,.35)' }} /></div>
      </div>
    </div>
  );
}

/* 4. Pressed Butter-Cream Botanical Flower + Small Periwinkle Blossom */
function PressedFlowerObject() {
  return (
    <div className="relative" style={{ width: 'clamp(145px, 14vw, 196px)' }}>
      <svg viewBox="0 0 190 215" className="w-full h-auto block" style={{ overflow: 'visible' }}>
        <defs>
          <radialGradient id="pressed-butter" cx="50%" cy="80%" r="75%">
            <stop offset="0%" stopColor="#B89B4D" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#E4D189" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#F2E6B5" stopOpacity="0.82" />
          </radialGradient>
          <radialGradient id="small-peri" cx="45%" cy="40%" r="70%">
            <stop offset="0%" stopColor="#C4BBE8" />
            <stop offset="100%" stopColor="#7C73B8" />
          </radialGradient>
        </defs>

        {/* Small Periwinkle Blossom upper-left */}
        <g transform="translate(24 52) rotate(-18)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse key={deg} cy="-11" rx="7.5" ry="11" fill="url(#small-peri)" transform={`rotate(${deg})`} />
          ))}
          <circle r="3.2" fill="#E6D285" />
        </g>

        {/* Dried stem */}
        <path d="M114 106 C 110 144 108 176 104 206" fill="none" stroke="#6E7A5F" strokeWidth="3.2" strokeLinecap="round" />

        {/* Multi-petal papery pressed flower with fine veins */}
        <g transform="translate(114 94)">
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg, idx) => (
            <g key={deg} transform={`rotate(${deg})`}>
              <path
                d="M0 -8 C 16 -22 26 -58 0 -72 C -26 -58 -16 -22 0 -8 Z"
                fill="url(#pressed-butter)"
                fillOpacity={idx % 2 === 0 ? 0.92 : 0.78}
              />
              <line x1="0" y1="-12" x2="0" y2="-64" stroke="rgba(104, 82, 34, 0.25)" strokeWidth="0.7" />
              <line x1="-5" y1="-28" x2="-9" y2="-56" stroke="rgba(104, 82, 34, 0.16)" strokeWidth="0.6" />
              <line x1="5" y1="-28" x2="9" y2="-56" stroke="rgba(104, 82, 34, 0.16)" strokeWidth="0.6" />
            </g>
          ))}
          <circle r="15" fill="#4C3E2D" />
          <circle r="8.5" fill="#2A2118" />
        </g>
      </svg>
    </div>
  );
}

/* 5. Retro Brushed-Metallic Dusty-Pink Digital Camera + Pearl Charm Strap */
function RetroCameraObject() {
  return (
    <div className="relative" style={{ width: 'clamp(190px, 18vw, 256px)' }}>
      <svg viewBox="0 0 264 160" className="w-full h-auto block" style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="metal-pink" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DEB0BF" />
            <stop offset="48%" stopColor="#C88DA0" />
            <stop offset="100%" stopColor="#9A6476" />
          </linearGradient>
          <linearGradient id="lens-chrome" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F8F7FA" />
            <stop offset="45%" stopColor="#C4C0CA" />
            <stop offset="100%" stopColor="#6D6675" />
          </linearGradient>
          <radialGradient id="optical-glass" cx="36%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#4F4463" />
            <stop offset="48%" stopColor="#17131D" />
            <stop offset="100%" stopColor="#070609" />
          </radialGradient>
        </defs>

        {/* Delicate pearl & charm strap */}
        <path d="M44 44 C 24 38 14 54 18 76 C 20 90 12 102 15 112" fill="none" stroke="rgba(235,228,215,0.65)" strokeWidth="1.4" />
        <circle cx="30" cy="43" r="5" fill="#F2ECE0" />
        <circle cx="19" cy="60" r="6.2" fill="#C7B8E8" />
        <circle cx="17" cy="78" r="4.5" fill="#7F9A74" />
        <circle cx="15" cy="96" r="4.5" fill="#E3CE8A" />
        <circle cx="15" cy="114" r="5.5" fill="#9BB9DE" />

        {/* Top shutter button */}
        <rect x="64" y="15" width="30" height="8" rx="2.5" fill="url(#lens-chrome)" />

        {/* Metallic brushed body */}
        <rect x="44" y="22" width="208" height="124" rx="13" fill="url(#metal-pink)" />
        <rect x="51" y="29" width="194" height="110" rx="9" fill="none" stroke="rgba(255,255,255,0.34)" strokeWidth="1" />

        {/* Flash & optical viewfinder */}
        <rect x="74" y="36" width="36" height="15" rx="2.5" fill="#F4F0E8" />
        <line x1="83" y1="36" x2="83" y2="51" stroke="rgba(43,34,51,0.16)" />
        <line x1="92" y1="36" x2="92" y2="51" stroke="rgba(43,34,51,0.16)" />
        <line x1="101" y1="36" x2="101" y2="51" stroke="rgba(43,34,51,0.16)" />
        <rect x="122" y="38" width="15" height="11" rx="2" fill="#1C1822" />
        <circle cx="145" cy="43.5" r="2.5" fill="#B63D4A" />

        {/* Subtle miniature monochrome/pastel decals */}
        <circle cx="76" cy="80" r="10.5" fill="rgba(251,247,236,0.9)" />
        <circle cx="76" cy="80" r="4.5" fill="#C96F7E" />
        <rect x="98" y="68" width="18" height="22" rx="2" fill="rgba(245,238,223,0.88)" transform="rotate(6 107 79)" />
        <circle cx="107" cy="77" r="4" fill="#6A6072" />

        <text x="60" y="131" fill="rgba(43,34,51,0.68)" style={{ fontFamily: 'var(--mono)', fontSize: '7px', letterSpacing: '0.1em' }}>
          10.2 MEGA · 35MM ROLL
        </text>

        {/* Concentric chrome & glass lens barrel */}
        <g transform="translate(182 85)">
          <circle r="43" fill="url(#lens-chrome)" />
          <circle r="36" fill="#201C26" />
          <circle r="30.5" fill="url(#lens-chrome)" />
          <circle r="24" fill="url(#optical-glass)" />
          <ellipse cx="-7" cy="-8" rx="6" ry="3.2" fill="rgba(199, 184, 232, 0.42)" transform="rotate(-32 -7 -8)" />
          <circle cx="8" cy="7" r="2.2" fill="rgba(243, 191, 200, 0.38)" />
          <text y="-25" textAnchor="middle" fill="#2B2233" style={{ fontFamily: 'var(--mono)', fontSize: '5px', letterSpacing: '0.8px' }}>
            OPTICAL ZOOM 3X
          </text>
        </g>
      </svg>
    </div>
  );
}

/* 6. Grooved Black Vinyl Peeking from Pink Editorial Record Sleeve */
function VinylAndSleeveObject() {
  return (
    <div className="relative" style={{ width: 'clamp(190px, 18.5vw, 260px)', aspectRatio: '1.02 / 1' }}>
      {/* Grooved 12-inch vinyl peeking top-left */}
      <svg viewBox="0 0 186 186" className="absolute left-0 -top-4 w-[76%] h-auto block">
        <defs>
          <radialGradient id="vinyl-disc" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#322C3B" />
            <stop offset="42%" stopColor="#0E0D11" />
            <stop offset="72%" stopColor="#231E2A" />
            <stop offset="100%" stopColor="#08070A" />
          </radialGradient>
        </defs>
        <circle cx="93" cy="93" r="90" fill="url(#vinyl-disc)" />
        {/* Specular sheen wedge */}
        <path d="M93 93 L38 22 A90 90 0 0 1 78 5 Z" fill="rgba(255,255,255,0.055)" />
        <path d="M93 93 L148 164 A90 90 0 0 1 108 181 Z" fill="rgba(255,255,255,0.045)" />
        {[80, 72, 64, 56, 48, 40].map((r) => (
          <circle key={r} cx="93" cy="93" r={r} fill="none" stroke="rgba(245,238,223,0.085)" strokeWidth="0.9" />
        ))}
        <circle cx="93" cy="93" r="27" fill="#D6B06C" />
        <circle cx="93" cy="93" r="4" fill="#0B0A0D" />
      </svg>

      {/* Tilted Blush-Pink & Charcoal Graphic Editorial Record Sleeve */}
      <div
        className="absolute right-0 bottom-0 w-[78%] aspect-square p-3.5 flex flex-col justify-between overflow-hidden"
        style={{
          background: 'linear-gradient(145deg, #F0C2CE 0%, #E2A9B8 100%)',
          color: '#19151E',
          boxShadow: '0 10px 26px rgba(0,0,0,0.45)',
        }}
      >
        <div className="flex items-start justify-between">
          <span className="font-mono-ed text-[7.5px] leading-tight opacity-80">
            RISHIKA’S
            <br />
            ROTATION
          </span>
          <span
            className="px-1.5 py-0.5 font-mono-ed text-[7px]"
            style={{ backgroundColor: '#F5EEDF', color: '#19151E' }}
          >
            33 RPM
          </span>
        </div>

        <div>
          <div className="font-display font-extrabold uppercase leading-[0.84] tracking-tight" style={{ fontSize: 'clamp(22px, 2.3vw, 31px)' }}>
            STUDIO
            <br />
            <em className="font-normal italic">JAMS</em>
          </div>
          <div
            className="mt-2 pt-1.5 flex items-center justify-between font-mono-ed text-[7px]"
            style={{ borderTop: '1px solid rgba(25,21,30,0.28)' }}
          >
            <span>NIGHT ROTATION</span>
            <span>08 TRACKS</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 7. Sculpted Ceramic Trinket Dish */
function CeramicDishObject() {
  return (
    <div className="relative" style={{ width: 'clamp(145px, 14.5vw, 198px)' }}>
      <svg viewBox="0 0 194 196" className="w-full h-auto block" style={{ overflow: 'visible' }}>
        <defs>
          <radialGradient id="ceramic-body" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#F5F0E6" />
            <stop offset="72%" stopColor="#E3D9C8" />
            <stop offset="100%" stopColor="#C4B7A3" />
          </radialGradient>
        </defs>
        <path
          d="M36 32 C 74 10 146 16 172 52 C 194 84 182 146 146 170 C 106 196 42 184 22 146 C 4 112 6 50 36 32 Z"
          fill="url(#ceramic-body)"
        />
        <path
          d="M46 44 C 78 26 136 30 158 60 C 176 86 166 138 136 158 C 102 180 50 170 34 138 C 20 110 22 58 46 44 Z"
          fill="#F9F5EC"
          stroke="rgba(120,108,92,0.22)"
          strokeWidth="1.2"
        />
        {/* Cobalt & Terracotta abstract glaze */}
        <path
          d="M72 68 C 94 52 126 68 120 98 C 114 128 84 146 66 126 C 48 106 54 82 72 68 Z"
          fill="#2E4A96"
          fillOpacity="0.86"
        />
        <path d="M114 118 C 134 110 150 124 142 144 C 126 148 112 136 114 118 Z" fill="#6D8764" fillOpacity="0.85" />
        <path d="M62 144 C 80 148 106 156 124 146" fill="none" stroke="#B85346" strokeWidth="3.8" strokeLinecap="round" />
        {/* Delicate gold rings */}
        <circle cx="118" cy="64" r="9.5" fill="none" stroke="#C8A252" strokeWidth="2.8" />
        <circle cx="76" cy="112" r="11.5" fill="none" stroke="#D8B668" strokeWidth="3" />
      </svg>
    </div>
  );
}

/* 8A. Vintage Orange Travelcard */
function TravelcardObject() {
  return (
    <div
      className="overflow-hidden"
      style={{
        width: 'clamp(148px, 14vw, 192px)',
        backgroundColor: '#F6F1E5',
        color: '#1E1A22',
      }}
    >
      <div className="px-2.5 py-1.5 flex items-center justify-between" style={{ backgroundColor: '#D95829', color: '#FAF6EC' }}>
        <span className="font-sans-ed font-semibold text-[11px] tracking-tight">Travelcard</span>
        <span className="font-mono-ed text-[7.5px]">ZONES 1–2</span>
      </div>
      <div className="p-2.5 space-y-1">
        <div className="flex justify-between font-mono text-[8px] opacity-75">
          <span>STD · ARCHIVE</span>
          <span>SLIP N°06</span>
        </div>
        <div className="font-mono font-medium text-[12px] tracking-wider">19 · NOV · 26</div>
        <div
          className="pt-1 flex justify-between font-mono text-[7px] opacity-65"
          style={{ borderTop: '1px dashed rgba(30,26,34,0.28)' }}
        >
          <span>PRINT A SLIP</span>
          <span>VALID ALL DAY</span>
        </div>
      </div>
    </div>
  );
}

/* 8B. Peach Cinema Ticket Stub */
function CinemaStubObject() {
  return (
    <div
      className="flex items-stretch"
      style={{
        width: 'clamp(145px, 13.5vw, 184px)',
        background: 'linear-gradient(135deg, #F0B6A2 0%, #E39F8B 100%)',
        color: '#221B1D',
      }}
    >
      <div className="flex-1 p-2.5">
        <div className="flex justify-between font-mono text-[7.5px] opacity-80">
          <span>UNIT 0079</span>
          <span>ROW G</span>
        </div>
        <div className="font-display font-bold text-lg leading-none my-1.5">ADMIT ONE</div>
        <div className="font-mono text-[7.5px] opacity-75">CINEMA LOG · 35MM</div>
      </div>
      <div
        className="w-8 flex items-center justify-center font-mono text-[7.5px]"
        style={{ borderLeft: '1px dashed rgba(34,27,29,0.35)', backgroundColor: 'rgba(255,250,242,0.25)' }}
      >
        <span style={{ transform: 'rotate(90deg)', whiteSpace: 'nowrap' }}>STUB</span>
      </div>
    </div>
  );
}

/* 9. Glossy Cherries (Photoreal Gradients, No Cartoon Outlines) */
function CherriesObject() {
  return (
    <div className="relative" style={{ width: 'clamp(82px, 8vw, 114px)' }}>
      <svg viewBox="0 0 116 136" className="w-full h-auto block" style={{ overflow: 'visible' }}>
        <defs>
          <radialGradient id="cherry-gloss" cx="32%" cy="28%" r="70%">
            <stop offset="0%" stopColor="#DF4A58" />
            <stop offset="46%" stopColor="#9E1625" />
            <stop offset="100%" stopColor="#45070F" />
          </radialGradient>
        </defs>
        <path d="M66 12 C 62 38 48 64 36 86" fill="none" stroke="#6E875E" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M66 12 C 74 36 82 60 86 78" fill="none" stroke="#6E875E" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M66 14 C 42 18 28 38 30 56 C 48 52 62 34 66 14 Z" fill="#6E875E" />
        <circle cx="34" cy="96" r="23.5" fill="url(#cherry-gloss)" />
        <ellipse cx="26" cy="86" rx="5.2" ry="2.8" fill="rgba(255,255,255,0.58)" transform="rotate(-30 26 86)" />
        <circle cx="82" cy="86" r="21.5" fill="url(#cherry-gloss)" />
        <ellipse cx="75" cy="77" rx="4.6" ry="2.5" fill="rgba(255,255,255,0.58)" transform="rotate(-30 75 77)" />
      </svg>
    </div>
  );
}

/* 10. Tilted Newspaper Crossword Grid */
function CrosswordObject() {
  const mask = [
    [0, 0, 0, 1, 0, 0, 0, 0, 1],
    [0, 1, 0, 0, 0, 1, 0, 0, 0],
    [0, 0, 0, 0, 1, 0, 0, 1, 0],
    [1, 0, 1, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 1, 0, 0, 0, 0],
    [0, 0, 1, 0, 0, 0, 1, 0, 1],
    [0, 1, 0, 0, 1, 0, 0, 0, 0],
    [0, 0, 0, 1, 0, 0, 0, 1, 0],
    [1, 0, 0, 0, 0, 1, 0, 0, 0],
  ];
  let n = 1;

  return (
    <div
      className="p-2.5"
      style={{
        width: 'clamp(155px, 15vw, 206px)',
        backgroundColor: '#EAD9B7',
        color: '#1A171D',
      }}
    >
      <div className="flex justify-between font-mono-ed text-[7.5px] mb-1.5 opacity-80">
        <span>DAILY WORD</span>
        <span>N°06</span>
      </div>
      <div className="grid grid-cols-9" style={{ border: '0.75px solid #1A171D' }}>
        {mask.flat().map((cell, idx) => {
          const num = cell === 0 && (idx < 9 || idx % 9 === 0 || idx % 7 === 0) ? n++ : null;
          return (
            <div
              key={idx}
              className="aspect-square relative"
              style={{
                border: '0.5px solid rgba(26,23,29,0.55)',
                backgroundColor: cell === 1 ? '#18151C' : '#F4EBD7',
              }}
            >
              {num && (
                <span className="absolute top-[1px] left-[2px] leading-none" style={{ fontSize: '5px', fontFamily: 'var(--mono)' }}>
                  {num}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   4. DRAGGABLE FLAT-LAY WRAPPER (CLICK < 6px VS DRAG >= 6px)
   ============================================================================ */

function DraggableDeskObject({
  id,
  pos,
  stageRef,
  caption,
  smooth,
  onStartDrag,
  onMoveDrag,
  onCleanClick,
  children,
}) {
  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    moved: false,
  });
  const [dragging, setDragging] = useState(false);

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
      moved: false,
    };
    setDragging(true);
    onStartDrag(id);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active || !stageRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.hypot(dx, dy) >= 6) {
      dragRef.current.moved = true;
    }
    if (dragRef.current.moved) {
      const rect = stageRef.current.getBoundingClientRect();
      const pctX = dragRef.current.origX + (dx / rect.width) * 100;
      const pctY = dragRef.current.origY + (dy / rect.height) * 100;
      onMoveDrag(id, Math.max(-2, Math.min(86, pctX)), Math.max(0, Math.min(82, pctY)));
    }
  };

  const handlePointerUp = (e) => {
    if (!dragRef.current.active) return;
    const wasMoved = dragRef.current.moved;
    dragRef.current.active = false;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch (_) {
      // ignore
    }
    if (!wasMoved && onCleanClick) {
      onCleanClick();
    }
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && onCleanClick) {
          e.preventDefault();
          onCleanClick();
        }
      }}
      tabIndex={onCleanClick ? 0 : -1}
      role={onCleanClick ? 'button' : undefined}
      aria-label={caption || id}
      className={`desk-object ${dragging ? 'is-dragging' : ''} ${smooth && !dragging ? 'desk-object-smooth' : ''}`}
      style={{
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        zIndex: pos.z,
        transform: `rotate(${pos.rot}deg) scale(var(--desk-scale, 1))`,
      }}
    >
      <div className="desk-object-inner relative">
        {children}
        {caption && (
          <div
            className="object-caption absolute left-1/2 -top-7 z-40 px-2.5 py-1 font-mono-ed text-[9.5px] whitespace-nowrap"
            style={{
              backgroundColor: 'rgba(11, 10, 13, 0.92)',
              color: '#F5EEDF',
              border: '1px solid rgba(245, 238, 223, 0.24)',
              backdropFilter: 'blur(6px)',
            }}
          >
            {caption}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   5. LUXURY "RECORDS" ROOM (VELVET AUBERGINE #110D16 + ISOMETRIC TURNTABLE)
   ============================================================================ */

function SleeveArt({ track, size = 'md' }) {
  const isSmall = size === 'sm';
  return (
    <div
      className="od-dark relative w-full aspect-square overflow-hidden flex flex-col justify-between p-3 select-none"
      style={{
        backgroundColor: track.sleeveBg,
        color: track.sleeveText,
        border: '1px solid rgba(var(--od-fg-rgb), 0.14)',
      }}
    >
      {/* Subtle geometric / editorial art motif per sleeve */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            track.sleeveStyle === 'cinema'
              ? `linear-gradient(155deg, ${track.sleeveBg} 0%, #1B3960 100%)`
              : track.sleeveStyle === 'painterly'
              ? `radial-gradient(circle at 70% 35%, ${track.sleeveAccent}55 0%, transparent 62%)`
              : `radial-gradient(circle at 25% 25%, ${track.sleeveAccent}24 0%, transparent 60%)`,
        }}
      />
      <div className="relative z-10 flex justify-between font-mono-ed" style={{ fontSize: isSmall ? '7px' : '8px', opacity: 0.72 }}>
        <span>{track.num}</span>
        <span>{track.year}</span>
      </div>
      <div className="relative z-10">
        <div
          className="font-display italic leading-tight"
          style={{
            fontSize: isSmall ? '13px' : '17px',
            color: track.sleeveStyle === 'cinema' ? track.sleeveAccent : track.sleeveText,
          }}
        >
          {track.title}
        </div>
        <div className="font-mono-ed mt-1 truncate" style={{ fontSize: isSmall ? '7px' : '8px', opacity: 0.75 }}>
          {track.artist}
        </div>
      </div>
    </div>
  );
}

function IsometricTurntable({ track, isPlaying, onTogglePlay }) {
  return (
    <div className="relative w-full max-w-[440px] mx-auto select-none">
      <svg viewBox="0 0 460 360" className="w-full h-auto block" style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="deck-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F2EFE9" />
            <stop offset="65%" stopColor="#E6E1D8" />
            <stop offset="100%" stopColor="#D8D2C7" />
          </linearGradient>
          <linearGradient id="deck-side-l" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C9C3B8" />
            <stop offset="100%" stopColor="#AFA89C" />
          </linearGradient>
          <linearGradient id="deck-side-r" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BEB7AB" />
            <stop offset="100%" stopColor="#9B9488" />
          </linearGradient>
          <radialGradient id="platter-vinyl" cx="38%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#2F2938" />
            <stop offset="46%" stopColor="#121016" />
            <stop offset="76%" stopColor="#201C26" />
            <stop offset="100%" stopColor="#09080C" />
          </radialGradient>
        </defs>

        {/* Soft ambient shadow on velvet floor */}
        <ellipse cx="228" cy="272" rx="190" ry="74" fill="rgba(0,0,0,0.52)" transform="rotate(14 228 272)" />

        {/* Isometric Plinth Extrusion (3D Sides) */}
        <path
          d="M36 186 L252 316 L252 338 L36 208 Z"
          fill="url(#deck-side-l)"
        />
        <path
          d="M252 316 L422 204 L422 226 L252 338 Z"
          fill="url(#deck-side-r)"
        />

        {/* Isometric Alabaster-Ivory Top Deck */}
        <path
          d="M206 74 L422 204 L252 316 L36 186 Z"
          fill="url(#deck-top)"
          stroke="rgba(255,255,255,0.6)"
          strokeWidth="1"
        />

        {/* Subtle Engraved Branding: rishika hi-fi */}
        <text
          x="198"
          y="108"
          fill="#8E877D"
          transform="rotate(31 198 108)"
          style={{ fontFamily: 'var(--mono)', fontSize: '9px', letterSpacing: '0.2em' }}
        >
          rishika hi-fi
        </text>

        {/* Isometric Platter & Spinning Vinyl Group */}
        <g transform="translate(194 188) scale(1, 0.62) rotate(-14)">
          {/* Metallic Stroboscopic Rim */}
          <circle r="118" fill="#C8C2B8" stroke="#ABA498" strokeWidth="2" />
          <circle r="112" fill="none" stroke="rgba(43,34,51,0.22)" strokeWidth="2" strokeDasharray="3 5" />

          {/* Spinning Grooved Vinyl */}
          <g className={isPlaying ? 'platter-spinning' : ''}>
            <circle r="105" fill="url(#platter-vinyl)" />
            <path d="M0 0 L-58 -86 A105 105 0 0 1 -14 -104 Z" fill="rgba(255,255,255,0.06)" />
            <path d="M0 0 L58 86 A105 105 0 0 1 14 104 Z" fill="rgba(255,255,255,0.05)" />
            {[94, 84, 74, 64, 54, 44].map((r) => (
              <circle key={r} r={r} fill="none" stroke="rgba(245,238,223,0.09)" strokeWidth="1" />
            ))}
            {/* Track-matched center label */}
            <circle r="33" fill={track.labelColor} />
            <circle r="27" fill="none" stroke="rgba(17,13,22,0.25)" strokeWidth="0.8" />
            <text
              y="-10"
              textAnchor="middle"
              fill="#110D16"
              style={{ fontFamily: 'var(--mono)', fontSize: '7px', letterSpacing: '0.12em' }}
            >
              {track.num}
            </text>
            <circle r="4.5" fill="#E6E1D8" />
          </g>
        </g>

        {/* Speed Pitch Slider (Lower Right) */}
        <g transform="translate(328 228) rotate(-33)">
          <rect x="-18" y="-3" width="36" height="6" rx="3" fill="#B8B2A7" />
          <rect x="-4" y="-8" width="9" height="16" rx="2" fill="#D6B06C" stroke="#8C6F39" strokeWidth="0.8" />
        </g>

        {/* Burnt-Sienna / Terracotta Start-Stop Button */}
        <g
          onClick={onTogglePlay}
          style={{ cursor: 'pointer' }}
          role="button"
          tabIndex={0}
          aria-label={isPlaying ? 'Stop platter' : 'Start platter'}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onTogglePlay();
            }
          }}
        >
          <ellipse cx="222" cy="272" rx="18" ry="11.5" fill="#B5492B" />
          <ellipse cx="222" cy="269" rx="18" ry="11.5" fill={isPlaying ? '#D95E3B' : '#C95232'} />
          <circle cx="222" cy="269" r="3" fill="#F5EEDF" />
        </g>

        {/* Pivoting Brushed Champagne-Brass Tonearm */}
        <g
          onClick={onTogglePlay}
          style={{
            cursor: 'pointer',
            transformOrigin: '344px 168px',
            transform: isPlaying ? 'rotate(24deg)' : 'rotate(0deg)',
            transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Tonearm gimbal base */}
          <ellipse cx="344" cy="171" rx="20" ry="13" fill="#B9B2A6" />
          <ellipse cx="344" cy="168" rx="16" ry="10.5" fill="#DFD9CE" stroke="#B4ADA2" strokeWidth="1" />
          <circle cx="344" cy="166" r="5" fill="#C9A86A" />
          {/* Brushed arm tube */}
          <path
            d="M344 166 L296 226 L278 238"
            fill="none"
            stroke="#C9B387"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Cartridge headshell */}
          <rect x="267" y="232" width="15" height="9" rx="1.5" fill="#2B2233" transform="rotate(-30 274 236)" />
        </g>
      </svg>
    </div>
  );
}

function RecordsRoom({ onBack }) {
  const [selectedId, setSelectedId] = useState(RECORDS_DATA[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(34);
  const [tab, setTab] = useState('songs'); // songs | artists | sleeves
  const [query, setQuery] = useState('');

  const activeTrack = RECORDS_DATA.find((r) => r.id === selectedId) || RECORDS_DATA[0];

  // Visual progress simulation (no fake synth audio)
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setElapsed((prev) => (prev >= activeTrack.durationSec ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, activeTrack.durationSec]);

  const selectTrack = (track) => {
    setSelectedId(track.id);
    setElapsed(0);
    setIsPlaying(true);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return RECORDS_DATA;
    return RECORDS_DATA.filter(
      (t) => t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q)
    );
  }, [query]);

  const uniqueArtists = useMemo(() => {
    const map = new Map();
    RECORDS_DATA.forEach((t) => {
      map.set(t.artist, (map.get(t.artist) || 0) + 1);
    });
    return Array.from(map.entries());
  }, []);

  const fmtTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const progressPct = Math.min(100, (elapsed / activeTrack.durationSec) * 100);

  return (
    <div className="records-room-bg min-h-[calc(100vh-56px)] relative overflow-hidden">
      {/* Large Cropped Grooved Vinyl Peeking from Top-Right Edge */}
      <svg
        viewBox="0 0 320 320"
        className="pointer-events-none absolute -top-28 -right-24 w-[280px] sm:w-[340px] opacity-85"
        aria-hidden="true"
      >
        <circle cx="160" cy="160" r="156" fill="#171729" stroke="rgba(245,238,223,0.08)" strokeWidth="1.5" />
        {[144, 132, 120, 108, 96, 84, 72].map((r) => (
          <circle key={r} cx="160" cy="160" r={r} fill="none" stroke="rgba(245,238,223,0.08)" strokeWidth="1" />
        ))}
        <circle cx="160" cy="160" r="52" fill="#D99B26" />
        <circle cx="160" cy="160" r="10" fill="#110D16" />
      </svg>

      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10 pt-8 pb-16 relative z-10">
        {/* Header Row */}
        <div className="mb-10">
          <button
            type="button"
            onClick={onBack}
            className="bg-transparent border-0 p-0 mb-4 font-mono-ed text-[10px] cursor-pointer"
            style={{ color: 'rgba(var(--od-fg-rgb), 0.55)' }}
          >
            ← RETURN TO DESK
          </button>
          <h1
            className="font-display font-extrabold uppercase m-0 tracking-tight leading-[0.84]"
            style={{ fontSize: 'clamp(3.6rem, 9vw, 8rem)', color: 'var(--ivory)' }}
          >
            RECORDS
          </h1>
          <p
            className="font-display italic text-xl sm:text-2xl mt-3 mb-0 max-w-[34ch]"
            style={{ color: 'var(--gold)' }}
          >
            things I listen to when my brain gets too loud.
          </p>
        </div>

        {/* 3-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* LEFT: THE CRATE */}
          <div className="lg:col-span-3">
            <div className="font-mono-ed text-[10px] mb-1" style={{ color: 'var(--ivory)' }}>
              THE CRATE
            </div>
            <div className="text-[12px] mb-6" style={{ color: 'rgba(var(--od-fg-rgb), 0.58)' }}>
              001–00{Math.min(6, RECORDS_DATA.length)} of {String(RECORDS_DATA.length).padStart(2, '0')} · pick one up and put it on
            </div>

            <div className="relative pl-1 space-y-0">
              {RECORDS_DATA.slice(0, 5).map((item, idx) => {
                const isSelected = item.id === activeTrack.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTrack(item)}
                    className="crate-sleeve block w-[210px] max-w-full bg-transparent border-0 p-0 text-left cursor-pointer relative"
                    style={{
                      marginTop: idx === 0 ? 0 : '-118px',
                      marginLeft: `${(idx % 2) * 14}px`,
                      zIndex: isSelected ? 20 : idx + 1,
                      boxShadow: isSelected
                        ? '0 18px 36px rgba(0,0,0,0.7), 0 0 0 1px #D6B06C'
                        : '0 14px 28px rgba(0,0,0,0.58)',
                    }}
                  >
                    <SleeveArt track={item} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* CENTER: ISOMETRIC HI-FI TURNTABLE */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <IsometricTurntable
              track={activeTrack}
              isPlaying={isPlaying}
              onTogglePlay={() => setIsPlaying((p) => !p)}
            />

            {/* Quiet Track Metadata + Scrubber */}
            <div
              className="w-full max-w-[400px] mt-4 pt-5"
              style={{ borderTop: '1px solid var(--hairline-dark)' }}
            >
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <div className="font-display italic text-2xl leading-tight" style={{ color: 'var(--ivory)' }}>
                    {activeTrack.title}
                  </div>
                  <div className="font-mono-ed text-[10px] mt-1" style={{ color: 'rgba(var(--od-fg-rgb), 0.58)' }}>
                    {activeTrack.artist} · {activeTrack.album}
                  </div>
                </div>
                <span className="font-mono-ed text-[10px]" style={{ color: 'var(--gold)' }}>
                  {activeTrack.num}
                </span>
              </div>

              <p className="text-[13.5px] leading-relaxed mt-3 mb-4" style={{ color: 'rgba(var(--od-fg-rgb), 0.72)' }}>
                {activeTrack.note}
              </p>

              {/* Hairline Progress Scrubber */}
              <div
                className="w-full h-[2px] cursor-pointer relative mb-2"
                style={{ backgroundColor: 'rgba(var(--od-fg-rgb), 0.16)' }}
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                  setElapsed(Math.round(ratio * activeTrack.durationSec));
                }}
                role="slider"
                aria-label="Track progress"
                aria-valuemin={0}
                aria-valuemax={activeTrack.durationSec}
                aria-valuenow={elapsed}
                tabIndex={0}
              >
                <div className="h-full" style={{ width: `${progressPct}%`, backgroundColor: 'var(--gold)' }} />
              </div>

              <div className="flex items-center justify-between font-mono text-[10px] mb-5" style={{ color: 'rgba(var(--od-fg-rgb), 0.5)' }}>
                <span>{fmtTime(elapsed)}</span>
                <span>{activeTrack.duration}</span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="hairline-btn-dark"
                  style={isPlaying ? { borderColor: 'var(--gold)', color: 'var(--gold)' } : {}}
                >
                  {isPlaying ? 'Pause Platter' : 'Spin Record'}
                </button>

                <a
                  href={activeTrack.spotifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-ed text-[10px] no-underline hover:underline"
                  style={{ color: 'rgba(var(--od-fg-rgb), 0.75)' }}
                >
                  Open on Spotify ↗
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: FILTERABLE DIRECTORY */}
          <div className="lg:col-span-4">
            {/* Tabs Row */}
            <div className="flex items-baseline justify-between gap-4 mb-5">
              <div className="flex items-baseline gap-6">
                {[
                  { key: 'songs', label: 'songs', count: RECORDS_DATA.length },
                  { key: 'artists', label: 'artists', count: uniqueArtists.length },
                  { key: 'sleeves', label: 'sleeves', count: RECORDS_DATA.length },
                ].map((t) => {
                  const active = tab === t.key;
                  return (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => setTab(t.key)}
                      className="bg-transparent border-0 p-0 text-left cursor-pointer"
                    >
                      <span
                        className="block font-sans-ed font-semibold text-xl leading-none"
                        style={{ color: active ? 'var(--ivory)' : 'rgba(var(--od-fg-rgb), 0.42)' }}
                      >
                        {t.label}
                      </span>
                      <span
                        className="block font-mono text-[10px] mt-1"
                        style={{ color: active ? 'var(--gold)' : 'rgba(var(--od-fg-rgb), 0.34)' }}
                      >
                        {t.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <a
                href="https://open.spotify.com/"
                target="_blank"
                rel="noreferrer"
                className="font-mono-ed text-[9.5px] no-underline pb-0.5"
                style={{
                  color: 'rgba(var(--od-fg-rgb), 0.72)',
                  borderBottom: '1px solid rgba(var(--od-fg-rgb), 0.35)',
                }}
              >
                THE PLAYLIST ↗
              </a>
            </div>

            {/* Search Filter Input */}
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="filter by title or artist"
              aria-label="Filter records by title or artist"
              className="w-full px-3.5 py-2.5 mb-4 text-[13px] font-sans-ed bg-transparent"
              style={{
                border: '1px solid var(--hairline-dark)',
                color: 'var(--ivory)',
              }}
            />

            <div className="font-mono-ed text-[9.5px] mb-2" style={{ color: 'rgba(var(--od-fg-rgb), 0.45)' }}>
              {filtered.length} OF {RECORDS_DATA.length}
            </div>

            {/* Tab Views */}
            {tab === 'songs' && (
              <div style={{ borderTop: '1px solid var(--hairline-dark)' }}>
                {filtered.map((item) => {
                  const active = item.id === activeTrack.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectTrack(item)}
                      className="w-full text-left py-3 px-2 flex items-baseline justify-between gap-3 bg-transparent border-0 cursor-pointer transition-colors"
                      style={{
                        borderBottom: '1px solid var(--hairline-dark)',
                        backgroundColor: active ? 'rgba(214, 176, 108, 0.08)' : 'transparent',
                      }}
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span
                          className="font-mono text-[10px] shrink-0"
                          style={{ color: active ? 'var(--gold)' : 'rgba(var(--od-fg-rgb), 0.42)' }}
                        >
                          {item.num}
                        </span>
                        <div className="min-w-0">
                          <div
                            className="text-[14.5px] font-medium truncate"
                            style={{ color: active ? 'var(--gold)' : 'var(--ivory)' }}
                          >
                            {item.title}
                          </div>
                          <div className="text-[12px] truncate" style={{ color: 'rgba(var(--od-fg-rgb), 0.52)' }}>
                            {item.artist}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] shrink-0" style={{ color: 'rgba(var(--od-fg-rgb), 0.5)' }}>
                        {item.duration}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {tab === 'artists' && (
              <div style={{ borderTop: '1px solid var(--hairline-dark)' }}>
                {uniqueArtists.map(([artist, count]) => (
                  <button
                    key={artist}
                    type="button"
                    onClick={() => {
                      setQuery(artist);
                      setTab('songs');
                    }}
                    className="w-full text-left py-3 px-2 flex items-baseline justify-between bg-transparent border-0 cursor-pointer"
                    style={{ borderBottom: '1px solid var(--hairline-dark)', color: 'var(--ivory)' }}
                  >
                    <span className="font-display italic text-lg">{artist}</span>
                    <span className="font-mono text-[10px]" style={{ color: 'rgba(var(--od-fg-rgb), 0.5)' }}>
                      {count} {count === 1 ? 'TRACK' : 'TRACKS'}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {tab === 'sleeves' && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3 pt-1">
                {filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTrack(item)}
                    className="bg-transparent border-0 p-0 text-left cursor-pointer"
                    style={{
                      outline: item.id === activeTrack.id ? '1px solid #D6B06C' : 'none',
                    }}
                  >
                    <SleeveArt track={item} size="sm" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   6. COMPANION ROOMS (MATURE, GALLERY-GRADE, ZERO CARTOON UI)
   ============================================================================ */

/* 6A. CINEMA (Criterion / MUBI Screening Archive) */
function CinemaRoom({ onBack }) {
  const [mood, setMood] = useState('All');
  const moods = ['All', 'Longing', 'Stillness', 'Dialogue', 'Summer', 'Craft'];
  const list = mood === 'All' ? CINEMA_DATA : CINEMA_DATA.filter((f) => f.mood === mood);

  return (
    <div className="archive-desk-bg min-h-[calc(100vh-56px)] py-10 px-5 sm:px-8 lg:px-10">
      <div className="max-w-[1240px] mx-auto">
        <button
          type="button"
          onClick={onBack}
          className="bg-transparent border-0 p-0 mb-5 font-mono-ed text-[10px] cursor-pointer"
          style={{ color: 'rgba(var(--od-fg-rgb), 0.55)' }}
        >
          ← RETURN TO DESK
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10" style={{ borderBottom: '1px solid var(--hairline-dark)' }}>
          <div>
            <span className="font-mono-ed text-[10px] block mb-2" style={{ color: 'var(--gold)' }}>
              SCREENING ARCHIVE · {CINEMA_DATA.length} FILMS
            </span>
            <h1 className="font-display font-bold m-0 leading-[0.9]" style={{ fontSize: 'clamp(2.8rem, 6vw, 5.2rem)' }}>
              Cinema <em className="font-normal italic">Log</em>
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {moods.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMood(m)}
                className="hairline-btn-dark py-1.5 px-3 text-[10px]"
                style={mood === m ? { borderColor: 'var(--gold)', color: 'var(--gold)' } : {}}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {list.map((film) => (
            <article key={film.id} className="group">
              {/* 16:9 Atmospheric Film Still Plate */}
              <div
                className="od-dark aspect-video mb-4 relative overflow-hidden flex flex-col justify-between p-4"
                style={{
                  background: `linear-gradient(135deg, ${film.palette[0]} 0%, ${film.palette[2]} 100%)`,
                  border: '1px solid var(--hairline-dark)',
                }}
              >
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 74% 32%, ${film.palette[1]}44 0%, transparent 58%)`,
                  }}
                />
                <div className="relative z-10 flex justify-between font-mono-ed text-[8.5px]" style={{ color: 'rgba(var(--od-fg-rgb), 0.72)' }}>
                  <span>{film.frameCaption}</span>
                  <span>{film.runtime}</span>
                </div>
                <div className="relative z-10 font-display italic text-2xl leading-tight" style={{ color: 'var(--ivory)' }}>
                  {film.title}
                </div>
              </div>

              <div className="flex items-baseline justify-between gap-2 mb-2">
                <span className="font-mono-ed text-[10px]" style={{ color: 'var(--gold)' }}>
                  {film.director}
                </span>
                <span className="font-mono text-[10px]" style={{ color: 'rgba(var(--od-fg-rgb), 0.48)' }}>
                  {film.year} · {film.mood.toUpperCase()}
                </span>
              </div>
              <p className="text-[14px] leading-relaxed m-0" style={{ color: 'rgba(var(--od-fg-rgb), 0.74)' }}>
                {film.note}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 6B. CAMERA ROLL (35mm Darkroom Contact Sheet) */
function CameraRollRoom({ onBack }) {
  const [activeFrame, setActiveFrame] = useState(null);

  return (
    <div className="archive-desk-bg min-h-[calc(100vh-56px)] py-10 px-5 sm:px-8 lg:px-10">
      <div className="max-w-[1240px] mx-auto">
        <button
          type="button"
          onClick={onBack}
          className="bg-transparent border-0 p-0 mb-5 font-mono-ed text-[10px] cursor-pointer"
          style={{ color: 'rgba(var(--od-fg-rgb), 0.55)' }}
        >
          ← RETURN TO DESK
        </button>

        <div className="pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4" style={{ borderBottom: '1px solid var(--hairline-dark)' }}>
          <div>
            <span className="font-mono-ed text-[10px] block mb-2" style={{ color: 'var(--gold)' }}>
              35MM PROOF SHEET · ROLL N°06
            </span>
            <h1 className="font-display font-bold m-0 leading-[0.9]" style={{ fontSize: 'clamp(2.8rem, 6vw, 5.2rem)' }}>
              Contact <em className="font-normal italic">Sheet</em>
            </h1>
          </div>
          <p className="text-[13.5px] m-0 max-w-[38ch]" style={{ color: 'rgba(var(--od-fg-rgb), 0.62)' }}>
            Select any frame to inspect full-bleed. Replace placeholder tones with your real images in <code className="font-mono text-[11px]">CONTACT_SHEET_DATA</code>.
          </p>
        </div>

        {/* 35mm Film Strip Container */}
        <div className="od-dark p-4 sm:p-6" style={{ backgroundColor: '#070609', border: '1px solid var(--hairline-dark)' }}>
          {/* Top Sprocket Perforations */}
          <div className="flex justify-between gap-2 mb-5 opacity-35" aria-hidden="true">
            {Array.from({ length: 18 }).map((_, i) => (
              <span key={i} className="w-3.5 h-2 rounded-[1px] block" style={{ backgroundColor: '#F5EEDF' }} />
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONTACT_SHEET_DATA.map((frame) => (
              <button
                key={frame.id}
                type="button"
                onClick={() => setActiveFrame(frame)}
                className="bg-transparent border-0 p-0 text-left cursor-pointer group"
              >
                <div className="flex justify-between font-mono text-[9.5px] mb-1.5" style={{ color: 'var(--gold)' }}>
                  <span>▶ {frame.code}</span>
                  <span style={{ color: 'rgba(var(--od-fg-rgb), 0.45)' }}>{frame.date}</span>
                </div>
                <div
                  className="od-dark aspect-[4/3] relative overflow-hidden flex items-end p-4 transition-transform duration-300 group-hover:scale-[1.01]"
                  style={{
                    background: `linear-gradient(140deg, ${frame.tone[0]} 0%, #0D0B10 100%)`,
                    border: '1px solid rgba(var(--od-fg-rgb), 0.16)',
                  }}
                >
                  {frame.imageUrl ? (
                    <img src={frame.imageUrl} alt={frame.title} className="absolute inset-0 w-full h-full object-cover" />
                  ) : (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 65% 32%, ${frame.tone[1]}42 0%, transparent 56%)`,
                      }}
                    />
                  )}
                  <span className="relative z-10 font-mono-ed text-[9px]" style={{ color: 'rgba(var(--od-fg-rgb), 0.68)' }}>
                    {frame.location}
                  </span>
                </div>
                <div className="mt-2 font-display italic text-[16px]" style={{ color: 'var(--ivory)' }}>
                  {frame.title}
                </div>
              </button>
            ))}
          </div>

          {/* Bottom Sprocket Perforations */}
          <div className="flex justify-between gap-2 mt-6 opacity-35" aria-hidden="true">
            {Array.from({ length: 18 }).map((_, i) => (
              <span key={i} className="w-3.5 h-2 rounded-[1px] block" style={{ backgroundColor: '#F5EEDF' }} />
            ))}
          </div>
        </div>

        {/* Full-Bleed Editorial Lightbox */}
        {activeFrame && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            style={{ backgroundColor: 'rgba(6, 5, 8, 0.88)', backdropFilter: 'blur(6px)' }}
            role="dialog"
            aria-modal="true"
            aria-label={activeFrame.title}
            onClick={() => setActiveFrame(null)}
          >
            <div
              className="od-dark max-w-2xl w-full p-5 sm:p-7"
              style={{ backgroundColor: '#110E15', border: '1px solid var(--hairline-dark)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4 font-mono-ed text-[10px]">
                <span style={{ color: 'var(--gold)' }}>
                  FRAME {activeFrame.code} · {activeFrame.location} · {activeFrame.date}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveFrame(null)}
                  className="hairline-btn-dark py-1 px-2.5 text-[9.5px]"
                >
                  Close
                </button>
              </div>
              <div
                className="aspect-[4/3] mb-5 relative overflow-hidden"
                style={{
                  background: `linear-gradient(140deg, ${activeFrame.tone[0]} 0%, #0A080D 100%)`,
                  border: '1px solid var(--hairline-dark)',
                }}
              >
                {activeFrame.imageUrl ? (
                  <img src={activeFrame.imageUrl} alt={activeFrame.title} className="w-full h-full object-cover" />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center font-mono-ed text-[10px]"
                    style={{
                      background: `radial-gradient(circle at 60% 35%, ${activeFrame.tone[1]}40 0%, transparent 58%)`,
                      color: 'rgba(var(--od-fg-rgb), 0.55)',
                    }}
                  >
                    [PHOTOGRAPH PLACEHOLDER · {activeFrame.code}]
                  </div>
                )}
              </div>
              <h2 className="font-display italic text-2xl m-0 mb-2">{activeFrame.title}</h2>
              <p className="text-[14.5px] leading-relaxed m-0" style={{ color: 'rgba(var(--od-fg-rgb), 0.72)' }}>
                {activeFrame.caption}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* 6C. DAILY WORD (New Yorker / NYT Newsprint Clipping on Warm Ivory #FBF7EC) */
function DailyWordRoom({ onBack }) {
  const [wordIdx, setWordIdx] = useState(
    () => Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % WORD_BANK.length
  );
  const [guesses, setGuesses] = useState([]);
  const [current, setCurrent] = useState('');
  const [status, setStatus] = useState('playing');
  const [msg, setMsg] = useState('');

  const target = WORD_BANK[wordIdx];

  const evaluate = (guess, ans) => {
    const res = Array(5).fill('absent');
    const a = ans.split('');
    const g = guess.split('');
    for (let i = 0; i < 5; i++) {
      if (g[i] === a[i]) {
        res[i] = 'correct';
        a[i] = null;
        g[i] = null;
      }
    }
    for (let i = 0; i < 5; i++) {
      if (g[i]) {
        const idx = a.indexOf(g[i]);
        if (idx !== -1) {
          res[i] = 'present';
          a[idx] = null;
        }
      }
    }
    return res;
  };

  const handleKey = useCallback(
    (key) => {
      if (status !== 'playing') return;
      if (key === 'BACKSPACE') {
        setCurrent((c) => c.slice(0, -1));
        setMsg('');
        return;
      }
      if (key === 'ENTER') {
        if (current.length < 5) {
          setMsg('Five letters required.');
          return;
        }
        const next = [...guesses, current];
        setGuesses(next);
        if (current === target) {
          setStatus('won');
          setMsg(`Solved in ${next.length} of 6.`);
        } else if (next.length >= 6) {
          setStatus('lost');
          setMsg(`Answer: ${target}.`);
        } else {
          setMsg('');
        }
        setCurrent('');
        return;
      }
      if (/^[A-Z]$/.test(key) && current.length < 5) {
        setCurrent((c) => c + key);
        setMsg('');
      }
    },
    [current, guesses, status, target]
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Backspace') {
        e.preventDefault();
        handleKey('BACKSPACE');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleKey('ENTER');
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        handleKey(e.key.toUpperCase());
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKey]);

  const keyStates = {};
  guesses.forEach((g) => {
    const ev = evaluate(g, target);
    g.split('').forEach((ch, idx) => {
      if (ev[idx] === 'correct') keyStates[ch] = 'correct';
      else if (ev[idx] === 'present' && keyStates[ch] !== 'correct') keyStates[ch] = 'present';
      else if (!keyStates[ch]) keyStates[ch] = 'absent';
    });
  });

  const tileStyle = (st) => {
    if (st === 'correct') return { backgroundColor: '#6D8563', color: '#FBF7EC', borderColor: '#6D8563' };
    if (st === 'present') return { backgroundColor: '#C9A85C', color: '#FBF7EC', borderColor: '#C9A85C' };
    if (st === 'absent') return { backgroundColor: '#5D5663', color: '#FBF7EC', borderColor: '#5D5663' };
    return { backgroundColor: 'transparent', color: '#2B2233', borderColor: 'rgba(43,34,51,0.24)' };
  };

  const rows = Array.from({ length: 6 }, (_, r) => {
    if (r < guesses.length) {
      const ev = evaluate(guesses[r], target);
      return guesses[r].split('').map((ch, i) => ({ ch, st: ev[i] }));
    }
    if (r === guesses.length) {
      return Array.from({ length: 5 }, (_, i) => ({ ch: current[i] || '', st: 'empty' }));
    }
    return Array.from({ length: 5 }, () => ({ ch: '', st: 'empty' }));
  });

  const kb = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', '⌫'],
  ];

  return (
    <div className="archive-desk-bg min-h-[calc(100vh-56px)] py-10 px-4 sm:px-8 flex flex-col items-center justify-center">
      <div className="w-full max-w-[540px]">
        <button
          type="button"
          onClick={onBack}
          className="bg-transparent border-0 p-0 mb-5 font-mono-ed text-[10px] cursor-pointer"
          style={{ color: 'rgba(var(--od-fg-rgb), 0.55)' }}
        >
          ← RETURN TO DESK
        </button>

        {/* Fine Newsprint Clipping Card */}
        <div
          className="p-6 sm:p-9"
          style={{
            backgroundColor: '#FBF7EC',
            color: '#2B2233',
            border: '1px solid rgba(43,34,51,0.16)',
            boxShadow: '0 24px 54px rgba(var(--od-shadow-rgb), var(--od-shadow-a))',
          }}
        >
          <div className="text-center pb-4 mb-6" style={{ borderBottom: '1px solid var(--hairline-light)' }}>
            <span className="font-mono-ed text-[9.5px] block mb-1" style={{ color: 'var(--graphite)' }}>
              THE DAILY ODDITY · EDITION N°{String(wordIdx + 1).padStart(2, '0')}
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl m-0">Five Letters</h1>
          </div>

          <div className="grid gap-2 max-w-[280px] mx-auto mb-4">
            {rows.map((row, r) => (
              <div key={r} className="grid grid-cols-5 gap-2">
                {row.map((cell, c) => (
                  <div
                    key={c}
                    className="aspect-square flex items-center justify-center font-mono text-lg"
                    style={{ border: '1px solid', ...tileStyle(cell.st) }}
                  >
                    {cell.ch}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="min-h-[26px] text-center mb-4">
            {msg && <span className="font-display italic text-lg">{msg}</span>}
          </div>

          <div className="space-y-1.5 mb-6">
            {kb.map((r, i) => (
              <div key={i} className="flex justify-center gap-1">
                {r.map((k) => {
                  const st = keyStates[k];
                  const wide = k === 'ENTER' || k === '⌫';
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => handleKey(k === '⌫' ? 'BACKSPACE' : k)}
                      className={`h-9 ${wide ? 'px-2.5 text-[9.5px]' : 'w-8 text-[11px]'} font-mono flex items-center justify-center cursor-pointer`}
                      style={{
                        border: '1px solid',
                        ...(st ? tileStyle(st) : { backgroundColor: '#F3ECE0', color: '#2B2233', borderColor: 'rgba(43,34,51,0.18)' }),
                      }}
                    >
                      {k}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid var(--hairline-light)' }}>
            <span className="font-mono-ed text-[9px]" style={{ color: 'var(--graphite)' }}>
              TYPE OR CLICK
            </span>
            <button
              type="button"
              onClick={() => {
                setWordIdx((i) => (i + 1) % WORD_BANK.length);
                setGuesses([]);
                setCurrent('');
                setStatus('playing');
                setMsg('');
              }}
              className="hairline-btn-light py-1.5 px-3 text-[9.5px]"
            >
              Next Edition →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 6D. NOTES (Fine Stationery: Currently + Open When Curious Letters) */
function MarginsRoom({ onBack }) {
  const [category, setCategory] = useState('ALL');
  const [selectedId, setSelectedId] = useState(null);
  const entries = MARGINS_DATA.filter((item) => category === 'ALL' || item.category === category);
  const selected = MARGINS_DATA.find((item) => item.id === selectedId);

  return (
    <div className="archive-desk-bg min-h-[calc(100vh-56px)] py-10 px-5 sm:px-8 lg:px-10">
      <div className="max-w-[1120px] mx-auto">
        <button type="button" onClick={() => selected ? setSelectedId(null) : onBack()} className="bg-transparent border-0 p-0 mb-5 font-mono-ed text-[10px] cursor-pointer" style={{ color: 'rgba(var(--od-fg-rgb), 0.58)' }}>
          ← {selected ? 'BACK TO THE MARGINS' : 'RETURN TO DESK'}
        </button>
        <section className="relative overflow-hidden p-7 sm:p-12" style={{ background: 'linear-gradient(135deg,#FBF7EC 0%,#F1E8D9 100%)', color: '#2B2233', boxShadow: '0 24px 60px rgba(0,0,0,.5)' }}>
          <div className="absolute right-0 top-0 h-full w-2 opacity-60" style={{ background: 'repeating-linear-gradient(180deg,#C7B8E8 0 18px,transparent 18px 28px)' }} />
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-6 mb-7" style={{ borderBottom: '1px solid rgba(43,34,51,.18)' }}>
            <div>
              <span className="font-mono-ed text-[9px] block mb-3" style={{ color: '#6A6072' }}>ODDMENTS · PERSONAL PAPERS</span>
              <h1 className="font-display m-0 leading-[.88] font-normal" style={{ fontSize: 'clamp(3.5rem,8vw,6.5rem)' }}>The <em>Margins</em></h1>
              <p className="font-display italic text-lg sm:text-xl mt-4 mb-0" style={{ color: '#6A6072' }}>things I couldn't leave unwritten</p>
            </div>
            <span className="font-mono-ed text-[9px]" style={{ color: '#6A6072' }}>A COLLECTION OF WORDS · R.P.</span>
          </div>
          {!selected ? (
            <>
              <div className="flex flex-wrap gap-2 mb-8" aria-label="Filter writing by category">
                {MARGINS_CATEGORIES.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} className="hairline-btn-light py-1.5 px-3 text-[9px]" style={category === item ? { backgroundColor: '#2B2233', color: '#FBF7EC', borderColor: '#2B2233' } : {}}>{item}</button>)}
              </div>
              {entries.length ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {entries.map((item, index) => (
                    <button key={item.id} type="button" onClick={() => setSelectedId(item.id)} className="text-left p-5 sm:p-6 transition-transform hover:-translate-y-1" style={{ background: index % 2 ? '#F3EBDD' : '#FFFDF7', border: '1px solid rgba(43,34,51,.14)', color: '#2B2233' }}>
                      <div className="flex justify-between gap-3 font-mono-ed text-[8px] mb-5" style={{ color: '#6A6072' }}><span>{item.category}</span><span>{item.date || 'UNDATED'}</span></div>
                      <h2 className="font-display italic font-normal text-3xl m-0 mb-3">{item.title}</h2>
                      {item.excerpt && <p className="text-sm leading-relaxed m-0" style={{ color: '#6A6072' }}>{item.excerpt}</p>}
                      <div className="font-mono-ed text-[8px] mt-6" style={{ color: '#8A758A' }}>READ PIECE ↗</div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="py-14 sm:py-20 text-center max-w-xl mx-auto">
                  <div className="font-display italic text-5xl mb-4" style={{ color: '#9B879B' }}>A page, still waiting</div>
                  <p className="font-display text-lg leading-relaxed m-0" style={{ color: '#6A6072' }}>This collection is being kept ready for the words that belong here. Essays, fragments, poems, letters and field notes will find their place when they are added.</p>
                  <div className="font-mono-ed text-[8px] mt-7 tracking-[.18em]" style={{ color: '#9B879B' }}>NO ENTRIES IN THIS DRAWER YET</div>
                </div>
              )}
            </>
          ) : (
            <article className="max-w-[680px] mx-auto py-5 sm:py-10">
              <div className="font-mono-ed text-[9px] mb-4" style={{ color: '#6A6072' }}>{selected.category} · {selected.date || 'UNDATED'}</div>
              <h2 className="font-display italic font-normal text-4xl sm:text-6xl leading-tight mb-8">{selected.title}</h2>
              {selected.imageUrl && <img src={selected.imageUrl} alt="" className="w-full max-h-[420px] object-cover mb-8" />}
              <div className="space-y-5 font-display text-lg sm:text-xl leading-[1.9]">{(selected.body || []).map((paragraph, index) => <p key={index} className="m-0">{paragraph}</p>)}</div>
            </article>
          )}
          <div className="mt-10 pt-4 flex justify-between font-mono-ed text-[8px]" style={{ borderTop: '1px solid rgba(43,34,51,.15)', color: '#8A7D88' }}><span>ODDMENTS / THE MARGINS</span><span>FILED WITH CARE</span></div>
        </section>
      </div>
    </div>
  );
}

function NotesRoom({ onBack }) {
  const [selectedNoteId, setSelectedNoteId] = useState(NOTES_DATA[0].id);
  const currentNote = NOTES_DATA.find((n) => n.id === selectedNoteId) || NOTES_DATA[0];

  return (
    <div className="archive-desk-bg min-h-[calc(100vh-56px)] py-10 px-5 sm:px-8 lg:px-10">
      <div className="max-w-[1120px] mx-auto">
        <button
          type="button"
          onClick={onBack}
          className="bg-transparent border-0 p-0 mb-5 font-mono-ed text-[10px] cursor-pointer"
          style={{ color: 'rgba(var(--od-fg-rgb), 0.55)' }}
        >
          ← RETURN TO DESK
        </button>

        {/* Fine Ivory Stationery Sheet */}
        <div
          className="p-7 sm:p-12"
          style={{
            backgroundColor: '#FBF7EC',
            color: '#2B2233',
            boxShadow: '0 24px 60px rgba(var(--od-shadow-rgb), var(--od-shadow-a))',
          }}
        >
          <div className="pb-6 mb-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4" style={{ borderBottom: '1px solid var(--hairline-light)' }}>
            <div>
              <span className="font-mono-ed text-[10px] block mb-1.5" style={{ color: 'var(--graphite)' }}>
                FIELD NOTES &amp; CURRENTLY
              </span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl m-0 leading-[0.92]">
                Stationery <em className="font-normal italic">Drawer</em>
              </h1>
            </div>
            <span className="font-mono-ed text-[10px]" style={{ color: 'var(--graphite)' }}>
              EDITION 01 · AUTUMN 2026
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Currently Index */}
            <div className="lg:col-span-5 lg:pr-8" style={{ borderRight: '1px solid var(--hairline-light)' }}>
              <div className="font-mono-ed text-[10px] mb-5" style={{ color: 'var(--graphite)' }}>
                CURRENTLY
              </div>
              <dl className="m-0 space-y-5">
                {CURRENTLY_DATA.map((row) => (
                  <div key={row.label} className="pb-4" style={{ borderBottom: '1px solid rgba(43,34,51,0.1)' }}>
                    <dt className="font-mono-ed text-[9.5px] mb-1" style={{ color: 'var(--graphite)' }}>
                      {row.label}
                    </dt>
                    <dd className="m-0 font-display italic text-xl leading-snug">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Right Column: Open When Curious (3 Editorial Letters) */}
            <div className="lg:col-span-7">
              <div className="font-mono-ed text-[10px] mb-4" style={{ color: 'var(--graphite)' }}>
                OPEN WHEN CURIOUS · SELECT A LETTER
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {NOTES_DATA.map((note) => {
                  const active = note.id === currentNote.id;
                  return (
                    <button
                      key={note.id}
                      type="button"
                      onClick={() => setSelectedNoteId(note.id)}
                      className="hairline-btn-light py-1.5 px-3 text-[10px]"
                      style={
                        active
                          ? { backgroundColor: '#2B2233', color: '#F5EEDF', borderColor: '#2B2233' }
                          : {}
                      }
                    >
                      {note.index}. {note.title}
                    </button>
                  );
                })}
              </div>

              <article>
                <div className="font-mono-ed text-[9.5px] mb-2" style={{ color: 'var(--graphite)' }}>
                  LETTER {currentNote.index} · {currentNote.date}
                </div>
                <h2 className="font-display italic font-normal text-3xl sm:text-4xl m-0 mb-5 leading-tight">
                  {currentNote.title}
                </h2>
                <div className="space-y-4 text-[16px] leading-relaxed max-w-[54ch]">
                  {currentNote.body.map((p, i) => (
                    <p key={i} className="m-0">
                      {p}
                    </p>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 6E. THE MISSING PIECE (Gallery-Grade 3x3 Pressed Botanical Sliding Puzzle) */
function BotanicalPlateSVG({ viewBox = '0 0 300 300' }) {
  return (
    <svg viewBox={viewBox} className="w-full h-full block">
      <rect width="300" height="300" fill="#FBF7EC" />
      <rect x="12" y="12" width="276" height="276" fill="#F5EEDF" stroke="rgba(43,34,51,0.22)" strokeWidth="1" />
      <circle cx="96" cy="96" r="64" fill="#E8E0F4" fillOpacity="0.65" />
      <circle cx="212" cy="196" r="68" fill="#F4DCE0" fillOpacity="0.65" />
      <path d="M58 274 C 82 212 114 176 150 146 C 188 116 222 86 244 44" fill="none" stroke="#7F9A74" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M150 278 C 148 224 146 184 150 146" fill="none" stroke="#7F9A74" strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(150 146)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
          <path
            key={deg}
            d="M0 -8 C 16 -22 26 -58 0 -72 C -26 -58 -16 -22 0 -8 Z"
            fill={idx % 2 === 0 ? '#E4D189' : '#EEDFA4'}
            fillOpacity="0.88"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle r="15" fill="#3D3127" />
      </g>
      <g transform="translate(222 80) rotate(18)">
        {[0, 90, 180, 270].map((deg) => (
          <ellipse key={deg} cy="-16" rx="10" ry="16" fill="#9A90D0" fillOpacity="0.85" transform={`rotate(${deg})`} />
        ))}
        <circle r="4" fill="#DFCA88" />
      </g>
    </svg>
  );
}

const SOLVED_BOARD = [1, 2, 3, 4, 5, 6, 7, 8, 0];

function makeSolvableBoard() {
  const b = [...SOLVED_BOARD];
  let empty = 8;
  let prev = -1;
  for (let i = 0; i < 38; i++) {
    const r = Math.floor(empty / 3);
    const c = empty % 3;
    const adj = [];
    if (r > 0) adj.push(empty - 3);
    if (r < 2) adj.push(empty + 3);
    if (c > 0) adj.push(empty - 1);
    if (c < 2) adj.push(empty + 1);
    const valid = adj.filter((x) => x !== prev);
    const pick = valid[Math.floor(Math.random() * valid.length)];
    [b[empty], b[pick]] = [b[pick], b[empty]];
    prev = empty;
    empty = pick;
  }
  return b;
}

function MissingPieceModal({ onClose }) {
  const [tiles, setTiles] = useState(makeSolvableBoard);
  const [moves, setMoves] = useState(0);
  const [peek, setPeek] = useState(false);

  const solved = tiles.every((v, i) => v === SOLVED_BOARD[i]);

  const slide = useCallback((idx) => {
    setTiles((curr) => {
      const empty = curr.indexOf(0);
      const r1 = Math.floor(idx / 3);
      const c1 = idx % 3;
      const r2 = Math.floor(empty / 3);
      const c2 = empty % 3;
      if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return curr;
      const next = [...curr];
      [next[idx], next[empty]] = [next[empty], next[idx]];
      setMoves((m) => m + 1);
      return next;
    });
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (solved || peek) return;
      const empty = tiles.indexOf(0);
      const r = Math.floor(empty / 3);
      const c = empty % 3;
      let target = -1;
      if (e.key === 'ArrowUp' && r < 2) target = empty + 3;
      if (e.key === 'ArrowDown' && r > 0) target = empty - 3;
      if (e.key === 'ArrowLeft' && c < 2) target = empty + 1;
      if (e.key === 'ArrowRight' && c > 0) target = empty - 1;
      if (target !== -1) {
        e.preventDefault();
        slide(target);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tiles, solved, peek, slide, onClose]);

  const sliceVB = (v) => {
    const i = v - 1;
    return `${(i % 3) * 100} ${Math.floor(i / 3) * 100} 100 100`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(6, 5, 8, 0.84)', backdropFilter: 'blur(6px)' }}
      role="dialog"
      aria-modal="true"
      aria-label="The Missing Piece"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md p-6 sm:p-8"
        style={{ backgroundColor: '#FBF7EC', color: '#2B2233', boxShadow: '0 24px 60px rgba(var(--od-shadow-rgb), var(--od-shadow-a))' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between pb-3 mb-5" style={{ borderBottom: '1px solid var(--hairline-light)' }}>
          <div>
            <span className="font-mono-ed text-[9.5px] block mb-1" style={{ color: 'var(--graphite)' }}>
              PRESSED PLATE · 3×3 STUDY
            </span>
            <h2 className="font-display font-bold text-2xl m-0">The Missing Piece</h2>
          </div>
          <button type="button" onClick={onClose} className="hairline-btn-light py-1 px-2.5 text-[9.5px]">
            Close
          </button>
        </div>

        <div className="flex items-center justify-between mb-4 font-mono-ed text-[9.5px]" style={{ color: 'var(--graphite)' }}>
          <span>MOVES · {moves}</span>
          <div className="flex gap-2">
            <button type="button" onClick={() => setPeek((p) => !p)} className="hairline-btn-light py-1 px-2.5 text-[9.5px]">
              {peek ? 'Hide' : 'Peek Original'}
            </button>
            <button
              type="button"
              onClick={() => {
                setTiles(makeSolvableBoard());
                setMoves(0);
                setPeek(false);
              }}
              className="hairline-btn-light py-1 px-2.5 text-[9.5px]"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="max-w-[310px] mx-auto p-1.5" style={{ border: '1px solid var(--hairline-light)' }}>
          {peek ? (
            <div className="aspect-square">
              <BotanicalPlateSVG />
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-1">
              {tiles.map((v, idx) =>
                v === 0 ? (
                  solved ? (
                    <div key="done" className="aspect-square">
                      <BotanicalPlateSVG viewBox="200 200 100 100" />
                    </div>
                  ) : (
                    <div key="empty" className="aspect-square" style={{ backgroundColor: 'rgba(43,34,51,0.05)' }} />
                  )
                ) : (
                  <button
                    key={v}
                    type="button"
                    onClick={() => slide(idx)}
                    className="aspect-square p-0 border-0 cursor-pointer overflow-hidden bg-transparent"
                    aria-label={`Slide tile ${v}`}
                  >
                    <BotanicalPlateSVG viewBox={sliceVB(v)} />
                  </button>
                )
              )}
            </div>
          )}
        </div>

        <div className="mt-4 text-center font-mono-ed text-[9px]" style={{ color: 'var(--graphite)' }}>
          {solved ? 'PLATE RESTORED.' : 'CLICK ADJACENT TILES OR USE ARROW KEYS'}
        </div>
      </div>
    </div>
  );
}

/* 6F. A LITTLE SOMETHING (Numbered Archival Print Slip Dispenser) */
function ArchivalSlipModal({ serial, slipIndex, onNext, onClose }) {
  const slip = SLIPS_DATA[slipIndex % SLIPS_DATA.length];
  const code = `SLIP N° ${String(serial).padStart(3, '0')}`;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(6, 5, 8, 0.84)', backdropFilter: 'blur(6px)' }}
      role="dialog"
      aria-modal="true"
      aria-label="A Little Something"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md p-7 sm:p-9"
        style={{ backgroundColor: '#FBF7EC', color: '#2B2233', boxShadow: '0 24px 60px rgba(var(--od-shadow-rgb), var(--od-shadow-a))' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 mb-6" style={{ borderBottom: '1px solid var(--hairline-light)' }}>
          <span className="font-mono-ed text-[9.5px]" style={{ color: 'var(--graphite)' }}>
            {code} · {slip.category}
          </span>
          <button type="button" onClick={onClose} className="hairline-btn-light py-1 px-2.5 text-[9.5px]">
            Close
          </button>
        </div>

        <h2 className="font-display font-bold text-3xl m-0 mb-4">{slip.title}</h2>

        {slip.swatches && (
          <div className="grid grid-cols-3 gap-2.5 mb-5">
            {slip.swatches.map((sw) => (
              <div key={sw.hex} style={{ border: '1px solid var(--hairline-light)' }}>
                <div className="h-12" style={{ backgroundColor: sw.hex }} />
                <div className="p-2">
                  <div className="font-mono-ed text-[8px]">{sw.name}</div>
                  <div className="font-mono text-[8.5px]" style={{ color: 'var(--graphite)' }}>
                    {sw.hex}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="font-display italic text-xl leading-relaxed m-0 mb-8">{slip.text}</p>

        <div className="flex justify-end pt-4" style={{ borderTop: '1px solid var(--hairline-light)' }}>
          <button type="button" onClick={onNext} className="hairline-btn-light">
            Draw Next Slip →
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   7. MAIN STANDALONE ARCHIVE APPLICATION
   ============================================================================ */

export default function OddmentsPage() {
  const navigate = useNavigate(); // INTEGRATION
  const [view, setView] = useState('home'); // home | records | cinema | camera | daily | notes | margins
  const [positions, setPositions] = useState(INITIAL_POSITIONS);
  const [topZ, setTopZ] = useState(30);
  const [smooth, setSmooth] = useState(false);
  const [beadsShifted, setBeadsShifted] = useState(false);
  const [openOverlay, setOpenOverlay] = useState(null); // null | 'jigsaw' | 'slip'
  const [slipSerial, setSlipSerial] = useState(0);
  const [slipIndex, setSlipIndex] = useState(0);
  const [toast, setToast] = useState(null);
  const stageRef = useRef(null);
  // INTEGRATION: the desk was composed at 1440px. On wider screens everything scales up with the viewport,
  // so the arrangement stays identical to the reference at every width (below 1440 the objects' own clamps apply).
  const calcScale = () => Math.max(1, Math.min(1.7, (typeof window === 'undefined' ? 1440 : window.innerWidth) / 1440));
  const [deskScale, setDeskScale] = useState(calcScale);
  // INTEGRATION: render ONE desk layout at a time. Both used to be mounted (one hidden), and the hidden copy
  // swallowed the shared SVG gradient ids, leaving e.g. the mobile camera body unpainted.
  const [isWide, setIsWide] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 900px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const on = () => setIsWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  useEffect(() => {
    const onResize = () => setDeskScale(calcScale());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const showToast = useCallback((text) => {
    setToast(text);
    setTimeout(() => {
      setToast((curr) => (curr === text ? null : curr));
    }, 3400);
  }, []);

  const handleStartDrag = useCallback((id) => {
    setSmooth(false);
    setTopZ((prev) => {
      const next = prev + 1;
      setPositions((curr) => ({ ...curr, [id]: { ...curr[id], z: next } }));
      return next;
    });
  }, []);

  const handleMoveDrag = useCallback((id, x, y) => {
    setPositions((curr) => ({ ...curr, [id]: { ...curr[id], x, y } }));
  }, []);

  const handleResetDesk = () => {
    setSmooth(true);
    setPositions(INITIAL_POSITIONS);
    setView('home');
  };

  const openSlip = () => {
    setSlipSerial((s) => s + 1);
    setSlipIndex((i) => (slipSerial === 0 ? Math.floor(Math.random() * SLIPS_DATA.length) : i + 1));
    setOpenOverlay('slip');
  };

  const navItems = [
    { key: 'home', label: 'HOME' },
    { key: 'records', label: 'RECORDS' },
    { key: 'cinema', label: 'CINEMA' },
    { key: 'camera', label: 'CAMERA ROLL' },
    { key: 'daily', label: 'DAILY WORD' },
    { key: 'notes', label: 'NOTES' },
    { key: 'margins', label: 'THE MARGINS' },
  ];

  return (
    <div className="oddments-root min-h-screen flex flex-col relative" style={{ backgroundColor: 'var(--obsidian)' }}>
      <style>{STYLES}</style>
      <div className="film-grain" aria-hidden="true" />

      {/* ================= MINIMALIST TOP SERIF NAVIGATION BAR ================= */}
      <header
        className="sticky top-0 z-40 h-14 px-4 sm:px-8 flex items-center justify-between gap-4"
        style={{
          backgroundColor: 'var(--od-header-bg)',
          backdropFilter: 'blur(8px)',
          borderBottom: '1px solid rgba(var(--od-fg-rgb), 0.1)',
        }}
      >
        <button
          type="button"
          onClick={() => navigate('/')} /* INTEGRATION: back to the homepage */
          className="bg-transparent border-0 p-0 font-mono-ed text-[10px] cursor-pointer shrink-0 transition-colors hover:text-[#D6B06C]"
          style={{ color: 'rgba(var(--od-fg-rgb), 0.65)' }}
        >
          ← Portfolio
        </button>

        {/* Centered / Spaced Uppercase Bodoni Moda Links */}
        <nav aria-label="Archive rooms" className="flex items-center gap-4 sm:gap-7 lg:gap-9 overflow-x-auto py-1">
          {navItems.map((item) => {
            const active = view === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setOpenOverlay(null);
                  setView(item.key);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-transparent border-0 p-0 font-display uppercase text-[11.5px] sm:text-[12px] cursor-pointer whitespace-nowrap transition-colors"
                style={{
                  letterSpacing: '0.18em',
                  color: active ? 'var(--gold)' : 'var(--ivory)',
                  opacity: active ? 1 : 0.82,
                }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* INTEGRATION: Reset Desk + shared theme switch */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={handleResetDesk}
            className="hidden sm:inline-block bg-transparent border-0 p-0 font-mono-ed text-[10px] cursor-pointer shrink-0 transition-colors hover:text-[#D6B06C]"
            style={{ color: 'rgba(var(--od-fg-rgb), 0.58)' }}
          >
            Reset Desk
          </button>
          <span style={{ display: 'inline-flex' }}>
            <ThemeToggle />
          </span>
        </div>
      </header>

      {/* Quiet Colophon / Route Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 font-mono-ed text-[10px] text-center"
          style={{
            backgroundColor: 'rgba(17, 13, 22, 0.94)',
            color: '#F5EEDF',
            border: '1px solid rgba(214, 176, 108, 0.45)',
            boxShadow: '0 14px 32px rgba(var(--od-shadow-rgb), var(--od-shadow-a))',
          }}
        >
          {toast}
        </div>
      )}

      {/* ================= VIEW SWITCHER ================= */}
      {view === 'home' && (
        <main className="archive-desk-bg flex-1 relative">
          {/* DESKTOP FREEFORM FLAT-LAY COLLAGE (>= 900px) */}
          {isWide && (
          <div
            ref={stageRef}
            className="relative w-full overflow-hidden" /* INTEGRATION: full-width desk, as in the reference */
            style={{ height: 'calc(100vh - 56px)', minHeight: '640px', '--desk-scale': deskScale }}
          >
            {/* Centerpiece Anchor: Rishika's / Archive */}
            <div
              className="absolute left-1/2 top-[45.7%] text-center select-none pointer-events-none"
              style={{ zIndex: 6, transform: 'translate(-50%, -50%) scale(var(--desk-scale, 1))' }}
            >
              <h1
                className="font-display font-bold m-0 tracking-tight"
                style={{
                  fontSize: 'clamp(4.4rem, 7.6vw, 109px)',
                  lineHeight: 0.86,
                  color: 'var(--ivory)',
                }}
              >
                Rishika’s
                <br />
                <em className="font-normal italic">Archive</em>
              </h1>

              {/* Tilted White Paper Archive Tag tucked beneath the A */}
              <div
                className="inline-block px-2 py-0.5 font-mono-ed text-[9px] mt-1"
                style={{
                  backgroundColor: '#F5EEDF',
                  color: '#4B3C63',
                  transform: 'rotate(-14deg) translate(-72px, -6px)',
                  boxShadow: '0 8px 18px rgba(var(--od-shadow-rgb), var(--od-shadow-a))',
                }}
              >
                N° 06
              </div>
            </div>

            {/* 1. Acrylic Letter Beads + Pressed Lavender */}
            <DraggableDeskObject
              id="beads"
              pos={positions.beads}
              stageRef={stageRef}
              caption="RISHIKA · KEEPSAKE BEADS"
              smooth={smooth}
              onStartDrag={handleStartDrag}
              onMoveDrag={handleMoveDrag}
              onCleanClick={() => setBeadsShifted((s) => !s)}
            >
              <BeadsAndLavenderObject shifted={beadsShifted} />
            </DraggableDeskObject>

            {/* 2. Mustard/Butter Paper Note -> Notes */}
            <DraggableDeskObject
              id="mustardNote"
              pos={positions.mustardNote}
              stageRef={stageRef}
              caption="CURRENTLY & NOTES"
              smooth={smooth}
              onStartDrag={handleStartDrag}
              onMoveDrag={handleMoveDrag}
              onCleanClick={() => setView('notes')}
            >
              <MustardPaperNoteObject />
            </DraggableDeskObject>

            {/* 3. Translucent Pink Vellum Envelope -> Notes */}
            <DraggableDeskObject
              id="envelope"
              pos={positions.envelope}
              stageRef={stageRef}
              caption="THE MARGINS · WRITING ARCHIVE"
              smooth={smooth}
              onStartDrag={handleStartDrag}
              onMoveDrag={handleMoveDrag}
              onCleanClick={() => setView('margins')}
            >
              <VellumEnvelopeObject />
            </DraggableDeskObject>

            {/* 4. Pressed Butter Flower -> The Missing Piece */}
            <DraggableDeskObject
              id="pressedFlower"
              pos={positions.pressedFlower}
              stageRef={stageRef}
              caption="THE MISSING PIECE"
              smooth={smooth}
              onStartDrag={handleStartDrag}
              onMoveDrag={handleMoveDrag}
              onCleanClick={() => setOpenOverlay('jigsaw')}
            >
              <PressedFlowerObject />
            </DraggableDeskObject>

            {/* 5. Retro Pink Digital Camera -> Camera Roll */}
            <DraggableDeskObject
              id="camera"
              pos={positions.camera}
              stageRef={stageRef}
              caption="CAMERA ROLL · 35MM"
              smooth={smooth}
              onStartDrag={handleStartDrag}
              onMoveDrag={handleMoveDrag}
              onCleanClick={() => setView('camera')}
            >
              <RetroCameraObject />
            </DraggableDeskObject>

            {/* 6. Vinyl + Pink Editorial Sleeve -> RECORDS Room */}
            <DraggableDeskObject
              id="vinyl"
              pos={positions.vinyl}
              stageRef={stageRef}
              caption="ENTER RECORDS"
              smooth={smooth}
              onStartDrag={handleStartDrag}
              onMoveDrag={handleMoveDrag}
              onCleanClick={() => setView('records')}
            >
              <VinylAndSleeveObject />
            </DraggableDeskObject>

            {/* 7. Ceramic Trinket Dish -> Quiet Desk Note */}
            <DraggableDeskObject
              id="dish"
              pos={positions.dish}
              stageRef={stageRef}
              caption="DESK COLOPHON"
              smooth={smooth}
              onStartDrag={handleStartDrag}
              onMoveDrag={handleMoveDrag}
              onCleanClick={() =>
                showToast('Rishika’s Archive — drag any keepsake to rearrange, or click to enter its room.')
              }
            >
              <CeramicDishObject />
            </DraggableDeskObject>

            {/* 8A. Vintage Orange Travelcard -> A Little Something */}
            <DraggableDeskObject
              id="travelcard"
              pos={positions.travelcard}
              stageRef={stageRef}
              caption="A LITTLE SOMETHING"
              smooth={smooth}
              onStartDrag={handleStartDrag}
              onMoveDrag={handleMoveDrag}
              onCleanClick={openSlip}
            >
              <TravelcardObject />
            </DraggableDeskObject>

            {/* 8B. Peach Cinema Ticket Stub -> Cinema Room */}
            <DraggableDeskObject
              id="cinemaStub"
              pos={positions.cinemaStub}
              stageRef={stageRef}
              caption="CINEMA LOG"
              smooth={smooth}
              onStartDrag={handleStartDrag}
              onMoveDrag={handleMoveDrag}
              onCleanClick={() => setView('cinema')}
            >
              <CinemaStubObject />
            </DraggableDeskObject>

            {/* 9. Glossy Cherries */}
            <DraggableDeskObject
              id="cherries"
              pos={positions.cherries}
              stageRef={stageRef}
              caption="STILL LIFE"
              smooth={smooth}
              onStartDrag={handleStartDrag}
              onMoveDrag={handleMoveDrag}
            >
              <CherriesObject />
            </DraggableDeskObject>

            {/* 10. Tilted Newspaper Crossword -> Daily Word */}
            <DraggableDeskObject
              id="crossword"
              pos={positions.crossword}
              stageRef={stageRef}
              caption="DAILY WORD"
              smooth={smooth}
              onStartDrag={handleStartDrag}
              onMoveDrag={handleMoveDrag}
              onCleanClick={() => setView('daily')}
            >
              <CrosswordObject />
            </DraggableDeskObject>
          </div>
          )}

          {/* MOBILE RECOMPOSED DARK COLLAGE (< 900px) */}
          {!isWide && (
          <div className="px-5 py-10 max-w-xl mx-auto">
            <div className="text-center mb-10">
              <h1 className="font-display font-bold text-5xl m-0 leading-[0.88]" style={{ color: 'var(--ivory)' }}>
                Rishika’s
                <br />
                <em className="font-normal italic">Archive</em>
              </h1>
              <div
                className="inline-block px-2 py-0.5 font-mono-ed text-[8.5px] mt-2"
                style={{ backgroundColor: '#F5EEDF', color: '#4B3C63', transform: 'rotate(-8deg)' }}
              >
                N° 06
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-5 gap-y-10 items-center justify-items-center">
              <button type="button" onClick={() => setView('records')} className="od-mobile-obj bg-transparent border-0 p-0 cursor-pointer flex flex-col items-center gap-2">
                <VinylAndSleeveObject />
                <span className="font-mono-ed text-[9px]" style={{ color: 'var(--gold)' }}>RECORDS</span>
              </button>

              <button type="button" onClick={() => setView('camera')} className="od-mobile-obj bg-transparent border-0 p-0 cursor-pointer flex flex-col items-center gap-2">
                <RetroCameraObject />
                <span className="font-mono-ed text-[9px]" style={{ color: 'var(--gold)' }}>CAMERA ROLL</span>
              </button>

              <button type="button" onClick={() => setView('cinema')} className="od-mobile-obj bg-transparent border-0 p-0 cursor-pointer flex flex-col items-center gap-2">
                <CinemaStubObject />
                <span className="font-mono-ed text-[9px]" style={{ color: 'var(--gold)' }}>CINEMA</span>
              </button>

              <button type="button" onClick={() => setView('daily')} className="od-mobile-obj bg-transparent border-0 p-0 cursor-pointer flex flex-col items-center gap-2">
                <CrosswordObject />
                <span className="font-mono-ed text-[9px]" style={{ color: 'var(--gold)' }}>DAILY WORD</span>
              </button>

              <button type="button" onClick={() => setView('margins')} className="od-mobile-obj bg-transparent border-0 p-0 cursor-pointer flex flex-col items-center gap-2">
                <VellumEnvelopeObject />
                <span className="font-mono-ed text-[9px]" style={{ color: 'var(--gold)' }}>THE MARGINS</span>
              </button>

              <button type="button" onClick={() => setOpenOverlay('jigsaw')} className="od-mobile-obj bg-transparent border-0 p-0 cursor-pointer flex flex-col items-center gap-2">
                <PressedFlowerObject />
                <span className="font-mono-ed text-[9px]" style={{ color: 'var(--gold)' }}>MISSING PIECE</span>
              </button>

              <button type="button" onClick={openSlip} className="od-mobile-obj bg-transparent border-0 p-0 cursor-pointer flex flex-col items-center gap-2">
                <TravelcardObject />
                <span className="font-mono-ed text-[9px]" style={{ color: 'var(--gold)' }}>ARCHIVAL SLIP</span>
              </button>

              <button type="button" onClick={() => setView('notes')} className="od-mobile-obj bg-transparent border-0 p-0 cursor-pointer flex flex-col items-center gap-2">
                <MustardPaperNoteObject />
                <span className="font-mono-ed text-[9px]" style={{ color: 'var(--gold)' }}>CURRENTLY</span>
              </button>
            </div>
          </div>
          )}
        </main>
      )}

      {view === 'records' && <RecordsRoom onBack={() => setView('home')} />}
      {view === 'cinema' && <CinemaRoom onBack={() => setView('home')} />}
      {view === 'camera' && <CameraRollRoom onBack={() => setView('home')} />}
      {view === 'daily' && <DailyWordRoom onBack={() => setView('home')} />}
      {view === 'notes' && <NotesRoom onBack={() => setView('home')} />}
      {view === 'margins' && <MarginsRoom onBack={() => setView('home')} />}

      {/* Gallery-Grade Overlays from Flat-Lay Keepsakes */}
      {openOverlay === 'jigsaw' && <MissingPieceModal onClose={() => setOpenOverlay(null)} />}
      {openOverlay === 'slip' && (
        <ArchivalSlipModal
          serial={slipSerial}
          slipIndex={slipIndex}
          onNext={openSlip}
          onClose={() => setOpenOverlay(null)}
        />
      )}
    </div>
  );
}