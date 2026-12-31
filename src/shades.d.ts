/** The names of the five colours of a theme. */
export declare const families: readonly ['neutral', 'base', 'structure', 'accent', 'signal'];

/** The steps of each ramp, from light to dark. */
export declare const steps: readonly ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'];

/** One of `families`. */
export type Family = (typeof families)[number];

/** One of `steps`. */
export type Step = (typeof steps)[number];

/** The name of one of the 50 shades, such as `base-300`. */
export type ShadeName = `${Family}-${Step}`;

/** One of the five colours of a theme, as `--shade--base` and its relatives have it in CSS. */
export interface ThemeColor {
  /** A hex value, or `oklch()` with three numbers. */
  readonly color: string;
  /** How far the hue turns from step 50 to step 900, in degrees. Default: 0. */
  readonly shift?: number | undefined;
  /** The chroma of single steps, instead of the one of the recipe. */
  readonly chroma?: { readonly [S in Step]?: number | undefined } | undefined;
}

/** A colour as it can be written. */
export interface Shade {
  /** Clipped to sRGB, as a browser shows it on such a screen. */
  readonly hex: string;
  /** Also beyond sRGB. */
  readonly oklch: string;
}

/** Both ways to write a colour. Throws a `TypeError` if it isn't a hex value or `oklch()`. */
export declare function toShade(color: string): Shade;

/**
 * The 50 shades that the CSS makes of the five colours of a theme.
 *
 * Throws a `TypeError` if a colour isn't a hex value or `oklch()`.
 *
 * @example
 * deriveShades({ neutral, base: { color: 'oklch(0.58 0.15 136)', shift: 76 }, structure, accent, signal })['base-300'];
 */
export declare function deriveShades(colors: Readonly<Record<Family, ThemeColor>>): Record<ShadeName, Shade>;
