# Implementation Plan — Art Direction Upgrade

**Objective:** Elevate the existing portfolio design to a higher professional standard while preserving its identity. This is an execution upgrade, not a redesign.

---

## What stays (the design identity)

- Oversized RISHIKA / POPLI typography at display scale
- The layered composition: RISHIKA behind portrait, POPLI overlapping in front
- Bodoni Moda extrabold + italic contrast between first name and surname
- Bodoni Moda / Schibsted Grotesk / DM Mono typeface system
- Full colour palette (ivory, ink, lavender, blush, butter, stem)
- Editorial magazine DNA — cover lines, editorial structure
- The asymmetric, overlapping layout logic
- All below-fold sections, Oddments, navigation structure
- Theme system, motion tokens, Reveal, Lenis, GSAP, grain overlay

## What gets removed

1. All SVG botanical components (Bloom, Daisy, Sprig, Leaf, Spark)
2. HandArrow annotation component
3. HybridFloralO spinning wordmark (POPLI becomes plain P-O-P-L-I)
4. The annotation text ("the type passes behind her hair")
5. Butter-yellow circular sticker badge
6. "HOVER OR TAP THE BLOOM IN POPLI" instruction text
7. Top editorial strip content: "Vol. 01 · Issue 01", "Design · Code · Curiosity", "November 2026"
8. "INSIDE ISSUE 01" label above cover lines
9. "NOTE FROM THE COVER" label
10. "INDEX →" button in the top strip
11. Mobile: Daisy at bottom-left, Bloom at top-right

## Specific upgrades

### 1. Portrait — from awkward centre to deliberate focal point

**Current problem:** Portrait sits at `left: 54%` with `width: clamp(300px, 31vw, 430px)`, centred between the name. It floats without clear spatial relationship — neither grounded nor dramatically cropped.

**Upgrade:**
- Increase portrait scale: `width: clamp(360px, 38vw, 520px)` — give it commanding presence
- Shift position to create intentional asymmetry: `left: 50%`, `transform: translateX(-42%)`
- Apply `object-fit: cover` with a considered crop ratio rather than showing the full silhouette
- Add a subtle photographic treatment: `filter: contrast(1.03) saturate(0.92)` for a printed-magazine feel
- Ground it with a DM Mono caption below: `PORTRAIT · 2025`
- Ensure face remains fully visible — crop below chest, never above chin

### 2. Typography — tighter, more confident composition

**Current state:** Good scale but the spacing between RISHIKA and POPLI is loosely controlled by the portrait height + a margin-top calculation (`clamp(190px, 21vw, 275px)`).

**Upgrade:**
- Fine-tune letter-spacing on RISHIKA: `-0.035em` (tighter than current `-0.03em`)
- Increase POPLI weight contrast: keep italic but try `font-weight: 500` or `600` for more substance against RISHIKA's extrabold (currently 400 italic feels light)
- Replace the HybridFloralO with a plain italic O — the letterform itself is beautiful at this scale
- Tighten the vertical gap between RISHIKA and POPLI — the composition should feel like one typographic unit, not two floating names
- Add a deliberate left-alignment offset to POPLI (currently right-aligned, which creates unanchored visual pull)

### 3. Grid and spacing — from loose to architectural

**Current state:** Cover uses absolute positioning for most elements. Everything is placed by pixel offsets, making relationships feel incidental rather than designed.

**Upgrade:**
- Replace the loose absolute-positioning approach with a structured CSS Grid overlay
- Establish clear horizontal grid: 12-column grid within `max-w-[1320px]`
- Position statement moves into a defined grid cell rather than floating as a margin note
- Cover links get a clear visual block with a hairline top-border, positioned by grid rather than `absolute left-0 bottom-[130px]`
- Generous, deliberate whitespace — increase min-height to `lg:min-h-[85vh]` so the composition breathes

### 4. Colour and negative space — from busy to confident

**Current state:** The botanicals, sticker and annotations fill every empty area. Removing them reveals the actual composition, which needs confidence in its negative space.

**Upgrade:**
- Let the negative space around the portrait and typography BE the design
- Replace the accent bar gradient with a single fine hairline rule (1px) — more editorial
- Use colour sparingly: a lavender accent on the cover links' hover state, a subtle blush tone on the position statement text
- The position statement text becomes the primary supporting element (currently lost amid annotations)
- Remove the "scroll down" sticker — replace with a minimal `↓` arrow at the footer edge

### 5. Cover entrance animation — cleaner, faster

**Current state:** 2.4s timeline with individual flora, sticker, annotation, and margin note animations. 

**Upgrade (same GSAP structure, cleaner sequence):**
- 0.0s: RISHIKA letters rise (keep the staggered letter reveal — it's good)
- 0.6s: Portrait settles (scale 1.03→1, opacity 0→1)
- 1.0s: POPLI slides from right (keep — it's effective)
- 1.2s: Position statement + cover links fade in
- 1.4s: Done. Total ~1.4s, no flora/sticker/annotation phases
- Reduced motion: everything appears instantly

### 6. Mobile cover — same identity, better proportions

**Current state:** RISH/IKA split across two lines, portrait centred, POPLI below.

**Upgrade:**
- Keep the stacked RISH/IKA approach (it works for narrow viewports)
- Increase portrait width: `w-[78%] max-w-[300px]` (currently 68%/260px — give it more presence)
- Tighten vertical overlap between name → portrait → POPLI
- Remove all mobile botanicals (Bloom, Daisy)
- Position statement gets full width with better spacing
- Cover links: Bodoni italic at 20px (currently `text-xl` ≈ 20px, good)

### 7. Masthead wordmark

**Current state:** `RISHIKA P🌸PLI` with bloom embedded in the O.

**Upgrade:**
- Plain text: `RISHIKA POPLI` in Bodoni Moda 700 — clean, no gimmick
- Already partially done in Phase 2 (but HybridFloralO still imported in CoverScene)

---

## Implementation order

1. Remove all botanical imports and elements from CoverScene.tsx
2. Remove HybridFloralO from POPLI — replace with plain O
3. Remove editorial strip content (Vol./tagline/date), annotation, sticker, margin note
4. Upgrade portrait: larger scale, better positioning, `object-fit: cover`, caption
5. Tighten typography: letter-spacing, weight adjustments, vertical gap
6. Restructure layout from absolute positioning to CSS Grid where possible
7. Add position statement in a defined grid cell
8. Upgrade cover entrance animation (shorter, cleaner timeline)
9. Apply same cleanup to mobile cover
10. Verify dark mode, reduced motion, and responsive behaviour

**No changes to:** Oddments, below-fold section structure, theme system, navigation items, or any other pages.

---

Awaiting your approval before modifying any source code.
