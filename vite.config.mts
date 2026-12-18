import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  const pkgRoot = import.meta.dirname;
  const outDir = process.env['NX_WORKSPACE_ROOT'] ? '../../dist/packages/olo-style' : './dist';

  return {
    root: pkgRoot,
    cacheDir: process.env['NX_WORKSPACE_ROOT'] ? '../../node_modules/.vite/packages/olo-style' : './node_modules/.vite',
    css: {
      transformer: 'lightningcss',
      lightningcss: {
        drafts: {
          customMedia: true,
        },
        // Match olo-style's native CSS baseline (light-dark(), oklch(from ...), round())
        // so Lightning CSS preserves native light-dark() for scoped .scheme-* subtrees.
        targets: {
          chrome: 125 << 16,
          edge: 125 << 16,
          firefox: 128 << 16,
          safari: (17 << 16) | (5 << 8),
          ios_saf: (17 << 16) | (5 << 8),
        },
      },
    },
    plugins: [
      {
        name: 'olo-style-copy-assets',
        generateBundle() {
          const spritePath = path.resolve(pkgRoot, 'src/generated/icons.svg');
          if (fs.existsSync(spritePath)) {
            this.emitFile({
              type: 'asset',
              fileName: 'icons.svg',
              source: fs.readFileSync(spritePath, 'utf-8'),
            });
          }
        },
      },
    ],
    build: {
      outDir,
      emptyOutDir: true,
      cssCodeSplit: true,
      cssMinify: 'lightningcss',
      cssTarget: ['chrome125', 'edge125', 'firefox128', 'safari17.5'],
      rollupOptions: {
        input: {
          index: path.resolve(pkgRoot, 'src/index.css'),
          layout: path.resolve(pkgRoot, 'src/entries/layout.css'),
          color: path.resolve(pkgRoot, 'src/entries/color.css'),
          type: path.resolve(pkgRoot, 'src/entries/type.css'),
          icon: path.resolve(pkgRoot, 'src/entries/icon.css'),
        },
        output: {
          assetFileNames: '[name][extname]',
        },
      },
    },
  };
});
