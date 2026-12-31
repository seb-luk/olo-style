# olo-style

> **Layered, zero-dependency CSS UI foundation for layout, color, typography, and iconography — built on native modern CSS.**

`olo-style` gives you a disciplined visual base without locking you into a heavy utility compiler or component library. It organizes your styles into three clear tiers — **primitives**, **mechanics & semantic tokens**, and **objects & utilities** — separated by native CSS `@layer` rules so your own app CSS always wins without `!important`.

> [!NOTE]
> This repository is a public distribution mirror of `olo-style`. Core development takes place in a private monorepo; commits here correspond to tagged releases and verified syncs.

[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](#highlights--features)
[![CSS Layers](https://img.shields.io/badge/cascade-@layer-blue.svg)](#architecture-overview)
[![Build](https://img.shields.io/badge/build-Lightning%20CSS-purple.svg)](#development--build)

---

## Highlights & Features

- 🌿 **Zero Runtime Dependencies**: Pure standards-based CSS (`@layer`, `@property`, `oklch()`, `light-dark()`, `round()`, `clamp()`).
- 🧱 **Predictable Cascade Layers**: Framework rules live in six ordered `@layer`s with `:where()` zero-specificity selectors. Your unlayered app CSS overrides anything effortlessly.
- 📐 **Global Column Grid + Optional CSS Grid**: Measure any element in columns from anywhere via `@property`-registered tokens (`.l-w`, `.l-offset`), or opt into `.l-grid` using the exact same column math.
- 🎨 **5 Hue-Shifted OKLCH Color Ramps**: Provide base hex anchors and per-family hue-shift arcs (`neutral`, `base`, `structure`, `accent`, `signal`) to derive 50 shade steps and native `light-dark()` semantic tokens automatically.
- 🔤 **Fluid, Baseline-Snapped Typography**: Fluid `clamp()` sizes paired with `round(up, ..., var(--grid--unit))` so every line-height and vertical space snaps to your 4px baseline grid.
- 🔷 **Dual-Mode Iconography (Mask + Sprite)**: 14 built-in icons, each available as a pure-CSS mask utility (`.i-chevron-right`) and as a `<symbol>` in an SVG sprite (`icons.svg`).
- 🧩 **Modular Entries**: Import the whole foundation (`olo-style`) or pick individual areas (`olo-style/layout`, `olo-style/color`, `olo-style/type`, `olo-style/icon`).

---

## Browser Support

| Chrome / Edge | Firefox | Safari (macOS & iOS) |
| :--- | :--- | :--- |
| 125+ | 128+ | 17.5+ |

`olo-style` uses `light-dark()`, relative `oklch()` colors, `round()` and `@property` directly. Older browsers get no fallback.

---

## 60-Second Quickstart

Save this as an `.html` file and open it in a browser. Wrap your app in `.olo-root`, and start composing:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light dark" />
    <title>olo-style Quickstart</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/olo-style/dist/index.css" />
    <style>
      /* Customize anything in unlayered CSS — no !important or media queries needed */
      :root {
        --grid--columns--lg: 8;
        --shade--accent: #00c9a7;
        --shade--signal: #d40e2a;
      }
    </style>
  </head>
  <body>
    <div class="olo-root l-canvas">
      <main class="l-content l-stack" style="--gap: var(--space--800)">
        <header class="l-w" style="--span: 4; --span--md: 6; --span--lg: 6">
          <p class="t-marginalia t-upper c-highlight">Foundation</p>
          <h1 class="t-title">Crystalline order.</h1>
          <p class="t-title-tagline">
            Layered CSS primitives, semantic tokens, and custom-prop utilities.
          </p>
        </header>

        <section class="l-grid" style="--cols: 1; --cols--md: 2">
          <article class="l-frame l-elevated bg-elevated l-stack" style="padding: var(--space--600)">
            <h2 class="t-h3">Layout</h2>
            <p class="t-body t-measure">
              Global column sizing, intrinsic layout objects, and a strict 4px/24px spatial grid.
            </p>
            <a href="#layout" class="i-text c-interactive">
              Explore layout <span class="i i-arrow-right" aria-hidden="true"></span>
            </a>
          </article>

          <article class="l-frame bg-highlight-100 l-stack scheme-dark" style="padding: var(--space--600)">
            <h2 class="t-h3">Scoped Dark Mode</h2>
            <p class="t-body t-measure">
              Add <code>.scheme-dark</code> to any section to flip every semantic token automatically.
            </p>
          </article>
        </section>
      </main>
    </div>
  </body>
</html>
```

---

## Installation & Delivery

### 1. NPM Package (Bundlers)

```bash
npm install olo-style
```

```css
/* Full UI base */
@import 'olo-style';

/* Or import only the areas you need */
@import 'olo-style/layout';
@import 'olo-style/color';
@import 'olo-style/type';
@import 'olo-style/icon';
```

> [!IMPORTANT]
> Vite 8 rewrites `light-dark()` for older browsers by default, which stops `.scheme-dark` and `.scheme-light` from working in production builds. Set the CSS target to the browsers `olo-style` supports:
>
> ```ts
> // vite.config.ts
> export default {
>   build: { cssTarget: ['chrome125', 'edge125', 'firefox128', 'safari17.5'] },
> };
> ```

| Import | Contents |
| :--- | :--- |
| `olo-style` | Everything, including the reset and the default element styles |
| `olo-style/layout`, `/color`, `/type`, `/icon` | One area, [without the reset and element styles](./docs/recipes.md#7-standalone-single-area-usage) |
| `olo-style/icons.svg` | The SVG sprite |
| `olo-style/shades` | The 50 shades of a theme [in JavaScript](./docs/reference/color.md#shades-in-javascript), for programs that write colours into files |
| `olo-style/src` | The uncompiled source, for using the [named breakpoints](./docs/reference/layout.md#1-breakpoints) in your own CSS |

### 2. CDN (No Bundler)

Link to the built stylesheet. Pin a version in production. The area bundles are next to it: `layout.css`, `color.css`, `type.css` and `icon.css`.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/olo-style@0.0.1/dist/index.css" />
```

---

## Architecture Overview

Every area follows the same three-tier pipeline, isolated in explicit CSS cascade layers:

| Area | Primitive Domain(s) | Semantic Domain(s) | Class Prefix(es) | Reference |
| :--- | :--- | :--- | :--- | :--- |
| **Layout & Space** | `--grid--*`, `--motion--*` | `--layout--*`, `--space--*` | `.l-*`, `.hidden*` | [Layout Reference](./docs/reference/layout.md) |
| **Color** | `--shade--*`, `--ramp--*` | `--color--*` | `.c-*`, `.bg-*`, `.bd-*`, `.scheme-*` | [Color Reference](./docs/reference/color.md) |
| **Typography** | `--font--*` | `--text--*` | `.t-*` | [Typography Reference](./docs/reference/typography.md) |
| **Iconography** | `--glyph--*` | `--icon--*` | `.i`, `.i-*` | [Iconography Reference](./docs/reference/iconography.md) |

---

## Naming & Conventions Cheat Sheet

Tokens use `--` between segments and single `-` inside a segment:

```text
--{domain}--{prop}--{step}--{state}
```

| Pattern | Tier | Meaning | Example |
| :--- | :--- | :--- | :--- |
| `--shade--*`, `--grid--*`, `--font--*`, `--glyph--*` | Primitive (`olo.primitives`) | Raw configurable inputs | `--grid--columns--lg`, `--shade--accent` |
| `--_*` | Mechanic (`olo.system`) | Private computed values (do not set directly) | `--_col-w`, `--_inner` |
| `--color--*`, `--layout--*`, `--space--*`, `--text--*`, `--icon--*` | Semantic (`olo.system`) | Public role-based API for components & apps | `--color--interactive--primary--hover` |
| `--span`, `--span--md`, `--offset--lg`, `--gap`, `--cols` | Utility input (`olo.utilities`) | Responsive per-element props | `style="--span: 4; --span--md: 6"` |

---

## Documentation Index

Start with the guides if you are new, then use the reference layer when looking up exact classes or tokens:

### Guides

- 🚀 [**Getting Started**](./docs/getting-started.md) — Step-by-step walkthrough from setup to your first themed page.
- 💡 [**Core Concepts & Architecture**](./docs/core-concepts.md) — Cascade layers, token tiers, responsive custom props, and the 3-level customization model.
- 🍳 [**Recipes & Practical Patterns**](./docs/recipes.md) — Asymmetric grids, brand theming, dark-mode sections, editorial prose, and SVG sprites.

### Reference (All Utilities & Customizable Properties)

- 📐 [**Layout & Space Reference**](./docs/reference/layout.md)
- 🎨 [**Color Reference**](./docs/reference/color.md)
- 🔤 [**Typography Reference**](./docs/reference/typography.md)
- 🔷 [**Iconography Reference**](./docs/reference/iconography.md)

---

## Development & Build

```bash
npm install

# Regenerate @custom-media breakpoints, CSS mask icons, and SVG sprite from olo.config.json
npm run generate

# Verify primitive tokens are not referenced outside primitives/ and system/
npm run lint:tokens

# Check the token boundaries and that every bundle works on its own
npm test

# Generate and build all CSS bundles via Vite + Lightning CSS
npm run build
```

---

## License

MIT © Sebastian Luksic
