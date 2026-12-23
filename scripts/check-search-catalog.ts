// Runnable check for the /search catalog: derived entries must mirror the
// source registries exactly (counts, hrefs, no duplicates).
// Run: npx tsx scripts/check-search-catalog.ts
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CATALOG } from "../lib/search-catalog";
import { blogPosts } from "../lib/blog-posts";
import { whitelabelProviders } from "../lib/whitelabel-providers";
import { docSections } from "../app/docs/doc-sections";
import { glossaryTerms } from "../lib/glossary";
import { industries } from "../lib/industries";
import { comparisons } from "../lib/comparisons";

const byType = (type: string) => CATALOG.filter((r) => r.type === type);

// (1) Every href must be unique — a duplicate shadows one result in the UI.
const seen = new Map<string, string>();
const dupes: string[] = [];
for (const r of CATALOG) {
  if (seen.has(r.href)) dupes.push(`${r.href} (${seen.get(r.href)} + ${r.type})`);
  else seen.set(r.href, r.title);
}
assert.equal(dupes.length, 0, `Duplicate hrefs in search catalog:\n  ${dupes.join("\n  ")}`);

// (2) Per-type counts must equal their source registry lengths.
const docsCount =
  docSections.length + docSections.reduce((n, s) => n + s.highlights.length, 0);
const expected = {
  Blog: blogPosts.length,
  Provider: whitelabelProviders.length,
  Docs: docsCount,
  Glossary: glossaryTerms.length,
  Industry: industries.length,
  Comparison: comparisons.length,
  Page: 6,
};
const lines: string[] = [];
for (const [type, count] of Object.entries(expected)) {
  const actual = byType(type).length;
  assert.equal(actual, count, `${type}: catalog has ${actual}, registry has ${count}`);
  lines.push(`${type}=${actual}`);
}
console.log(`check-search-catalog: counts OK (${lines.join(", ")}, total=${CATALOG.length})`);

// (3) Spot-check hrefs actually derived from registry data.
assert.ok(CATALOG.some((r) => r.href === `/blog/${blogPosts[0].slug}`));
assert.ok(CATALOG.some((r) => r.href === `/whitelabel/${whitelabelProviders[0].slug}`));
assert.ok(
  CATALOG.some((r) => r.href === docSections[0].highlights[0].href),
  `missing highlight href ${docSections[0].highlights[0].href}`,
);

// (4) The /search page must keep its q-array normalization guard — a
// duplicated query key (`/search?q=a&q=b`) delivers `q` as string[], and
// calling .trim() on it is an unhandled TypeError on a public page.
const searchPage = readFileSync(
  new URL("../app/search/page.tsx", import.meta.url),
  "utf8"
);
assert.ok(
  searchPage.includes("Array.isArray(searchParams.q)"),
  "search page lost the q-array normalization guard — /search?q=a&q=b would 500"
);

console.log("check-search-catalog: all assertions OK");
