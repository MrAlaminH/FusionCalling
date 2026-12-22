/**
 * Asserts the exact current behavior of the SEO schema builders in
 * lib/seo.ts and lib/blog-schema.ts — object shape, @id wiring against the
 * SITE_URL constant they import, article-only OG gating, and defaults.
 * Catches canonical/@id drift without a served build (geo-check covers the
 * served pages; this covers the builders).
 * Run: npm run check:schema
 */
import assert from "node:assert/strict";
import {
  articleSchema,
  breadcrumbSchema,
  buildOpenGraph,
  faqSchema,
  offerSchema,
  webPageSchema,
} from "../lib/seo";
import { buildBlogGraph, buildPostMetadata } from "../lib/blog-schema";
import { blogPosts } from "../lib/blog-posts";
import { authors } from "../lib/authors";
import { CONTENT_LAST_UPDATED, SITE_URL } from "../lib/site-url";

// Real registry entries as fixtures (non-team author exercises the
// authorPerson Person-node path in buildBlogGraph).
const post = blogPosts[0];
const alamin = authors[0];

// faqSchema: exact shape with an id; no "@id" key without one.
assert.deepEqual(
  faqSchema([{ question: "Q", answer: "A" }], "https://x.test/#faq"),
  {
    "@type": "FAQPage",
    "@id": "https://x.test/#faq",
    mainEntity: [
      {
        "@type": "Question",
        name: "Q",
        acceptedAnswer: { "@type": "Answer", text: "A" },
      },
    ],
  }
);
assert.ok(!("@id" in faqSchema([{ question: "Q", answer: "A" }])));

// buildOpenGraph: website type never emits article-only fields, even when
// passed; canonical stays the raw path while the OG url is SITE_URL-resolved.
const ogWebsite = buildOpenGraph({
  title: "T",
  description: "D",
  path: "pricing",
  type: "website",
  publishedTime: "2026-01-01T00:00:00Z",
  modifiedTime: "2026-01-02T00:00:00Z",
  authors: ["A"],
});
assert.ok(ogWebsite.openGraph.url.endsWith("/pricing"));
assert.equal(ogWebsite.alternates.canonical, "pricing");
assert.ok(!("publishedTime" in ogWebsite.openGraph));
assert.ok(!("modifiedTime" in ogWebsite.openGraph));
assert.ok(!("authors" in ogWebsite.openGraph));
const ogArticle = buildOpenGraph({
  title: "T",
  description: "D",
  path: "/blog/x",
  type: "article",
  publishedTime: "2026-01-01T00:00:00Z",
});
assert.ok("publishedTime" in ogArticle.openGraph);

// articleSchema: @id wiring and defaults (team author, organization
// publisher, global content date).
const article = articleSchema({
  path: "/blog/x",
  name: "N",
  headline: "H",
  description: "D",
  datePublished: "2026-01-01",
});
assert.ok(article["@id"].endsWith("#article"));
assert.equal(article.author["@id"], `${SITE_URL}/team/voice-team#person`);
assert.ok(article.publisher["@id"].endsWith("/#organization"));
assert.equal(article.dateModified, CONTENT_LAST_UPDATED);

// offerSchema: price renders as a fixed two-decimal string in USD.
const offer = offerSchema({ name: "Starter", price: 149, path: "/pricing" });
assert.equal(offer.price, "149.00");
assert.equal(offer.priceCurrency, "USD");

// breadcrumbSchema: positions 1..n in input order, item URLs SITE_URL-prefixed.
const breadcrumb = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Pricing", path: "/pricing" },
]);
assert.deepEqual(
  breadcrumb.itemListElement.map((e) => e.position),
  [1, 2]
);
assert.ok(breadcrumb.itemListElement[1].item.endsWith("/pricing"));

// webPageSchema: @id suffix; breadcrumb key only when breadcrumbId is given.
const webpage = webPageSchema({
  path: "/pricing",
  name: "N",
  description: "D",
});
assert.ok(webpage["@id"].endsWith("#webpage"));
assert.ok(!("breadcrumb" in webpage));

// buildPostMetadata: title/description/canonical derive from the post record.
const meta = buildPostMetadata(post, alamin);
assert.equal(meta.title, post.metaTitle ?? post.title);
assert.equal(meta.description, post.description);
// publishedTime is emitted only on the article OG branch — proves the typing.
assert.ok(meta.openGraph && "publishedTime" in meta.openGraph);
assert.equal(meta.alternates?.canonical, `/blog/${post.slug}`);

// buildBlogGraph: a non-team authorPerson embeds its Person node keyed by the
// author's schema @id; without one the @graph carries no Person node.
const graphArgs = {
  slug: post.slug,
  title: post.title,
  description: post.description,
  image: post.image,
  datePublished: post.date,
  authorSchemaId: alamin.authorSchemaId,
  faqs: [
    {
      question: "What is white-label voice AI?",
      answer: "Voice AI agents resold under an agency's own brand.",
    },
  ],
};
const graphWith = buildBlogGraph({ ...graphArgs, authorPerson: alamin });
const personNode = graphWith["@graph"].find(
  (n) => n["@type"] === "Person"
) as { "@id": string } | undefined;
assert.ok(personNode, "authorPerson must add a Person node to the @graph");
assert.equal(personNode["@id"], alamin.authorSchemaId);
const graphSolo = buildBlogGraph(graphArgs);
assert.ok(!graphSolo["@graph"].some((n) => n["@type"] === "Person"));

console.log(
  `✓ schema builders hold: faq/openGraph/breadcrumb/webpage/article/offer + blog graph & metadata @id wiring against ${SITE_URL}`
);
