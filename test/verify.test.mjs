// What scripts/verify.mjs treats as a skip rather than a failure (#186): a DNSSEC value that differs from the list
// (nodes and regions measure differently, e.g. 360). A connection this runner cannot make is also a skip after one
// retry; that path needs a network and is covered by node scripts/verify.mjs <id>.
import { test } from "node:test";
import assert from "node:assert/strict";
import { dnssecVerdict } from "../scripts/verify.mjs";

test("a DNSSEC value that differs from the list is a skip for the list's next update", () => {
  const v = dnssecVerdict(false, true, "360");
  assert.equal(v.kind, "skip");
  assert.match(v.text, /dnssec is true \(list: false\)/);
  assert.match(v.text, /list pending update/);
  assert.equal(dnssecVerdict(true, true, "google").kind, "ok");
  assert.equal(dnssecVerdict(false, false, "alidns").kind, "ok");
});

test("the known node-dependent resolvers keep their own reason", () => {
  const v = dnssecVerdict(false, false, "cleanbrowsing");
  assert.equal(v.kind, "skip");
  assert.match(v.text, /dnssec not asserted/);
  assert.match(v.text, /GitHub runners/);
});
