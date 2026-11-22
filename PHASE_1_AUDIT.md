# Phase 1: Design Audit & Technical Architecture

**Prepared for**: Rishika Popli Portfolio Redesign  
**Date**: 21 November 2026  
**Status**: Awaiting approval before implementation

---

## A. Design Audit

### A1. The Intended Visual Identity

The portfolio is conceived as an **editorial digital publication** — a single-issue independent magazine about one person. The design proposal lays out 12 plates describing a complete visual system:

- **The magazine metaphor**: Every page is a "scene" in an 8-scene "issue" (Cover, Editor's Letter, Index, Case Study, Workbench, Oddments, Beyond, Colophon). The site scrolls like turning pages, with each scene owning its own ground colour and composition.

- **Three-typeface system**: Bodoni Moda (the serif voice — headlines, names, pull quotes), Schibsted Grotesk (the sans voice — body text, navigation), DM Mono (the engineer's voice — labels, metadata, timestamps). Every title mixes one roman and one italic word. Mono is always uppercase and always small.

- **Warm paper palette**: Ivory (#F5EEDF) dominates at 58%. Aubergine ink (#2B2233) for all text. Three spot-colour pastels used as flat fields, never gradients: Wisteria (#C7B8E8), Peony (#F3BFC8), Butter (#F3DC85). Stem green (#7F9A74) only for botanical leaves. Where colours meet, they multiply like riso overprints.

- **Botanical illustration**: A small kit of SVG flowers, leaves, and annotations — all drawn with one 1.6px ink line and flat pastel fills. The bloom (flower) doubles as a letter (the O in POPLI), a cursor, a bullet, a loader, and a stamp. Stems grow on scroll. Petals fall on hover.

- **Portrait-in-letters cover**: RISHIKA sits behind the portrait, POPLI in front. Six parallax layers create depth. The cover is the most photographic moment; everything else is type, paper, and drawn marks.

- **Scroll as conducting**: GSAP ScrollTrigger drives a "scroll score" with 7 named transitions between scenes (Page lift, Highlight to rail, Print expands, Ground drop, Paper rise, Swept off, Hard step). Native scroll is never hijacked. Five motion tokens define all animation curves.

---

### A2. Strongest Elements of the Existing Portfolio TSX

The editorial portfolio implementation (4,060 lines) has significant strengths:

1. **Layered cover composition** — CoverSection faithfully implements the depth-layered RISHIKA/POPLI typography with portrait sandwiched between name layers, botanical clusters, annotations, cover lines, and sticker. Desktop and mobile versions are separately composed, not just reflowed.

2. **SVG botanical kit** — Seven clean, recolorable SVG components (Bloom, Daisy, Sprig, Leaf, Spark, WashiTape, HandArrow) that accept colour props and can be placed anywhere. This is exactly what the design proposal specifies.

3. **Complete project data architecture** — PROJECTS_DATA defines a thorough schema: slug, title, number, category, year, status, role, technologies, accent colours, links, loupe data, and a full 8-part case study structure. Four starter entries with `isStarter: true` flags demonstrate the placeholder pattern. ORAYA and JurisAI are populated as real projects.

4. **CaseStudyLoupe** — Interactive pointer-driven circular clip that reveals a dark "under the surface" layer. Supports both pointer-move and tap-to-toggle, with keyboard accessibility. This directly implements the loupe from Plate 09.

5. **HybridFloralO** — The flower-in-letter-O wordmark identity, with a single rotation animation on hover/tap. This is the core identity element from Plate 01.

6. **PlateHeader** — Consistent editorial section header with plate number, section name, tag, mixed-case title with one italic word, and lede. Used across all sections.

7. **Honest placeholder system** — Every piece of missing content is marked with `[ADD ...]` brackets (e.g., `[ADD VISUAL / SCREENSHOT]`, `[ADD GRADUATION YEAR]`, `[ADD REAL ENTRIES]`). No fabricated content.

8. **Complete page coverage** — All routes are functional: Home (6 sections), Projects Archive (filterable grid), Case Study (8-part template with loupe and next-specimen navigation), Oddments (simplified version), and Contact/Colophon.

9. **Responsive navigation** — MainNav handles both route-based navigation and anchor-based section scrolling, with a mobile overlay menu. It correctly identifies the active section.

10. **Reveal component** — Clean IntersectionObserver wrapper with configurable threshold, root margin, and staggered delay. Handles reduced motion. Used throughout for scroll entry.

---

### A3. Improvements Needed

#### Missing from the design proposal

| Priority | What's missing | Design proposal reference |
|----------|---------------|--------------------------|
| High | **GSAP ScrollTrigger + Lenis** — No scroll-driven animations. Current implementation uses only IntersectionObserver for simple fade-in reveals. | Plate 06, Plate 11 |
| High | **Seven scene transitions** — No page lift, no highlight-to-rail, no print-expands, no ground-drop, etc. Scenes are just stacked sections. | Plate 06 (T1–T7) |
| High | **Parallax depth** — Design specifies 6 parallax layers (z1 ×0.6 through z7). Cover has static positioning without scroll-driven parallax. | Plate 02, Plate 07 |
| High | **Workbench/Skills scene** — The dark technical scene (ink ground, wisteria-outlined flowers, system diagram) is entirely absent. | Plate 05, Scene 05 |
| Medium | **Pointer-reactive typography** — WeightField (letters change weight by pointer proximity) is specified and demoed in the HTML proposal but not in the TSX. | Plate 03, Plate 11 |
| Medium | **Custom cursor bloom** — Rotating flower cursor with contextual word label (read, open, drag, look closer) not implemented. | Plate 02 (#11) |
| Medium | **Masthead collapse** — Should compress to bloom + "menu" word after first scroll. Currently stays full-width. | Plate 02 (#1) |
| Medium | **Scroll rail** — Side rail with travelling bead and scene tick marks not built. | Plate 02 (#12) |
| Medium | **Page counter** — Footer strip counting p.01 through p.08 as scenes change. | Plate 02 (#9) |
| Medium | **Load sequence** — 2.4-second choreographed entry (letters rise, portrait settles, POPLI slides, flowers grow, annotations draw). Currently everything appears at once. | Plate 02 |
| Medium | **Live sentence widget** — About section has a static facet widget, not the interactive sentence completion with scrolling word selection and temperature dial. | Plate 05, Scene 02 |
| Low | **Annotation stroke-draw** — Annotations are static; should draw themselves with pen-stroke animation on scroll trigger. | Plate 08 |
| Low | **Flower growth/sway** — Botanicals are static SVGs; should grow from stems on enter and sway ±3° on slow loops. | Plate 08 |
| Low | **Overprint blending** — Where pastel fields overlap, multiply blending should create a fourth colour. | Plate 04 |
| Low | **Canvas effects** — Petal fall on link hover, grain on canvas (currently CSS SVG filter). | Plate 08, Plate 11 |

#### Structural improvements

1. **Monolithic file** — 4,060 lines in a single TSX file needs decomposition into focused components, each in its own file.

2. **CSS as template literal** — EDITORIAL_STYLES is a ~300-line string injected via `<style>`. This should become proper CSS files processed at build time for better tooling support, minification, and dead code elimination.

3. **No build pipeline** — The existing TSX files are standalone components without a build tool. The new application needs Vite (or similar) for development server, TypeScript compilation, CSS processing, asset optimization, and tree-shaking.

4. **Hardcoded colour values** — Some components use hex values directly (e.g., `'#C7B8E8'`) instead of CSS custom properties, making palette changes fragile.

---

### A4. How Oddments and the Main Portfolio Should Coexist

**They are two different publications sharing one spine.**

The main portfolio is a warm, light, editorial magazine. Oddments is a dark, tactile scrapbook. They share the same typeface families and the same person, but their visual identities are deliberately opposite:

| Aspect | Main Portfolio | Oddments |
|--------|---------------|----------|
| Background | Ivory #F5EEDF, Paper #FBF7EC | Obsidian #0B0A0D, Velvet #110D16 |
| Mood | Composed, editorial, curated | Personal, tactile, explorable |
| Layout | Magazine pages, editorial grid | Freeform desk, room navigation |
| Interaction | Scroll-driven, hover reveals | Drag objects, enter rooms |
| Grain overlay | Paper grain (subtle, warm) | Film grain (cinematic, dark) |

**The editorial portfolio currently contains a simplified OddmentsPage** (lines 3822–3947) with 5 artefacts (Daily Oddity word game, Open When Curious envelopes, Camera Roll polaroids, Missing Piece puzzle, Little Something ticket). This is a lightweight placeholder.

**The real Oddments** (3,130 lines) is a complete standalone application with:
- A draggable flat-lay desk with 12 photoreal SVG objects
- 7 navigable rooms (Records, Cinema, Camera Roll, Daily Word, Notes, Margins, Archival Slips)
- An isometric turntable with spinning vinyl and tonearm
- Complete mobile recomposition (desktop freeform → mobile grid at 900px)
- Its own navigation bar, toast system, and room routing

**Integration approach**: The `/oddments` route must load the **full Oddments implementation**, not the simplified version. The editorial portfolio's OddmentsPage will be replaced by a wrapper that:
- Mounts the real Oddments component
- Hides the main portfolio's Masthead, ScrollRail, CursorBloom, and Grain
- Shows Oddments' own nav bar and film grain instead
- Passes a single callback for the "← Portfolio" button to navigate home

The main portfolio's Contact section footer already has an "Oddments Scrapbook ↗" link. Oddments' nav bar already has a "← Portfolio" button. These are the two doors between the worlds.

---

## B. Technical Audit

### B1. Frameworks, Dependencies & Components

#### Editorial Portfolio TSX (4,060 lines)

**React hooks used**: useState, useEffect, useCallback, useRef, useMemo  
**Icon library**: Lucide React (ArrowRight, ArrowLeft, ArrowUp, ArrowUpRight, ExternalLink, Mail, Copy, Check, FileText, Download, Menu, X, Shuffle, Sparkles, RotateCcw)  
**External dependencies**: None beyond React and Lucide  
**State management**: Local component state only  
**Build tool**: None (designed as a standalone TSX)

**Components** (22 exported/defined):

| Category | Components |
|----------|-----------|
| SVG Botanicals | Bloom, Daisy, Sprig, Leaf, Spark, WashiTape, HandArrow |
| Editorial Building Blocks | PlateHeader, Reveal, HybridFloralO, PortraitCutoutPlaceholder |
| Navigation | MainNav (with mobile overlay) |
| Homepage Sections | CoverSection, AboutSection, FeaturedProjectsSection, BeyondSection, ResumeSection, ContactSection |
| Project Pages | ProjectsArchivePage, CaseStudyLoupe, ProjectCaseStudyPage |
| Oddments (simplified) | OddmentsPage, DailyOddityCard, OpenWhenCurious, MissingPiecePuzzle, CameraRollPolaroids, LittleSomethingTicket |
| Root | App (router) |

**Data structures** (7):
- PORTRAIT_CONFIG — portrait URLs (all null)
- SITE_META — site name, issue, email, social links
- PROJECT_CATEGORIES — 6 filter categories
- PROJECTS_DATA — 6 projects with full case study schema
- ABOUT_FACETS — 4 facets with weights and notes
- BEYOND_CHAPTERS — 4 chapters with photos and stories
- ODDITY_WORDS, ENVELOPE_NOTES, CAMERA_ROLL_ITEMS, SURPRISE_SCRAPS — Oddments content

#### Oddments TSX (3,130 lines)

**React hooks used**: useState, useEffect, useCallback, useRef, useMemo  
**Icon library**: Lucide React (implicit — not visible in import block but used)  
**External dependencies**: None beyond React  
**State management**: Local component state, with lifted position/z-index state for desk objects

**Components** (30+):

| Category | Components |
|----------|-----------|
| SVG Art Objects (12) | BeadsAndLavender, MustardPaperNote, VellumEnvelope, MarginsNotebook, PressedFlower, RetroCamera, VinylAndSleeve, CeramicDish, Travelcard, CinemaStub, Cherries, Crossword |
| Core Interactions | DraggableDeskObject (pointer-capture drag), IsometricTurntable, SleeveArt (6 visual styles), BotanicalPlateSVG |
| Rooms (7) | RecordsRoom, CinemaRoom, CameraRollRoom, DailyWordRoom, NotesRoom, MarginsRoom |
| Modals | MissingPieceModal, ArchivalSlipModal |
| Root | App (view-state router) |

**Data structures** (10):
- RECORDS_DATA — 8 tracks with sleeve styles and Spotify URLs
- CINEMA_DATA — 6 films with palettes and frame captions
- CONTACT_SHEET_DATA — 6 photo frames
- CURRENTLY_DATA — 5 "currently" items
- NOTES_DATA — 3 open-when-curious letters
- MARGINS_DATA — empty array (ready for personal writing)
- MARGINS_CATEGORIES — category filter list
- SLIPS_DATA — 6 archival slips (literary lines, colour studies, prompts, colophon notes)
- WORD_BANK — 12 five-letter words for the daily puzzle
- INITIAL_POSITIONS — 10 desk objects with x/y/rotation/z-index

---

### B2. Styling Approaches

#### Editorial Portfolio

- **CSS delivery**: Global CSS injected as a template literal string (EDITORIAL_STYLES, ~300 lines) via `<style>{EDITORIAL_STYLES}</style>` in the App component
- **Custom properties**: `--paper`, `--ivory`, `--ink`, `--graphite`, `--lav`, `--blush`, `--butter`, `--stem`, `--line`, `--blush-wash`, `--lav-wash`, `--butter-wash`
- **Utility classes**: Tailwind CSS used extensively for layout (grid, flex, spacing, sizing)
- **Custom classes**: `.font-display`, `.font-sans-ed`, `.font-mono-ed`, `.ed-btn`, `.ed-btn-ink`, `.ed-paper-grain`, `.oddments-paper`
- **Font loading**: Google Fonts via `@import` inside the CSS string
- **Grain**: Fixed-position SVG filter overlay at z-index 60 (`.ed-paper-grain`)
- **Wide gamut**: `@supports (color: color(display-p3 1 1 1))` block for P3 colour values
- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` removes transitions

#### Oddments

- **CSS delivery**: Global CSS injected as a template literal string (STYLES, ~250 lines) via `<style>{STYLES}</style>` in the App component
- **Custom properties**: `--obsidian`, `--velvet`, `--gold`, `--blush`, `--sage`, `--ivory`, `--paper`, `--ink`, `--graphite`, `--lav`, `--hairline-dark`, `--hairline-light`
- **Utility classes**: Same Tailwind CSS usage
- **Custom classes**: `.font-display`, `.font-sans-ed`, `.font-mono-ed` (shared names, compatible definitions), `.archive-desk-bg`, `.records-room-bg`, `.film-grain`, `.desk-object`, `.crate-sleeve`, `.hairline-btn-dark`, `.hairline-btn-light`, `.platter-spinning`
- **Font loading**: Same Google Fonts via `@import`
- **Grain**: Fixed-position SVG filter overlay at z-index 90 (`.film-grain`)
- **Keyframe animations**: `.platter-spinning` for vinyl rotation

---

### B3. Interactions Catalogue

#### Editorial Portfolio

| Interaction | Mechanism | Location |
|-------------|-----------|----------|
| Scroll reveal | IntersectionObserver | Reveal component, used in every section |
| Email copy | Clipboard API | ContactSection |
| Loupe reveal | pointer-move → clip-path circle | CaseStudyLoupe |
| Floral O spin | CSS transform on hover/tap | HybridFloralO |
| Word puzzle | Keyboard event listener + state | DailyOddityCard |
| Sliding puzzle | Click-to-swap adjacency logic | MissingPiecePuzzle |
| Accordion | Toggle state | OpenWhenCurious |
| Modal lightbox | Fixed overlay with click-outside | CameraRollPolaroids |
| Ticket generator | Sequential state | LittleSomethingTicket |
| Category filter | State-driven filter | ProjectsArchivePage |
| Smooth scroll-to-top | `window.scrollTo({ behavior: 'smooth' })` | ContactSection sticker |
| Hash-based routing | `window.location.hash` + popstate | App |
| Mobile nav toggle | Boolean state | MainNav |

#### Oddments

| Interaction | Mechanism | Location |
|-------------|-----------|----------|
| Drag objects | PointerEvent capture with 6px click/drag threshold | DraggableDeskObject |
| Z-index stacking | Lifted state, incremented on drag start | App (Oddments) |
| Room navigation | View state switching | App (Oddments) |
| Turntable playback | setInterval elapsed counter, visual progress | RecordsRoom |
| Record scrubber | Click-position-to-progress ratio | RecordsRoom |
| Mood filtering | State-driven filter | CinemaRoom |
| Contact sheet lightbox | Fixed overlay with backdrop blur | CameraRollRoom |
| Word puzzle (separate impl) | Keyboard listener + state | DailyWordRoom |
| Letter selection | State-driven content switch | NotesRoom |
| Writing archive | Category filter + detail view | MarginsRoom |
| Botanical sliding puzzle | Click-to-swap + arrow keys + peek | MissingPieceModal |
| Archival slip dispenser | Sequential/random state | ArchivalSlipModal |
| Desk reset | Reset positions to INITIAL_POSITIONS | App (Oddments) |
| Toast notifications | Timeout-based state | App (Oddments) |
| Bead shift toggle | Boolean state for SVG transform | BeadsAndLavender |
| Mobile recomposition | CSS breakpoint at 900px + separate JSX | App (Oddments) |

---

### B4. Integration Conflicts

| # | Conflict | Severity | Resolution |
|---|----------|----------|------------|
| 1 | **Both export `default App`** — Two default exports with the same name. | Breaking | The new application's App.tsx becomes the router. Editorial sections become scene/page components. Oddments becomes OddmentsApp imported as a route target. |
| 2 | **Duplicate CSS custom properties** — Both define `--ivory`, `--paper`, `--ink`, `--graphite`, `--lav`. Values are compatible. Oddments adds `--obsidian`, `--velvet`, `--gold`, `--hairline-dark`, `--hairline-light`. | Low | Shared properties go in global.css. Oddments-only properties are scoped under `.oddments-root`. |
| 3 | **Conflicting global CSS strings** — Both inject `<style>` blocks with global selectors (body, *, html). | Medium | Extract into proper CSS files. Shared base in global.css. Editorial styles in editorial.css. Oddments styles scoped under `.oddments-root` in oddments.css. |
| 4 | **Two grain overlays** — `.ed-paper-grain` at z-60 (editorial) and `.film-grain` at z-90 (Oddments). | Medium | Only one renders at a time. Editorial grain mounts outside /oddments. Oddments grain mounts inside /oddments. The root App controls which is active based on route. |
| 5 | **Google Fonts imported twice** — Both CSS strings contain `@import url(...)` for the same fonts. | Low | Single `@import` in global.css or `<link>` in index.html. Remove from both component CSS strings. |
| 6 | **Duplicate game implementations** — DailyOddityCard (editorial) vs DailyWordRoom (Oddments). MissingPiecePuzzle vs MissingPieceModal. | None | These are **intentionally different** implementations. The editorial versions are simpler card-based versions; the Oddments versions are full-room experiences. Both are preserved. |
| 7 | **Shared Tailwind utility classes** — Both use Tailwind extensively. | None | Single Tailwind config in the application. Utility classes are inherently non-conflicting. |
| 8 | **Shared font utility class names** — `.font-display`, `.font-sans-ed`, `.font-mono-ed` defined in both CSS strings with compatible definitions. | Low | Define once in global.css. Remove from both component CSS strings. |

---

### B5. Oddments Integration Strategy

The Oddments standalone TSX will be integrated as a **fully isolated module** at `src/oddments/`:

1. **Decompose the monolith** — Split the 3,130-line file into ~25 focused files (data, objects, components, rooms, root), preserving every line of rendering logic, every SVG path, every interaction, and every CSS class.

2. **Scope styles** — Extract the STYLES string into `oddments.css`. Prefix all custom selectors with `.oddments-root` scope. Oddments-only custom properties (--obsidian, --velvet, --gold, etc.) are defined on `.oddments-root`, not `:root`.

3. **Replace the editorial's OddmentsPage** — The simplified OddmentsPage in the editorial TSX (lines 3822–3947, containing DailyOddityCard, OpenWhenCurious, MissingPiecePuzzle, CameraRollPolaroids, LittleSomethingTicket) is **not used**. The `/oddments` route loads the real Oddments module instead.

4. **Single integration point** — OddmentsApp receives one prop: `onNavigateHome: () => void`. Its "← Portfolio" button calls this callback. Everything else is internal.

5. **Layout isolation** — When the route is `/oddments`, the App shell hides the Masthead, ScrollRail, CursorBloom, and editorial Grain. Oddments renders its own nav bar and film grain.

6. **No data sharing** — Oddments owns all its data (records, cinema, photos, notes, margins, slips, desk positions). The main portfolio's PROJECTS_DATA is not referenced by Oddments.

7. **Verification** — After integration, every room must be navigable, every desk object draggable, the turntable must spin, the word puzzle must accept keyboard input, and mobile layout must recompose at 900px. No visual or behavioural change is acceptable.

---

## C. Architecture Proposal

### C1. Folder Structure

```
rishika-portfolio/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── public/
│   ├── resume.pdf                    # [PLACEHOLDER]
│   └── og-image.png                  # [PLACEHOLDER]
│
├── src/
│   ├── main.tsx                      # React root
│   ├── App.tsx                       # Router + layout shell
│   │
│   ├── styles/
│   │   ├── global.css                # Reset, shared custom properties, fonts, Tailwind
│   │   ├── editorial.css             # .ed-btn, .ed-paper-grain, editorial-only classes
│   │   └── oddments.css              # Scoped under .oddments-root
│   │
│   ├── tokens/
│   │   ├── colors.ts                 # Palette constants
│   │   ├── typography.ts             # Font family names, scale definitions
│   │   └── motion.ts                 # Five cubic-bezier tokens + durations
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Masthead.tsx          # Fixed nav strip with page counter
│   │   │   ├── ScrollRail.tsx        # Side bead + tick marks
│   │   │   ├── CursorBloom.tsx       # Custom cursor with flower + label
│   │   │   ├── Grain.tsx             # Paper grain overlay
│   │   │   └── Wipe.tsx              # Hard-edge colour transition
│   │   │
│   │   ├── botanicals/
│   │   │   ├── Bloom.tsx
│   │   │   ├── Daisy.tsx
│   │   │   ├── Sprig.tsx
│   │   │   ├── Leaf.tsx
│   │   │   ├── Spark.tsx
│   │   │   ├── WashiTape.tsx
│   │   │   ├── HandArrow.tsx
│   │   │   └── Flora.tsx             # Seeded flower with growth + sway
│   │   │
│   │   ├── editorial/
│   │   │   ├── PlateHeader.tsx
│   │   │   ├── Reveal.tsx
│   │   │   ├── LayeredName.tsx       # RISHIKA/POPLI with parallax layers
│   │   │   ├── PortraitCutout.tsx    # Portrait with occlusion mask
│   │   │   ├── HybridFloralO.tsx
│   │   │   ├── WeightField.tsx       # Pointer-reactive typography
│   │   │   ├── Loupe.tsx             # Circular clip reveal
│   │   │   ├── Annotation.tsx        # Stroke-draw on scroll
│   │   │   └── HourClock.tsx         # Sticky morphing numeral
│   │   │
│   │   └── ui/
│   │       ├── Button.tsx
│   │       └── Modal.tsx
│   │
│   ├── scenes/
│   │   ├── CoverScene.tsx            # Scene 01 — layered name, portrait, botanicals
│   │   ├── LetterScene.tsx           # Scene 02 — editor's letter, live sentence
│   │   ├── IndexScene.tsx            # Scene 03 — project drawer with specimens
│   │   ├── WorkbenchScene.tsx        # Scene 05 — dark technical scene (NEW)
│   │   ├── BeyondScene.tsx           # Scene 07 — day by the hour
│   │   └── ColophonScene.tsx         # Scene 08 — contact + colophon
│   │
│   ├── pages/
│   │   ├── HomePage.tsx              # Assembles all scenes in scroll order
│   │   ├── ProjectsArchivePage.tsx   # Filterable project grid
│   │   ├── CaseStudyPage.tsx         # Scene 04 template with loupe
│   │   └── ResumePage.tsx
│   │
│   ├── oddments/                     # ═══ ISOLATED MODULE ═══
│   │   ├── OddmentsApp.tsx           # Root (receives onNavigateHome prop)
│   │   ├── data/
│   │   │   ├── records.ts
│   │   │   ├── cinema.ts
│   │   │   ├── photos.ts
│   │   │   ├── notes.ts
│   │   │   ├── margins.ts
│   │   │   ├── slips.ts
│   │   │   ├── words.ts
│   │   │   └── desk-positions.ts
│   │   ├── objects/                  # 12 SVG art objects (preserved exactly)
│   │   │   ├── BeadsAndLavender.tsx
│   │   │   ├── MustardPaperNote.tsx
│   │   │   ├── VellumEnvelope.tsx
│   │   │   ├── MarginsNotebook.tsx
│   │   │   ├── PressedFlower.tsx
│   │   │   ├── RetroCamera.tsx
│   │   │   ├── VinylAndSleeve.tsx
│   │   │   ├── CeramicDish.tsx
│   │   │   ├── Travelcard.tsx
│   │   │   ├── CinemaStub.tsx
│   │   │   ├── Cherries.tsx
│   │   │   └── Crossword.tsx
│   │   ├── components/
│   │   │   ├── DraggableDeskObject.tsx
│   │   │   ├── IsometricTurntable.tsx
│   │   │   ├── SleeveArt.tsx
│   │   │   └── BotanicalPlateSVG.tsx
│   │   └── rooms/
│   │       ├── RecordsRoom.tsx
│   │       ├── CinemaRoom.tsx
│   │       ├── CameraRollRoom.tsx
│   │       ├── DailyWordRoom.tsx
│   │       ├── NotesRoom.tsx
│   │       ├── MarginsRoom.tsx
│   │       ├── MissingPieceModal.tsx
│   │       └── ArchivalSlipModal.tsx
│   │
│   ├── data/
│   │   ├── projects.ts              # PROJECTS_DATA
│   │   ├── about.ts                 # ABOUT_FACETS
│   │   ├── beyond.ts                # BEYOND_CHAPTERS
│   │   └── site-meta.ts             # SITE_META, PORTRAIT_CONFIG
│   │
│   ├── hooks/
│   │   ├── useScrollProgress.ts     # GSAP ScrollTrigger wrapper
│   │   ├── usePointerParallax.ts    # Shared pointer position tracking
│   │   ├── useReducedMotion.ts      # prefers-reduced-motion
│   │   └── useLenis.ts              # Lenis smooth scroll instance
│   │
│   └── utils/
│       └── motion.ts                # Bezier token helpers
```

### C2. Routing Approach

**React Router v6** with hash-based routing (no server configuration needed for static hosting):

| Route | Component | Notes |
|-------|-----------|-------|
| `/#/` | HomePage | All 8 scenes in scroll order |
| `/#/projects` | ProjectsArchivePage | Filterable grid |
| `/#/projects/:slug` | CaseStudyPage | 8-part editorial case study |
| `/#/oddments` | OddmentsApp | Isolated module, owns its own internal routing |
| `/#/resume` | ResumePage | (optional dedicated page) |

Oddments uses **internal state-based view switching** (home/records/cinema/camera/daily/notes/margins) — these are room transitions, not page navigations, and do not need URL routes. This matches the existing Oddments implementation.

Section-based anchor scrolling (`scrollToSection('about')`, `scrollToSection('projects')`, etc.) works within the HomePage for navigation items that point to sections rather than separate routes.

### C3. Component Architecture

**Three tiers:**

```
┌─────────────────────────────────────────────┐
│  App Shell                                   │
│  ┌────────┐ ┌──────────┐ ┌────────┐ ┌─────┐│
│  │Masthead│ │ScrollRail│ │Cursor  │ │Grain││
│  └────────┘ └──────────┘ └────────┘ └─────┘│
│  (hidden on /oddments)                       │
├─────────────────────────────────────────────┤
│  Route Content                               │
│  ┌─────────────────────────────────────────┐│
│  │ HomePage                                 ││
│  │  ├── CoverScene (LayeredName, Portrait,  ││
│  │  │   Flora, Annotation, WeightField)     ││
│  │  ├── LetterScene (LiveSentence, Facets)  ││
│  │  ├── IndexScene (Drawer, Specimens)      ││
│  │  ├── WorkbenchScene (SystemDiagram)      ││
│  │  ├── BeyondScene (HourClock, Hours)      ││
│  │  └── ColophonScene (Contact, Bouquet)    ││
│  └─────────────────────────────────────────┘│
│  ┌─────────────────────────────────────────┐│
│  │ OddmentsApp (isolated)                  ││
│  │  ├── Own nav bar + film grain            ││
│  │  ├── Desk (12 draggable objects)         ││
│  │  └── 7 rooms + 2 modals                 ││
│  └─────────────────────────────────────────┘│
└─────────────────────────────────────────────┘
```

**Shared components** (botanicals, Reveal, PlateHeader) live in `src/components/` and are used by all editorial scenes. Oddments does not import any editorial component — it is self-contained.

**Scene components** each receive scroll progress (0–1) from GSAP ScrollTrigger and drive their internal animations from that value. HomePage pins each scene for the scroll distance specified in the design proposal's scroll score.

### C4. Global Style Isolation from Oddments

**Three CSS files, one Tailwind config:**

```
global.css
├── @tailwind base / components / utilities
├── CSS reset
├── :root { --paper, --ivory, --ink, --graphite, --lav, --blush, --butter, --stem, --line, washes }
├── @font-face / @import Google Fonts (loaded once)
├── .font-display, .font-sans-ed, .font-mono-ed
├── prefers-reduced-motion defaults
└── Wide gamut @supports block

editorial.css
├── .ed-btn, .ed-btn-ink
├── .ed-paper-grain (z-index: 60)
├── Scene-specific editorial classes
└── Loaded on all routes except /oddments

oddments.css
├── .oddments-root { --obsidian, --velvet, --gold, --hairline-dark, --hairline-light }
├── .oddments-root .archive-desk-bg
├── .oddments-root .records-room-bg
├── .oddments-root .film-grain (z-index: 90)
├── .oddments-root .desk-object
├── .oddments-root .platter-spinning
├── .oddments-root .crate-sleeve
├── .oddments-root .hairline-btn-dark, .hairline-btn-light
└── Loaded only on /oddments (or always loaded but scoped — no leakage either way)
```

**Key isolation mechanism**: The OddmentsApp renders inside `<div className="oddments-root min-h-screen">`. All Oddments CSS selectors are descendants of `.oddments-root`. This means:
- Oddments' dark backgrounds don't affect the editorial pages
- Oddments' custom properties don't override the editorial's
- Oddments' grain overlay only appears inside Oddments
- Tailwind utilities work everywhere (they're global and non-conflicting)

### C5. How Future Content Will Be Added

#### Adding a new project

1. Open `src/data/projects.ts`
2. Add a new entry to `PROJECTS_DATA` following the existing schema
3. Set `isStarter: false`
4. Fill in all case study fields
5. Add screenshots to `public/projects/[slug]/`
6. The project automatically appears in the archive and gets its own case study route

#### Adding personal assets

| Asset | Where to place it | Where to reference it |
|-------|-------------------|----------------------|
| Portrait photos (A–D) | `public/portraits/` | `src/data/site-meta.ts` → PORTRAIT_CONFIG |
| Project screenshots | `public/projects/[slug]/` | Inline in PROJECTS_DATA entries |
| Beyond photos | `public/beyond/` | `src/data/beyond.ts` → BEYOND_CHAPTERS |
| Resume PDF | `public/resume.pdf` | Automatically linked by ResumeSection |
| Social links | — | `src/data/site-meta.ts` → SITE_META |
| Contact email | — | `src/data/site-meta.ts` → SITE_META |

#### Adding Oddments content

| Content | Where to edit |
|---------|--------------|
| New records/songs | `src/oddments/data/records.ts` |
| New films | `src/oddments/data/cinema.ts` |
| Real photographs | `src/oddments/data/photos.ts` → imageUrl fields |
| New notes/letters | `src/oddments/data/notes.ts` |
| Margins writing | `src/oddments/data/margins.ts` (currently empty — add entries) |
| New archival slips | `src/oddments/data/slips.ts` |

#### Finding all placeholders

Every placeholder in the codebase uses the pattern `[ADD ...]` or `[PLACEHOLDER]` or `[REPLACE ...]`. A single search finds them all:

```bash
grep -rn '\[ADD\|PLACEHOLDER\|REPLACE' src/
```

---

## D. Recommended Technology Stack

| Layer | Choice | Reason |
|-------|--------|--------|
| Build tool | **Vite** | Fast HMR, native TypeScript, optimised production builds |
| Language | **TypeScript** | Type safety for data structures and component props |
| Framework | **React 18** | Matches existing TSX implementations |
| Routing | **React Router v6** (hash mode) | Static hosting compatible, matches existing hash routing |
| Scroll animation | **GSAP + ScrollTrigger** | Industry standard for scroll-driven animation, specified in design proposal |
| Smooth scroll | **Lenis** | Lightweight, pairs with GSAP, specified in design proposal |
| Styling | **Tailwind CSS v3 + CSS files** | Matches existing utility-class usage + extracted component CSS |
| Icons | **Lucide React** | Already used in both TSX files |
| Image format | **AVIF with WebP fallback** | Specified in design proposal, best compression |
| Hosting | **Static** (Vercel, Netlify, or similar) | No backend needed |

---

## E. Build Plan (Post-Approval)

Following the design proposal's four-pass structure:

| Pass | Delivers | Scenes |
|------|----------|--------|
| **1 · Cover** | Vite scaffold, design system, global styles, Cover scene with layered name, portrait placeholder, botanicals, load sequence, Masthead | Scene 01 |
| **2 · Spine** | Editor's Letter, Index, scroll score with GSAP/Lenis, 7 transitions, mobile cover, ScrollRail, page counter | Scenes 02–03 |
| **3 · Depth** | Case study template with loupe, Workbench (dark scene), Projects Archive, Resume | Scenes 04–05 |
| **4 · Life** | Oddments integration (full 3,130-line module), Beyond, Colophon, CursorBloom, polish, performance, accessibility | Scenes 06–08 |

---

**This document is the complete Phase 1 deliverable. No files have been created or modified. No application has been scaffolded. Awaiting your review and approval before proceeding to implementation.**
