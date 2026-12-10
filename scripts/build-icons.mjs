// Generiert PNG-Icons aus public/icons/icon.svg (beliebige quadratische viewBox).
// Aufruf: npm run icons
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const here = path.dirname(fileURLToPath(import.meta.url));
const iconsDir = path.join(here, '..', 'public', 'icons');
const svg = await readFile(path.join(iconsDir, 'icon.svg'));
const viewBoxWidth = Number(/viewBox="[\d.]+ [\d.]+ ([\d.]+)/.exec(svg.toString())?.[1] ?? 128);

// 16–128 für manifest.json, 512 für das Add-on-Icon auf addons.mozilla.org
for (const size of [16, 32, 48, 64, 128, 512]) {
  const file = path.join(iconsDir, `icon-${size}.png`);
  // In Zielgröße (oder größer) rastern statt hochskalieren, damit nichts verschwimmt.
  const density = 72 * Math.max(1, size / viewBoxWidth);
  await sharp(svg, { density }).resize(size, size).png().toFile(file);
  console.log(`icons/icon-${size}.png geschrieben`);
}
