# Rishika Popli — portfolio

A personal editorial portfolio, set like a magazine: one continuous page of chapters, a separate
"Oddments" room, and a case-study page for each project.

Built with **React 19**, **TypeScript**, **Vite 6**, **React Router 7** (hash routing), **GSAP +
ScrollTrigger**, **Framer Motion** and **Tailwind CSS** (used by the Oddments room; the rest of the
site has its own stylesheets in `src/styles`).

## Running it

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # type-checks, then builds into dist/
npm run preview    # serves the built site
```

The dev server listens on `127.0.0.1` (not `localhost`). `base` is `./`, so the built site can be
hosted from any folder.

## The page, in order

| Transition no. | Chapter | What it is |
|---|---|---|
| — | **Home** | The cover: name, pressed flowers and four polaroids. Each polaroid and the lavender flower turns over to show a note. |
| 01 | **Projects** | A mosaic of the work beside a showcase of the one in view. Each project opens a case study at `/projects/:slug`. |
| 02 | **About** | The person, not the developer: a scrapbook photograph and two short passages. |
| 03 | **Skills** | Four stationery folders. Opening one slides out a sheet with its tools, what each is for, and which projects use it. |
| 04 | **Beyond the Code** | Hackathons, communities and the Japan Summer Exchange, each opening full screen. |
| 05 | **Oddments** | A separate page (`/oddments`): a desk of small rooms (see below). |
| 06 | **Resume** | The résumé PDF drawn as a publication, with open and download buttons. |
| 07 | **Contact** | A letter, a directory of links and a note form, in three colour pages. |

Header links move between chapters with a full-screen chapter transition (`src/components/transition`);
Home simply scrolls up. Back and Forward play only the uncover half. Everything respects
`prefers-reduced-motion`, and the light and dark themes are switched with the header toggle.

## Where each part's content lives

Almost everything you would want to change is plain data, not markup.

| To change… | Edit |
|---|---|
| Cover copy, nav links, the four polaroids and their back notes | `src/data/magazine.ts` |
| Project list, stacks, case studies | `src/data/projects/` (one file per project) |
| About passages, photo caption and note, contact links | `src/data/about.ts` |
| Skills: the four folders, their tools and one-line notes | `src/data/skills.ts` |
| Beyond the Code: hackathons, communities, Japan write-up | `src/data/beyond.ts` |
| Résumé | drop a PDF in `src/assets/resume/` (see the README there); name and date in `src/data/resume.ts` |
| Contact address, social links, form endpoint | `src/data/contact.ts` |
| Footer text | `src/data/footer.ts` |
| Page-transition titles and numbers | `src/components/transition/chapters.ts` |

Images are in `public/images/` (`landing/` for the cover polaroids, `collage/` for pressed flowers,
`beyond/`, `certificates/`, `cinema/`, `projects/`). Anything under `public/` and `src/assets/` is
published with the site, so leave out anything private.

### Rules the content follows

- **Projects** follow the public repositories at `github.com/rishikapopli`. Nothing is added to a
  project that its repository does not support.
- **Skills** that show "Used in …" are worked out from the projects' stacks, so a skill can only
  claim a project that really lists it. Tools that no project names say "not in a project yet".
- Photographs and write-ups are only ones the owner has supplied. Where a write-up is not ready,
  the page says **coming soon** instead of inventing text.

## Oddments

`src/pages/oddments/` — a desk of objects that open into rooms:

- **AFTERHOURS**: a view-only music archive with a stationary turntable. Songs come from
  `spotify/music-library.txt` (one per line; a Spotify track link gives that song its own
  *Open in Spotify* link, otherwise it opens the playlist). Nothing plays on the site and there
  is no Spotify sign-in. The old player and sign-in files are still in the folder but unused.
- **Cinema Log**: six comfort watches with posters (`CINEMA_DATA` in `OddmentsPage.tsx`,
  images in `public/images/cinema/`). Posters belong to their rights holders; the page carries a
  disclaimer.
- **Camera Roll**: a contact sheet (`CONTACT_SHEET_DATA`, same file).
- **A Little Something**: the orange travelcard; it draws numbered slips (`SLIPS_DATA`).
- **Daily Word**, **Missing Piece**: small games in `games/`.

## Folder map

```
src/
  App.tsx                 routes, theme, page transition, curtain
  pages/                  HomePage (the continuous page), CaseStudyPage, oddments/
  components/
    magazine/             cover, header, polaroids, notes
    projects/ about/ skills/ beyond/ resume/ contact/ footer/   one folder per chapter
    transition/           the chapter transition
    casestudy/            case-study pages and the curtain between pages
  data/                   all copy and lists (see the table above)
  hooks/                  scroll, reveal and motion hooks
  styles/                 global tokens (styles/mag/) and one stylesheet per chapter
public/images/            photographs and artwork
```

## Notes for whoever edits next

- The Skills section keeps its own light and dark tokens at the top of `src/styles/skills.css`;
  the folders stay pastel in both themes.
- Opening a Skills folder never moves the page: the board has a fixed height and the folders drop
  into a low row. Keep it that way if you change sizes (`--stage-h`, `--low`, `--fh`).
- Contact (`styles/contact.css`) and Skills use full-bleed colour pages made with
  `box-shadow` spread and `clip-path`; keep `overflow-x: clip` on their sections.
- Design history lives in `DESIGN_PROPOSAL.md`, `IMPLEMENTATION_PLAN.md` and `PHASE_1_AUDIT.md`.
  They describe earlier directions and are kept for reference only.
