# Typography Reference

Complete reference of all customizable properties, fluid baseline-snapped roles, modifiers, and scopes in the **Typography** module (`olo-style/type`).

---

## 1. Primitive Properties (`olo.primitives`)

| Property | Default | Description |
| :--- | :--- | :--- |
| `--font--family--fallback` | `system-ui, 'Segoe UI', Roboto, Oxygen-Sans, Ubuntu, Cantarell, sans-serif` | System fallback stack (also forced under `prefers-reduced-data: reduce`) |
| `--font--family--base` | `var(--font--family--fallback)` | Primary brand font family |
| `--font--family--mono` | `ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace` | Monospace stack for code |
| `--font--weight--100` | `200` | Extralight weight (taglines) |
| `--font--weight--200` | `400` | Regular weight (body, marginalia) |
| `--font--weight--300` | `600` | Semibold weight (headings, strong text below `--lg`) |
| `--font--weight--300--lg` | `800` | Extrabold weight (headings, strong text from `--lg` up) |
| `--font--size--100` | `0.75rem` (`12px`) | Constant small size |
| `--font--size--200` | `0.875rem` (`14px`) | Constant marginalia / code size |
| `--font--size--300` | `1rem` (`16px`) | Constant body / head5 size |
| `--font--size--400` | `clamp(1.125rem, 0.9895rem + 0.6024vw, 1.375rem)` | Fluid `18px → 22px` (`360px → 1024px`) |
| `--font--size--500` | `clamp(1.25rem, 0.9789rem + 1.2048vw, 1.75rem)` | Fluid `20px → 28px` |
| `--font--size--600` | `clamp(1.5rem, 1.0934rem + 1.8072vw, 2.25rem)` | Fluid `24px → 36px` |
| `--font--size--700` | `clamp(1.75rem, 1.0723rem + 3.012vw, 3rem)` | Fluid `28px → 48px` |
| `--font--size--800` | `clamp(2.25rem, 1.3012rem + 4.2169vw, 4rem)` | Fluid `36px → 64px` |
| `--font--leading--100` | `1.12` | Display leading multiplier (snapped via `round()`) |
| `--font--leading--200` | `1.24` | Heading 1 leading multiplier |
| `--font--leading--300` | `1.32` | Heading 2 / tagline leading multiplier |
| `--font--leading--400` | `1.5` | Body / code leading multiplier |
| `--font--tracking--100` | `-0.02em` | Tight display / wordmark tracking |
| `--font--tracking--200` | `0` | Default tracking |
| `--font--tracking--300` | `0.06em` | Uppercase / eyebrow tracking |
| `--font--tracking--400` | `0.02em` | Heading tracking (title, head1–5, head1-tagline) |

---

## 2. Semantic Tokens (`olo.system`)

Every role exposes a bundled `font` shorthand (`--text--<role>`), plus individual `--size`, `--leading` (snapped to `--grid--unit` via `round(up, ...)`), and heading margin tokens.

### Bundled Role Shorthands (`font: var(--text--<role>);`)

| Token | Size Range | Baseline-Snapped Leading | Weight |
| :--- | :--- | :--- | :--- |
| `--text--title` | `36px → 64px` | `40px → 72px` (4px steps, rounded to nearest) | `--text--weight--300` |
| `--text--title-tagline` | `24px → 36px` | `32px → 48px` | `--text--weight--100` |
| `--text--head1` | `28px → 48px` | `36px → 60px` | `--text--weight--300` |
| `--text--head1-tagline` | `20px → 28px` | `28px → 36px` | `--text--weight--100` |
| `--text--head2` | `24px → 36px` | `32px → 48px` | `--text--weight--300` |
| `--text--head2-tagline` | `18px → 22px` | `24px → 28px` | `--text--weight--100` |
| `--text--head3` | `20px → 28px` | `28px → 36px` | `--text--weight--300` |
| `--text--head4` | `18px → 22px` | `24px → 28px` | `--text--weight--300` |
| `--text--head5` | `16px` | `24px` | `--text--weight--300` |
| `--text--body` | `16px` | `24px` | `--text--weight--200` |
| `--text--body-strong` | `16px` | `24px` | `--text--weight--strong` (always Semibold 600) |
| `--text--marginalia` | `14px` | `20px` | `--text--weight--100` (Extralight 200) |
| `--text--code` | `14px` | `24px` | `--text--weight--200` (mono) |

### Heading Margin Tokens (Step up at `--lg`)

| Role | Below `--lg` (Top / Bottom) | From `--lg` up (Top / Bottom) |
| :--- | :--- | :--- |
| `--text--title--margin-{top,bottom}` | `64px / 20px` | `112px / 32px` |
| `--text--head1--margin-{top,bottom}` | `80px / 12px` | `128px / 20px` |
| `--text--head2--margin-{top,bottom}` | `64px / 8px` | `96px / 16px` |
| `--text--head3--margin-{top,bottom}` | `48px / 8px` | `64px / 12px` |
| `--text--head4--margin-{top,bottom}` | `32px / 8px` | `32px / 8px` |
| `--text--head5--margin-{top,bottom}` | `32px / 8px` | `32px / 8px` |

### Additional Semantic Tokens

`--text--family--base`, `--text--family--mono`, `--text--weight--100`, `--text--weight--200`, `--text--weight--300`, `--text--weight--strong` (constant 600, used by body-strong and `<strong>`), `--text--tracking--tight`, `--text--tracking--wide`, `--text--tracking--heading` (`0.02em`, applied to `h1`–`h5` and the `.t-title`, `.t-h1`–`.t-h5`, `.t-h1-tagline` utilities).

---

## 3. Utility Classes (`olo.utilities`)

### Role Classes

| Class | Applies |
| :--- | :--- |
| `.t-title` | `font: var(--text--title)`, headline color, `hyphens: none`, balanced lines |
| `.t-title-tagline` | `font: var(--text--title-tagline)`, primary ink |
| `.t-h1` | `font: var(--text--head1)`, headline color, `hyphens: none`, balanced lines |
| `.t-h1-tagline` | `font: var(--text--head1-tagline)`, primary ink |
| `.t-h2` | `font: var(--text--head2)`, headline color, `hyphens: none`, balanced lines |
| `.t-h2-tagline` | `font: var(--text--head2-tagline)`, primary ink |
| `.t-h3`, `.t-h4`, `.t-h5` | Corresponding heading shorthand + headline color, balanced lines |
| `.t-body`, `.t-body-strong` | Body / strong body shorthand, pretty line breaks |
| `.t-marginalia` | Marginalia shorthand + secondary ink |
| `.t-code` | Monospace code shorthand |

### Line Breaks

Headings and running text choose good line breaks by default, so there are no classes for it:

| Text | Default | Effect |
| :--- | :--- | :--- |
| `h1`–`h5`, `.t-title`, `.t-h1`–`.t-h5` | `text-wrap-style: balance` | Lines of similar length |
| `p`, `li`, `blockquote`, `figcaption`, `.t-body`, `.t-body-strong` | `text-wrap-style: pretty` | No single word on the last line |

The element defaults are only in the full bundle, the class defaults also in `olo-style/type`. Browsers without support wrap as usual. To opt out, set `text-wrap-style: auto` in your own CSS.

### Modifiers & Scopes

| Class | Effect |
| :--- | :--- |
| `.t-tabular` | `font-variant-numeric: tabular-nums` (metrics, dates, tables) |
| `.t-measure` | `max-inline-size: var(--layout--measure)` (`64ch`) |
| `.t-upper` | `text-transform: uppercase` + wide tracking |
| `.t-hyphens` / `.t-no-hyphens` | `hyphens: auto` / `hyphens: none` |
| `.t-truncate` | Single-line ellipsis truncation |
| `.t-clamp` | Multi-line clamp controlled by `--lines` (default `3`) |
| `.t-prose` | Scope that constrains raw HTML paragraphs/lists to `--layout--measure` and applies baseline-aligned heading and paragraph flow margins |
