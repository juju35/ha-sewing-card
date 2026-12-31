// Data model for Sewing Studio (patterns, fabric & thread stock, machine hours & needle changes).

const LAYOUTS = new Set(["patterns", "stock", "machine"]);

const num = (v) => {
  if (v == null || v === "unavailable" || v === "unknown") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

export function matchPatterns(patterns = [], fabrics = [], threads = []) {
  const fabricMap = new Map(fabrics.map((f) => [String(f.name).toLowerCase(), num(f.meters) ?? 0]));
  const threadSet = new Set(threads.filter((t) => (num(t.spools) ?? 1) > 0).map((t) => String(t.color || t.name).toLowerCase()));
  return patterns.map((p, idx) => {
    const needM = num(p.meters) ?? 1.5;
    const haveM = fabricMap.get(String(p.fabric || "").toLowerCase()) ?? 0;
    const hasThread = !p.thread || threadSet.has(String(p.thread).toLowerCase());
    const ready = haveM >= needM && hasThread;
    return {
      id: p.id || `pat-${idx}`,
      name: p.name || `Pattern #${idx + 1}`,
      fabric: p.fabric || "",
      meters: needM,
      haveMeters: haveM,
      thread: p.thread || "",
      hasThread,
      ready,
      tone: ready ? "ok" : "amber",
    };
  });
}

export function machineStatus(config = {}, hass = null, needleReset = false) {
  const states = hass?.states || {};
  const hours = needleReset ? 0 : (config.hours_entity && states[config.hours_entity] ? num(states[config.hours_entity].state) : num(config.machine_hours)) ?? 6.5;
  const needleLimit = num(config.needle_hours) ?? 8;
  const changeDue = hours >= needleLimit;
  return {
    name: config.machine_name || "Sewing Machine",
    hours: Math.round(hours * 10) / 10,
    needleLimit,
    needleType: config.needle_type || "Universal 80/12",
    changeDue,
    tone: changeDue ? "alert" : hours >= needleLimit * 0.75 ? "amber" : "ok",
  };
}

export function normalizeConfig(config = {}) {
  return {
    layout: LAYOUTS.has(config.layout) ? config.layout : "patterns",
    illustration: config.illustration !== false,
    illustration_theme: config.illustration_theme === "day" || config.illustration_theme === "night" ? config.illustration_theme : "auto",
    zoom: config.zoom !== false,
    title: config.title || "",
    machine_name: config.machine_name || "Sewing Machine",
    machine_hours: num(config.machine_hours) ?? 6.5,
    needle_hours: num(config.needle_hours) ?? 8,
    needle_type: config.needle_type || "Universal 80/12",
    hours_entity: config.hours_entity,
    fabrics: Array.isArray(config.fabrics) ? config.fabrics : [],
    threads: Array.isArray(config.threads) ? config.threads : [],
    patterns: Array.isArray(config.patterns) ? config.patterns : [],
  };
}
