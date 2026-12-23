/**
 * Data-integrity checks for the content registries the UI renders from.
 * Run: npm run check:data
 */
import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import { comparisons, DISPLAY_ORDER } from "../lib/comparisons";
import {
  blogPosts,
  blogPostsByDate,
  getFeaturedPost,
  getRelatedPosts,
} from "../lib/blog-posts";
import { blogFaqs } from "../lib/blog-faqs";
import { authors } from "../lib/authors";
import { whitelabelProviders } from "../lib/whitelabel-providers";
import { whitelabelPlatforms } from "../lib/whitelabel-compare";
import {
  DIRECT_PLANS,
  FEATURE_UPDATES,
  LAUNCH,
  OFFER,
  WHOLESALE_PLANS,
  wholesalePricingSummary,
} from "../lib/product-facts";
import { SITE_URL } from "../lib/site-url";
import sitemapBuilder from "../app/sitemap";
import { industries } from "../lib/industries";
import * as pageFaqs from "../lib/page-faqs";

/** All .tsx file paths under a top-level repo dir, as "../app/..."-style relative strings. */
function tsxFilesUnder(dir: "app" | "components"): string[] {
  return readdirSync(new URL(`../${dir}`, import.meta.url), { recursive: true })
    .map(String)
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => `../${dir}/${f}`);
}

// Every curated related list must resolve to 3 real, non-self comparisons.
for (const c of comparisons) {
  const related = c.related ?? [];
  assert.equal(
    related.length,
    3,
    `${c.slug}: related must list exactly 3 slugs (got ${related.length})`
  );
  for (const slug of related) {
    assert.notEqual(slug, c.slug, `${c.slug}: related includes itself`);
    assert(
      comparisons.some((o) => o.slug === slug),
      `${c.slug}: related slug "${slug}" does not exist`
    );
  }
}

// Hub display order must cover every comparison exactly once — a typo'd or
// missing slug would silently misorder the /alternative hub (the sort is
// failure-soft by design, so the coverage gap is caught here instead).
{
  const seen = new Set<string>();
  for (const slug of DISPLAY_ORDER) {
    assert(
      comparisons.some((c) => c.slug === slug),
      `DISPLAY_ORDER: unknown comparison slug "${slug}"`
    );
    assert(!seen.has(slug), `DISPLAY_ORDER: duplicate slug "${slug}"`);
    seen.add(slug);
  }
  const missing = comparisons
    .map((c) => c.slug)
    .filter((slug) => !seen.has(slug));
  assert.equal(
    missing.length,
    0,
    `DISPLAY_ORDER: missing slugs — ${missing.join(", ")}`
  );
}

// /whitelabel/compare slices [0] as the highlighted Fusion column — keep it
// anchored first.
assert(
  whitelabelPlatforms[0]?.isFusion === true,
  "whitelabelPlatforms[0] must be the Fusion Calling entry (page slices [0] as the highlighted column)"
);

// Benchmarks exist only for the competitors with comparable internal data.
const BENCHMARKED = [
  "VoiceAIWrapper",
  "Synthflow",
  "Thinkrr",
  "ChatDash",
  "Vapify",
  "Voicerr",
];
const benchFile = readFileSync(
  new URL("../components/compare/BenchmarkTable.tsx", import.meta.url),
  "utf8"
);
for (const name of BENCHMARKED) {
  assert.ok(
    benchFile.includes(`"${name}"`) || benchFile.includes(`${name}:`),
    `BenchmarkTable: expected entry for ${name}`
  );
}

// Every post with a slug has FAQ data, its author (if set) resolves to a real
// author, and the meta description fits the ~160-char SERP limit.
for (const post of blogPosts) {
  assert.ok(
    blogFaqs[post.slug]?.length,
    `blogFaqs: missing entries for post "${post.slug}"`
  );
  assert(
    !post.author || authors.some((a) => a.slug === post.author),
    `${post.slug}: author "${post.author}" does not exist in lib/authors`
  );
  assert.ok(
    post.description.length <= 160,
    `${post.slug}: description is ${post.description.length} chars (max 160)`
  );
}
for (const slug of Object.keys(blogFaqs)) {
  assert(
    blogPosts.some((p) => p.slug === slug),
    `blogFaqs: key "${slug}" has no matching blog post`
  );
}

// FAQ registries in lib/page-faqs power page JSON-LD and the AI feed; an
// empty answer would ship a blank <Answer> to crawlers. One generic sweep over
// every export so new registries are covered without touching this file.
for (const [name, faqs] of Object.entries(pageFaqs)) {
  if (!Array.isArray(faqs)) continue;
  faqs.forEach((faq, i) => {
    assert.ok(
      faq.answer.trim().length > 0,
      `page-faqs: ${name}[${i}] ("${faq.question}") has an empty answer`
    );
  });
}

// Whitelabel registry: gohighlevel included (drives sitemap + cross-links).
assert(
  whitelabelProviders.some((p) => p.slug === "gohighlevel"),
  "whitelabelProviders: gohighlevel entry missing"
);
for (const p of whitelabelProviders) {
  assert.ok(p.faqs.length >= 4, `${p.slug}: expected at least 4 FAQs`);
  assert.ok(p.features.length >= 3, `${p.slug}: expected at least 3 features`);
}

// Slugs are unique inside each registry (they become routes and @ids).
for (const [name, registry] of [
  ["comparisons", comparisons],
  ["blogPosts", blogPosts],
  ["whitelabelProviders", whitelabelProviders],
] as const) {
  assert.equal(
    new Set(registry.map((x) => x.slug)).size,
    registry.length,
    `${name}: duplicate slugs`
  );
}

// Blog queries: date-sorted view agrees with the featured pick, dates parse,
// and related posts always resolve to 3 real, non-self posts.
assert.equal(blogPostsByDate[0], getFeaturedPost());
for (const post of blogPosts) {
  assert.ok(!Number.isNaN(Date.parse(post.date)), `${post.slug}: bad date`);
  const related = getRelatedPosts(post);
  assert.equal(related.length, 3, `${post.slug}: related must return 3`);
  assert(
    related.every((r) => r.slug !== post.slug),
    `${post.slug}: related includes itself`
  );
}

// Product facts flow through the comparison registry intact: the launch
// claim and feature-update cadence render verbatim from lib/product-facts,
// and the benchmark tables parse the "X vs Y" competitor value from it.
for (const c of comparisons) {
  assert(
    c.keyStatistics.timeToLaunch.startsWith(`${LAUNCH.guided} `),
    `${c.slug}: timeToLaunch must lead with the canonical "${LAUNCH.guided}" claim (got "${c.keyStatistics.timeToLaunch}")`
  );
  assert(
    c.keyStatistics.featureUpdates.startsWith(`${FEATURE_UPDATES} vs `) &&
      c.keyStatistics.featureUpdates.length >
        `${FEATURE_UPDATES} vs `.length,
    `${c.slug}: featureUpdates must be "${FEATURE_UPDATES} vs <competitor stat>" (got "${c.keyStatistics.featureUpdates}")`
  );
}

// Pricing registries are ordered and the FAQ prose summary matches the tiers.
for (let i = 1; i < WHOLESALE_PLANS.length; i++) {
  assert.ok(
    WHOLESALE_PLANS[i].price > WHOLESALE_PLANS[i - 1].price,
    `WHOLESALE_PLANS: prices must ascend (${WHOLESALE_PLANS[i].name})`
  );
}
for (let i = 1; i < DIRECT_PLANS.length; i++) {
  assert.ok(
    DIRECT_PLANS[i].price > DIRECT_PLANS[i - 1].price,
    `DIRECT_PLANS: prices must ascend (${DIRECT_PLANS[i].name})`
  );
}

// Launch claims: the canonical guided-launch fact is "24 hours"
// (lib/product-facts LAUNCH.guided). No registry or blog page may reintroduce
// a 7-day launch claim. First-sale milestones ("application to first sale in
// ~one week") are a different fact and are allowed.
// "guided"/"onboarding" catch prose variants like "7-day guided onboarding".
const LAUNCH_CLAIM_PATTERN =
  /7[- ]day (launch|setup|guided|onboarding)|launch (in|within) (about |around )?7 days|launch in around a week/i;
const launchClaimFiles: string[] = [
  "../lib/blog-posts.ts",
  "../lib/blog-faqs.ts",
  "../lib/whitelabel-case-studies.ts",
  "../lib/industries.ts",
];
for (const entry of readdirSync(new URL("../app/blog", import.meta.url), {
  recursive: true,
})) {
  if (String(entry).endsWith(".tsx")) launchClaimFiles.push(`../app/blog/${entry}`);
}
for (const rel of launchClaimFiles) {
  const src = readFileSync(new URL(rel, import.meta.url), "utf8");
  const match = src.match(LAUNCH_CLAIM_PATTERN);
  assert(
    !match,
    `${rel}: 7-day launch claim reintroduced ("${match?.[0]}") — use LAUNCH.guided ("24 hours") from lib/product-facts`
  );
}

// There is no money-back guarantee — and no N-day guarantee of any kind
// (owner decision 2026-11-19). An N-day-guarantee line slipped back in once
// through a paraphrase, so the sweep bans both spellings. The only trial
// fact is OFFER.trial ("3-day").
const GUARANTEE_PATTERNS: RegExp[] = [
  /money-back/i,
  /\b\d+[- ]day guarantee/i,
];
const moneybackFiles: string[] = [
  ...tsxFilesUnder("app"),
  ...tsxFilesUnder("components"),
  "../lib/blog-faqs.ts",
  "../lib/page-faqs.ts",
  "../lib/whitelabel-faqs.ts",
  "../lib/comparisons.ts",
  "../lib/whitelabel-compare.ts",
  "../lib/whitelabel-locations.ts",
  "../lib/industries.ts",
  "../lib/industry-seo.ts",
  "../lib/authors.ts",
  "../lib/blog-posts.ts",
  "../lib/glossary.ts",
  "../lib/product-facts.ts",
  "../scripts/generate-llms.ts",
];
for (const rel of moneybackFiles) {
  const src = readFileSync(new URL(rel, import.meta.url), "utf8");
  const match = GUARANTEE_PATTERNS.map((p) => src.match(p)).find(Boolean);
  assert(
    !match,
    `${rel}: N-day/money-back guarantee claim reintroduced ("${match?.[0]}") — there is no money-back/N-day guarantee (owner decision 2026-11-19); the trial is OFFER.trial ("3-day")`
  );
}

// Pickup-speed canon is "two rings" (PICKUP in lib/product-facts). Numeric
// variants ("first ring", "under a second" pickup) contradict it. The homepage
// call-flow narrative ("from the first ring to the completed follow-up") is a
// stage description, not a pickup claim, and its line is excluded by the
// lookahead below.
const pickupFiles: string[] = [
  ...tsxFilesUnder("app"),
  ...tsxFilesUnder("components"),
  "../lib/blog-faqs.ts",
  "../lib/page-faqs.ts",
  "../lib/whitelabel-faqs.ts",
  "../lib/comparisons.ts",
  "../lib/whitelabel-locations.ts",
  "../lib/industries.ts",
  "../lib/industry-seo.ts",
  "../lib/glossary.ts",
  "../scripts/generate-llms.ts",
];
for (const rel of pickupFiles) {
  const src = readFileSync(new URL(rel, import.meta.url), "utf8");
  const match = src.match(
    /first[- ]ring(?![^\n]*to the completed follow-up)|pickup.{0,20}under a second|answers every call in under a second/i
  );
  assert(
    !match,
    `${rel}: first-ring pickup claim reintroduced ("${match?.[0]}") — use PICKUP ("two rings") from lib/product-facts`
  );
}

// Provider support is included on every wholesale plan (whitelabel FAQ:
// "Vapi, Retell AI, and ElevenLabs out of the box"). A plan-card bullet that
// names a strict subset (e.g. "Vapi + Retell Support") contradicts every
// other surface, so plan-card files may not reintroduce one.
const PARTIAL_PROVIDER_PATTERN = /Vapi\s*\+\s*Retell(?!\s*\+\s*ElevenLabs)/;
for (const rel of [
  "../components/white-label/Pricing.tsx",
  "../app/deck/slides.tsx",
]) {
  const src = readFileSync(new URL(rel, import.meta.url), "utf8");
  const match = src.match(PARTIAL_PROVIDER_PATTERN);
  assert(
    !match,
    `${rel}: partial provider bullet ("${match?.[0]}") — provider support is on every plan; use "Vapi, Retell & ElevenLabs" (PROVIDERS.plus in lib/product-facts)`
  );
}

// The business pricing cards hardcode their prices; they must match
// DIRECT_PLANS in lib/product-facts or the cards and the JSON-LD diverge.
const pricingSection = readFileSync(
  new URL("../components/pricing-section.tsx", import.meta.url),
  "utf8"
);
for (const p of DIRECT_PLANS) {
  assert(
    pricingSection.includes(`monthly: ${p.price}`),
    `pricing-section.tsx: monthly price ${p.price} (${p.name}) drifted from DIRECT_PLANS`
  );
}

// llms.txt/llms-full.txt ship at build time, and AI assistants quote them for
// "what does it cost". The committed output must carry the live DIRECT_PLANS
// prices and the wholesale summary verbatim — a stale or hand-edited file
// here means the generator skipped lib/product-facts. Assert on the generated
// output (not the generator source), mirroring the pricing-card guard above.
const llmsFull = readFileSync(
  new URL("../public/llms-full.txt", import.meta.url),
  "utf8"
);
const homePricingLine = `Pricing: ${DIRECT_PLANS.map(
  (p) => `${p.name} $${p.price}/mo (${p.includedMinutes} min)`
).join(", ")}.`;
assert(
  llmsFull.includes(homePricingLine),
  "llms-full.txt: homepage pricing line drifted from DIRECT_PLANS — regenerate with npm run llms:gen"
);
assert(
  llmsFull.includes(wholesalePricingSummary()),
  "llms-full.txt: wholesale pricing summary drifted from product-facts — regenerate with npm run llms:gen"
);

// llms-full.txt is the AI-ingestion twin of the XML sitemap: it must cover
// every sitemap path (a missing page means agents can't see it), and it must
// not list anything the sitemap doesn't (a redirected or removed route would
// feed agents a dead URL). Both directions are asserted below.
const sitemapPaths = sitemapBuilder().map((entry) => entry.url.replace(SITE_URL, ""));
for (const path of sitemapPaths) {
  assert(
    llmsFull.includes(`URL: ${SITE_URL}${path}`),
    `llms-full.txt: sitemap path ${path} missing from the AI feed — add it to PAGES in scripts/generate-llms.ts`
  );
}
const urlLineRe = /^URL: (.+)$/gm;
let urlLine: RegExpExecArray | null;
while ((urlLine = urlLineRe.exec(llmsFull)) !== null) {
  const path = urlLine[1].replace(SITE_URL, "");
  assert(
    sitemapPaths.includes(path),
    `llms-full.txt: URL ${urlLine[1]} is not a sitemap path (redirected or removed route)`
  );
}

// public/ai.txt and public/pricing.md are generated from lib/product-facts
// (mirroring the llms-full asserts above): the committed output must carry the
// live prices and trial terms verbatim — a stale or hand-edited file here
// means the generator skipped lib/product-facts.
const aiTxt = readFileSync(new URL("../public/ai.txt", import.meta.url), "utf8");
const pricingMd = readFileSync(
  new URL("../public/pricing.md", import.meta.url),
  "utf8"
);
{
  const [aiStarter, aiPro, aiEnterprise] = DIRECT_PLANS;
  const plansWithSetupFee = DIRECT_PLANS.filter((p) => p.setupFee > 0);
  const expectedBusinessPlansLine = `business_plans: ${aiStarter.name} $${aiStarter.price}/mo (${aiStarter.includedMinutes} included minutes), ${aiPro.name} $${aiPro.price}/mo (${aiPro.includedMinutes} min), ${aiEnterprise.name} $${aiEnterprise.price}/mo (${aiEnterprise.includedMinutes} min) — month-to-month, ${OFFER.trial} free trial; ${plansWithSetupFee.map((p) => p.name).join(" and ")} carry a one-time setup fee.`;
  assert(
    aiTxt.includes(expectedBusinessPlansLine),
    "ai.txt: business_plans line drifted from DIRECT_PLANS/OFFER — regenerate with npm run llms:gen"
  );
}
for (const p of [...DIRECT_PLANS, ...WHOLESALE_PLANS]) {
  assert(
    pricingMd.includes(`Price: $${p.price}/month`),
    `pricing.md: price $${p.price}/month (${p.name}) drifted from product-facts — regenerate with npm run llms:gen`
  );
}

// Industry pages render missed-call math with the assumption lines and the
// result side by side, so the result must equal the product of the line
// values — a wrong product would be visibly wrong to readers.
function parseMathValue(v: string): number {
  const raw = v.replace(/[$,\s]/g, "");
  if (raw.endsWith("%")) return parseFloat(raw) / 100;
  return parseFloat(raw);
}
const industryMetaTitles = new Set<string>();
for (const ind of industries) {
  assert(ind.pricingMath, `${ind.slug}: missing pricingMath section`);
  const product = ind.pricingMath.lines
    .map((l) => parseMathValue(l.value))
    .reduce((acc, n) => acc * n, 1);
  const resultMatch = ind.pricingMath.result.match(/\$([\d,]+)/);
  assert(
    resultMatch,
    `${ind.slug}: pricingMath.result has no $amount ("${ind.pricingMath.result}")`
  );
  const resultNum = parseFloat(resultMatch[1].replace(/,/g, ""));
  assert(
    Math.abs(product - resultNum) / resultNum < 0.005,
    `${ind.slug}: pricingMath lines multiply to ${product} but result says ${resultNum}`
  );
  assert(
    !industryMetaTitles.has(ind.metaTitle),
    `${ind.slug}: duplicate metaTitle "${ind.metaTitle}"`
  );
  industryMetaTitles.add(ind.metaTitle);
}

// Navigation: every route must render the site navbar somewhere — in the page
// itself, in an ancestor layout, or via a template it delegates to
// (ProviderPageTemplate renders WhiteLabelNavbar). Chrome-less routes opt out
// explicitly below. Guards against new pages shipping unreachable-by-nav
// (the /about-and-siblings missing-navbar bug, fixed 2026-11).
const NAVBARLESS_OK = new Set([
  "deck/page.tsx", // standalone sales-deck viewer, no site chrome by design
]);
const appEntries = readdirSync(new URL("../app", import.meta.url), {
  recursive: true,
}).map(String);
const pageFiles = appEntries.filter(
  (f) => f === "page.tsx" || /\/page\.tsx$/.test(f)
);
const layoutNavbarDirs = appEntries
  .filter((f) => /\/layout\.tsx$/.test(f) || f === "layout.tsx")
  .filter((l) => {
    const src = readFileSync(new URL(`../app/${l}`, import.meta.url), "utf8");
    return /<Navbar|WhiteLabelNavbar/.test(src);
  })
  .map((l) => (l.includes("/") ? l.slice(0, l.lastIndexOf("/")) : ""));
for (const page of pageFiles) {
  if (NAVBARLESS_OK.has(page)) continue;
  const src = readFileSync(new URL(`../app/${page}`, import.meta.url), "utf8");
  const coveredInPage =
    /<Navbar|WhiteLabelNavbar|ProviderPageTemplate/.test(src);
  const dir = page.slice(0, page.lastIndexOf("/"));
  const coveredByLayout = layoutNavbarDirs.some(
    (l) => dir === l || dir.startsWith(`${l}/`)
  );
  assert(
    coveredInPage || coveredByLayout,
    `${page}: renders no navbar — add <Navbar /> (or an app-level layout with it), or add to NAVBARLESS_OK if chrome-less by design`
  );
}

console.log(
  `✓ ${comparisons.length} comparisons, ${industries.length} industries, ${blogPosts.length} posts with FAQs, ${whitelabelProviders.length} providers, ${pageFiles.length} pages navbar-covered — all data invariants hold`
);
