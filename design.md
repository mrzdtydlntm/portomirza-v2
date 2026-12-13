# Design System — Mirza Aditya Deliantama (Editorial Rebrand)

Locked design system for the section-by-section portfolio rebrand. All sections share these tokens and structural rules.

## Direction

- **Genre:** `editorial`
- **Theme:** `Atelier` (warm archival paper, deep charcoal ink, vermilion accent)
- **Macrostructure:** `Split Studio` (diptych rhythm, asymmetric editorial grids, hairline rules)
- **Nav Archetype:** `N6 · Newspaper masthead` (issue metadata strip, upright serif wordmark, single `<nav>` with double hairline rule)
- **Hero Archetype:** `H2 · Split Diptych` (`ratio=7/5`, `right=portrait+caption`, `divider=vertical-hairline`)
- **Section Head Archetype:** `S1 · Left margin numbered` (`01 — ABOUT`, `02 — ROLES`, `03 — EXPERIENCE`, `04 — SKILLS`, `05 — SELECTED WORK`, `06 — CONTACT`)
- **Footer Archetype (planned):** `Ft1 · Mast-headed`

## Palette (OKLCH)

| Token | Value | Role |
| --- | --- | --- |
| `--color-paper` | `oklch(0.962 0.011 85)` (`#F6F3EC`) | Primary page canvas (warm paper, never pure `#FFFFFF`) |
| `--color-paper-2` | `oklch(0.932 0.014 82)` (`#ECE7DC`) | Secondary archival surface (portrait backdrop, subtle panels) |
| `--color-ink` | `oklch(0.185 0.008 75)` (`#181715`) | Primary ink (never pure `#000000`) |
| `--color-ink-muted` | `oklch(0.45 0.012 75)` (`#5E5A52`) | Secondary body / captions (≥ 4.5:1 on paper) |
| `--color-rule` | `oklch(0.84 0.014 82)` (`#D6CFC1`) | Hairline dividers (`1px`) |
| `--color-rule-strong` | `oklch(0.32 0.01 75)` (`#35322D`) | Emphasized borders & outlined buttons |
| `--color-accent` | `oklch(0.54 0.16 28)` (`#C2412D`) | Single vermilion accent (< 5% viewport area) |
| `--color-accent-hover` | `oklch(0.46 0.15 28)` (`#A33423`) | Accent hover state |
| `--color-accent-ink` | `oklch(0.985 0.006 85)` (`#FFFDF9`) | Text on accent fill |

## Typography (2 + 1)

- **Display (`--font-display`):** `Newsreader`, Georgia, serif — **upright roman only** (no italic headers).
- **Body (`--font-body`):** `DM Sans`, system-ui, sans-serif — readable 45–75 ch measure.
- **Mono (`--font-mono`):** `JetBrains Mono`, ui-monospace, monospace — section numbers, dates, stack tags, tabular metrics.

## Guardrails

- No italic headings (`font-style: normal` on all `h1–h6`).
- No pure black/white paper or ink, no glassmorphism, no purple-yellow gradients.
- No invented metrics — only verified numbers (`5+` years, `40+` projects, `25+` clients).
- Root `overflow-x: clip` on `html` and `body`; mobile touch targets ≥ 44×44 px; clean layout at 320 / 375 / 414 / 768 px.

