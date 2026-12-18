# Iconography Reference

Complete reference of all customizable properties, utility classes, built-in icons, and generation workflow in the **Iconography** module (`olo-style/icon`).

---

## 1. Primitive Properties (`olo.primitives`)

| Property | Default | Description |
| :--- | :--- | :--- |
| `--glyph--size--100` | `1rem` (`16px`) | Small optical bounding box (4px grid) |
| `--glyph--size--200` | `1.25rem` (`20px`) | Medium optical bounding box (4px grid) |
| `--glyph--size--300` | `1.5rem` (`24px`) | Large optical bounding box (4px grid) |
| `--glyph--stroke--100` | `1.5px` | Thin icon stroke |
| `--glyph--stroke--200` | `2px` | Default icon stroke |
| `--glyph--stroke--300` | `2.5px` | Bold icon stroke |

---

## 2. Semantic Tokens (`olo.system`)

| Property | Default | Description |
| :--- | :--- | :--- |
| `--icon--size--inline` | `1em` | Default size — scales automatically with surrounding text |
| `--icon--size--control` | `var(--glyph--size--100)` (`16px`) | Button, input, and compact control icons |
| `--icon--size--feature` | `var(--glyph--size--200)` (`20px`) | Standalone feature icons |
| `--icon--size--large` | `var(--glyph--size--300)` (`24px`) | Large landmark icons |
| `--icon--stroke--thin` | `var(--glyph--stroke--100)` | Thin stroke weight (SVG sprite) |
| `--icon--stroke` | `var(--glyph--stroke--200)` | Default stroke weight (SVG sprite) |
| `--icon--stroke--bold` | `var(--glyph--stroke--300)` | Bold stroke weight (SVG sprite) |
| `--icon--color` | `currentColor` | Inherits text and interactive colors automatically |

---

## 3. Utility Classes (`olo.utilities`)

| Class | Purpose |
| :--- | :--- |
| `.i` | Base icon class — works on both `<span class="i i-...">` (CSS mask) and `<svg class="i">` (SVG sprite) |
| `.i-sm` | Sets icon size to `--icon--size--control` (`16px`) |
| `.i-md` | Sets icon size to `--icon--size--feature` (`20px`) |
| `.i-lg` | Sets icon size to `--icon--size--large` (`24px`) |
| `.i-stroke-thin` | Sets `--icon--stroke: var(--icon--stroke--thin)` (SVG sprite) |
| `.i-stroke-bold` | Sets `--icon--stroke: var(--icon--stroke--bold)` (SVG sprite) |
| `.i-text` | `inline-flex` wrapper aligning an icon and text label with `--space--inline--100` gap |
| `.i-flip-rtl` | Automatically mirrors directional icons in `:dir(rtl)` contexts |
| `.i-spin` | Continuous 1s linear rotation (respects `prefers-reduced-motion`) |

---

## 4. Built-in Icons (`icons/*.svg`)

Every SVG in the repository's `icons/` folder includes `role="img"` and an accessible `<title>`, and is compiled into **both** a CSS mask class and an SVG sprite `<symbol>` ID:

| Mask Class | Sprite Symbol ID | Style | Accessible `<title>` |
| :--- | :--- | :--- | :--- |
| `.i-arrow-left` | `#arrow-left` | Stroke | `Arrow left` |
| `.i-arrow-right` | `#arrow-right` | Stroke | `Arrow right` |
| `.i-arrow-up-right` | `#arrow-up-right` | Stroke | `External link` |
| `.i-chat` | `#chat` | Solid fill | `Chat` |
| `.i-chevron-left` | `#chevron-left` | Stroke | `Chevron left` |
| `.i-chevron-right` | `#chevron-right` | Stroke | `Chevron right` |
| `.i-document` | `#document` | Stroke | `Document` |
| `.i-linkedin` | `#linkedin` | Solid fill (evenodd) | `LinkedIn` |
| `.i-minus` | `#minus` | Stroke | `Minus` |
| `.i-pdf` | `#pdf` | Solid fill (evenodd) | `PDF document` |
| `.i-plus` | `#plus` | Stroke | `Plus` |
| `.i-reload` | `#reload` | Stroke + fill | `Reload` |
| `.i-rotate-3d` | `#rotate-3d` | Stroke + fill | `Rotate 360 degrees` |
| `.i-share` | `#share` | Stroke + fill | `Share` |

---

## 5. Adding Custom Icons

### In Your App

Set the mask in your own CSS. The size, color and alignment classes work as usual:

```css
.i-star {
  mask: url('./icons/star.svg') center / contain no-repeat;
}
```

```html
<span class="i i-star i-md" aria-hidden="true"></span>
```

Only the shape of the SVG matters, because the color comes from `currentColor`.

### In the `olo-style` Repository

1. Drop a `20×20` SVG into `icons/<name>.svg` with `role="img"`, a `<title>` element, and `currentColor` (using `stroke-width="2"`, `stroke-linecap="round"`, `stroke-linejoin="round"` for stroke icons, or `fill="currentColor"` with rounded corners for solid icons).
2. Run `npm run generate`.
3. Use it as `<span class="i i-<name>" aria-hidden="true"></span>` (decorative) or `<svg class="i" role="img" aria-label="…"><use href="/icons.svg#<name>" /></svg>` (informative).
