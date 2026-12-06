// Checks the built site: every internal link, image, script and stylesheet
// must resolve to a file in the output directory, and every page must have
// exactly one <h1> and a <title>. Exits 1 and lists each problem otherwise.
//
// Usage: node scripts/check-links.mjs _site
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import path from "node:path";

const outDir = process.argv[2];
if (!outDir || !existsSync(outDir)) {
  console.error(`check-links: output directory "${outDir}" not found. Run the build first.`);
  process.exit(2);
}

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith(".html") ? [full] : [];
  });
}

// Pages copied through untouched keep their own markup rules.
const standalone = new Set(["reports/ml-governance-whitepaper.html"]);

function resolves(ref, fromFile) {
  const clean = decodeURI(ref.split("#")[0].split("?")[0]);
  if (clean === "") return true; // same-page anchor
  const target = clean.startsWith("/")
    ? path.join(outDir, clean)
    : path.join(path.dirname(fromFile), clean);
  if (existsSync(target) && statSync(target).isFile()) return true;
  return existsSync(path.join(target, "index.html"));
}

const problems = [];
const pages = htmlFiles(outDir);
for (const file of pages) {
  const rel = path.relative(outDir, file);
  const html = readFileSync(file, "utf8");
  const refs = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|data:|#)/.test(ref)) continue;
    if (!resolves(ref, file)) problems.push(`${rel}: broken link ${ref}`);
  }
  if (standalone.has(rel)) continue;
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1s !== 1) problems.push(`${rel}: has ${h1s} <h1> elements, expected 1`);
  if (!/<title>[^<]+<\/title>/.test(html)) problems.push(`${rel}: missing <title>`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\ncheck-links: ${problems.length} problem(s) in ${pages.length} pages.`);
  process.exit(1);
}
console.log(`check-links: ${pages.length} pages, no broken internal links.`);
