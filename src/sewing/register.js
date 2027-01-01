import { pickerDefine } from "../card-picker.js";
import { SewingCard } from "./card.js";
import { SewingCardEditor } from "./editor.js";
import { SewingMiniCard } from "./mini.js";

const SEWING_CARD_VERSION = "__VERSION__";

pickerDefine("sewing-card-editor", SewingCardEditor);
for (const [type, Card] of [
  ["sewing-card", SewingCard],
  ["sewing-mini-card", SewingMiniCard],
]) {
  pickerDefine(type, Card);
  (window.customCards ??= []).push({
    type,
    version: SEWING_CARD_VERSION,
    name: type === "sewing-card" ? "Sewing Studio" : "Sewing Studio Mini",
    preview: true,
    description: "Match fabric and thread stock to patterns and track machine hours and needle changes",
    documentationURL: "https://github.com/juju35/ha-sewing-card",
  });
}

console.info(`%c HA-SEWING-CARD %c v${SEWING_CARD_VERSION} `, "background:#db2777;color:#fff;font-weight:700", "");
