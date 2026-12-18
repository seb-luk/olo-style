# Recipes & Practical Patterns

Ready-to-use patterns for common real-world layouts and theming tasks with `olo-style`.

---

## 1. Asymmetric Editorial Layout (Global Grid)

Place elements on the column grid without wrapping them in a CSS Grid container:

```html
<section class="l-content l-stack" style="--gap: var(--space--800)">
  <!-- Full-width on mobile, 6 columns starting at column 2 on tablet/desktop -->
  <header class="l-w l-offset" style="--span: 4; --span--md: 6; --offset--md: 1">
    <p class="t-marginalia t-upper c-highlight">Case Study</p>
    <h1 class="t-title">Architectural Grid</h1>
    <p class="t-title-tagline">Intentional asymmetry on a strict 8-column canvas.</p>
  </header>

  <!-- Offset narrative column -->
  <div class="l-w l-offset t-prose" style="--span: 4; --span--md: 5; --offset--md: 2">
    <h2>Approach</h2>
    <p>Body prose automatically respects the 64ch reading measure and 24px vertical rhythm.</p>
  </div>
</section>
```

---

## 2. Explicit Grid Placement (`.l-grid` + `.l-col`)

When you want items side-by-side with aligned rows or explicit column start positions:

```html
<div class="l-content l-grid">
  <aside class="l-col" style="--span: 4; --span--md: 2; --start--md: 1">
    <p class="t-marginalia t-tabular">2024 — 2026</p>
  </aside>

  <article class="l-col t-prose" style="--span: 4; --span--md: 5; --start--md: 4">
    <h2>Timeline Entry</h2>
    <p>Column 3 acts as a deliberate empty spacer between metadata and narrative.</p>
  </article>
</div>
```

---

## 3. Custom Brand Theme (5 Base Anchors + Hue-Shift Arcs)

Set the five brand anchors (`neutral`, `base`, `structure`, `accent`, `signal`) and their hue-shift arcs (`--shade--<family>--shift`) in an unlayered theme file imported after `olo-style`. All 50 shade steps and every Light/Dark semantic token derive automatically:

```css
@import 'olo-style';

:root {
  /* 5 brand anchors + hue-shift arcs (degrees from step 50 -> 900) */
  --shade--neutral: #6f797b;
  --shade--neutral--shift: 152;

  --shade--base: #a9ce5b;
  --shade--base--shift: 56;

  --shade--structure: #3c5061;
  --shade--structure--shift: 26;

  --shade--accent: #00c9a7;
  --shade--accent--shift: 46;

  --shade--signal: #d40e2a;
  --shade--signal--shift: -20;

  /* Optional: pin any individual step to an exact hex value */
  /* --shade--base--50: #fafae8; */

  /* 8-column desktop grid + custom font */
  --grid--columns--lg: 8;
  --font--family--base: 'Capitana', var(--font--family--fallback);
}
```

---

## 4. Scoped Dark Mode Section

Flip any section to Dark Mode (or lock it to Light Mode) regardless of the user's OS setting:

```html
<section class="scheme-dark bg-canvas l-canvas">
  <div class="l-content l-stack">
    <h2 class="t-h1">Immersive Showcase</h2>
    <p class="t-body">All text, borders, surfaces, and interactive states adapt automatically.</p>
  </div>
</section>
```

---

## 5. Mask Icons vs. SVG Sprite Icons

Use **CSS masks** for simple monochrome icons that match surrounding text color:

```html
<a href="/report.pdf" class="i-text">
  Download specification
  <span class="i i-document i-sm" aria-hidden="true"></span>
</a>
```

Use the **SVG sprite** (`olo-style/icons.svg`) when you need stroke weight control (`.i-stroke-thin`, `.i-stroke-bold`):

```html
<svg class="i i-md i-stroke-bold" aria-hidden="true">
  <use href="/icons.svg#arrow-up-right" />
</svg>
```

Copy `node_modules/olo-style/dist/icons.svg` to your public folder for this. Browsers don't load sprites from another origin, so a CDN link doesn't work in `<use>`.

---

## 6. Debugging Vertical Rhythm

Add `.debug-baseline` to any container (or `<body>`) during development to overlay the 4px base module and 24px macro module lines:

```html
<div class="olo-root l-canvas debug-baseline">
  <!-- Inspect line-height and margin alignment -->
</div>
```

---

## 7. Standalone Single-Area Usage

You do not need to adopt all four areas. Import only what you need:

```css
/* Use only the layout grid and composition objects */
@import 'olo-style/layout';

/* Or only the fluid baseline-snapped typography */
@import 'olo-style/type';
```

The area bundles differ from the full import in two ways:

- **No reset and no element styles.** Bare `<h1>` or `<a>` elements keep the browser defaults. Column widths expect `box-sizing: border-box`, so set it yourself if you use `olo-style/layout` alone.
- **Color is optional.** Without `olo-style/color`, text classes inherit their color, borders use `currentColor`, and `.l-canvas` has no background.
