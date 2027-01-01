// The illustrated header (90 px, by day and by night) and the icons.
import { clip, cloud, disc, line, parquet, place, rect, sceneSvg, shadow, shape, srand, times, tree } from "./scene-kit.js";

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

// The black and gold machine. `needle`: amber once the needle is worn, red when it has to be changed.
const drawSewing = ({ night, needle }) => {
  srand(421);
  const pane = (x, y, w, h, view, frame = "#f4efe4", edge = "#c9bfa8") => rect(x - 3, y - 3, w + 6, h + 6, frame, 1) +
    rect(x, y, w, h, "#bfe3f2") + clip(`@w${x}`, `M${x} ${y}h${w}v${h}h${-w}Z`, view) + rect(x + w / 2 - 1, y, 2, h, frame) +
    rect(x, y + h * 0.45, w, 1.6, frame) + rect(x - 5, y + h + 2, w + 10, 3, frame, 0.6) + line(`M${x - 5} ${y + h + 5}h${w + 10}M${x} ${y}v${h}`, edge, 0.6);
  const spool = (x, b, c, hi, s = 1) => place(x, b, rect(-5, -2, 10, 2, "#e6cf9f", 0.6) + rect(-5, -14, 10, 2, "#e6cf9f", 0.6) +
    rect(-4, -12, 8, 10, c) + rect(-3, -12, 1.8, 10, hi) + line("M-4-10.4H4M-4-8.4H4M-4-6.4H4M-4-4.4H4", "#1b2430", 0.4, 'opacity=".35"'), s);
  // The machine sews while its needle is good: it stops when the needle is worn.
  const sews = (name) => (needle === "amber" || needle === "alert" ? "" : name);
  const steel = { amber: "#f0a030", alert: "#e5383b" }[needle];
  const machine = place(412, 82, shadow(2, 0, 70, 0.34) + rect(-66, -9, 136, 9, "#8a5230", 1.4) + rect(-66, -9, 136, 1.6, "#c98a56", 0.8) +
    line("M-60-3.6H64", "#57301a", 0.7) + rect(-62, -14, 124, 5.4, "#20262b", 1.4) + rect(-62, -14, 124, 1.1, "#5a6771", 0.5) +
    line("M-56-11H-20M20-11H56", "#e0a72e", 0.7) +
  shape("M24-14Q21-26 24-38Q22-48 8-50H-30Q-36-50-37-45V-27H-51V-50Q-51-64-38-65H36Q52-65 53-50V-14Z", "#20262b") +
    shape("M-49-50Q-49-62-38-63H36Q46-63 49-56Q42-60 34-60H-36Q-45-60-46-50V-29H-49Z", "#5d6a74") +
  line("M-32-57Q-22-61-12-57T8-57T26-58M-12-57q2-3 4 0M8-57q-2 3-4 0M34-50Q44-44 40-34T44-20", "#e0a72e", 1.1) +
    [[-22, -58.4], [-2, -57], [16, -57.4], [41, -42], [42, -27]].map(([x, y]) => disc(x, y, 1.3, "#f4cf6a")).join("") +

  rect(-49, -27, 10, 3, "#aab5bd") + `<g class="${sews("stitch")}">${line("M-44-24V-13", "#cfd8dd", 1.5)}</g>` + shape("M-48-16H-40V-14H-48Z", "#aab5bd") +
    disc(-44, -40, 3, "#aab5bd") + disc(-44, -40, 1.2, "#5a6771") + line("M-35-70Q-42-62-44-40V-16", "#e04f86", 0.6) +
  disc(60, -44, 14, "#20262b") + disc(60, -44, 14, "none", 'stroke="#e0a72e" stroke-width=".8"') + disc(60, -44, 9.4, "#8f9aa3") +
    disc(60, -44, 7.6, "#20262b") + line("M60-52V-36M52-44H68", "#aab5bd", 1.6, `class="${sews("wheel")}"`) + disc(60, -44, 2.4, "#e0a72e") +
    line("M50-52Q55-58 62-57", "#8f9aa3", 1.2) + place(-31, -64.6, line("M0 0V-15", "#aab5bd", 1)) + spool(-31, -65, "#e04f86", "#f7a8c6", 0.9) +
  shape("M-120 0Q-112-4-98-3.4L-62-13.6Q-40-17-22-14.6Q-8-12.6 6-14.4L10-13Q-20-11-44-12Q-60-10-76-4L-92 0Z", "#e78ab0") +
    shape("M-120 0Q-112-4-98-3.4L-62-13.6Q-52-16-40-15.8Q-60-12-78-5L-92 0Z", "#f5b9d0") + `<g class="${sews("cloth")}">${times(8, (i) => disc(-100 + i * 9, -2.4 - i * 1.25, 0.9, "#ffffff"))}</g>` + line("M-44-13.4H6", "#fff3f8", 0.7, `class="${sews("seam")}" stroke-dasharray="2 1.4"`));
  const worn = steel ? line("M368 55V69", steel, 2.2) + disc(368, 42, 3, steel) + disc(368, 42, 1.2, "#ffffff") : "";
  return {
    sky: ["#f1dfe0", "#f7ebea"],
    back: times(27, (i) => rect(i * 20, 0, 9, 82, "#eed6d9")) + times(27, (i) => times(4, (j) => disc(4.5 + i * 20, 10 +
      j * 20, 1.3, "#dcb2ba"))).concat(""),
    front: `<g class="wide">${pane(272, 8, 50, 34, cloud(288, 17, 0.5) + shape("M272 38Q290 28 306 34T326 30V46H272Z", "#9cc58d") + tree(311, 43, 22)) + shape("M262 4H282Q280 26 268 46H262Z", "#fffaf5") + line("M268 5Q268 26 265 45M274 5Q273 22 269 40", "#e3cfc9", 0.7) + shape("M332 4H312Q314 26 326 46H332Z", "#fffaf5") + line("M326 5Q326 26 329 45M320 5Q321 22 325 40", "#e3cfc9", 0.7) + rect(258, 2, 78, 2.4, "#c9952f", 1)}</g>` +
      `<g class="near">${machine}</g>` + `<g class="wide">${spool(276, 82, "#2f6f8f", "#8fc0d8", 1.05) + spool(290, 82, "#e0a72e", "#fbe3a0", 1.05) + spool(283, 67, "#3f8f6b", "#a5d9bd", 1)}</g>`,
    ground: parquet("#a06a48", "#925d3d", "#6a4029"),
    glow: (night ? `<g class="wide">${disc(286, 17, 3.4, "#f3ecc8")}</g>` : "") + `<g class="near">${(night ? shape("M363 56H373L392 70H344Z", "#ffe2a0", 'opacity=".4"') + disc(371, 56, 1.4, "#fff0c0") : "") + worn}</g>`,
    indoors: true,
  };
};

export const sewingScene = (state) => sceneSvg(drawSewing, state);
