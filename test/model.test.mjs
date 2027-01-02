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
  const m1 = machineStatus({ machine_hours: 9, needle_hours: 8 }, null);
  assert.equal(m1.changeDue, true);
  assert.equal(m1.tone, "alert");
  const m2 = machineStatus({ machine_hours: 9, needle_hours: 8, needle_entity: "input_number.n" }, { states: { "input_number.n": { state: "9" } } });
  assert.equal(m2.hours, 0);
  assert.equal(normalizeConfig({ layout: "bad" }).layout, "patterns");
});

test("a thread is found by its name or by its colour, and hours are never made up", () => {
  const threads = [{ name: "Ecru", color: "#eab308", spools: 1 }];
  const fabrics = [{ name: "Linen", meters: 3 }];
  for (const thread of ["Ecru", "#eab308"]) assert.equal(matchPatterns([{ fabric: "Linen", meters: 2, thread }], fabrics, threads)[0].ready, true);
  assert.equal(machineStatus({}, null).hours, null);
});

test("an unavailable needle helper is not a last change at zero hours", () => {
  const cfg = { machine_hours: 100, needle_entity: "input_number.needle" };
  const status = machineStatus(cfg, { states: { "input_number.needle": { state: "unavailable" } } });
  assert.equal(status.hours, null);
  assert.equal(status.changeDue, false);
  assert.equal(status.tone, "idle");
});

test("a needle helper never set can be, one that does not answer cannot", () => {
  const card = Object.create(mod.SewingCard.prototype);
  card._config = { needle_entity: "input_number.needle" };
  const helper = { state: "unknown" };
  card._hass = { states: { "input_number.needle": helper } };
  assert.equal(card._canReset, true);
  helper.state = "unavailable";
  assert.equal(card._canReset, false);
});
