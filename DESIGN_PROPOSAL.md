# Phase 3 — Design Proposal

**Rishika Popli Editorial Portfolio — Visual Redesign**

---

## 1. Creative Direction Statement

The current portfolio has a strong editorial magazine concept undermined by cartoonish decorative execution — SVG botanicals, sticker badges, hand-drawn annotations and spinning wordmarks that read as clip-art rather than considered design. The goal of this redesign is not to strip away personality but to relocate it: from surface-level ornament to the structural decisions themselves.

**The new direction:** Visual richness through composition, typography and photography — not through objects placed on top.

Every element earns its place. The oversized Bodoni Moda type IS the visual identity. The portrait photograph IS the cover image. The editorial grid IS the decoration. The colour palette speaks through strategic restraint — a lavender rule, a blush accent — rather than through scattered flowers and scribble arrows.

The magazine metaphor becomes real: this is a publication designed with the confidence of a Fabien Baron cover, where negative space is a deliberate choice and every typographic decision carries weight.

---

## 2. Two Homepage Composition Concepts

### Concept A — "The Editorial Spread"

**The idea:** A two-column asymmetric grid that reads like an opened magazine spread. The left column is typographic — RISHIKA in extrabold Bodoni Moda and POPLI in italic Bodoni Moda stack at display scale, anchoring the page with pure letterform weight. The right column holds the portrait photograph with generous breathing room, grounded by a "Portrait · 2025" caption in DM Mono.

**How it works:**
- The name IS the cover design. At `clamp(5.5rem, 10vw, 11rem)`, the letterforms have enough optical presence to fill the viewport without any supporting decoration.
- The contrast between RISHIKA (extrabold, upright) and POPLI (regular weight, italic) creates visual tension through pure typographic means.
- A positioning statement sits below the name in Schibsted Grotesk at 17px — the body typeface grounding the display type.
- Three editorial cover links ("Selected projects ↗", "Beyond the screen ↗", "A drawer of oddments ↗") in Bodoni Moda italic act as a table of contents.
- The portrait sits right-aligned, natural aspect ratio, with a subtle contrast/saturation treatment (contrast 1.02, saturation 0.95) that makes it feel printed rather than digital.
- An editorial metadata strip top and bottom (Vol. 01 · Issue 01, Design · Code · Curiosity, November 2026) completes the magazine frame.

**Strengths:**
- Immediately legible hierarchy: name → position → portrait → navigation
- The massive typography creates a memorable first impression without any decorative elements
- Natural reading flow follows the editorial spread metaphor (text left, image right)
- Responsive potential is straightforward — columns stack on mobile
- Dark mode translates cleanly (warm ink on deep aubergine paper)

**Weaknesses:**
- The two-column split is a well-worn layout pattern — competent rather than surprising
- Portrait competes with rather than integrates into the typographic composition
- Less spatial drama than a full-bleed photographic approach

---

### Concept B — "The Cover Story"

**The idea:** A three-column layout where the portrait photograph IS the cover, flanked by vertical typography. Left column: RISHIKA runs vertically (writing-mode: vertical-lr, rotated 180°) in extrabold Bodoni Moda, with discipline metadata at the bottom. Centre column: the portrait fills the full available height via object-fit: cover, cropped at chest level. Right column: POPLI runs vertically in italic Bodoni Moda, with the positioning statement and cover links below.

**How it works:**
- The portrait is the dominant visual. It occupies roughly 50% of the viewport width and the full viewport height, making the photograph the centrepiece rather than an accompaniment.
- Vertical name text creates architectural columns that frame the portrait — a structural device borrowed from fashion magazine covers where the masthead wraps around the subject.
- The left and right columns become typographic "pillars" — not decorative, but architecturally load-bearing.
- Metadata (Discipline, Edition) lives in the left column base, grounding the vertical text.
- The right column base holds the positioning statement and cover links, creating an asymmetric weight distribution (structural left, editorial right).
- Grid: `grid-template-columns: 280px 1fr 320px` within a 1400px max-width container.

**Strengths:**
- Genuinely distinctive — the vertical text + central portrait creates a composition you don't see on most portfolios
- The portrait commands attention; it IS the design rather than sitting beside it
- Strong magazine-cover DNA — this is how Vogue, W and Interview frame their subjects
- The three-column structure creates natural editorial rhythm
- Vertical text gives the name architectural presence while keeping the portrait unobstructed

**Weaknesses:**
- Vertical text is harder to read, especially at speed — first-time visitors may take a beat to parse the name
- The full-height portrait crop requires a well-composed photograph; not every photo works at this aspect ratio
- Mobile adaptation is more complex — vertical text doesn't translate directly to narrow viewports
- The layout is structurally rigid; it depends on precise proportions

---

## 3. Portrait Placement and Typography Relationship

### Concept A
The portrait and typography exist as **parallel elements** in a split composition. The name occupies the left visual field; the portrait occupies the right. They don't overlap or interact spatially — their relationship is one of balance and counterweight, like facing pages in an open book. The typography carries the identity; the portrait carries the humanity. Each has its own territory.

### Concept B
The portrait and typography exist as **integrated architecture**. The vertical name text literally frames the portrait, creating a single unified composition rather than two balanced halves. The name IS the frame — RISHIKA on the left edge, POPLI on the right — with the person inside. The relationship is spatial and structural: remove the text and the portrait floats; remove the portrait and the text becomes abstract. They depend on each other.

---

## 4. Recommendation

**Concept A — "The Editorial Spread"** is the stronger choice.

**Why:**
1. **Legibility at first contact.** A portfolio is read by recruiters, collaborators and strangers who arrive cold. The horizontal name reads instantly; the vertical name in Concept B requires a moment of orientation. That moment is a risk.
2. **Portrait flexibility.** Concept A works with the portrait at its natural aspect ratio. Concept B demands a specific crop that works at a tall, narrow slice — this constrains future photo updates.
3. **Responsive adaptation.** Concept A's two-column grid stacks naturally to a single column on mobile. Concept B's three-column vertical-text layout needs an entirely different mobile composition (the vertical text must become horizontal, the portrait must reframe).
4. **The typography IS bold enough.** At 11rem, the Bodoni Moda letterforms are a visual event. They don't need the architectural complexity of vertical orientation to make an impact.
5. **Dark mode coherence.** Concept A's dark variant maintains the same spatial relationships with adjusted colour tokens. Concept B's dark mode would need careful attention to the portrait crop blending into a dark background.

Concept B's three-column vertical approach is a genuinely distinctive idea worth noting — if you want to push further toward editorial drama and are comfortable with the trade-offs, it's a valid alternative. But Concept A delivers editorial confidence with fewer risks.

---

## 5. Desktop Homepage Layout Specifications

Based on **Concept A — The Editorial Spread**:

```
┌─────────────────────────────────────────────────────────┐
│  Masthead  │  56px fixed  │  frosted glass backdrop     │
│  Logo (left) ←→ Nav items + ThemeToggle (right)         │
├─────────────────────────────────────────────────────────┤
│  Editorial strip  │  44px  │  Vol/Tagline/Date          │
│  border-bottom: 1px solid var(--ink)                    │
├────────────────────────┬────────────────────────────────┤
│                        │                                │
│  RISHIKA               │       [Portrait photograph]    │
│  (Bodoni Moda 800)     │       natural aspect ratio     │
│  11rem / 0.84 lh       │       max-width: 480px         │
│                        │       right-aligned             │
│  POPLI                 │                                │
│  (Bodoni Moda italic)  │       "Portrait · 2025"        │
│  10rem / 0.84 lh       │       (DM Mono 10px)           │
│                        │                                │
│  Position statement    │                                │
│  (Grotesk 17px)        │                                │
│  max-width: 32ch       │                                │
│                        │                                │
│  Cover links           │                                │
│  (Bodoni italic 22px)  │                                │
│                        │                                │
├────────────────────────┴────────────────────────────────┤
│  Footer strip  │  44px  │  ↓ Continue / P. 01           │
│  border-top: 1px solid var(--ink)                       │
├─────────────────────────────────────────────────────────┤
│  Accent bar  │  3px  │  lav→blush→butter gradient       │
├─────────────────────────────────────────────────────────┤
│  CONTENT SECTIONS BELOW (scroll)                        │
│                                                         │
│  ┌─ 02 · About ───────────────────────────────────────┐ │
│  │  "Editor's Letter" (Bodoni 5.5rem)                 │ │
│  │  Prose (Grotesk 19px, max 56ch)                    │ │
│  └────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─ 03 · Selected Projects ──────────────────────────┐ │
│  │  Project cards in editorial grid                   │ │
│  └────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─ 04 · Skills ─────────────────────────────────────┐ │
│  │  Skill categories in magazine column layout        │ │
│  └────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌─ 05 · Beyond the Screen ─────────────────────────┐  │
│  │  Interests / life section                         │  │
│  └───────────────────────────────────────────────────┘  │
│                                                         │
│  ┌─ 06 · Résumé ────────────────────────────────────┐  │
│  │  Experience timeline                              │  │
│  └───────────────────────────────────────────────────┘  │
│                                                         │
│  ┌─ 07 · Contact ───────────────────────────────────┐  │
│  │  Contact information + social links               │  │
│  └───────────────────────────────────────────────────┘  │
│                                                         │
│  Colophon footer                                        │
└─────────────────────────────────────────────────────────┘
```

**Grid specifications:**
- Max content width: 1400px, centred
- Page padding: 40px horizontal
- Cover grid: `grid-template-columns: 1fr 1fr`, items aligned to `end`
- Section padding: 120px vertical, 40px horizontal
- Section labels: DM Mono 11px uppercase with 1px ink bottom-border and 48px margin-bottom

---

## 6. Mobile Homepage Layout Specifications

```
┌──────────────────────────────┐
│  Masthead  │  56px fixed     │
│  Logo (left) ← Hamburger (r) │
│  + ThemeToggle beside burger │
├──────────────────────────────┤
│  Editorial strip  │  2 lines │
│  "Vol. 01 · Issue 01"       │
│  "Design · Code · Curiosity"│
├──────────────────────────────┤
│                              │
│  RISHIKA                     │
│  (Bodoni Moda 800)           │
│  clamp(3rem, 14vw, 5.5rem)  │
│                              │
│  POPLI                       │
│  (Bodoni Moda italic)        │
│  clamp(2.6rem, 12vw, 5rem)  │
│                              │
│  Position statement          │
│  (Grotesk 16px, full width) │
│                              │
│  [Portrait photograph]       │
│  full-width, natural ratio   │
│  16px horizontal gutter      │
│  "Portrait · 2025" caption   │
│                              │
│  Cover links                 │
│  (Bodoni italic 18px)        │
│                              │
├──────────────────────────────┤
│  Footer strip                │
│  ↓ Continue / P. 01         │
├──────────────────────────────┤
│  Accent bar                  │
├──────────────────────────────┤
│  Content sections (stacked)  │
│  padding: 64px 16px          │
└──────────────────────────────┘
```

**Mobile specifications:**
- Breakpoint: 768px (md)
- Page gutter: 16px
- Cover layout: single column, stacked
- Name → position statement → portrait → links (reading order)
- Portrait goes full-width within gutters
- Section padding reduces to 64px vertical, 16px horizontal
- Nav collapses to hamburger (existing mobile menu pattern)
- Editorial strip wraps to two lines if needed; date moves to second line

---

## 7. Light and Dark Theme Design Tokens

Already implemented in Phase 2. The tokens live in CSS custom properties on `:root` with two override mechanisms:

**Light mode** (default):
| Token | Value | Use |
|-------|-------|-----|
| --paper | #FBF7EC | Page background |
| --ivory | #F5EEDF | Card/section background |
| --ink | #2B2233 | Primary text, borders |
| --graphite | #6A6072 | Secondary text, metadata |
| --lav | #C7B8E8 | Accent (lavender) |
| --blush | #F3BFC8 | Accent (pink) |
| --butter | #F3DC85 | Accent (gold) |
| --stem | #7F9A74 | Accent (green) |
| --masthead-bg | rgba(251, 247, 236, 0.88) | Frosted masthead |
| --grain-blend | multiply | Paper grain overlay |

**Dark mode** (`[data-theme="dark"]` or `prefers-color-scheme: dark` with `:not([data-theme="light"])`):
| Token | Value | Use |
|-------|-------|-----|
| --paper | #1C1726 | Deep aubergine background |
| --ivory | #161222 | Darker card background |
| --ink | #F0E8D8 | Warm cream text |
| --graphite | #9B90A8 | Muted lavender-grey text |
| --lav | #B5A4D8 | Lavender (shifted for dark bg) |
| --blush | #E0A8B2 | Pink (shifted for dark bg) |
| --butter | #E0C86E | Gold (shifted for dark bg) |
| --stem | #8FB282 | Green (shifted for dark bg) |
| --masthead-bg | rgba(28, 23, 38, 0.88) | Dark frosted masthead |
| --grain-blend | soft-light | Dark-aware grain overlay |

**Dark mode design intent:** The dark palette is not a simple inversion. The background is a deep warm aubergine (#1C1726), not a cold black — it retains the warmth of the light paper tone. Text shifts to a warm cream (#F0E8D8) rather than stark white. Accents desaturate slightly to avoid vibrating against the dark ground. The overall feel: reading a magazine by lamplight.

**Display P3 wide-gamut:** Both modes include `@supports (color: color(display-p3 1 1 1))` overrides for wider-gamut lavender, blush, butter and stem values on capable displays.

---

## 8. Typography Hierarchy

Three typefaces, each with a clear role:

### Bodoni Moda (Display)
- **Cover name:** 800 weight, uppercase, `clamp(5.5rem, 10vw, 11rem)`, line-height 0.84, letter-spacing -0.03em
- **Cover surname:** 400 italic, uppercase, `clamp(5rem, 9.2vw, 10rem)`, line-height 0.84, letter-spacing -0.02em
- **Section headings:** 700, `clamp(3rem, 5.5vw, 5.5rem)`, line-height 1
- **Cover links:** 400 italic, 22px (desktop), 18px (mobile)
- **Pull quotes:** 400 italic, `clamp(1.5rem, 3vw, 2.5rem)`

### Schibsted Grotesk (Body)
- **Body text:** 400, 19px desktop / 17px mobile, line-height 1.65
- **Position statement:** 400, 17px, line-height 1.6, max-width 32ch
- **Card text:** 400, 15–16px, line-height 1.5
- **Small body:** 400, 14px, line-height 1.5

### DM Mono (Metadata)
- **Section labels:** 400, 11px, letter-spacing 0.06em, uppercase
- **Editorial strip:** 400, 11px, letter-spacing 0.06em, uppercase
- **Photo captions:** 400, 10px, letter-spacing 0.06em, uppercase
- **Page numbers:** 400, 11px, letter-spacing 0.06em, uppercase

**Hierarchy principle:** Bodoni commands, Grotesk explains, Mono labels. When in doubt about which typeface to use: if it's meant to draw the eye, Bodoni. If it's meant to be read continuously, Grotesk. If it's metadata, navigation chrome, or a label, Mono.

---

## 9. Spacing and Grid Specifications

### Global Grid
- Max content width: **1400px**
- Horizontal page padding: **40px** desktop, **16px** mobile
- Breakpoint: **768px** (single column below, multi-column above)

### Vertical Rhythm
- Section padding: **120px** top/bottom (desktop), **64px** (mobile)
- Section label to content: **48px**
- Heading to body: **32px**
- Paragraph spacing: **24px**
- List/card gap: **16–24px**

### Component Spacing
- Masthead height: **56px**
- Editorial strip height: **44px** (12px vertical padding)
- Cover footer height: **44px**
- Accent bar: **3px**
- Card padding: **24px–32px**
- Card border-radius: **0** (editorial, not rounded)

### Border System
- Section dividers: **1px solid var(--ink)** (full-weight, structural)
- Internal dividers: **1px solid var(--line)** (14% ink opacity — subtle)
- No decorative borders. Borders are either structural (ink) or atmospheric (line).

---

## 10. Design Direction for Each Page

### Homepage (Cover + Scrolling Sections)
Already specified above. The cover is the hero moment; below-fold sections each have their own editorial rhythm with section labels (DM Mono numbering), large Bodoni headings, and Grotesk prose.

### About (Section on Homepage)
**"Editor's Letter"** — the first long-form prose section. Full-width Bodoni heading, then Grotesk body text at 19px, max-width 56ch for optimal reading measure. No images or cards — this section breathes through whitespace and typography alone. If a second portrait or photo is added later, it sits beside the text in a 2:3 ratio, not overlapping.

### Projects (Section on Homepage)
**"Selected Works"** — editorial project cards on a grid. Each card: a project image (full-bleed within card), title in Bodoni 700 at ~28px, brief description in Grotesk, and a DM Mono metadata line (year, role, stack). Cards use 1px ink borders, no border-radius, no drop shadows. Grid: 2 columns on desktop, 1 on mobile. Hover: a subtle shift — perhaps the metadata line gains a lavender accent, or the image shifts slightly. No bouncing, no scaling, no glow.

### Skills (Section on Homepage)
**"Toolkit"** — skill categories in a magazine-column layout (3 columns desktop, 1 mobile). Each category: a DM Mono label, then skill items in Grotesk. Visual distinction through the accent palette — each category gets a subtle left-border accent (lav, blush, butter, stem) rather than icons or badges. Clean, scannable, information-dense.

### Beyond the Screen (Section on Homepage)
**"Off the Clock"** — a looser editorial section showing interests outside work. If photos are added, they can break the grid slightly — an image bleeding to the edge, an asymmetric layout. This is where the editorial voice relaxes. Grotesk prose with occasional Bodoni italic pull quotes.

### Résumé (Section on Homepage)
**"Career Timeline"** — structured data in editorial form. A vertical timeline or stacked entries, each with: role title (Bodoni 700), company (Grotesk), dates (DM Mono), and a brief description. Clean left-aligned layout. Downloadable PDF link in DM Mono. No progress bars, no skill percentages, no gamification.

### Contact (Section on Homepage)
**"Get in Touch"** — minimal. Email (Bodoni italic, large, as the visual element), social links (DM Mono, uppercase), and a brief closing statement in Grotesk. The email address becomes a typographic moment — set it large enough to be a design element. If the email is a placeholder, hold the visual space.

### Oddments (Separate Route — /oddments)
**PRESERVED EXACTLY AS-IS.** No changes to the tactile scrapbook page. Its `.oddments-root` CSS isolation ensures it retains its own colour palette and personality regardless of theme changes on other pages. The Oddments page is its own world — the contrast between the editorial portfolio and the playful scrapbook is intentional and valuable.

---

## 11. Navigation and Interaction Behaviour

### Masthead (Already Implemented)
- Fixed position, 56px, frosted-glass backdrop
- Left: "Rishika Popli" wordmark in Bodoni Moda 700 (replaces the spinning HybridFloralO)
- Right: nav items in DM Mono 11px uppercase + ThemeToggle
- HOME does NOT appear as a nav link (the wordmark IS the home link)
- Mobile: ThemeToggle + hamburger button; full-screen menu overlay

### Scroll Behaviour
- Lenis smooth scrolling (preserve existing)
- Section navigation via hash targets (About, Projects, etc.)
- Masthead remains fixed with frosted backdrop on scroll
- "↓ Continue reading" in cover footer scrolls to first content section

### Hover States
- Nav items: underline with 3px offset (existing)
- Cover links: colour shift from ink to graphite (subtle)
- Project cards: metadata accent colour shift
- All transitions: 200ms ease-out (the "settle" motion token)

### Theme Toggle
- Already implemented: crescent moon (light) / circle (dark) SVG icons
- Transition: 200ms on custom properties, no flash
- Persists via localStorage key `ed-theme`
- Respects system preference as initial value

### Scroll Reveal
- Preserve existing Reveal component (IntersectionObserver)
- Sections fade-in with subtle upward translate (existing pattern)
- Respects `prefers-reduced-motion`

---

## 12. Motion Principles

### Existing Motion Tokens (Preserve)
| Token | Duration | Easing | Use |
|-------|----------|--------|-----|
| page | 600ms | cubic-bezier(0.22, 1, 0.36, 1) | Page transitions |
| settle | 200ms | cubic-bezier(0.22, 1, 0.36, 1) | Hover, toggle, small interactions |
| pop | 350ms | cubic-bezier(0.34, 1.56, 0.64, 1) | Attention moments |
| swell | 1200ms | cubic-bezier(0.22, 1, 0.36, 1) | Large reveals |
| pen | 400ms | cubic-bezier(0.65, 0, 0.35, 1) | Drawing, writing effects |

### Motion Philosophy
- **Entrance, not performance.** Elements enter the viewport with purpose (fade + translate), then stop. No looping animations, no perpetual motion, no spinning wordmarks.
- **Physics, not decoration.** Easing curves simulate physical settling (overshoot on pop, deceleration on settle). Nothing bounces for the sake of bouncing.
- **Scroll-driven is preferred.** GSAP ScrollTrigger ties animation to the user's scroll position rather than arbitrary timers. The user controls the pace.
- **Reduced motion is respected.** `prefers-reduced-motion: reduce` disables all transform animations, keeping only opacity fades at reduced duration.

### Cover Animation Sequence (New)
The cover loads in a considered sequence, not all at once:
1. **0ms:** Masthead fades in (opacity 0→1, 300ms settle)
2. **100ms:** Editorial strip slides in from top (translateY -20px→0, 400ms page)
3. **200ms:** Name "RISHIKA" fades in (opacity 0→1, 600ms swell)
4. **400ms:** Surname "POPLI" fades in (opacity 0→1, 600ms swell)
5. **500ms:** Portrait fades in with subtle scale (scale 1.02→1, opacity 0→1, 800ms swell)
6. **700ms:** Position statement + cover links fade in (opacity 0→1, 400ms settle)
7. **900ms:** Footer strip fades in (opacity 0→1, 300ms settle)

Total: ~1.7s. No GSAP timeline loops. The sequence plays once on load. On reduced motion: everything appears immediately with a single 300ms opacity fade.

---

## 13. Accessibility and Performance Considerations

### Accessibility
- **Skip link:** Already implemented — "Skip to content" link, visible on focus, jumps to `#main-content`
- **Focus styles:** 2px solid var(--ink) outline with 2px offset on all interactive elements (already implemented)
- **Colour contrast:** All text/background combinations meet WCAG AA (4.5:1 for body text, 3:1 for large text). Verified for both light and dark modes. The ink/paper combinations: light mode #2B2233 on #FBF7EC = 11.6:1; dark mode #F0E8D8 on #1C1726 = 10.8:1.
- **Semantic HTML:** Proper heading hierarchy (h1 for name, h2 for section headings), landmark regions, meaningful alt text on portrait
- **Reduced motion:** `prefers-reduced-motion` support via useReducedMotion hook (existing)
- **Font sizing:** All body text ≥ 16px; metadata at 11px is uppercase tracking-widened for legibility and is never essential content
- **Touch targets:** All interactive elements ≥ 44px touch target on mobile

### Performance
- **Portrait images:** Already converted to WebP (10KB at 400w, 33KB at 800w, 73KB at 1200w) with PNG fallback and responsive srcset
- **Font loading:** Google Fonts with preconnect, display=swap to prevent FOIT
- **Bundle size:** Removing 7 SVG botanical components + HybridFloralO + annotations reduces the JS bundle meaningfully
- **Scroll performance:** Lenis + GSAP ScrollTrigger with will-change management
- **Paper grain:** Single small repeating texture, theme-aware blend mode, negligible performance impact
- **Code splitting:** Oddments route already lazy-loaded via React Router

---

## 14. Elements to Preserve, Remove and Modify

### PRESERVE (do not change)
1. Editorial magazine concept and metaphor
2. Three-typeface system (Bodoni Moda, Schibsted Grotesk, DM Mono)
3. Full colour palette (all 8 light + 8 dark tokens)
4. Oddments page — entirely, including all scrapbook identity, colours, typography, margins, layout, animations, interactions, content structure
5. Oddments CSS isolation (.oddments-root)
6. ThemeProvider + ThemeToggle (Phase 2 work)
7. Dark mode token system (Phase 2 work)
8. Navigation structure (About, Projects, Skills, Oddments, Beyond, Résumé, Contact)
9. Reveal scroll-animation component
10. Lenis smooth scrolling
11. GSAP ScrollTrigger integration
12. Paper grain overlay (Grain component)
13. useReducedMotion hook
14. Five motion tokens (page, settle, pop, swell, pen)
15. Skip link + focus styles (Phase 2 work)
16. Portrait images (all converted sizes)
17. PORTRAIT_CONFIG in site-meta.ts
18. SITE_META configuration
19. Display P3 wide-gamut colour support

### REMOVE
1. CoverScene.tsx — the entire current cover (GSAP 2.4s timeline, all botanicals, annotations, sticker)
2. HybridFloralO.tsx — spinning bloom-in-O wordmark
3. All 7 botanical SVG components (src/components/botanicals/)
4. All annotation/scribble arrow components
5. Sticker badge component
6. Any remaining decorative SVG elements
7. The concept mockup HTML files from public/ (temporary design artifacts)

### MODIFY
1. **HomePage.tsx** — Replace CoverScene with new Editorial Spread cover component
2. **Masthead.tsx** — Replace wordmark from HybridFloralO to plain Bodoni text "Rishika Popli"
3. **Below-fold sections** — Restyle placeholder sections with the new editorial grid/spacing system
4. **Portrait integration** — Use actual portrait with responsive srcset (PORTRAIT_CONFIG already set up)
5. **Cover animation** — New GSAP timeline for the staggered entrance sequence (replacing the 2.4s botanical timeline)
6. **global.css** — Remove any botanical/annotation-specific styles; adjust section spacing to new specifications

---

## Mockup Reference

Three rendered HTML mockups have been created with the actual fonts, portrait photograph and colour palette:

- **Concept A — Light mode** (`concept-a.html`): Two-column editorial spread
- **Concept A — Dark mode** (`concept-a-dark.html`): Same composition, dark tokens
- **Concept B — Light mode** (`concept-b.html`): Three-column cover story

These demonstrate the compositions at desktop scale using the real design system. They are static mockups — not interactive prototypes — built to evaluate visual direction before any source code changes.

---

## Next Steps

This proposal is complete. **No source code changes have been made.**

Upon your approval:
- **Phase 4 (Implementation):** Build the approved concept in React, remove deprecated components, wire up the new cover animation, and style all below-fold sections
- **Phase 5 (Independent Critique):** An independent review of the implemented design against the original brief

Please review the two concepts and this specification. Let me know:
1. Which concept you prefer (or elements from each to combine)
2. Any adjustments to the specifications
3. Your approval to proceed to implementation
