/**
 * The shades of `system/color.css` for programs that can't ask a browser. No CSS file uses this one.
 * Its types are in `shades.d.ts`.
 */

/** The recipe of `primitives/color.css`: lightness, chroma and hue of each step. A spec compares both. */
const recipe = {
  50: [0.97, 0.14, -0.5],
  100: [0.93, 0.24, -0.4],
  200: [0.86, 0.45, -0.3],
  300: [0.77, 0.7, -0.2],
  400: [0.68, 0.9, -0.1],
  500: [0.58, 1, 0],
  600: [0.48, 0.95, 0.12],
  700: [0.39, 0.85, 0.25],
  800: [0.29, 0.7, 0.38],
  900: [0.19, 0.55, 0.5],
};

export const families = Object.freeze(['neutral', 'base', 'structure', 'accent', 'signal']);
export const steps = Object.freeze(Object.keys(recipe));

const toLinear = (value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
const fromLinear = (value) => (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055);
const toDegrees = (radians) => ((((radians * 180) / Math.PI) % 360) + 360) % 360;

// The matrices of OKLab, from CSS Color 4.
const hexToOklch = (hex) => {
  const [r, g, b] = [1, 3, 5].map((at) => toLinear(Number.parseInt(hex.slice(at, at + 2), 16) / 255));
  const x = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const y = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const z = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const u = 1.9779984951 * x - 2.428592205 * y + 0.4505937099 * z;
  const v = 0.0259040371 * x + 0.7827717662 * y - 0.808675766 * z;
  const chroma = Math.hypot(u, v);
  // A grey has no hue. What is left of it are rounding errors.
  const isGrey = chroma < 0.0001;
  return [
    0.2104542553 * x + 0.793617785 * y - 0.0040720468 * z,
    isGrey ? 0 : chroma,
    isGrey ? 0 : toDegrees(Math.atan2(v, u)),
  ];
};

const oklchToHex = ([lightness, chroma, hue]) => {
  const u = chroma * Math.cos((hue * Math.PI) / 180);
  const v = chroma * Math.sin((hue * Math.PI) / 180);
  const x = (lightness + 0.3963377774 * u + 0.2158037573 * v) ** 3;
  const y = (lightness - 0.1055613458 * u - 0.0638541728 * v) ** 3;
  const z = (lightness - 0.0894841775 * u - 1.291485548 * v) ** 3;
  return `#${[
    4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z,
    -1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z,
    -0.0041960863 * x - 0.7034186147 * y + 1.707614701 * z,
  ]
    .map((value) =>
      Math.round(Math.min(1, Math.max(0, fromLinear(value))) * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
};

const number = '(\\d+(?:\\.\\d+)?|\\.\\d+)';
const oklchPattern = new RegExp(`^oklch\\(\\s*${number}(%?)\\s+${number}\\s+${number}(?:deg)?\\s*\\)$`, 'i');

const readColor = (text) => {
  if (/^#[\da-f]{6}$/i.test(text)) return hexToOklch(text);
  if (/^#[\da-f]{3}$/i.test(text)) return hexToOklch(text.replace(/[\da-f]/gi, '$&$&'));
  const [, lightness, percent, chroma, hue] = oklchPattern.exec(text) ?? [];
  const color = [Number(lightness) / (percent ? 100 : 1), Number(chroma), Number(hue) % 360];
  // `NaN` isn't in the range either.
  if (!(color[0] <= 1 && color[1] <= 0.5)) {
    throw new TypeError(`"${text}" isn't a color such as "#a9ce5b" or "oklch(0.58 0.15 136)"`);
  }
  return color;
};

const round = (value, digits) => Number(value.toFixed(digits));
const format = (color) => ({
  hex: oklchToHex(color),
  oklch: `oklch(${round(color[0], 5)} ${round(color[1], 5)} ${round(color[2], 3)})`,
});

export const toShade = (color) => format(readColor(color));

export function deriveShades(colors) {
  return Object.fromEntries(
    families.flatMap((family) => {
      const { color, shift = 0, chroma: own = {} } = colors[family];
      const [, chroma, hue] = readColor(color);
      return steps.map((step) => {
        const [lightness, factor, turn] = recipe[step];
        const turned = (((hue + turn * shift) % 360) + 360) % 360;
        return [`${family}-${step}`, format([lightness, chroma * (own[step] ?? factor), turned])];
      });
    }),
  );
}
