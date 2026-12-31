import { SW_ICONS, sewingScene, svgPath, zoomButton } from "./scene.js";
import { SW_CSS } from "./styles.js";
import { machineStatus, matchPatterns, normalizeConfig } from "./model.js";
import { STRINGS } from "./i18n/strings.js";

export const swWords = (h) => STRINGS[h?.language] || STRINGS[h?.language?.split("-")[0]] || STRINGS.en;

const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

let uidSeq = 0;

export class SewingCard extends HTMLElement {
  static getStubConfig() {
    return {
      layout: "patterns",
      machine_hours: 6.5,
      needle_hours: 8,
      fabrics: [{ name: "Linen", meters: 3.0 }, { name: "Cotton", meters: 1.2 }],
      threads: [{ name: "Ecru", color: "#eab308", spools: 2 }, { name: "Navy", color: "#1d4ed8", spools: 1 }],
      patterns: [
        { name: "Summer Shirt", fabric: "Linen", meters: 2.0, thread: "Ecru" },
        { name: "Tote Bag", fabric: "Cotton", meters: 1.5, thread: "Navy" },
      ],
    };
  }

  static getConfigElement() {
    return document.createElement("sewing-card-editor");
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._uid = `sw${++uidSeq}`;
    this._content = null;
    this._needleReset = false;
    this.open = false;
    this._onOutside = (ev) => {
      if (this.open && !ev.composedPath().includes(this)) {
        this.open = false;
        this._render();
      }
    };
  }

  setConfig(config) {
    this._config = normalizeConfig(config);
    this._content = null;
    if (this._config.zoom === false) this.open = false;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 5;
  }

  connectedCallback() {
    document.addEventListener("click", this._onOutside);
    this._render();
  }

  disconnectedCallback() {
    document.removeEventListener("click", this._onOutside);
  }

  _fill(className, html) {
    const content = `${className}\n${html}`;
    if (content === this._content) return false;
    this._content = content;
    let card = this.shadowRoot.querySelector("ha-card");
    if (!card) {
      this.shadowRoot.innerHTML = `<style>${SW_CSS}</style><ha-card class="${className}">${html}</ha-card>`;
      card = this.shadowRoot.querySelector("ha-card");
      card.addEventListener("click", (ev) => this._onClick(ev));
      return true;
    }
    card.className = className;
    card.innerHTML = html;
    return true;
  }

  _onClick(ev) {
    const zoom = ev.target.closest(".zoom");
    if (zoom) {
      ev.stopPropagation();
      this.open = !this.open;
      this._render();
      if (ev.detail === 0) this.shadowRoot.querySelector(".zoom")?.focus({ preventScroll: true });
      return;
    }
    if (ev.target.closest("[data-needle-reset]")) {
      this._needleReset = true;
      this._render();
    }
  }

  _t(key) {
    return swWords(this._hass)[key] ?? STRINGS.en[key] ?? key;
  }

  _patternsBody(matched) {
    if (!matched.length) return `<div class="empty">${esc(this._t("empty"))}</div>`;
    return `<div class="list">${matched
      .map(
        (p) => `<div class="tile tone-${p.tone}">
          <div class="kv"><strong>${esc(p.name)}</strong><span class="sbadge">${esc(this._t(p.ready ? "ready" : "missing"))}</span></div>
          <div class="kv" style="margin-top:3px"><span>${esc(p.fabric)} (${p.haveMeters} / ${p.meters} m)</span><span>${esc(p.thread)}</span></div>
        </div>`,
      )
      .join("")}</div>`;
  }

  _stockBody(cfg) {
    const fabrics = cfg.fabrics.map((f) => `<div class="tile"><div class="kv"><strong>${esc(f.name)}</strong><span>${f.meters} m</span></div></div>`).join("");
    const threads = cfg.threads.map((t) => `<div class="tile"><div class="kv"><span><i class="swatch" style="background:${esc(t.color || "#db2777")}"></i><strong>${esc(t.name)}</strong></span><span>×${t.spools ?? 1}</span></div></div>`).join("");
    return `<div class="grid">${fabrics}${threads}</div>`;
  }

  _machineBody(m) {
    const pct = Math.min(100, Math.round((m.hours / Math.max(1, m.needleLimit)) * 100));
    return `<div class="tile tone-${m.tone}">
      <div class="kv"><strong>${esc(m.name)}</strong><span class="sbadge">${m.hours} / ${m.needleLimit} h</span></div>
      <div class="kv" style="margin-top:4px"><span>${esc(m.needleType)}</span><span>${pct} %</span></div>
      <div class="prog"><span style="width:${pct}%"></span></div>
    </div>
    <div style="display:flex;justify-content:flex-end"><button type="button" data-needle-reset="1">${esc(this._t("reset_needle"))}</button></div>`;
  }

  _render() {
    if (!this._config) return;
    const cfg = this._config;
    const hass = this._hass || { language: "en", states: {}, themes: { darkMode: false } };
    const dark = Boolean(hass.themes?.darkMode);
    const night = cfg.illustration_theme === "auto" ? dark : cfg.illustration_theme === "night";
    const matched = matchPatterns(cfg.patterns, cfg.fabrics, cfg.threads);
    const machine = machineStatus(cfg, hass, this._needleReset);
    const readyCount = matched.filter((p) => p.ready).length;

    const title = cfg.title || this._t("card_title");
    const sub = `${readyCount}/${matched.length} ${this._t("patterns_ready")} · ${machine.hours} h`;
    const pillTxt = machine.changeDue ? this._t("needle_due") : this._t("studio_ok");
    const tone = machine.tone;

    const header = `<header class="banner${night ? " night" : ""}${cfg.illustration ? "" : " plain"} tone-${tone}">
      ${cfg.illustration ? `${sewingScene({ layout: cfg.layout, night, uid: this._uid })}<div class="scrim"></div>` : ""}
      <div class="head">
        <div class="badge">${svgPath(SW_ICONS.scissors)}</div>
        <div class="titles">
          <div class="trow"><span class="name">${esc(title)}</span><span class="pill"><span class="dot"></span>${esc(pillTxt)}</span></div>
          <div class="sub">${esc(sub)}</div>
        </div>
      </div>
      ${this.mini && cfg.zoom ? zoomButton(this.open, (k) => this._t(k)) : ""}
    </header>`;

    let body = "";
    if (!this.mini || this.open) {
      const inner = cfg.layout === "stock" ? this._stockBody(cfg) : cfg.layout === "machine" ? this._machineBody(machine) : this._patternsBody(matched);
      body = `<div class="body">${inner}</div>`;
    }

    this._fill(`${dark ? "dark" : ""} tone-${tone}`.trim(), `${header}${body}`);
  }
}
