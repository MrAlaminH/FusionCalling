import { glossaryTerms, slugifyTerm } from "@/lib/glossary";
import { industries } from "@/lib/industries";
import { comparisons } from "@/lib/comparisons";
import { blogPosts } from "@/lib/blog-posts";
import { whitelabelProviders } from "@/lib/whitelabel-providers";
import { docSections } from "@/app/docs/doc-sections";

export type Result = {
  type:
    | "Glossary"
    | "Industry"
    | "Comparison"
    | "Page"
    | "Blog"
    | "Provider"
    | "Docs";
  title: string;
  description: string;
  href: string;
};

// Small static-catalog of marketing pages we want searchable. Kept inline
// (rather than e.g. scanning the app router tree) so the result copy is
// intentional and on-brand.
const PAGES: Result[] = [
  {
    type: "Page",
    title: "White-Label AI Voice Agents",
    description:
      "Resell AI voice agents under your own brand. Import Vapi, Retell, and ElevenLabs agents; keep 100% of revenue.",
    href: "/whitelabel",
  },
  {
    type: "Page",
    title: "Pricing — AI Phone Call Automation",
    description:
      "Plans from $149/month with 500–2,100 included minutes. No long-term contracts. 3-day free trial on every plan.",
    href: "/pricing",
  },
  {
    type: "Page",
    title: "AI Phone Call Receptionist Explainer",
    description:
      "Plain-English guide to the AI phone call receptionist: how voice agents answer and place calls, the tech behind them, and results.",
    href: "/ai-phone-call-receptionist",
  },
  {
    type: "Page",
    title: "Voice Throughput Calculator",
    description:
      "Calculate your AI voice call throughput. Plan lead processing and forecast call volumes for Vapi and Retell.",
    href: "/calculator",
  },
  {
    type: "Page",
    title: "Fusion Calling Documentation",
    description:
      "Technical docs: API reference, agent configuration, lead management, SMS messaging, and admin tools.",
    href: "/docs",
  },
  {
    type: "Page",
    title: "About Fusion Calling",
    description:
      "Fusion Calling builds human-like AI voice agents that automate inbound and outbound calls. Founded 2025.",
    href: "/about",
  },
];

// Build the searchable catalog once at module load. Cheap (a few hundred items)
// and keeps request handling pure.
export const CATALOG: Result[] = [
  ...PAGES,
  ...glossaryTerms.map((t) => ({
    type: "Glossary" as const,
    title: t.term,
    description: t.definition,
    href: `/glossary/${slugifyTerm(t.term)}`,
  })),
  ...industries.map((i) => ({
    type: "Industry" as const,
    title: `AI Voice for ${i.name}`,
    description: i.subtitle,
    href: `/industries/${i.slug}`,
  })),
  ...comparisons.map((c) => ({
    type: "Comparison" as const,
    title: `${c.competitorName} vs Fusion Calling`,
    description: c.subtitle,
    href: `/alternative/${c.slug}`,
  })),
  ...blogPosts.map((p) => ({
    type: "Blog" as const,
    title: p.title,
    description: p.description,
    href: `/blog/${p.slug}`,
  })),
  ...whitelabelProviders.map((p) => ({
    type: "Provider" as const,
    title: p.title,
    description: p.description,
    href: `/whitelabel/${p.slug}`,
  })),
  // Both levels: section pages, plus each highlight's deep link (its href
  // already carries the #anchor — never append another).
  ...docSections.map((s) => ({
    type: "Docs" as const,
    title: s.title,
    description: s.description,
    href: s.href,
  })),
  ...docSections.flatMap((s) =>
    s.highlights.map((h) => ({
      type: "Docs" as const,
      title: h.label,
      description: s.description,
      href: h.href,
    })),
  ),
];

export const TYPE_BADGE: Record<Result["type"], string> = {
  Glossary: "bg-brand/10 text-brand-light border-brand/30",
  Industry: "bg-blue-500/10 text-blue-300 border-blue-500/30",
  Comparison: "bg-purple-500/10 text-purple-300 border-purple-500/30",
  Page: "bg-gray-500/10 text-gray-300 border-gray-500/30",
  Blog: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
  Provider: "bg-amber-500/10 text-amber-300 border-amber-500/30",
  Docs: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
};
