/**
 * Fails when a prerendered page links to an internal URL that the build does not serve.
 * Checks every href="/..." in dist/public/**.html against the files in dist/public: a route must
 * have an index.html, an asset must exist. Run after `npm run build`: `npm run check:links`.
 *
 * Note: only links present in the prerendered HTML are seen. Links that appear after client-side
 * interaction (an open mega menu, a later demo step) are covered by the nav data, which renders
 * the same hrefs on every page (desktop menu panels are rendered on demand, the footer is static).
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { ROOT } from "./lib/routes.mjs";

const DIST = path.join(ROOT, "dist/public");

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (name.endsWith(".html")) out.push(full);
  }
  return out;
}

function served(urlPath) {
  const clean = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  if (clean === "/" || clean === "") return true;
  const rel = clean.replace(/^\/+/, "");
  const target = path.join(DIST, rel);
  if (/\.[a-z0-9]{2,5}$/i.test(rel)) return existsSync(target);
  return existsSync(path.join(target, "index.html")) || existsSync(`${target.replace(/\/$/, "")}.html`);
}

const broken = new Map();
const pages = walk(DIST);
for (const file of pages) {
  const html = readFileSync(file, "utf8");
  for (const m of html.matchAll(/href="(\/(?!\/)[^"]*)"/g)) {
    const href = m[1].replace(/&amp;/g, "&");
    if (!served(href)) {
      const from = "/" + path.relative(DIST, file).replace(/index\.html$/, "");
      if (!broken.has(href)) broken.set(href, new Set());
      broken.get(href).add(from);
    }
  }
}

if (broken.size) {
  for (const [href, from] of broken) console.error(`broken: ${href}  (from ${[...from].slice(0, 3).join(", ")}${from.size > 3 ? ` +${from.size - 3}` : ""})`);
  console.error(`check:links: ${broken.size} broken internal link(s) across ${pages.length} pages`);
  process.exit(1);
}
console.log(`check:links: all internal links resolve (${pages.length} pages)`);
