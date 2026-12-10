/**
 * Loremfox-Build (esbuild): ein IIFE-Bundle (background.js) nach dist/
 * (keine ES-Module – Firefox MV3 Event-Pages laufen als klassische Scripts),
 * dazu public/ (manifest, _locales, icons) 1:1 kopiert.
 *
 * src/content/insert.ts wird nicht separat gebündelt: Die Funktion insertIntoPage steckt im
 * Background-Bundle und wird per scripting.executeScript({ func }) serialisiert und injiziert.
 *
 *   npm run build              einmal bauen (dist/ wird in-place überschrieben)
 *   npm run build -- --clean   dist/ vorher löschen
 *   npm run dev                watch-Modus (für web-ext run)
 */

import { cpSync, rmSync } from 'node:fs';
import esbuild from 'esbuild';

const watch = process.argv.includes('--watch');
if (process.argv.includes('--clean')) rmSync('dist', { recursive: true, force: true });

cpSync('public', 'dist', { recursive: true });

const options = {
  entryPoints: {
    background: 'src/background/main.ts',
  },
  outdir: 'dist',
  bundle: true,
  format: 'iife',
  target: 'firefox142',
  minify: true,
  logLevel: 'info',
};

if (watch) {
  await (await esbuild.context(options)).watch();
} else {
  await esbuild.build(options);
}
