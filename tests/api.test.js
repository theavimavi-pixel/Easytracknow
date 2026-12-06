import test from "node:test";
import assert from "node:assert/strict";
import { onRequestGet as health } from "../public/api/health.js";
import { onRequestGet as search } from "../public/api/search.js";
import { onRequestGet as route } from "../public/api/train/[id]/route.js";
import { onRequestGet as status } from "../public/api/train/[id]/status.js";

const env = {};

test("health endpoint reports demo mode when no live provider is configured", async () => {
  const response = await health({ env });
  const data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.ok, true);
  assert.equal(data.data_mode, "DEMO");
});

test("search endpoint returns matching sample trains and stations", async () => {
  const response = await search({
    request: new Request("https://example.test/api/search?q=90001"), env
  });
  const data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.data_mode, "DEMO");
  assert.equal(data.trains[0].id, "90001");
});

test("train route endpoint returns a sample route", async () => {
  const response = await route({ params: { id: "90001" }, env });
  const data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.id, "90001");
  assert.ok(data.stops.length > 1);
});

test("train status endpoint never labels sample data as live", async () => {
  const response = await status({ params: { id: "90001" }, env });
  const data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.status, "SCHEDULED");
  assert.equal(data.source, "demo-timetable");
});

test("invalid train number is rejected", async () => {
  const response = await route({ params: { id: "abc" }, env });
  assert.equal(response.status, 400);
});

test("search endpoint includes 2026 operational Delhi-NCR Metro stations", async () => {
  const checks = ["Burari", "Deepali Chowk", "Krishna Park Extension", "Noida Sector 51", "Cyber City", "Yashobhoomi Dwarka Sector 25"];
  for (const station of checks) {
    const response = await search({
      request: new Request("https://example.test/api/search?q=" + encodeURIComponent(station)),
      env
    });
    const data = await response.json();
    assert.equal(response.status, 200);
    assert.ok(data.stations.includes(station), `Expected ${station} in search results`);
  }
});
