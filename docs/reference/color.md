# Color Reference

Complete reference of all customizable properties, shade ramps, semantic tokens, scopes, and utility classes in the **Color** module (`olo-style/color`).

---

## 1. Primitive Properties (`olo.primitives`)

### Base Color Anchors & Per-Family Hue Shifts

`olo-style` provides **five** color families. Pass any CSS color format (hex, rgb, hsl, oklch) as the base anchor and a unitless `--shift` value in degrees (the total hue arc swept from step `50` to step `900`). Changing an anchor or its shift automatically regenerates all 10 steps (`50`–`900`) in `olo.system`.

| Family | Anchor Property | Default | Shift Property | Default Shift | Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Neutral** | `--shade--neutral` | `#6b7280` | `--shade--neutral--shift` | `0` | No semantic token uses it. For your own tokens and for drawings |
| **Base** | `--shade--base` | `#f5f5f4` | `--shade--base--shift` | `0` | Light canvas, subtle surfaces, dark borders |
| **Structure** | `--shade--structure` | `#334155` | `--shade--structure--shift` | `16` | Text, structural ink, borders, shadows, dark canvas |
| **Accent** | `--shade--accent` | `#0ea5a4` | `--shade--accent--shift` | `24` | Highlight surfaces, text highlights, light focus |
| **Signal** | `--shade--signal` | `#dc2626` | `--shade--signal--shift` | `-16` | Strictly interactive actions, links, hover/active states |

- `--shade--white`: `#ffffff` (pure white, reserved for high-contrast signal fills).

### Shared 10-Step OKLCH Ramp Recipe

Every derived family applies this lightness, chroma multiplier, and normalized hue curve (`-0.5` at step `50` through `0` at step `500` to `+0.5` at step `900`, multiplied by `--shade--<family>--shift`):

| Step | `--ramp--lightness--*` | `--ramp--chroma--*` | `--ramp--hue--*` (× `--shift`) |
| :--- | :--- | :--- | :--- |
| `50` | `0.97` | `0.14` | `-0.5` |
| `100` | `0.93` | `0.24` | `-0.4` |
| `200` | `0.86` | `0.45` | `-0.3` |
| `300` | `0.77` | `0.70` | `-0.2` |
| `400` | `0.68` | `0.90` | `-0.1` |
| `500` | `0.58` | `1.00` | `0` |
| `600` | `0.48` | `0.95` | `+0.12` |
| `700` | `0.39` | `0.85` | `+0.25` |
| `800` | `0.29` | `0.70` | `+0.38` |
| `900` | `0.19` | `0.55` | `+0.5` |

### Chroma Steps per Family

The recipe takes chroma out of the light steps, which suits quiet surfaces. If a color should stay fresh when it is light, give its family its own multipliers with `--shade--<family>--chroma--<step>`. Every step is optional and falls back to `--ramp--chroma--<step>`:

```css
:root {
  --shade--base: oklch(0.58 0.15 136); /* the hue of step 500 */
  --shade--base--shift: 76;
  --shade--base--chroma--200: 0.9; /* instead of 0.45 */
  --shade--base--chroma--300: 1; /* instead of 0.7 */
}
```

The anchor's hue is that of step `500`, however light the anchor itself is. For a fresh light color, choose the anchor by how step `500` should look.

### Derived Shade Steps (`olo.system`)

Generated automatically for all five families across steps `50`–`900`:

- `--shade--neutral--50` … `--shade--neutral--900`
- `--shade--base--50` … `--shade--base--900`
- `--shade--structure--50` … `--shade--structure--900`
- `--shade--accent--50` … `--shade--accent--900`
- `--shade--signal--50` … `--shade--signal--900`

You can still override any individual step directly in your theme (e.g. `--shade--base--50: #fafae8;`) without disabling derivation for the rest of the ramp.

---

## 2. Semantic Tokens (`olo.system`)

All semantic tokens use native `light-dark()` and respond automatically to `color-scheme`. Components should reference **only** these tokens.

### Surface

| Property | Light Default | Dark Default | Usage |
| :--- | :--- | :--- | :--- |
| `--color--surface--canvas` | `--shade--base--50` | `--shade--structure--900` | Primary page background |
| `--color--surface--subtle` | `--shade--base--100` | `--shade--structure--800` | Borderless tonal surface |
| `--color--surface--highlight--100` | `--shade--accent--50` | `--shade--accent--800` | Subtle tonal highlight surface |
| `--color--surface--highlight--200` | `--shade--accent--200` | `--shade--accent--600` | Stronger tonal highlight surface |
| `--color--surface--elevated` | `--shade--structure--50` | `--shade--structure--800` | Elevated bars, headers, menus |

### Text

| Property | Light Default | Dark Default | Usage |
| :--- | :--- | :--- | :--- |
| `--color--text--headline` | `--shade--structure--900` | `--shade--structure--100` | Display titles and headings |
| `--color--text--primary` | `--shade--structure--900` | `--shade--structure--100` | Body copy and primary UI labels |
| `--color--text--secondary` | `--shade--structure--600` | `--shade--structure--300` | Captions, metadata, marginalia |
| `--color--text--highlight` | `--shade--accent--700` | `--shade--accent--200` | Structural text highlights and kickers |
| `--color--text--on-interactive` | `--shade--white` | `--shade--white` | Text on primary interactive fills |

### Structure

| Property | Light Default | Dark Default | Usage |
| :--- | :--- | :--- | :--- |
| `--color--structure--border--100` | `--shade--structure--200` | `--shade--base--500` | Subtle hairlines and dividers |
| `--color--structure--border--200` | `--shade--structure--400` | `--shade--base--200` | Standard structural borders |
| `--color--structure--border--300` | `--shade--structure--600` | `--shade--base--50` | High-emphasis structural axes |
| `--color--structure--shadow` | `--shade--structure--50` | `--shade--structure--800` | Hard-edged offset shadow fill |

### Interactive

| Property | Light Default | Dark Default | Usage |
| :--- | :--- | :--- | :--- |
| `--color--interactive--primary` | `--shade--signal--500` | `--shade--signal--500` | Primary actions, links, active markers |
| `--color--interactive--primary--hover` | `--shade--signal--600` | `--shade--signal--400` | Hover state |
| `--color--interactive--primary--active` | `--shade--signal--700` | `--shade--signal--600` | Pressed / active state |
| `--color--interactive--focus` | `--shade--accent--500` | `--shade--signal--300` | Universal `:focus-visible` ring |
| `--color--interactive--contrast-negative` | `--shade--signal--50` | `--shade--signal--900` | Subtle interactive tint wash |
| `--color--interactive--contrast-positive` | `--shade--structure--900` | `--shade--base--200` | High-contrast structural pairing |
| `--color--interactive--wash-active` | `--shade--signal--100` | `--shade--signal--800` | Deeper pressed interactive wash |

---

## 3. Color-Scheme Scopes

| Selector | Effect |
| :--- | :--- |
| `.scheme-light`, `[data-scheme="light"]` | Forces `color-scheme: light` for the subtree and resets its text color |
| `.scheme-dark`, `[data-scheme="dark"]` | Forces `color-scheme: dark` for the subtree and resets its text color |

The scopes don't set a background. Add one with a class such as `.bg-canvas`. Vite 8 needs a [`cssTarget`](../getting-started.md#in-a-vite--bundler-project) for the scopes to work in production builds.

---

## 4. Utility Classes (`olo.utilities`)

| Class | CSS Applied |
| :--- | :--- |
| `.c-headline` | `color: var(--color--text--headline)` |
| `.c-primary` | `color: var(--color--text--primary)` |
| `.c-secondary` | `color: var(--color--text--secondary)` |
| `.c-highlight` | `color: var(--color--text--highlight)` |
| `.c-interactive` | `color: var(--color--interactive--primary)` |
| `.bg-canvas` | `background-color: var(--color--surface--canvas)` |
| `.bg-subtle` | `background-color: var(--color--surface--subtle)` |
| `.bg-highlight-100` | `background-color: var(--color--surface--highlight--100)` |
| `.bg-highlight-200` | `background-color: var(--color--surface--highlight--200)` |
| `.bg-elevated` | `background-color: var(--color--surface--elevated)` |
| `.bg-interactive` | `background-color: var(--color--interactive--primary)` + `color: var(--color--text--on-interactive)` |
| `.bd-100` | `border: 1px solid var(--color--structure--border--100)` |
| `.bd-200` | `border: 1px solid var(--color--structure--border--200)` |
| `.bd-300` | `border: 1px solid var(--color--structure--border--300)` |

---

## Shades in JavaScript

A program that has no browser, such as a server that writes colours into an SVG, can calculate the same 50 shades:

```js
import { deriveShades, toShade } from 'olo-style/shades';

const shades = deriveShades({
  neutral: { color: '#6b7280' },
  base: { color: 'oklch(0.58 0.15 136)', shift: 76, chroma: { 200: 0.9 } },
  structure: { color: '#334155', shift: 16 },
  accent: { color: '#0ea5a4', shift: 24 },
  signal: { color: '#dc2626', shift: -16 },
});
shades['base-300']; // { hex, oklch }
toShade('#0ea5a4'); // one colour in both ways
```

- `color` is a hex value or `oklch()`, and `shift` and `chroma` are those of the CSS.
- `hex` is what a screen with sRGB shows, and `oklch` is exact.
