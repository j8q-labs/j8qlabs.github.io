// Renders a LinkedIn carousel (an HTML file of 1080x1350 .slide sections) to a PDF
// next to it, using headless Chrome.
//
//   node scripts/build-carousel.mjs docs/carousels/<name>.html
//
// Set CHROME to the Chrome binary if it isn't at the macOS default path.
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const CHROME = process.env.CHROME
  ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const input = process.argv[2];
if (!input || !input.endsWith('.html')) {
  console.error('Usage: node scripts/build-carousel.mjs docs/carousels/<name>.html');
  process.exit(2);
}
const html = resolve(input);
if (!existsSync(html)) {
  console.error(`No such file: ${html}`);
  process.exit(2);
}
if (!existsSync(CHROME)) {
  console.error(`Chrome not found at ${CHROME}. Set CHROME to its path.`);
  process.exit(2);
}

const pdf = html.replace(/\.html$/, '.pdf');
execFileSync(CHROME, [
  '--headless',
  '--disable-gpu',
  '--no-pdf-header-footer',
  '--allow-file-access-from-files',
  // Gives the Inter web font time to load before printing.
  '--virtual-time-budget=10000',
  `--print-to-pdf=${pdf}`,
  pathToFileURL(html).href,
], { stdio: ['ignore', 'ignore', 'inherit'] });

if (!existsSync(pdf) || statSync(pdf).size === 0) {
  console.error(`Chrome did not write ${pdf}`);
  process.exit(1);
}
console.log(`Wrote ${pdf} (${Math.round(statSync(pdf).size / 1024)} KB)`);
