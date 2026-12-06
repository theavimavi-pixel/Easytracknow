import test from "node:test";
import assert from "node:assert/strict";
import worker from "../worker.js";

const env = {};
const ctx = { waitUntil() {} };
const call = (path, init, e = env) => worker.fetch(new Request("https://example.test" + path, init), e, ctx);

test("worker serves /api/health", async () => {
  const res = await call("/api/health");
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.ok, true);
  assert.equal(data.data_mode, "DEMO");
});

test("worker routes /api/search", async () => {
  const res = await call("/api/search?q=90001");
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.ok(Array.isArray(data.trains));
});

test("worker routes /api/train/:id/status and /route with the id param", async () => {
  const status = await call("/api/train/90001/status");
  assert.equal(status.status, 200);
  assert.equal((await status.json()).status, "SCHEDULED");
  const route = await call("/api/train/90001/route");
  assert.equal(route.status, 200);
  const bad = await call("/api/train/abc/status");
  assert.equal(bad.status, 400);
  assert.equal((await bad.json()).error, "INVALID_TRAIN_NUMBER");
});

test("worker returns JSON 404 for unknown /api paths and 405 for non-GET", async () => {
  const nf = await call("/api/nope");
  assert.equal(nf.status, 404);
  assert.equal((await nf.json()).error, "NOT_FOUND");
  const post = await call("/api/health", { method: "POST" });
  assert.equal(post.status, 405);
  assert.equal(post.headers.get("allow"), "GET, HEAD");
});

test("worker falls through to static assets for non-API paths", async () => {
  const assets = { fetch: async () => new Response("<html></html>", { status: 200 }) };
  const res = await call("/", undefined, { ASSETS: assets });
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "<html></html>");
});
