// Generates light + dark screenshots for ha-sewing-card and the GIFs of its header (needs ffmpeg; run in CI by the Screenshots workflow).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import { recordGif } from "./gif.mjs";

// The example of the README, with the states of its entities.
const MOCK_CFG = {
  "needle_hours": 8,
  "fabrics": [
    {
      "name": "Denim",
      "meters": 3.5
    },
    {
      "name": "Poplin",
      "meters": 1
    }
  ],
  "threads": [
    {
      "name": "Ochre",
      "color": "#d97706",
      "spools": 3
    },
    {
      "name": "Slate",
      "color": "#475569",
      "spools": 1
    }
  ],
  "patterns": [
    {
      "name": "Work Jacket",
      "fabric": "Denim",
      "meters": 2.4,
      "thread": "Ochre"
    },
    {
      "name": "Wrap Apron",
      "fabric": "Poplin",
      "meters": 1.8,
      "thread": "Slate"
    }
  ],
  "hours_entity": "sensor.sewing_machine_hours",
  "needle_entity": "input_number.needle_changed_at",
  "needle_type": "Universal 80/12"
};
const MOCK_STATES = {
  "sensor.sewing_machine_hours": {
    "state": "46.5",
    "attributes": {
      "unit_of_measurement": "h"
    }
  },
  "input_number.needle_changed_at": {
    "state": "42",
    "attributes": {}
  }
};

mkdirSync("screenshots", { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
  args: ["--disable-partial-raster"],
});

try {
  const page = await browser.newPage({ viewport: { width: 460, height: 800 } });
  await page.route("https://sewing.test/**", (route) => {
    const file = new URL(route.request().url()).pathname.slice(1);
    if (file.startsWith("sewing-card")) {
      return route.fulfill({ path: `dist/${file}`, contentType: "text/javascript; charset=utf-8" });
    }
    return route.fulfill({
      contentType: "text/html",
      body: `<meta charset="utf-8"><style>
        body { margin: 0; padding: 16px; background: var(--bg, #eef1f5); }
        ha-card { border-radius: 14px; background: var(--card-background-color, #fff); box-shadow: 0 2px 10px rgba(0,0,0,.12); }
      </style><div id="root"></div><script src="/sewing-card.js"></script>`,
    });
  });

  // The captures do not follow the calendar.
  await page.clock.setFixedTime(new Date("2027-01-02T10:00:00"));
  await page.goto("https://sewing.test/");
  await page.evaluate(() => {
    customElements.define(
      "ha-card",
      class extends HTMLElement {
        connectedCallback() {
          if (this.shadowRoot) return;
          const root = this.attachShadow({ mode: "open" });
          queueMicrotask(() => root.append(document.createElement("slot")));
        }
      },
    );
  });

  // The colours of the light or the dark theme, for the page and the card.
  const paint = (dark) =>
    page.evaluate((dark) => {
      document.body.style.setProperty("--bg", dark ? "#11151b" : "#eef1f5");
      document.body.style.setProperty("--card-background-color", dark ? "#1c2128" : "#ffffff");
      document.body.style.setProperty("--primary-text-color", dark ? "#e6ebf2" : "#1c222b");
      document.body.style.setProperty("--secondary-text-color", dark ? "#9aa6b5" : "#5a6577");
    }, dark);

  const shots = [
    ["patterns", "sewing-card", { ...MOCK_CFG, layout: "patterns" }],
    ["stock", "sewing-card", { ...MOCK_CFG, layout: "stock" }],
    ["machine", "sewing-card", { ...MOCK_CFG, layout: "machine" }],
    ["mini", "sewing-mini-card", { ...MOCK_CFG, layout: "patterns" }],
  ];

  for (const [name, tag, config] of shots) {
    for (const dark of [false, true]) {
      await paint(dark);
      await page.evaluate(
        async ({ tag, config, dark, states }) => {
          const el = document.createElement(tag);
          el.setConfig(config);
          const hass = {
            language: "en",
            states,
            themes: { darkMode: dark },
          };
          el.hass = hass;
          document.getElementById("root").replaceChildren(el);
          await new Promise((r) => setTimeout(r, 80));
          const freeze = (root) => {
            for (const anim of root.getAnimations()) {
              anim.pause();
              anim.currentTime = 0;
            }
            for (const node of root.querySelectorAll("*")) if (node.shadowRoot) freeze(node.shadowRoot);
          };
          freeze(document);
        },
        { tag, config, dark, states: MOCK_STATES },
      );

      const out = `screenshots/${name}${dark ? "-dark" : ""}.png`;
      const pixels = await page.locator(tag).screenshot({ animations: "disabled" });
      if (!existsSync(out) || !readFileSync(out).equals(pixels)) writeFileSync(out, pixels);
    }
  }
  // What moves in the header: one GIF per animation.
  const gifs = [
    ["sewing", 3600, MOCK_CFG],
  ];
  // Wide enough for the whole scene: a narrow card hides its left part.
  await page.setViewportSize({ width: 552, height: 800 });
  for (const [name, period, config] of gifs) {
    for (const dark of [false, true]) {
      await paint(dark);
      await page.evaluate(
        async ({ config, dark, states }) => {
          const el = document.createElement("sewing-card");
          el.setConfig(config);
          el.hass = { language: "en", states, themes: { darkMode: dark } };
          document.getElementById("root").replaceChildren(el);
          await new Promise((r) => setTimeout(r, 80));
        },
        { config, dark, states: MOCK_STATES },
      );
      await recordGif(page, "sewing-card", `screenshots/${name}${dark ? "-dark" : ""}.gif`, period);
    }
  }
  await page.close();
} finally {
  await browser.close();
}
