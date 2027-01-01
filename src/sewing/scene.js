// Illustrated 90 px headers (patterns, stock, machine) with textured ground bars and zoom button.

export const SW_ICONS = {
  scissors: "M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z",
  expand: "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z",
  collapse: "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z",
};

export const svgPath = (d, cls = "icon") =>
  `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

export function zoomButton(open, t) {
  const label = t(open ? "zoom_out" : "zoom_in");
  return `<button class="zoom" type="button" title="${label}" aria-label="${label}" aria-expanded="${open}">${svgPath(open ? SW_ICONS.collapse : SW_ICONS.expand)}</button>`;
}

export function sewingScene({ layout, night, uid }) {
  const id = (n) => `${uid}${n}`;
  const wall = night ? "#1f1b22" : "#f7eff4";
  const oak = night ? "#4a3522" : "#b38352";

  if (layout === "stock") {
    return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <rect width="520" height="82" fill="${wall}"/>
      <g transform="translate(340,20)">
        <rect x="0" y="20" width="54" height="16" rx="8" fill="#0d9488"/>
        <rect x="4" y="6" width="54" height="16" rx="8" fill="#db2777"/>
        <rect x="74" y="26" width="16" height="30" rx="2" fill="#2563eb"/>
        <rect x="96" y="26" width="16" height="30" rx="2" fill="#f59e0b"/>
        <rect x="118" y="26" width="16" height="30" rx="2" fill="#db2777"/>
      </g>
      <rect y="82" width="520" height="8" fill="${oak}"/>
      <rect y="82" width="520" height="1" fill="rgba(255,255,255,0.18)"/>
    </svg>`;
  }

  if (layout === "machine") {
    return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <rect width="520" height="82" fill="${wall}"/>
      <g transform="translate(362,16)">
        <rect x="8" y="48" width="94" height="14" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
        <rect x="76" y="14" width="26" height="36" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
        <rect x="14" y="14" width="66" height="16" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
        <line x1="22" y1="30" x2="22" y2="44" stroke="#64748b" stroke-width="1.6"/>
        <rect x="84" y="2" width="8" height="12" rx="1" fill="#db2777"/>
      </g>
      <rect y="82" width="520" height="8" fill="${oak}"/>
      <rect y="82" width="520" height="1" fill="rgba(255,255,255,0.18)"/>
    </svg>`;
  }

  return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
    <defs>
      <pattern id="${id("ct")}" width="48" height="8" patternUnits="userSpaceOnUse">
        <rect width="48" height="8" fill="${oak}"/>
        <line x1="0" y1="4" x2="48" y2="4" stroke="${night ? "#362516" : "#966b3f"}" stroke-width=".6"/>
      </pattern>
    </defs>
    <rect width="520" height="82" fill="${wall}"/>
    <g transform="translate(345,18)">
      <rect width="84" height="56" rx="3" fill="#15803d" fill-opacity="0.16" stroke="#15803d" stroke-width="1.2"/>
      <path d="M12 12 L42 12 L52 44 L12 44 Z" fill="#f7ebd0" stroke="#b45309" stroke-width="1" stroke-dasharray="3 2"/>
      <rect x="102" y="22" width="16" height="32" rx="2" fill="#db2777"/>
      <rect x="124" y="26" width="16" height="28" rx="2" fill="#2563eb"/>
    </g>
    <rect y="82" width="520" height="8" fill="url(#${id("ct")})"/>
    <rect y="82" width="520" height="1" fill="rgba(255,255,255,0.18)"/>
  </svg>`;
}
