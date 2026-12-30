# Core Concepts & Architecture

`olo-style` is built around one unifying idea: **inputs flow into fixed CSS formulas, which produce role-based semantic tokens, which power small utility classes.**

---

## 1. Cascade Layers (`@layer`)

Normally in CSS, conflicts are resolved by selector specificity first and source order second. **Cascade layers** add a deterministic priority step *before* specificity.

`olo-style` declares six layers in order from lowest to highest priority:

```css
@layer olo.reset, olo.primitives, olo.system, olo.elements, olo.objects, olo.utilities;
```

```mermaid
flowchart LR
  R["1. olo.reset"] --> P["2. olo.primitives"]
  P --> S["3. olo.system"]
  S --> E["4. olo.elements"]
  E --> O["5. olo.objects"]
  O --> U["6. olo.utilities"]
  U --> A["Unlayered App CSS (Always Wins)"]
```

| Layer | Tier | What lives here | Visually changes the page? |
| :--- | :--- | :--- | :--- |
| `olo.reset` | Reset | Box-sizing, margin reset, `prefers-reduced-motion` | Neutralizes browser quirks |
| `olo.primitives` | **Base** | Raw values only (`--shade--*`, `--grid--*`, `--font--*`, `--glyph--*`) | No |
| `olo.system` | **Middle** | Formulas (`--_*`) and semantic tokens (`--color--*`, `--space--*`, `--text--*`, `--icon--*`) | No |
| `olo.elements` | Base HTML | Default styles for bare elements (`body`, `h1`–`h5`, `a`, `:focus-visible`, `hr`) | Yes |
| `olo.objects` | **Top** | Structural layout objects (`.l-canvas`, `.l-grid`, `.l-stack`, …) | Yes |
| `olo.utilities` | **Top** | Single-purpose and custom-prop-driven classes | Yes |

### Why this matters for you

- **Your app CSS is unlayered**, which means it automatically beats *every* layer in `olo-style` — no `!important`, no specificity battles.
- **Framework selectors use `:where()`**, keeping their specificity at `0`. Even within the same layer, a single class overrides them cleanly.

---

## 2. Three-Tier Token Naming

Every token follows one grammar:

```text
--{domain}--{prop}--{step}--{state}
```

- Segments are separated by **`--`**.
- Words inside a segment are joined by single **`-`** (e.g. `contrast-negative`, `body-strong`).
- **Primitive and semantic tiers use different domain names**, so you can tell a token's tier at a glance:

| Area | Primitive domain(s) | Semantic domain(s) |
| :--- | :--- | :--- |
| Color | `shade`, `ramp` | `color` |
| Layout & Space | `grid`, `motion` | `layout`, `space` |
| Typography | `font` | `text` |
| Iconography | `glyph` | `icon` |

- **Private mechanics** start with `--_` (e.g. `--_col-w`, `--_inner`). They are internal implementation details — never set them in app code.
- **Boundary enforcement:** Running `npm run lint:tokens` fails if any file outside `src/primitives/` or `src/system/` references a primitive token. Components and utilities must always speak in semantic tokens.

---

## 3. Inputs → Mechanics → Presets

All four areas follow the same reactive CSS pattern:

### Layout: Global Column Math

Breakpoints only swap *input* variables (`--grid--columns--sm/md/lg`). The formula stays fixed:

```css
--_inner: min(var(--_page-w) - 2 * var(--_margin), var(--grid--max--100));
--_col-w: calc((var(--_inner) - (var(--_cols) - 1) * var(--_gap)) / var(--_cols));
```

Because `--_page-w`, `--_inner`, `--_col-w`, `--_gap`, and `--_margin` are registered via `@property` with `syntax: '<length>'`, they resolve to fixed pixels **once, on the direct children of `.olo-root`**, and inherit unchanged to every descendant.

### Color: OKLCH Hue-Shifted Ramps + `light-dark()`

`olo-style` defines five color families: `neutral`, `base`, `structure`, `accent`, and `signal`. Given a base color anchor (in hex, rgb, hsl, or oklch) and a per-family `--shade--<family>--shift` arc (in degrees from step `50` to `900`), `olo.system` derives all 10 shade steps via relative color syntax:

```css
--shade--accent--200: oklch(
  from var(--shade--accent)
  var(--ramp--lightness--200)
  calc(c * var(--shade--accent--chroma--200, var(--ramp--chroma--200)))
  calc(h + var(--ramp--hue--200) * var(--shade--accent--shift))
);
```

Semantic tokens pair Light and Dark values via `light-dark()`. Flipping `color-scheme` on any element (`.scheme-dark` / `.scheme-light`) re-themes that entire subtree automatically. The `.scheme-*` classes also reset the text color, so plain text in the subtree adapts too.

### Typography: Fluid Scale Snapped to a Fixed Baseline

Heading sizes scale smoothly via `clamp()`, while every line-height snaps to a multiple of `--grid--unit` (`4px`) using CSS `round()`:

```css
--text--head1--leading: round(up, calc(var(--text--head1--size) * var(--font--leading--200)), var(--grid--unit));
```

All spacing tokens (`--space--100` through `--space--1000`) are also strict multiples of `--grid--unit`, keeping vertical rhythm intact across viewports.

### Iconography: One Source, Two Delivery Modes

In the `olo-style` repository, icons live as plain SVGs in `icons/*.svg`. `scripts/generate.mjs` outputs:

1. **CSS Mask utilities** (`src/generated/icons.css`) — monochrome, zero-markup icons (`.i.i-arrow-right`) that inherit `color`.
2. **SVG Sprite** (`src/generated/icons.svg`) — `<svg class="i"><use href="...#arrow-right"/></svg>` when you need custom stroke weights (`--icon--stroke`).

---

## 4. The Three-Level Customization Model

| Level | How | Best for | Example |
| :--- | :--- | :--- | :--- |
| **1. Global tokens** | Redefine primitives or semantic tokens in `:root` | Brand colors, column counts, font family | `:root { --grid--columns--lg: 8; }` |
| **2. Scoped tokens** | Redefine semantic tokens on any element or class | Dark sections, dense sidebars, tonal callouts | `.promo { --color--surface--canvas: ...; }` |
| **3. Custom build** | Clone the repository, edit `olo.config.json` or `icons/`, and run `npm run build` | Breakpoint `px` values, adding/removing built-in icons | `"lg": "1024px"` |

**Primitives only work in `:root`.** The semantic tokens are calculated there, so redefining `--shade--accent` or `--grid--columns--lg` on `.promo` has no effect. Inside a scope, redefine the semantic token instead, such as `--color--text--highlight`, or use an input such as `--cols`.

**Breakpoints are fixed in the npm package**, because media queries can't read custom properties. To add your own icons without a custom build, see the [Iconography Reference](./reference/iconography.md#5-adding-custom-icons).

Per-breakpoint values are separate primitive tokens (`--grid--columns--sm`, `--grid--columns--md`, `--grid--columns--lg`). The framework's `@media` rules only *select* among them, so you never have to write media queries just to change column counts or gutters.
