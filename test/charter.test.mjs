import assert from "node:assert/strict";
import { test } from "node:test";
import * as csstree from "css-tree";
import { mod } from "./source.mjs";

const { SW_CSS, sewingScene } = mod;

test("all CSS rules parse cleanly with css-tree", () => {
  const errors = [];
  csstree.parse(SW_CSS, { onParseError: (err) => errors.push(err.message) });
  assert.deepEqual(errors, []);
});

test("charter: no filled buttons, 10 px tiles, 90 px banner, 40 px badge", () => {
  const ast = csstree.parse(SW_CSS);
  let buttonTransparent = false;
  let hoverTintOk = false;
  let tileRadiusOk = false;
  let bannerHeightOk = false;
  let badgeSizeOk = false;

  csstree.walk(ast, {
    visit: "Rule",
    enter(node) {
      const sel = csstree.generate(node.prelude);
      const block = csstree.generate(node.block);
      if (sel === "button" && block.includes("background:transparent")) buttonTransparent = true;
      if (sel === "button:hover" && block.includes("8%")) hoverTintOk = true;
      if (sel === ".tile" && block.includes("border-radius:10px")) tileRadiusOk = true;
      if (sel === ".banner" && block.includes("height:90px")) bannerHeightOk = true;
      if (sel === ".badge" && block.includes("width:40px") && block.includes("height:40px")) badgeSizeOk = true;
    },
  });

  assert.ok(buttonTransparent && hoverTintOk && tileRadiusOk && bannerHeightOk && badgeSizeOk);
});

test("the scene is drawn by day and by night, without round halos, and with ids of its own", () => {
  for (const night of [false, true]) {
    const state = { night, needle: "amber" };
    const svg = sewingScene({ ...state, uid: "t1" });
    assert.ok(svg.includes('viewBox="0 0 520 90"') && svg.includes('id="t1sky"'));
    assert.ok(!svg.includes("radialGradient"));
    assert.ok(!/undefined|NaN|@/.test(svg));
    assert.ok(!sewingScene({ ...state, uid: "t2" }).includes('"t1'));
  }
});

test("the scene follows what the card knows", () => {
  const scene = (needle) => sewingScene({ night: false, uid: "t1", needle });
  assert.equal(scene("ok"), scene("idle"));
  assert.ok(scene("alert").includes("#e5383b") && scene("amber").includes("#f0a030"));
});

test("the ground bar keeps one plain colour: the veil behind the title stops above it", () => {
  const veil = mod.SW_CSS.match(/\.banner \.scrim \{([^}]*)\}/)[1];
  assert.match(veil, /inset: 0 0 8px;/);
});

test("the machine stops when its needle is worn", () => {
  const scene = (state) => sewingScene({ night: false, uid: "t1", ...state });
  assert.match(scene({ needle: "ok" }), /class="stitch"/);
  for (const needle of ["amber", "alert"]) assert.ok(!/class="(stitch|wheel|seam|cloth)"/.test(scene({ needle })));
});
