import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(__dirname, '../src');

// Primitive domains may only be referenced inside src/primitives/ and src/system/.
const PRIMITIVE_REF_PATTERN = /var\(\s*--(shade|ramp|grid|font|glyph)--[a-z0-9-]+/g;

// Allowed exceptions where a structural/layout unit or font primitive is intentionally referenced directly in mechanics.
const ALLOWED_DIRS = new Set(['primitives', 'system']);

function collectCssFiles(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectCssFiles(fullPath, files);
    } else if (entry.isFile() && entry.name.endsWith('.css')) {
      files.push(fullPath);
    }
  }
  return files;
}

const violations = [];
for (const file of collectCssFiles(srcDir)) {
  const rel = path.relative(srcDir, file).replaceAll(path.sep, '/');
  const topDir = rel.split('/')[0];
  if (ALLOWED_DIRS.has(topDir)) {
    continue;
  }

  const content = fs.readFileSync(file, 'utf-8');
  const lines = content.split('\n');
  lines.forEach((line, index) => {
    const matches = line.match(PRIMITIVE_REF_PATTERN);
    if (matches) {
      violations.push(
        `${rel}:${index + 1}: primitive token reference outside primitives/system -> ${matches.join(', ')}`,
      );
    }
  });
}

if (violations.length > 0) {
  console.error(`olo-style token lint failed:\n${violations.join('\n')}`);
  process.exit(1);
}

console.log('olo-style: token boundary lint passed.');
