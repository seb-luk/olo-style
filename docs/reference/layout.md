# Layout & Space Reference

Complete reference of all customizable properties, layout objects, and utility classes in the **Layout & Space** module (`olo-style/layout`).

---

## 1. Breakpoints

The breakpoints are fixed in the npm package:

| Token | Default | Media Query |
| :--- | :--- | :--- |
| `--sm` | `480px` | `(width >= 480px)` |
| `--md` | `768px` | `(width >= 768px)` |
| `--lg` | `1024px` | `(width >= 1024px)` |
| `--xl` | `1440px` | `(width >= 1440px)` |

Each one also has a `--below-*` counterpart, such as `--below-md` for `(width < 768px)`.

To use the names in your own media queries, import the source instead of the built CSS and let Lightning CSS compile them:

```css
@import 'olo-style/src';

@media (--md) {
  /* from 768px */
}
```

```ts
// vite.config.ts
const version = (major: number, minor = 0) => (major << 16) | (minor << 8);

export default {
  css: {
    transformer: 'lightningcss',
    lightningcss: {
      drafts: { customMedia: true },
      targets: {
        chrome: version(125),
        edge: version(125),
        firefox: version(128),
        safari: version(17, 5),
        ios_saf: version(17, 5),
      },
    },
  },
  build: { cssTarget: ['chrome125', 'edge125', 'firefox128', 'safari17.5'] },
};
```

Both targets are needed. Without either one, Vite 8 rewrites `light-dark()` and the `.scheme-*` classes stop working.

---

## 2. Primitive Properties (`olo.primitives`)

Override these in `:root` to reconfigure the grid without writing media queries. They have no effect in a narrower scope.

| Property | Default | Description |
| :--- | :--- | :--- |
| `--grid--unit` | `0.25rem` (`4px`) | Base spatial & baseline grid module |
| `--grid--macro` | `calc(var(--grid--unit) * 6)` (`24px`) | Macro spatial module (margins, gutters, rhythm) |
| `--grid--columns--sm` | `4` | Column count below `--md` |
| `--grid--columns--md` | `8` | Column count from `--md` |
| `--grid--columns--lg` | `12` | Column count from `--lg` |
| `--grid--gap--sm` | `var(--grid--macro)` | Column gutter below `--md` |
| `--grid--gap--md` | `var(--grid--macro)` | Column gutter from `--md` |
| `--grid--gap--lg` | `var(--grid--macro)` | Column gutter from `--lg` |
| `--grid--margin--sm` | `var(--grid--macro)` | Outer canvas margin below `--md` |
| `--grid--margin--md` | `var(--grid--macro)` | Outer canvas margin from `--md` |
| `--grid--margin--lg` | `var(--grid--macro)` | Outer canvas margin from `--lg` |
| `--grid--max--100` | `90rem` (`1440px`) | Maximum inner content width |
| `--grid--radius--100` | `1px` | Default crisp corner radius |
| `--grid--radius--200` | `4px` | Focus-visible ring radius |
| `--grid--radius--900` | `9999px` | Full pill radius |
| `--motion--duration--100` | `120ms` | Fast hover / color transition duration |
| `--motion--duration--200` | `180ms` | Structural / layout transition duration |
| `--motion--ease--100` | `cubic-bezier(0.2, 0, 0, 1)` | Architectural deceleration curve |

---

## 3. Semantic Tokens (`olo.system`)

Public tokens for use in your own components and stylesheets:

### Layout & Geometry

| Property | Default | Description |
| :--- | :--- | :--- |
| `--layout--unit` | `var(--grid--unit)` | Active base module (`4px`) |
| `--layout--macro` | `var(--grid--macro)` | Active macro module (`24px`) |
| `--layout--gutter` | Active `--_gap` | Current responsive grid gutter |
| `--layout--margin` | Active `--_margin` | Current responsive canvas margin |
| `--layout--content` | Active `--_inner` | Current computed inner content width (px) |
| `--layout--column` | Active `--_col-w` | Current computed width of 1 column (px) |
| `--layout--measure` | `64ch` | Optimal reading line length |
| `--layout--radius--100` | `var(--grid--radius--100)` | Default box radius (`1px`) |
| `--layout--radius--focus` | `var(--grid--radius--200)` | Focus ring radius (`4px`) |
| `--layout--radius--pill` | `var(--grid--radius--900)` | Pill radius (`9999px`) |
| `--layout--shadow--offset` | `-8px 8px 0 0 var(--color--structure--shadow)` | Hard-edged architectural offset shadow |
| `--layout--duration--100` | `var(--motion--duration--100)` | Fast transition timing (`120ms`) |
| `--layout--duration--200` | `var(--motion--duration--200)` | Layout transition timing (`180ms`) |
| `--layout--ease--100` | `var(--motion--ease--100)` | Default easing curve |

### Spacing Scale (Multiples of `--grid--unit`)

| Property | Value (`4px` base) | Role Token Aliases |
| :--- | :--- | :--- |
| `--space--100` | `4px` | — |
| `--space--200` | `8px` | `--space--stack--100`, `--space--inline--100` |
| `--space--300` | `12px` | — |
| `--space--400` | `16px` | `--space--stack--200`, `--space--inline--200` |
| `--space--500` | `20px` | — |
| `--space--600` | `24px` (macro) | `--space--stack--300`, `--space--inline--300` |
| `--space--700` | `32px` | — |
| `--space--800` | `48px` | `--space--stack--400`, `--space--section` (sm) |
| `--space--900` | `64px` | `--space--section` (md) |
| `--space--1000` | `96px` | `--space--section` (lg) |

---

## 4. Layout Objects (`olo.objects`)

| Class | Purpose | Customizable Input Props |
| :--- | :--- | :--- |
| `.olo-root` | Container that the grid inside it is measured against (`100cqi`, excludes scrollbars) | — |
| `.l-canvas` | Page canvas with `--layout--margin` padding and canvas background | — |
| `.l-content` | Centered container constrained to `--layout--content` | — |
| `.l-grid` | CSS Grid aligned to the global column count and gutter | `--cols`, `--cols--md`, `--cols--lg`, `--gap` |
| `.l-stack` | Vertical flex stack | `--gap` (default `--space--stack--200`) |
| `.l-cluster` | Wrapping horizontal flex group | `--gap` (default `--space--inline--200`) |
| `.l-sidebar` | Intrinsic two-column sidebar + main content | `--side` (`16rem`), `--min` (`50%`), `--gap` |
| `.l-switcher` | Switches from horizontal row to vertical stack below threshold | `--switch` (`40rem`), `--gap` |
| `.l-center` | Horizontally centered measure container | `--measure` (default `--layout--measure`) |
| `.l-cover` | Full-viewport-height vertical cover | `--min-height` (`100svb`), `--gap` |
| `.l-reel` | Horizontal scroll container with snap points | `--gap` |

---

## 5. Utility Classes (`olo.utilities`)

### Prop-Driven Responsive Utilities

| Class | Behavior | Custom Properties |
| :--- | :--- | :--- |
| `.l-w` | Sets element width to *N* global columns (works anywhere) | `--span`, `--span--md`, `--span--lg` |
| `.l-offset` | Sets `margin-inline-start` to *N* global columns | `--offset`, `--offset--md`, `--offset--lg` |
| `.l-col` | Places and spans a grid item inside `.l-grid` | `--span`, `--span--md`, `--span--lg`, `--start`, `--start--md`, `--start--lg` |

### Fixed Layout & Visibility Utilities

| Class | Behavior |
| :--- | :--- |
| `.l-full` | `inline-size: 100%` |
| `.l-bleed` | Breaks out to full page width (`--_page-w`) |
| `.l-frame` | `1px` border (`--color--structure--border--100`) + `1px` radius |
| `.l-elevated` | Hard-edged offset shadow (`--layout--shadow--offset`) + `1px` radius |
| `.hidden` | `display: none` |
| `.hidden--sm` | `display: none` from `--sm` (`480px`) up |
| `.hidden--md` | `display: none` from `--md` (`768px`) up |
| `.hidden--lg` | `display: none` from `--lg` (`1024px`) up |
| `.visually-hidden` | Screen-reader-only visually hidden (reveals on `:focus-within` / `:active`) |
| `.debug-baseline` | Overlays `4px` base and `24px` macro horizontal rhythm guides |
