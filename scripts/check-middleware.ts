/**
 * Characterization asserts for middleware.ts — the markdown-fetch orchestration
 * behind Accept: text/markdown (handleMarkdown). Pins current behavior so the
 * next edit cannot silently change fallbacks:
 *   - every gate/failure path (bypass, non-markdown, non-GET/HEAD, origin
 *     error/non-HTML/oversize/timeout) returns NextResponse.next()
 *     (`x-middleware-next: 1`), never undefined;
 *   - only an ok + text/html + ≤2MB origin converts, to the constructed
 *     markdown Response with its contract headers.
 * fetch is stubbed with a scripted queue + call recorder (no network). The
 * converter itself is pinned by check-markdown.ts; the expected markdown here
 * is hard-coded so a converter regression can't mask an orchestration break.
 * Run: npm run check:middleware
 */
import assert from "node:assert/strict";
import { NextRequest } from "next/server";
import { middleware } from "../middleware";
import {
  INTERNAL_BYPASS_HEADER,
  MARKDOWN_CONTENT_TYPE,
} from "../lib/markdown-negotiation";

const HTML =
  '<html><head><title>Doc</title></head><body><h1>Hello</h1></body></html>';
const MARKDOWN = '---\ntitle: "Doc"\n---\n\n# Hello';
const CAP = 2_097_152; // mirrors MAX_ORIGIN_BYTES (middleware.ts)

// --- fetch stub: scripted queue + call recorder (restored in finally) ---
const realFetch = globalThis.fetch;
type FetchCall = { input: string; accept: string | null; bypass: string | null };
let calls: FetchCall[] = [];
let scripted: Array<() => Response | Promise<Response>> = [];
async function stubFetch(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<Response> {
  const headers = new Headers(init?.headers);
  calls.push({
    input: String(input),
    accept: headers.get("accept"),
    bypass: headers.get(INTERNAL_BYPASS_HEADER),
  });
  const next = scripted.shift();
  if (!next) throw new Error("check-middleware: fetch called with nothing scripted");
  return await next();
}

// Every case involves at most one origin fetch, so queuing REPLACES the
// pending script and resets the call log — a leftover tripwire or count from
// an earlier case must never leak into the next one.
function queue(make: () => Response | Promise<Response>): void {
  scripted = [make];
  calls = [];
}

function mdRequest(opts?: {
  method?: string;
  headers?: Record<string, string>;
}): NextRequest {
  return new NextRequest("https://www.fusioncalling.com/pricing", {
    method: opts?.method ?? "GET",
    headers: { accept: "text/markdown", ...(opts?.headers ?? {}) },
  });
}

function htmlOrigin(status: number, body: string): Response {
  return new Response(body, {
    status,
    headers: { "content-type": "text/html" },
  });
}

// A gate case must not reach the origin at all: a success origin is queued as
// a tripwire — if middleware fetches anyway, it returns markdown and these
// asserts fail. A fallback case DID fetch (wantCalls pins how often).
async function assertPassthrough(
  label: string,
  wantCalls: number,
  requestOpts?: { method?: string; headers?: Record<string, string> }
): Promise<void> {
  const res = await middleware(mdRequest(requestOpts));
  assert.equal(res.status, 200, label);
  assert.equal(res.headers.get("x-middleware-next"), "1", label);
  assert.notEqual(res.headers.get("content-type"), MARKDOWN_CONTENT_TYPE, label);
  assert.equal(calls.length, wantCalls, `${label}: origin fetch count`);
}

async function main() {
  globalThis.fetch = stubFetch;
  try {
    // --- case 1: accept: */* (wildcards never negotiate markdown) ---
    queue(() => htmlOrigin(200, HTML));
    await assertPassthrough("case 1 */* passthrough", 0, {
      headers: { accept: "*/*" },
    });

    // --- case 2: origin 200 text/html → markdown Response + contract headers ---
    queue(() => htmlOrigin(200, HTML));
    const ok = await middleware(mdRequest());
    assert.equal(ok.status, 200, "case 2 status");
    assert.equal(ok.headers.get("content-type"), MARKDOWN_CONTENT_TYPE, "case 2 CT");
    assert.equal(ok.headers.get("vary"), "Accept", "case 2 vary");
    assert.equal(ok.headers.get("cache-control"), "public, max-age=3600", "case 2 CC");
    assert.equal(ok.headers.get("x-content-type-options"), "nosniff", "case 2 nosniff");
    assert.ok(Number(ok.headers.get("x-markdown-tokens")) > 0, "case 2 md tokens");
    assert.ok(Number(ok.headers.get("x-original-tokens")) > 0, "case 2 original tokens");
    assert.ok(ok.headers.get("content-signal"), "case 2 content-signal");
    assert.equal(await ok.text(), MARKDOWN, "case 2 body is converted markdown");
    assert.equal(calls.length, 1, "case 2 fetch count");
    // Loop-guard contract: internal fetch carries the bypass header + HTML accept.
    assert.equal(calls[0].bypass, "1", "case 2 internal bypass header");
    assert.equal(calls[0].accept, "text/html", "case 2 internal accept");
    assert.equal(calls[0].input, "https://www.fusioncalling.com/pricing", "case 2 same-origin fetch");

    // --- case 3: origin 500 → fallback (fetch DID happen) ---
    queue(() => htmlOrigin(500, "boom"));
    await assertPassthrough("case 3 origin 500 fallback", 1);

    // --- case 4: origin application/json → fallback ---
    queue(
      () =>
        new Response('{"ok":true}', {
          status: 200,
          headers: { "content-type": "application/json" },
        })
    );
    await assertPassthrough("case 4 json content-type fallback", 1);

    // --- case 5: streamed body > 2MB cap → fallback (cap-abort path) ---
    // Known gap: reader.cancel() itself is not observable here — undici does
    // not forward cancel from a consumed constructed-Response stream to the
    // source stream's cancel hook (verified: hook never fires, even after a
    // 1s race). The fallback OUTPUT below is still pinned (plan 014 precedent).
    queue(
      () =>
        new Response("x".repeat(CAP + 1), {
          status: 200,
          headers: { "content-type": "text/html" },
        })
    );
    await assertPassthrough("case 5 >2MB fallback", 1);

    // --- case 6: content-length fast path (99999999 header, tiny body) ---
    queue(
      () =>
        new Response("<p>tiny</p>", {
          status: 200,
          headers: { "content-type": "text/html", "content-length": "99999999" },
        })
    );
    await assertPassthrough("case 6 content-length fast-path fallback", 1);

    // --- case 7: fetch rejects (timeout simulation) → fallback ---
    queue(() =>
      Promise.reject(new DOMException("The operation was aborted.", "AbortError"))
    );
    await assertPassthrough("case 7 fetch rejection fallback", 1);

    // --- case 8: internal bypass header short-circuits (no origin fetch) ---
    queue(() => htmlOrigin(200, HTML));
    await assertPassthrough("case 8 bypass passthrough", 0, {
      headers: { [INTERNAL_BYPASS_HEADER]: "1" },
    });

    // --- case 9: POST + markdown accept → passthrough (method gate) ---
    queue(() => htmlOrigin(200, HTML));
    await assertPassthrough("case 9 POST passthrough", 0, { method: "POST" });

    // --- case 10: HEAD + markdown → converted contract, empty body ---
    queue(() => htmlOrigin(200, HTML));
    const head = await middleware(mdRequest({ method: "HEAD" }));
    assert.equal(head.status, 200, "case 10 status");
    assert.equal(head.headers.get("content-type"), MARKDOWN_CONTENT_TYPE, "case 10 CT");
    assert.ok(head.headers.get("x-markdown-tokens"), "case 10 tokens header present");
    assert.equal(await head.text(), "", "case 10 body discarded");
    assert.equal(calls.length, 1, "case 10 fetch count");
  } finally {
    globalThis.fetch = realFetch;
  }
  console.log("check-middleware: 10/10 orchestration cases match current pins");
}

main();
