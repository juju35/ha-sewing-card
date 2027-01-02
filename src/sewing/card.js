import { CardBase, esc } from "./base.js";
import { SW_ICONS, sewingScene, svgPath, zoomButton } from "./scene.js";
import { SW_CSS } from "./styles.js";
import { machineStatus, matchPatterns, normalizeConfig } from "./model.js";

export class SewingCard extends CardBase {
  static prefix = "sw";
  static css = SW_CSS;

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

  _normalize(config) {
    return normalizeConfig(config);
  }

  _watched() {
    return [this._config.hours_entity, this._config.needle_entity].filter(Boolean);
  }

  // A helper that was never set can be: only one that does not answer cannot.
  get _canReset() {
    const helper = this._hass?.states?.[this._config.needle_entity];
    return Boolean(helper && helper.state !== "unavailable");
  }

  // A new needle: the hours of the machine are written in the helper that keeps them.
  _act(target) {
    if (!target.closest("[data-needle]")) return;
    const entity = this._config.needle_entity;
    this._hass.callService(entity.split(".")[0], "set_value", { value: machineStatus(this._config, this._hass).total }, { entity_id: entity });
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 5;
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
    const pct = Math.min(100, Math.round(((m.hours ?? 0) / Math.max(1, m.needleLimit)) * 100));
    return `<div class="tile tone-${m.tone}">
      <div class="kv"><strong>${esc(m.name)}</strong><span class="sbadge">${m.hours ?? "—"} / ${m.needleLimit} h</span></div>
      <div class="kv" style="margin-top:4px"><span>${esc(m.needleType)}</span><span>${m.hours == null ? "—" : `${pct} %`}</span></div>
      <div class="prog"><span style="width:${pct}%"></span></div>
    </div>
    ${m.total != null && this._canReset ? `<div style="display:flex;justify-content:flex-end"><button type="button" data-needle="1">${esc(this._t("reset_needle"))}</button></div>` : ""}`;
  }

  _render() {
    if (!this._config) return;
    const cfg = this._config;
    const hass = this._hass || { language: "en", states: {}, themes: { darkMode: false } };
    const dark = Boolean(hass.themes?.darkMode);
    const night = cfg.illustration_theme === "auto" ? dark : cfg.illustration_theme === "night";
    const matched = matchPatterns(cfg.patterns, cfg.fabrics, cfg.threads);
    const machine = machineStatus(cfg, hass);
    const readyCount = matched.filter((p) => p.ready).length;

    const title = cfg.title || this._t("card_title");
    const sub = `${readyCount}/${matched.length} ${this._t("patterns_ready")}${machine.hours == null ? "" : ` · ${machine.hours} h`}`;
    const pillTxt = machine.changeDue ? this._t("needle_due") : this._t("studio_ok");
    const tone = machine.tone;

    const look = `banner${night ? " night" : ""}${cfg.illustration ? "" : " plain"} tone-${tone}`;
    const art = cfg.illustration ? `${sewingScene({ night, uid: this._uid, needle: machine.tone })}<div class="scrim"></div>` : "";
    const head = `<div class="head">
        <div class="badge">${svgPath(SW_ICONS.scissors)}</div>
        <div class="titles">
          <div class="trow"><span class="name">${esc(title)}</span><span class="pill"><span class="dot"></span>${esc(pillTxt)}</span></div>
          <div class="sub">${esc(sub)}</div>
        </div>
      </div>
      ${this.mini && cfg.zoom ? zoomButton(this.open, (k) => this._t(k)) : ""}`;

    let body = "";
    if (!this.mini || this.open) {
      const inner = cfg.layout === "stock" ? this._stockBody(cfg) : cfg.layout === "machine" ? this._machineBody(machine) : this._patternsBody(matched);
      body = `<div class="body">${inner}</div>`;
    }

    this._fill(`${dark ? "dark" : ""} tone-${tone}`.trim(), { look, art, head, body });
  }
}
