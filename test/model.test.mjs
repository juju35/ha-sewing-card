import assert from "node:assert/strict";
import { test } from "node:test";
import { mod } from "./source.mjs";

const { matchPatterns, machineStatus, normalizeConfig } = mod;

test("matches fabric and thread stock to patterns", () => {
  const matched = matchPatterns(
    [
      { name: "Shirt", fabric: "Linen", meters: 2, thread: "Ecru" },
      { name: "Tote", fabric: "Cotton", meters: 2, thread: "Navy" },
    ],
    [{ name: "Linen", meters: 3 }, { name: "Cotton", meters: 1 }],
    [{ name: "Ecru", spools: 1 }, { name: "Navy", spools: 1 }],
  );
  assert.equal(matched[0].ready, true);
  assert.equal(matched[1].ready, false);
});

test("machine needle change alert and reset", () => {
  const m1 = machineStatus({ machine_hours: 9, needle_hours: 8 }, null, false);
  assert.equal(m1.changeDue, true);
  assert.equal(m1.tone, "alert");
  const m2 = machineStatus({ machine_hours: 9, needle_hours: 8 }, null, true);
  assert.equal(m2.hours, 0);
  assert.equal(normalizeConfig({ layout: "bad" }).layout, "patterns");
});
