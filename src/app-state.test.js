import test from "node:test";
import assert from "node:assert/strict";

import { toggleSavedRoute } from "./app-state.js";

test("toggleSavedRoute adds and removes a route without mutating the input", () => {
  const original = new Set(["slow-roam"]);
  const added = toggleSavedRoute(original, "wild-dip");

  assert.deepEqual([...original], ["slow-roam"]);
  assert.deepEqual([...added], ["slow-roam", "wild-dip"]);

  const removed = toggleSavedRoute(added, "slow-roam");
  assert.deepEqual([...removed], ["wild-dip"]);
});
