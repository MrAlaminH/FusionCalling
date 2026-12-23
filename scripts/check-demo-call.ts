// Self-check: demo-call input validation rejects prototype keys, bad phones,
// unbounded strings and non-object bodies before they reach Vapi.
// Run: npx --yes tsx scripts/check-demo-call.ts
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  isValidDemoPhone,
  resolveDemoAgent,
  validateDemoCall,
} from "../lib/demo-call-validation";

const validBody = {
  phoneNumber: "+14155550123",
  name: "Ada Lovelace",
  email: "ada@example.com",
  selectedAgent: "real-estate",
};

// Happy path: valid submission is accepted.
const valid = validateDemoCall(validBody);
assert.ok(valid, "valid body should be accepted");
assert.equal(valid.phoneNumber, "+14155550123");
assert.equal(valid.agentId, resolveDemoAgent("real-estate"));

// Phones: missing/short/non-NANP/whitespace padded.
assert.equal(validateDemoCall({ ...validBody, phoneNumber: "" }), null);
assert.equal(validateDemoCall({ ...validBody, phoneNumber: "123" }), null);
assert.equal(validateDemoCall({ ...validBody, phoneNumber: "+447911123456" }), null);
assert.equal(validateDemoCall({ ...validBody, phoneNumber: "14155550123" }), null);
assert.equal(isValidDemoPhone(" +14155550123 "), true);
assert.equal(validateDemoCall({ ...validBody, phoneNumber: "  +14155550123  " })?.phoneNumber, "+14155550123");
// The exact inputs the old client gate (`length >= 10`) let through but the
// server rejects: 10 bare digits, and +1 followed by only 9 digits.
assert.equal(isValidDemoPhone("1234567890"), false);
assert.equal(isValidDemoPhone("+1234567890"), false);
assert.equal(isValidDemoPhone("+12125550123"), true);

// Agents: prototype keys and non-strings are rejected.
for (const key of ["constructor", "__proto__", "toString", "", 42]) {
  assert.equal(resolveDemoAgent(key), undefined, `agent key ${String(key)} must be rejected`);
  assert.equal(validateDemoCall({ ...validBody, selectedAgent: key }), null);
}

// Names: 100 chars after trim accepted, 101 rejected.
assert.ok(validateDemoCall({ ...validBody, name: "a".repeat(100) }));
assert.equal(validateDemoCall({ ...validBody, name: "a".repeat(101) }), null);
assert.equal(validateDemoCall({ ...validBody, name: "" })?.name, "");

// Emails: empty accepted, malformed/too-long rejected.
assert.equal(validateDemoCall({ ...validBody, email: "" })?.email, "");
assert.equal(validateDemoCall({ ...validBody, email: "not-an-email" }), null);
assert.equal(validateDemoCall({ ...validBody, email: `${"a".repeat(250)}@b.co` }), null);

// Bodies: null/array rejected. Trimming is returned.
assert.equal(validateDemoCall(null), null);
assert.equal(validateDemoCall([]), null);
assert.equal(validateDemoCall({ ...validBody, name: "  Ada  ", email: " ada@example.com " })?.name, "Ada");
assert.equal(validateDemoCall({ ...validBody, email: " ada@example.com " })?.email, "ada@example.com");

// The client slider must gate on the same predicate the webhook enforces —
// a re-inlined looser rule would send visitors through a doomed countdown.
const heroForm = readFileSync(
  new URL("../components/sub/HeroForm.tsx", import.meta.url),
  "utf8"
);
assert.match(
  heroForm,
  /import\s+\{[^}]*isValidDemoPhone[^}]*\}\s+from\s+"@\/lib\/demo-call-validation"/,
  "HeroForm must gate the slider with the server predicate isValidDemoPhone"
);

console.log("check-demo-call: all demo-call validation asserts passed");
