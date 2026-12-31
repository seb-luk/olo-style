import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { deriveShades, families, steps, toShade } from '../src/shades.js';

const css = fs.readFileSync(new URL('../src/primitives/color.css', import.meta.url), 'utf-8');
const read = (name) => css.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1] ?? '';

const defaults = Object.fromEntries(
  families.map((family) => [
    family,
    { color: read(`shade--${family}`), shift: Number(read(`shade--${family}--shift`)) },
  ]),
);
/** The theme of luksic when this was measured. It has chroma steps of its own, and `oklch()`. */
const luksic = {
  neutral: { color: '#6f797b', shift: 152 },
  base: {
    color: 'oklch(0.58 0.15 136)',
    shift: 76,
    chroma: { 100: 0.5, 200: 0.9, 300: 1, 400: 1, 500: 0.9, 600: 0.7, 700: 0.58, 800: 0.45, 900: 0.3 },
  },
  structure: { color: '#3c5061', shift: 26 },
  accent: { color: '#00c9a7', shift: 46, chroma: { 200: 0.75, 300: 1, 400: 0.95 } },
  signal: { color: '#d40e2a', shift: -20 },
};

// What Firefox and Safari's WebKit show for the CSS of this package, read from a canvas in December 2026.
const measured = {
  default: {
    neutral: '#f4f5f7 #e6e8ec #cdd1d8 #afb4bf #9298a6 #737a89 #575e6b #404550 #272b34 #11141a',
    base: '#f5f5f5 #e8e8e7 #d1d1d0 #b4b4b3 #989897 #7a7a79 #5e5e5d #454544 #2b2b2b #141413',
    structure: '#f2f5f9 #e3e8ee #c9d2dd #a9b6c6 #8a9aae #6c7c92 #515e73 #3b4557 #242b39 #0f141e',
    accent: '#ebf9f6 #d5eeea #addcd6 #77c4be #3caca7 #008e8d #006f72 #005359 #00353c #001a21',
    signal: '#ffefe8 #ffdcd2 #ffbaa9 #ff8c78 #f95d4d #dd2727 #b50013 #8e0009 #620003 #390000',
  },
  luksic: {
    neutral: '#f4f5f4 #e6e8e7 #ced2d0 #afb6b4 #919b9a #727c7e #575f63 #41464b #292b30 #131317',
    base: '#f9f6e6 #eeecb1 #d1da6c #a7c248 #7ca938 #538c33 #326d36 #115230 #003523 #001a12',
    structure: '#f2f6f8 #e2e9ed #c7d3db #a6b7c4 #869bac #687d90 #4e6071 #384656 #222c38 #0e141d',
    accent: '#ecf9ef #d7efdf #8fe7ba #41d09e #04b28c #009475 #007461 #00584f #003938 #001c20',
    signal: '#ffeee8 #ffdcd2 #ffb9ab #ff8b7c #fa5a54 #de2233 #b60022 #8e0018 #62000d #390003',
  },
};

test('the recipe is the one of the CSS', () => {
  assert.equal(steps.length, css.match(/--ramp--lightness--/g).length);
  // A color of its own for each part of the recipe: with chroma 0.1 and hue 100, nothing gets lost.
  const colors = Object.fromEntries(families.map((family) => [family, { color: 'oklch(0.5 0.1 100)', shift: 100 }]));
  const shades = deriveShades(colors);
  for (const step of steps) {
    const [lightness, chroma, hue] = ['lightness', 'chroma', 'hue'].map((part) =>
      Number(read(`ramp--${part}--${step}`)),
    );
    const expected = [lightness, chroma * 0.1, 100 + hue * 100].map((value) => Number(value.toFixed(5)));
    assert.equal(shades[`base-${step}`].oklch, `oklch(${expected.join(' ')})`);
  }
});

for (const [name, colors] of Object.entries({ default: defaults, luksic })) {
  test(`the shades of the theme "${name}" are those of a browser`, () => {
    const shades = deriveShades(colors);
    assert.equal(Object.keys(shades).length, 50);
    for (const family of families) {
      const own = steps.map((step) => shades[`${family}-${step}`].hex).join(' ');
      assert.equal(own, measured[name][family]);
    }
  });
}

test('one color can be written in both ways', () => {
  assert.deepEqual(toShade('#FFF'), { hex: '#ffffff', oklch: 'oklch(1 0 0)' });
  assert.deepEqual(toShade('#000000'), { hex: '#000000', oklch: 'oklch(0 0 0)' });
  assert.deepEqual(toShade('oklch(58% .15 496deg)'), toShade('oklch(0.58 0.15 136)'));
  assert.equal(toShade('#00c9a7').hex, '#00c9a7');
});

test('what is no color is refused', () => {
  const wrong = [
    '',
    'red',
    '#12345',
    '#a7c24880',
    'oklch(0.5 0.1)',
    'oklch(2 0.1 0)',
    'oklch(0.5 5 0)',
    'oklch(0.5 0.1 0 / 1)',
    'var(--x)',
  ];
  for (const text of wrong) assert.throws(() => toShade(text), TypeError, text);
});
