# Getting Started with olo-style

Welcome to **olo-style**! This guide walks you through setting up the framework, laying out your first page, and customizing the system to match your brand in under five minutes.

---

## 1. Import `olo-style`

### In a Vite / Bundler Project

Install the package with `npm install olo-style`. Then import it at the top of your main CSS file, **before** your own styles:

```css
@import 'olo-style';
@import './theme.css';

/* Your app styles live below, unlayered */
```

> [!IMPORTANT]
> With Vite 8, set the CSS target in `vite.config.ts`. The default target rewrites `light-dark()`, and `.scheme-dark` then has no effect in production builds:
>
> ```ts
> build: {
>   cssTarget: ['chrome125', 'edge125', 'firefox128', 'safari17.5'],
> }
> ```

### Without a Bundler

Link to the prebuilt bundle on a CDN, or host a copy of `dist/index.css` yourself:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/olo-style@0.0.1/dist/index.css" />
```

---

## 2. Add the `.olo-root` Wrapper

Add `<meta name="color-scheme" content="light dark" />` to your `<head>` and put `.olo-root` on your top-level app wrapper:

```html
<head>
  <meta name="color-scheme" content="light dark" />
</head>
<body>
  <div class="olo-root l-canvas">
    <!-- Your page lives here -->
  </div>
</body>
```

**Why `.olo-root`?** It turns the wrapper into an inline-size container so the global grid inside it measures `100cqi` instead of `100vw` — preventing the classic horizontal scrollbar overflow bug. The wrapper itself can't use the measured grid, so put classes such as `.l-w` and `.l-content` on elements inside it.

> [!NOTE]
> Because `.olo-root` creates a container context, any `position: fixed` overlays (like modals or toasts) should either use the browser's top layer (`<dialog>.showModal()`, `popover`) or sit outside `.olo-root`.

---

## 3. Build a Responsive Layout

`olo-style` gives you two ways to lay out content, both sharing the exact same column math:

### A. Global Column Sizing (Works Anywhere)

Use `.l-w` and `.l-offset` on **any** element — no grid container required. Pass column counts per breakpoint using custom properties:

```html
<header class="l-content">
  <div class="l-w l-offset" style="--span: 4; --span--md: 6; --offset--md: 1">
    <h1 class="t-title">Hello, world.</h1>
    <p class="t-title-tagline">Responsive widths without writing a single media query.</p>
  </div>
</header>
```

### B. Optional CSS Grid + Composition Objects

When you want auto-placement, equal row heights, or multi-column card grids, combine `.l-grid`, `.l-stack`, and `.l-cluster`:

```html
<section class="l-content l-grid" style="--cols: 1; --cols--md: 2; --cols--lg: 3">
  <article class="l-frame l-stack" style="padding: var(--space--600)">
    <h2 class="t-h4">Card One</h2>
    <p class="t-body">Stacks vertically with baseline-aligned gaps.</p>
  </article>
  <article class="l-frame l-stack" style="padding: var(--space--600)">
    <h2 class="t-h4">Card Two</h2>
    <p class="t-body">Lines up with the global column grid automatically.</p>
  </article>
</section>
```

---

## 4. Style Text, Color, and Icons

- **Typography:** Pick a semantic role class (`.t-title`, `.t-h1`..`.t-h5`, `.t-body`, `.t-marginalia`, `.t-code`). All line-heights automatically snap to the 4px baseline grid. Wrap raw CMS or Markdown HTML in `.t-prose` for automatic editorial spacing.
- **Color:** Use role utilities (`.c-headline`, `.c-primary`, `.c-secondary`, `.c-highlight`, `.bg-canvas`, `.bg-highlight-100`, `.bd-100`). Never hardcode hex values in components — Light and Dark Mode switch automatically.
- **Icons:** Use CSS masks for decorative icons (`<span class="i i-arrow-right" aria-hidden="true"></span>`) or the SVG sprite when you need stroke control:

  ```html
  <a href="/work/" class="i-text">
    View work <span class="i i-chevron-right" aria-hidden="true"></span>
  </a>
  ```

---

## 5. Customize for Your Brand

Because all of `olo-style` lives inside CSS `@layer`s, your own unlayered `:root` rules always win. You can re-theme the entire system in a few lines:

```css
:root {
  /* 1. Change desktop grid from 12 columns to 8 — no media queries needed */
  --grid--columns--lg: 8;

  /* 2. Set your 5 brand anchors + hue-shift arcs — all 50 steps & Light/Dark tokens derive automatically */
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

  /* 3. Swap the font family */
  --font--family--base: 'Capitana', var(--font--family--fallback);
}
```

For full control over every shade step (like hand-tuned brand palettes), you can override individual `--shade--*` steps or remap `--color--*` semantic tokens directly — see [Recipes & Practical Patterns](./recipes.md).

---

## Next Steps

- Learn **why** layers and token tiers are structured this way in [Core Concepts & Architecture](./core-concepts.md).
- Copy real-world setups from [Recipes & Practical Patterns](./recipes.md).
- Browse every class and customizable token in the [Reference docs](./reference/layout.md).
