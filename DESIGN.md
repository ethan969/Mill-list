# Design System — Editorial Monochrome

Deconstructed from four reference sites (real-estate landing, architecture
portfolio bento grid, studio site with light/dark panel alternation, agency
site with pill nav + hero orb). Rules below describe **structure and
system**, not literal content — per the brief, art direction only.

## 0. Scope — confirmed

The current site has a 6-theme, admin-configurable accent-colour picker
(`src/lib/themes.ts`) that this brief's "strictly monochrome, no accent
colour" rule directly conflicts with — same conflict as the previous
visual pass, resolved then by keeping the picker and only retuning the
default theme. This time: **confirmed, this monochrome system replaces
the theme picker entirely.** One fixed look everywhere, including admin,
no per-project colour/font choice. `themes.ts`, `ThemeWrapper`, and the
six curated fonts/palettes are removed, not retuned.

## 1. Principle

Precision over decoration. Every value in this system is either `0`,
`1px`, a step in the type/space scale, or a step in the opacity ramp.
Nothing is ever "roughly" sized.

## 2. Colour

Two base surfaces, no accent, text and borders carried entirely by white
opacity (or black opacity, inverted, on the light surface).

| Token | Value | Use |
|---|---|---|
| `--surface-dark` | `#0A0A0A` | default background, project pages, admin |
| `--surface-light` | `#F2F0EC` | panel inversions (reference: Light Form's cream break, Planet Vision's floor-plan tile) |
| `--ink-on-dark` | `#F2F0EC` | text/icons on dark surface |
| `--ink-on-light` | `#0A0A0A` | text/icons on light surface |

Opacity ramp (applied to `--ink-on-dark` / `--ink-on-light` depending on
surface — same ramp, inverted base colour):

| Tier | Opacity | Use |
|---|---|---|
| Primary text | 92% | headlines, numerals, nav links |
| Secondary text | 60% | body copy, descriptions |
| Tertiary text | 40% | captions, metadata, disabled states |
| Hairline | 12% | every border, divider, table row rule |

No `--accent` token. No second hue anywhere, including focus rings,
links, or chart colours (the finance bar chart's "committed/sought"
segments lose their gold fill and become opacity steps of the same ink
colour instead — see §7).

**Exception**: image darkening gradients (§6) use the base surface
colour at increasing opacity, never a new hue — "no gradients except
image darkening" is the one place a gradient is allowed, and it's
monochrome too.

## 3. Typography

Two families only:

- **Display**: a condensed grotesk — Bebas Neue as the placeholder
  (already loaded in this codebase as the mono-noir theme's font, so
  zero new font-loading work). Headlines, hero titles, big numerals.
- **UI**: Inter. Everything else — body copy, nav, labels, buttons, table
  cells.

No serif anywhere. Fraunces and the five other curated per-theme display
fonts (Cormorant, Playfair, Space Grotesk, Libre Baskerville, DM Serif)
are dropped along with the theme picker (§0).

### Scale — intentionally bimodal, two tiers + one bridge

The brief says kill intermediate heading sizes. Concretely: no h2/h3/h4
ladder. Three sizes total, not five:

| Tier | Size | Tracking | Weight | Use |
|---|---|---|---|---|
| Display | `clamp(3.5rem, 15vw, 12rem)` | −0.01em | Bold (Bebas is single-weight) | hero titles only — one per page |
| Section | `clamp(1.75rem, 4vw, 3rem)` | −0.01em | Bold | the one bridge size: tab/page titles, panel headers, stat numerals |
| Label | `11px` | `0.12em`, uppercase | Medium (Inter) | eyebrows, nav links, stat captions, table headers |

Body copy is plain Inter, 15px/1.6, secondary-text opacity. There is no
separate "small body" or "large body" — one body size.

## 4. Grid & spacing

Base-8 scale: `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128` (px). Every
margin, padding and gap is one of these.

**Bento panel grid** (reference: Elyse): a 12-column grid, `8px` gutter.
Panels span `3`–`12` columns and `1`–`2` row-tracks; row height is
content-driven, not fixed. Panels never touch — the `8px` gutter is the
*background surface showing through*, not a border, so panels look like
tiles floating on the base colour.

**Stat-strip / full-bleed hero sections** are not on the bento grid —
they're single full-width panels (reference: Planet Vision's stat strip,
Ayren's hero). Internal content uses a `24px`/`32px` padding pair
(tight on mobile, generous on desktop).

## 5. Borders, radius, elevation

- **Hairline**: `1px solid` at the 12% opacity tier (§2). This is the
  *only* border weight in the system — no `2px` emphasis borders.
- **Radius**: `12px`–`16px`, applied once, to a panel's own outer
  boundary. A bento tile is a panel, so it gets this radius on itself.
  Nothing *inside* a panel is separately rounded — stat-strip dividers,
  table row rules, and nav pill *backgrounds* (not the pill nav bar
  itself) are either hairline-straight or fully pill-shaped (`9999px`),
  never a small corner radius.
- **No drop shadows, ever.** Depth comes from the surface-light/dark
  swap (§2) and image darkening (§6), not elevation.
- **No gradients** except the monochrome image-darkening overlay.

## 6. Imagery

Every project/film page leads with a full-bleed key-art hero.

1. **Darkening**: `linear-gradient(to top, var(--surface-dark) 0%, transparent 55%)`
   under the headline — darkest at the bottom where text sits, clear at
   the top (reference: Planet Vision, Light Form). This replaces the
   current uplift's blurred/vignette backdrop treatment entirely — no
   blur, this is sharp key art with a directional fade, not a
   soft-focus background.
2. **Optional cutout/depth layer**: when a project has a transparent
   PNG cutout of its key subject (actor, building silhouette — admin
   would need a new upload slot for this), it renders in a layer
   *above* the title text, which sits on a layer *between* the
   background photo and the cutout. Three layers, back to front:
   background key art (darkened) → title text → subject cutout. This
   is the one place in the system where something overlaps text on
   purpose. Falls back to text-in-front (current behaviour) when no
   cutout is uploaded — never required.

## 7. Data as a stat strip

Finance figures stop being bordered boxes (already true post the last
pass) and become a horizontal strip of thin-icon + label + numeral,
divided by hairlines (reference: Planet Vision's Completion/Plot
Size/House Area strip):

```
[ thin-stroke icon ]       [ thin-stroke icon ]       [ thin-stroke icon ]
BUDGET                     RAISE TO DATE               TAX CREDIT
$3,000,000                 33.3%                       —
```

- Icon: 16–20px, `1px` stroke weight, 60% opacity, sits *above* the
  label (not inline beside it).
- Label: Label-tier type (§3).
- Numeral: Section-tier type (§3), tabular-nums, Display family for the
  number itself (matches the reference's bold stat numerals — this is
  the one place Display-family text appears below hero size).
- Divider: a single vertical hairline between each stat, full strip
  height, no divider after the last item.
- The five canonical stats this brief names: Budget, Raise, Tax credit,
  Shoot date, Projected multiple — `FinanceStat.tsx` gains icon + a
  `kind` beyond the current money/percent set to cover date and
  multiple formatting.
- `CapitalStackChart`'s coloured segments (committed/negotiation/sought)
  lose their gold fill; they become three opacity steps of the ink
  colour (92/60/40%) on the hairline-bordered track, keeping the legend
  dots but recolouring them the same way.

## 8. Navigation

A single translucent pill-shaped bar (reference: Ayren, Planet Vision):

- `backdrop-filter: blur(12px)`, background `var(--surface-dark)` at
  ~60% opacity (dark pages) or the light equivalent.
- Links: Label-tier type, no underline, no pill background at rest;
  active/hover gets a `9999px`-radius pill background at the 12%
  hairline tier.
- Exactly one filled or outlined CTA, right-aligned, pill-shaped,
  hairline border, "Request access" — no second button, no gold fill
  (the agency reference's amber CTA is recoloured to outline-only per
  §2's no-accent rule).

## 9. Motion — carried over, re-skinned

The reduced-motion-respecting infrastructure from the last pass
(`motion`, `usePrefersReducedMotion`, curtain transitions, count-up
figures, stagger reveals) stays — none of that is theme-specific. What
changes is purely cosmetic: the curtain panel's fill colour becomes
flat `--surface-dark`/`--surface-light` (no theme-colour lookup needed
once the picker is gone), and the grain/vignette treatment is replaced
by the gradient darkening in §6.

## 10. Two intensities

**Project pages** — editorial/cinematic, everything above at full
expression: Display-tier hero type, bento grids, full-bleed darkened
key art, generous (`32px`+) spacing.

**Admin** — same tokens (colour, hairline, radius, fonts), Linear/
Mercury density instead of drama:

- No Display-tier type anywhere in admin. Largest admin text is
  Section-tier, used once per page (the page title) — everything else
  is Label or body.
- Tables, not bento panels: `1px` hairline row dividers, `36px`–`40px`
  row height, no card chrome per row.
- Spacing tightens to the scale's lower half (`8px`/`12px`/`16px`) —
  admin is for scanning fast, not dwelling.
- Same no-shadow, no-gradient, no-accent rules apply — precision over
  drama, not a different system.

## Verification plan (once DESIGN.md is approved)

Page-by-page, in this order: password gate → project hero/room →
finance stat strip → slate bento grid → admin project editor (density
check). After each page: Playwright screenshot, side-by-side against
its reference, list the 5 biggest gaps, fix, re-screenshot, repeat once
more — twice total per page before moving on, per the brief.
