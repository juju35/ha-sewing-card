// Illustrated 90 px headers (patterns, stock, machine) with textured ground bars and zoom button.

export const SW_ICONS = {
  scissors: "M19.31,18.9C19.75,18.23 20,17.45 20,16.6C20,14.28 18.12,12.4 15.8,12.4C14.89,12.4 14.05,12.69 13.36,13.18L11.4,11.22L19.05,3.56L17.64,2.15L9.98,9.81L7.86,7.69C8.35,7 8.64,6.16 8.64,5.25C8.64,2.93 6.76,1.05 4.44,1.05C2.12,1.05 0.24,2.93 0.24,5.25C0.24,7.57 2.12,9.45 4.44,9.45C5.35,9.45 6.19,9.16 6.88,8.67L9,10.79L2.81,16.97L4.22,18.39L10.41,12.2L12.37,14.16C11.88,14.85 11.59,15.69 11.59,16.6C11.59,18.92 13.47,20.8 15.79,20.8C16.7,20.8 17.54,20.51 18.23,20.02L21.05,22.84L22.46,21.43L19.31,18.9M4.44,7.45C3.22,7.45 2.24,6.47 2.24,5.25C2.24,4.03 3.22,3.05 4.44,3.05C5.66,3.05 6.64,4.03 6.64,5.25C6.64,6.47 5.66,7.45 4.44,7.45M15.8,18.8C14.58,18.8 13.6,17.82 13.6,16.6C13.6,15.38 14.58,14.4 15.8,14.4C17.02,14.4 18,15.38 18,16.6C18,17.82 17.02,18.8 15.8,18.8Z",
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
    return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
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
    return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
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

  return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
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
