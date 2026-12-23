import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { CATALOG, TYPE_BADGE, type Result } from "@/lib/search-catalog";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search Fusion Calling's voice AI glossary, industry guides, platform comparisons, and documentation.",
  // No canonical on purpose: a noindex page declaring a canonical sends
  // contradictory signals (index directive vs. canonical target). noindex +
  // follow alone is the correct combination here, and /search is excluded
  // from the XML sitemap for the same reason.
  robots: { index: false, follow: true },
};

function scoreResult(result: Result, q: string): number {
  const haystack = `${result.title} ${result.description}`.toLowerCase();
  if (!haystack.includes(q)) return 0;
  // Title matches rank higher than description matches.
  const titleHits = result.title.toLowerCase().split(q).length - 1;
  const descHits = result.description.toLowerCase().split(q).length - 1;
  return titleHits * 10 + descHits;
}

function search(q: string): Result[] {
  const query = q.trim().toLowerCase();
  if (query.length < 2) return [];
  return CATALOG.map((r) => ({ r, score: scoreResult(r, query) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 30)
    .map((x) => x.r);
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string | string[] };
}) {
  // A duplicated query key (`/search?q=a&q=b`) delivers `q` as string[]; use
  // the first value instead of crashing on .trim() (same pattern as
  // app/whitelabel/onboarding/page.tsx). The Array.isArray(searchParams.q)
  // literal is asserted by scripts/check-search-catalog.ts.
  const rawQuery = Array.isArray(searchParams.q)
    ? (searchParams.q[0] ?? "")
    : (searchParams.q ?? "");
  const results = search(rawQuery);
  const hasQuery = rawQuery.trim().length >= 2;

  // Note: no JSON-LD is emitted on this page by design (see above).

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-black via-black to-gray-900 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 md:pt-36 md:pb-24">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 bg-gradient-to-r from-white via-orange-200 to-orange-400 bg-clip-text text-transparent">
            Search
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-8 md:mb-10 leading-relaxed">
            Find voice AI terms, industry guides, platform comparisons, and docs.
          </p>

          {/* Search form — GET so queries are shareable and back-button friendly */}
          <form role="search" method="get" action="/search" className="mb-10">
            <div className="flex gap-3">
              <input
                type="search"
                name="q"
                defaultValue={rawQuery}
                aria-label="Search Fusion Calling"
                placeholder="Search — e.g. ASR, AI receptionist, Vapi, real estate"
                autoFocus
                className="flex-1 bg-zinc-900 border border-brand/30 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-brand to-brand-strong text-white font-semibold rounded-xl hover:from-brand-strong hover:to-brand-strong transition"
              >
                Search
              </button>
            </div>
          </form>

          {/* Results */}
          {hasQuery && (
            <div>
              <p className="text-sm text-gray-500 mb-4">
                {results.length === 0
                  ? `No results for "${rawQuery}".`
                  : `${results.length} result${results.length === 1 ? "" : "s"} for "${rawQuery}".`}
              </p>

              {results.length > 0 && (
                <ul className="space-y-3">
                  {results.map((r) => (
                    <li key={`${r.type}-${r.href}`}>
                      <Link
                        href={r.href}
                        className="block glass-light rounded-xl p-5 border border-brand/20 hover:border-brand/40 transition group"
                      >
                        <div className="flex items-start justify-between gap-3 mb-1">
                          <h2 className="text-base md:text-lg font-semibold text-white group-hover:text-brand-light transition-colors">
                            {r.title}
                          </h2>
                          <span
                            className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${TYPE_BADGE[r.type]}`}
                          >
                            {r.type}
                          </span>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">
                          {r.description}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              {results.length === 0 && (
                <div className="glass-light rounded-xl p-8 border border-brand/20 text-center">
                  <p className="text-gray-400 mb-4">
                    Try a different term, or browse our most popular resources:
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Link href="/glossary" className="text-brand-light hover:text-brand transition-colors text-sm">
                      Voice AI Glossary →
                    </Link>
                    <Link href="/industries" className="text-brand-light hover:text-brand transition-colors text-sm">
                      Industries →
                    </Link>
                    <Link href="/alternative" className="text-brand-light hover:text-brand transition-colors text-sm">
                      Platform Comparisons →
                    </Link>
                    <Link href="/docs" className="text-brand-light hover:text-brand transition-colors text-sm">
                      Docs →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}

          {!hasQuery && (
            <div className="glass-light rounded-xl p-6 border border-brand/20">
              <p className="text-sm text-gray-400 mb-3">Popular searches:</p>
              <div className="flex flex-wrap gap-2">
                {[
                  "AI receptionist",
                  "ASR",
                  "Vapi",
                  "real estate",
                  "white label",
                  "HIPAA",
                ].map((term) => (
                  <Link
                    key={term}
                    href={`/search?q=${encodeURIComponent(term)}`}
                    className="text-xs px-3 py-1.5 rounded-full bg-brand/10 text-brand-light border border-brand/30 hover:bg-brand/20 transition-colors"
                  >
                    {term}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
