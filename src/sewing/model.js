// Data model for Sewing Studio (patterns, fabric & thread stock, machine hours & needle changes).

const LAYOUTS = new Set(["patterns", "stock", "machine"]);

const num = (v) => {
  if (v == null || String(v).trim() === "" || v === "unavailable" || v === "unknown") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

const rows = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === "object") : []);

export function matchPatterns(patterns = [], fabrics = [], threads = []) {
  const fabricMap = new Map(fabrics.map((f) => [String(f.name).toLowerCase(), num(f.meters) ?? 0]));
  // A pattern names its thread, or gives its colour.
  const threadSet = new Set(threads.filter((t) => (num(t.spools) ?? 1) > 0).flatMap((t) => [t.name, t.color].filter(Boolean).map((v) => String(v).toLowerCase())));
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

// The hours of the needle: those of the machine since the last change, kept in `needle_entity`.
export function machineStatus(config = {}, hass = null) {
  const read = (id) => (id ? num(hass?.states?.[id]?.state) : null);
  const total = config.hours_entity ? read(config.hours_entity) : num(config.machine_hours);
  const baseline = config.needle_entity ? read(config.needle_entity) : 0;
  const hours = total == null || baseline == null ? null : Math.max(0, total - baseline);
  const needleLimit = num(config.needle_hours) ?? 8;
  const changeDue = hours != null && hours >= needleLimit;
  return {
    name: config.machine_name || "Sewing Machine",
    total,
    hours: hours == null ? null : Math.round(hours * 10) / 10,
    needleLimit,
    needleType: config.needle_type || "",
    changeDue,
    tone: changeDue ? "alert" : hours == null ? "idle" : hours >= needleLimit * 0.75 ? "amber" : "ok",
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
    machine_hours: num(config.machine_hours),
    needle_hours: num(config.needle_hours) ?? 8,
    needle_type: config.needle_type || "",
    hours_entity: config.hours_entity,
    needle_entity: config.needle_entity,
    fabrics: rows(config.fabrics),
    threads: rows(config.threads),
    patterns: rows(config.patterns),
  };
}
