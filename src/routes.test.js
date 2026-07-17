import test from "node:test";
import assert from "node:assert/strict";

import { getRoute, getRouteMetrics, routes } from "./routes.js";

test("every route exposes the details the UI needs", () => {
  assert.equal(routes.length, 3);

  for (const route of routes) {
    assert.ok(route.id);
    assert.ok(route.title);
    assert.ok(route.description);
    assert.ok(route.accent);
    assert.ok(route.distance > 0);
    assert.ok(route.duration > 0);
    assert.ok(route.stops.length >= 3);
  }
});

test("getRoute falls back to the first route for unknown ids", () => {
  assert.equal(getRoute("slow-roam").id, "slow-roam");
  assert.equal(getRoute("not-a-route"), routes[0]);
});

test("route metrics format distance, duration, and stop count", () => {
  assert.deepEqual(getRouteMetrics(getRoute("wild-dip")), [
    { label: "Distance", value: "8.4 km" },
    { label: "Time", value: "3 hr" },
    { label: "Stops", value: "4" },
  ]);
});
