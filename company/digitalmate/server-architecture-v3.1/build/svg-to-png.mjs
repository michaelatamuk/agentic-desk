import { readFileSync, readdirSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  console.error('playwright not found. Run `npm install playwright` here (or on NODE_PATH).');
  process.exit(1);
}

const dir = process.argv[2];
const outDir = process.argv[3];
const scale = Number(process.argv[4] ?? 3);
if (!dir || !outDir) {
  console.error('usage: node svg-to-png.mjs <svg dir> <out dir> [scale]');
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

const files = readdirSync(dir).filter(n => /\.svg$/i.test(n)).sort();
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: scale });

for (const f of files) {
  const svgPath = join(dir, f);
  const head = readFileSync(svgPath, 'utf8').slice(0, 400);
  const w = Number((/width="([0-9.]+)"/.exec(head) ?? [])[1]);
  const h = Number((/height="([0-9.]+)"/.exec(head) ?? [])[1]);
  await page.setViewportSize({ width: Math.ceil(w), height: Math.ceil(h) });
  await page.goto(pathToFileURL(svgPath).href);
  await page.evaluate(() => {
    const svg = document.documentElement;
    svg.style.display = 'block';
    svg.style.margin = '0';
    svg.style.background = '#fff';
  });
  const out = join(outDir, f.replace(/\.svg$/i, '.png'));
  await page.screenshot({ path: out, clip: { x: 0, y: 0, width: Math.ceil(w), height: Math.ceil(h) } });
  console.log(`${f} -> ${w}x${h} @${scale}x`);
}

await browser.close();
console.log('done', files.length);
