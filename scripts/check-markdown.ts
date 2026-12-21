/**
 * Characterization asserts for lib/markdown-negotiation.ts — the Edge-runtime
 * HTML→Markdown converter behind Accept: text/markdown (middleware.ts). Pins
 * current behavior, including known gaps, so regex edits fail loudly:
 *   - decodeEntities replaces &amp; first, so &amp;lt; double-decodes to "<".
 *   - converter rule order drops tables/blockquote prefixes/list bullets and
 *     strips escaped tags inside <pre>.
 * middleware.ts itself is not unit-testable here (Edge runtime, no test
 * runner); its gating calls wantsMarkdown/decodeEntities, covered below.
 * Run: npm run check:markdown
 * Plan 014 fixed wantsMarkdown q-parsing (q=0 refusal, wildcards never
 * match) — its asserts now pin the fixed behavior.
 */
import assert from "node:assert/strict";
import {
  decodeEntities,
  estimateTokens,
  htmlFragmentToMarkdown,
  htmlToMarkdownDocument,
  wantsMarkdown,
} from "../lib/markdown-negotiation";

// --- wantsMarkdown (lib/markdown-negotiation.ts:23-34; q-aware media-range
// match. Plan 014 fixed q-parsing: was substring match that accepted q=0) ---
assert.equal(wantsMarkdown(null), false);
assert.equal(wantsMarkdown("text/html"), false);
assert.equal(wantsMarkdown("text/markdown"), true);
assert.equal(wantsMarkdown("text/html, text/markdown;q=0.9"), true);
assert.equal(wantsMarkdown("Text/Markdown"), true); // case-insensitive
// q=0 / q=0.0 are refusals (Plan 014; previously pinned as known gap).
assert.equal(wantsMarkdown("text/markdown;q=0"), false);
assert.equal(wantsMarkdown("text/markdown;q=0.0"), false);
assert.equal(wantsMarkdown("text/markdown; q=0.5"), true); // space before params
// Wildcards must NOT imply markdown — browsers send */*;q=0.8 on navigation.
assert.equal(wantsMarkdown("text/html,application/xhtml+xml,*/*;q=0.8"), false);
assert.equal(wantsMarkdown("text/plain;q=1"), false);

// --- decodeEntities (:91-107; &amp; replaced first) ---
assert.equal(decodeEntities("&amp;"), "&");
assert.equal(decodeEntities("&lt;tag&gt;"), "<tag>");
assert.equal(decodeEntities("&quot;"), '"');
assert.equal(decodeEntities("&#39;"), "'");
assert.equal(decodeEntities("&apos;"), "'");
assert.equal(decodeEntities("&nbsp;"), " ");
assert.equal(decodeEntities("&#65;"), "A");
assert.equal(decodeEntities("&#x41;"), "A");
// BUG?: double-decode — &amp; runs first, so the &lt; produced here decodes
// again to "<". Pin as current behavior until the decode-order fix lands.
assert.equal(decodeEntities("&amp;lt;"), "<");

// --- estimateTokens (:18-20, ~len/4, min 1) ---
assert.equal(estimateTokens(""), 1);
assert.equal(estimateTokens("abcd"), 1);
assert.equal(estimateTokens("123456789"), 3);

// --- htmlFragmentToMarkdown (:114-201) ---
// Headings → # levels (:137-140).
assert.equal(htmlFragmentToMarkdown("<h2>Hi</h2>"), "## Hi");
// Heading not glued to preceding text (:199).
assert.equal(htmlFragmentToMarkdown("<p>Intro</p><h2>Next</h2>"), "Intro\n\n## Next");
// br → newline (:135).
assert.equal(htmlFragmentToMarkdown("<p>a<br>b</p>"), "a\nb");
// <pre> → fenced block, entities decoded (:144-147). &amp; decodes fine...
assert.equal(htmlFragmentToMarkdown("<pre>plain &amp; simple</pre>"), "```\nplain & simple\n```");
// BUG?: ...but &lt;/&gt; decode early (:146) and the decoded angle brackets are
// then re-stripped as pseudo-tags by the generic tag strip (:191), so code
// samples containing escaped tags come out empty. Live agent-output gap —
// pin as current behavior until the decode-order fix lands.
assert.equal(htmlFragmentToMarkdown("<pre>&lt;div&gt;</pre>"), "```\n\n```");
// Inline <code> → backticks (:148).
assert.equal(
  htmlFragmentToMarkdown("<p>Use <code>npm run build</code> now</p>"),
  "Use `npm run build` now"
);
// BUG?: tables are dropped entirely — the block-close rule (:136) converts
// </tr> to a newline before the table rule (:151) runs, so no rows match and
// the whole table collapses to "". Pipe rows are unreachable; agents lose all
// table content. Live agent-output gap — pin as current behavior until the
// conversion-order fix lands.
const table = htmlFragmentToMarkdown(
  "<table><tr><th>A</th><th>B</th></tr><tr><td>1</td><td>2</td></tr></table>"
);
assert.equal(table, "");
assert.ok(!table.includes("|"));
// script/style/noscript/comments carry no content (:129-132).
assert.equal(
  htmlFragmentToMarkdown(
    "<script>alert(1)</script><style>.a{color:red}</style><noscript>enable js</noscript><!-- hidden -->visible"
  ),
  "visible"
);
// sr-only nodes dropped (:123-126).
assert.equal(
  htmlFragmentToMarkdown('<div class="sr-only">Skip to content</div><p>Main</p>'),
  "Main"
);
// header/footer/nav/form landmarks dropped (:118-121).
assert.equal(
  htmlFragmentToMarkdown("<header>Top</header><nav>Menu</nav><p>Body</p><footer>Bottom</footer>"),
  "Body"
);
assert.equal(htmlFragmentToMarkdown("<form>Signup</form>"), "");
// Links: normal, in-page anchor → label only, empty label falls back to href (:172-179).
assert.equal(
  htmlFragmentToMarkdown("<p>See <a href=\"/features\">Features</a></p>"),
  "See [Features](/features)"
);
assert.equal(htmlFragmentToMarkdown('<a href="#top">Top</a>'), "Top");
assert.equal(htmlFragmentToMarkdown('<a href="/x"></a>'), "[/x](/x)");
// Images: with alt kept, without alt dropped (:180-186).
assert.equal(
  htmlFragmentToMarkdown('<p><img src="/pic.png" alt="Photo"></p>'),
  "![Photo](/pic.png)"
);
assert.equal(htmlFragmentToMarkdown('<p>x <img src="/x.png"> y</p>'), "x y");
// Bold/italic, both tag spellings (:187-188).
assert.equal(
  htmlFragmentToMarkdown("<p><strong>Bold</strong> and <i>It</i></p>"),
  "**Bold** and *It*"
);
// BUG?: blockquote "> " prefixes are unreachable — the block-close rule
// (:136) converts </blockquote> to a newline before the blockquote rule
// (:141) can match, so quotes render as plain text. Live agent-output gap —
// pin as current behavior until the conversion-order fix lands.
assert.equal(
  htmlFragmentToMarkdown("<blockquote>Line one\nLine two</blockquote>"),
  "Line one\nLine two"
);
// BUG?: list bullets ("- ") are unreachable — the block-close rule (:136)
// converts </li> to a newline before the <li> rule (:168) can match, so list
// items render as plain lines and list structure is lost. Live agent-output
// gap — pin as current behavior until the conversion-order fix lands.
assert.equal(
  htmlFragmentToMarkdown("<ul><li>Alpha</li><li>Beta</li></ul>"),
  "Alpha\nBeta"
);
assert.equal(htmlFragmentToMarkdown("<ol><li>One</li></ol>"), "One");

// --- htmlToMarkdownDocument (:206-224) ---
// Full document: frontmatter (title/description/image order) + body.
assert.equal(
  htmlToMarkdownDocument(
    '<html><head><title>Doc</title><meta name="description" content="Desc"><meta property="og:image" content="https://x/img.png"></head><body><h1>Hello</h1><p>World</p></body></html>'
  ),
  '---\ntitle: "Doc"\ndescription: "Desc"\nimage: "https://x/img.png"\n---\n\n# Hello\nWorld'
);
// Title precedence: meta name=title > og:title > <title> (:61-63).
assert.equal(
  htmlToMarkdownDocument(
    '<html><head><title>Fallback</title><meta property="og:title" content="OG Title"><meta name="title" content="Meta Title"></head><body><p>B</p></body></html>'
  ),
  '---\ntitle: "Meta Title"\n---\n\nB'
);
assert.equal(
  htmlToMarkdownDocument(
    '<html><head><title>Fallback</title><meta property="og:title" content="OG Title"></head><body><p>B</p></body></html>'
  ),
  '---\ntitle: "OG Title"\n---\n\nB'
);
// Description: meta name > og:description fallback (:64).
assert.equal(
  htmlToMarkdownDocument(
    '<html><head><meta property="og:description" content="OG Desc"></head><body><p>B</p></body></html>'
  ),
  '---\ndescription: "OG Desc"\n---\n\nB'
);
// No meta → no frontmatter block (:216-218).
const noMeta = htmlToMarkdownDocument("<p>Just text</p>");
assert.equal(noMeta, "Just text");
assert.ok(!noMeta.includes("---"));
// Meta content with quotes truncates at the quote: content=["']([^"']*)["']
// cannot capture " or ' (:41-44), so yamlEscape's quote branch (:107-109) is
// unreachable via meta content. Pin truncation as current behavior.
assert.equal(
  htmlToMarkdownDocument(
    `<html><head><meta name='title' content='He said "hi"'></head><body><p>B</p></body></html>`
  ),
  '---\ntitle: "He said"\n---\n\nB'
);
// JSON-LD blocks appended as a fenced json section (:220-222).
assert.equal(
  htmlToMarkdownDocument(
    '<script type="application/ld+json">{"@type":"WebSite","name":"X"}</script><p>B</p>'
  ),
  'B\n\n```json\n{"@type":"WebSite","name":"X"}\n```'
);
// Content landmark preference: main > article > body (:82-89).
assert.equal(
  htmlToMarkdownDocument(
    "<html><body><main>In Main</main><article>In Article</article></body></html>"
  ),
  "In Main"
);
assert.equal(
  htmlToMarkdownDocument("<body><article>In Article</article></body>"),
  "In Article"
);

console.log("check-markdown: converter behavior matches current pins");
