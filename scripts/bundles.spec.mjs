import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { before, test } from 'node:test';
import { build } from 'vite';

const pkgRoot = path.resolve(import.meta.dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(pkgRoot, 'package.json'), 'utf-8'));
const bundles = ['index', 'layout', 'color', 'type', 'icon'];
const files = new Map();

before(async () => {
  // Build in memory, so the test doesn't depend on an up-to-date dist folder.
  const result = await build({
    root: pkgRoot,
    configFile: path.join(pkgRoot, 'vite.config.mts'),
    logLevel: 'warn',
    build: { write: false },
  });
  for (const file of [result].flat().flatMap(({ output }) => output)) {
    if (file.type === 'asset') {
      files.set(file.fileName, String(file.source));
    }
  }
});

test('every export points to a file that is built or in the package', () => {
  const targets = Object.values(pkg.exports).flatMap((entry) =>
    typeof entry === 'string' ? entry : Object.values(entry),
  );
  for (const target of targets) {
    const exists = target.startsWith('./dist/')
      ? files.has(target.slice('./dist/'.length))
      : fs.existsSync(path.join(pkgRoot, target));
    assert.ok(exists, `missing ${target}`);
  }
});

for (const name of bundles) {
  test(`${name}.css works on its own`, () => {
    const css = files.get(`${name}.css`);
    const defined = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1]));
    const required = [...css.matchAll(/var\(\s*(--[\w-]+)\s*\)/g)].map((match) => match[1]);
    const missing = [...new Set(required)].filter((token) => !defined.has(token));
    assert.deepEqual(missing, [], 'tokens without a definition or fallback');
  });

  test(`${name}.css needs no further compilation`, () => {
    const css = files.get(`${name}.css`);
    assert.doesNotMatch(css, /@custom-media|@media\s*\(--/);
    assert.doesNotMatch(css, /--lightningcss-/, 'light-dark() has to stay native for .scheme-* scopes');
  });
}

test('every shade takes the chroma step of its own family first', () => {
  const css = files.get('color.css').replace(/\s+/g, '');
  for (const family of ['neutral', 'base', 'structure', 'accent', 'signal']) {
    for (const step of [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]) {
      const shade = css.match(new RegExp(`--shade--${family}--${step}:([^;}]+)`))?.[1] ?? '';
      assert.ok(shade.includes(`var(--shade--${family}--chroma--${step},var(--ramp--chroma--${step}))`), shade);
      assert.ok(shade.includes(`var(--shade--${family}--shift)`), shade);
    }
  }
});
