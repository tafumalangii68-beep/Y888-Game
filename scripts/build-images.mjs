// Renders the original Y888 game-card artwork (SVG) to optimized WebP files.
// Other site images come from assets/photos via scripts/process-photos.mjs.
// Run with: npm run images
// All visual effects (glows, gradients, blur) are baked into the raster at
// build time, so the browser pays no runtime cost for them.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = (...p) => path.join(root, "public", ...p);

const FONT = "Arial Black, Arial, Helvetica, sans-serif";

/* ------------------------------------------------------------------ */
/* Shared defs                                                         */
/* ------------------------------------------------------------------ */
const defs = `
<defs>
  <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff3a6"/><stop offset=".45" stop-color="#ffc83a"/><stop offset="1" stop-color="#c77a00"/>
  </linearGradient>
  <linearGradient id="goldSide" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#b86b00"/><stop offset=".5" stop-color="#ffd75a"/><stop offset="1" stop-color="#b86b00"/>
  </linearGradient>
  <linearGradient id="pink" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ff4df6"/><stop offset="1" stop-color="#b000d9"/>
  </linearGradient>
  <linearGradient id="purple" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#a64dff"/><stop offset="1" stop-color="#4b00a8"/>
  </linearGradient>
  <linearGradient id="screen" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#2a0a33"/><stop offset=".55" stop-color="#14051a"/><stop offset="1" stop-color="#3a0047"/>
  </linearGradient>
  <linearGradient id="jacket" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#25122b"/><stop offset="1" stop-color="#0a050c"/>
  </linearGradient>
  <linearGradient id="hair" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#8a3a6e"/><stop offset=".55" stop-color="#4a1840"/><stop offset="1" stop-color="#2a0b26"/>
  </linearGradient>
  <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffd9c2"/><stop offset="1" stop-color="#f2b896"/>
  </linearGradient>
  <radialGradient id="glowPink" cx=".5" cy=".5" r=".5">
    <stop offset="0" stop-color="#f000e8" stop-opacity=".75"/><stop offset=".55" stop-color="#8b00ff" stop-opacity=".28"/><stop offset="1" stop-color="#8b00ff" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="shine" cx=".35" cy=".3" r=".7">
    <stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
  </radialGradient>
  <filter id="neon" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="6" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="14" result="b"/>
    <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
    <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#000" flood-opacity=".55"/>
  </filter>
  <filter id="blur30"><feGaussianBlur stdDeviation="30"/></filter>
</defs>`;

const svg = (w, h, body, bg = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs}${bg}${body}</svg>`;

/* ------------------------------------------------------------------ */
/* Reusable art pieces                                                 */
/* ------------------------------------------------------------------ */
const chip = (x, y, r, c1 = "#f000e8", c2 = "#7a0085", rot = 0) => `
<g transform="translate(${x} ${y}) rotate(${rot})" filter="url(#shadow)">
  <ellipse cx="0" cy="${r * 0.18}" rx="${r}" ry="${r * 0.92}" fill="${c2}"/>
  <circle r="${r}" fill="${c1}"/>
  <circle r="${r}" fill="none" stroke="#fff" stroke-width="${r * 0.22}" stroke-dasharray="${r * 0.42} ${r * 0.42}"/>
  <circle r="${r * 0.62}" fill="${c2}" stroke="#fff" stroke-opacity=".7" stroke-width="${r * 0.06}"/>
  <text x="0" y="${r * 0.2}" font-family="${FONT}" font-size="${r * 0.52}" fill="#fff" text-anchor="middle">8</text>
  <circle r="${r}" fill="url(#shine)"/>
</g>`;

const suit = (type, x, y, s, fill) => {
  const paths = {
    heart: "M0 30 C-40 0 -40 -30 -20 -34 C-8 -36 0 -26 0 -18 C0 -26 8 -36 20 -34 C40 -30 40 0 0 30 Z",
    spade: "M0 -34 C-36 -4 -38 18 -18 22 C-8 24 -3 18 -2 14 L-8 34 L8 34 L2 14 C3 18 8 24 18 22 C38 18 36 -4 0 -34 Z",
    diamond: "M0 -34 L26 0 L0 34 L-26 0 Z",
    club: "M0 -34 a14 14 0 1 1 0.1 0 Z M-18 -6 a14 14 0 1 1 0.1 0 Z M18 -6 a14 14 0 1 1 0.1 0 Z M-5 4 L5 4 L10 34 L-10 34 Z",
  };
  return `<path transform="translate(${x} ${y}) scale(${s})" d="${paths[type]}" fill="${fill}" filter="url(#neon)"/>`;
};

/* ------------------------------------------------------------------ */
/* Game card art (480 x 400)                                           */
/* ------------------------------------------------------------------ */
const cardBg = (c1, c2) => `
<rect width="480" height="400" fill="${c2}"/>
<circle cx="240" cy="190" r="260" fill="${c1}" opacity=".9" filter="url(#blur30)"/>
<g opacity=".18" stroke="#fff" stroke-width="2">
  ${Array.from({ length: 12 }, (_, i) => `<line x1="240" y1="190" x2="${240 + 600 * Math.cos((i * Math.PI) / 6)}" y2="${190 + 600 * Math.sin((i * Math.PI) / 6)}"/>`).join("")}
</g>`;

const games = {
  slots: () =>
    svg(480, 400, `
${cardBg("#c2185b", "#2a0614")}
<g filter="url(#shadow)">
  <path d="M120 120 Q240 30 360 120 Z" fill="url(#gold)" stroke="#8a4b00" stroke-width="4"/>
  <text x="240" y="108" font-family="${FONT}" font-size="30" fill="#c2003a" text-anchor="middle">JACKPOT</text>
  <rect x="100" y="118" width="280" height="220" rx="26" fill="#d4003c" stroke="url(#gold)" stroke-width="12"/>
  <rect x="124" y="150" width="232" height="130" rx="14" fill="#2b0010"/>
  ${[0, 1, 2].map((i) => `<rect x="${132 + i * 76}" y="158" width="68" height="114" rx="10" fill="#fff8ec"/><text x="${166 + i * 76}" y="240" font-family="${FONT}" font-size="64" fill="#e3002b" stroke="#ffc83a" stroke-width="3" text-anchor="middle">7</text>`).join("")}
  <rect x="150" y="296" width="180" height="26" rx="13" fill="url(#gold)"/>
  <rect x="380" y="150" width="18" height="120" rx="9" fill="#9e9e9e"/>
  <circle cx="389" cy="140" r="20" fill="#f000e8" stroke="#fff" stroke-width="3"/>
</g>
${chip(70, 330, 30, "#f000e8", "#7a0085", 10)}
${chip(420, 340, 26, "#ffc83a", "#9a5a00", -10)}`),

  cards: () =>
    svg(480, 400, `
${cardBg("#d81b60", "#2a0618")}
${[-24, 0, 24].map((r, i) => `
<g transform="translate(${170 + i * 70} 215) rotate(${r})" filter="url(#shadow)">
  <rect x="-70" y="-100" width="140" height="200" rx="14" fill="#fff" stroke="#ddd" stroke-width="2"/>
  <text x="-50" y="-62" font-family="${FONT}" font-size="34" fill="${i === 1 ? "#111" : "#e0003a"}">A</text>
  ${suit(i === 1 ? "spade" : "heart", 0, 10, 1.4, i === 1 ? "#111" : "#e0003a")}
</g>`).join("")}
${chip(400, 330, 30, "#f000e8", "#7a0085", 10)}`),

  fishing: () =>
    svg(480, 400, `
<rect width="480" height="400" fill="#021a44"/>
<circle cx="240" cy="160" r="260" fill="#0277d6" opacity=".9" filter="url(#blur30)"/>
<path d="M0 300 Q120 270 240 300 T480 300 V400 H0 Z" fill="#00a2ff" opacity=".35"/>
${[60, 130, 400, 430].map((x, i) => `<circle cx="${x}" cy="${80 + i * 60}" r="${8 + (i % 2) * 6}" fill="none" stroke="#bfefff" stroke-width="3" opacity=".7"/>`).join("")}
<g filter="url(#shadow)" transform="translate(240 200)">
  <path d="M-170 10 C-120 -90 60 -120 150 -40 L200 -90 L190 0 L210 80 L150 30 C60 110 -120 90 -170 10 Z" fill="#1e88e5"/>
  <path d="M-170 10 C-100 70 60 90 150 30 C60 60 -100 50 -170 10 Z" fill="#e3f2fd"/>
  <path d="M-20 -88 L20 -150 L50 -80 Z" fill="#1565c0"/>
  <path d="M-150 12 Q-80 60 0 30 L-20 0 Q-90 30 -150 12 Z" fill="#7a0000"/>
  ${[-130, -110, -90, -70, -50, -30].map((x) => `<path d="M${x} 16 l8 14 l8 -14 Z" fill="#fff"/>`).join("")}
  <circle cx="-90" cy="-26" r="14" fill="#fff"/><circle cx="-86" cy="-26" r="8" fill="#111"/><circle cx="-83" cy="-30" r="3" fill="#fff"/>
  <path d="M-40 -10 Q-10 0 -30 30" stroke="#1565c0" stroke-width="5" fill="none"/>
</g>
<g transform="translate(400 330)"><path d="M-30 0 C-10 -24 20 -20 30 0 C20 20 -10 24 -30 0 Z M30 0 L46 -14 L46 14 Z" fill="#ffc83a"/><circle cx="-14" cy="-3" r="4" fill="#111"/></g>`),

  "mini-games": () =>
    svg(480, 400, `
${cardBg("#7b1fa2", "#14031f")}
<g transform="translate(240 210)" filter="url(#shadow)">
  <path d="M-150 -40 C-150 -90 -100 -100 -60 -86 L60 -86 C100 -100 150 -90 150 -40 L170 70 C178 120 120 130 96 90 L70 50 L-70 50 L-96 90 C-120 130 -178 120 -170 70 Z" fill="#1e63ff" stroke="#9cc0ff" stroke-width="4"/>
  <path d="M-150 -40 C-150 -90 -100 -100 -60 -86 L60 -86 C100 -100 150 -90 150 -40" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="6"/>
  <rect x="-110" y="-30" width="64" height="20" rx="6" fill="#fff"/><rect x="-88" y="-52" width="20" height="64" rx="6" fill="#fff"/>
  <circle cx="80" cy="-46" r="14" fill="#ffc83a"/><circle cx="110" cy="-18" r="14" fill="#f000e8"/>
  <circle cx="50" cy="-18" r="14" fill="#00e5ff"/><circle cx="80" cy="10" r="14" fill="#ff3d3d"/>
  <circle cx="-40" cy="22" r="20" fill="#0d2b80"/><circle cx="40" cy="22" r="20" fill="#0d2b80"/>
</g>
${suit("heart", 90, 90, 0.6, "#ff4df6")}${suit("diamond", 400, 90, 0.6, "#ffc83a")}`),

  aviator: () =>
    svg(480, 400, `
<rect width="480" height="400" fill="#1a0006"/>
<circle cx="240" cy="200" r="250" fill="#b3001b" opacity=".85" filter="url(#blur30)"/>
<path d="M20 360 Q200 340 300 240 T470 60" stroke="#ff2d55" stroke-width="10" fill="none" filter="url(#neon)"/>
<path d="M20 360 Q200 340 300 240 T470 60 L470 400 L20 400 Z" fill="#ff2d55" opacity=".18"/>
<g transform="translate(330 170) rotate(-28)" filter="url(#shadow)">
  <path d="M-120 0 C-120 -20 -60 -26 60 -18 C110 -14 130 -6 130 0 C130 6 110 14 60 18 C-60 26 -120 20 -120 0 Z" fill="#e3002b" stroke="#fff" stroke-width="3"/>
  <path d="M-10 -18 L40 -110 L70 -110 L50 -18 Z" fill="#c2001f" stroke="#fff" stroke-width="3"/>
  <path d="M-10 18 L40 110 L70 110 L50 18 Z" fill="#c2001f" stroke="#fff" stroke-width="3"/>
  <path d="M-110 -6 L-140 -56 L-120 -56 L-80 -10 Z" fill="#c2001f" stroke="#fff" stroke-width="3"/>
  <ellipse cx="80" cy="-6" rx="22" ry="9" fill="#9be7ff"/>
  <rect x="128" y="-40" width="8" height="80" rx="4" fill="#ffd75a"/>
</g>
<text x="40" y="80" font-family="${FONT}" font-size="54" font-style="italic" fill="#fff" filter="url(#neon)">x2.48</text>`),

  arcade: () =>
    svg(480, 400, `
${cardBg("#d84315", "#2a0a04")}
<g transform="translate(240 200) rotate(35)" filter="url(#shadow)">
  <path d="M0 -140 C60 -90 60 20 40 70 L-40 70 C-60 20 -60 -90 0 -140 Z" fill="#f5f5f5" stroke="#bbb" stroke-width="3"/>
  <path d="M0 -140 C30 -115 42 -90 46 -70 L-46 -70 C-42 -90 -30 -115 0 -140 Z" fill="#e3002b"/>
  <circle cx="0" cy="-20" r="24" fill="#29b6f6" stroke="#455a64" stroke-width="6"/>
  <path d="M-40 20 L-80 80 L-40 70 Z" fill="#e3002b"/><path d="M40 20 L80 80 L40 70 Z" fill="#e3002b"/>
  <path d="M-30 74 Q0 170 30 74 Z" fill="#ffc83a" filter="url(#neon)"/>
  <path d="M-16 74 Q0 130 16 74 Z" fill="#fff"/>
</g>
${[[80, 80], [400, 300], [90, 320], [390, 70]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4 Z" fill="#fff59d" filter="url(#neon)"/>`).join("")}`),

  "more-games": () =>
    svg(480, 400, `
${cardBg("#ad1457", "#22030f")}
${[[170, 230, -18, "#fff"], [300, 200, 14, "#ff2d55"]].map(([x, y, r, c]) => `
<g transform="translate(${x} ${y}) rotate(${r})" filter="url(#shadow)">
  <rect x="-80" y="-80" width="160" height="160" rx="28" fill="${c}" stroke="#ddd" stroke-width="3"/>
  ${(c === "#fff" ? [[-40, -40], [40, -40], [0, 0], [-40, 40], [40, 40]] : [[-40, -40], [40, -40], [-40, 0], [40, 0], [-40, 40], [40, 40]]).map(([px, py]) => `<circle cx="${px}" cy="${py}" r="14" fill="${c === "#fff" ? "#e3002b" : "#fff"}"/>`).join("")}
</g>`).join("")}
${chip(400, 330, 30, "#ffc83a", "#9a5a00", 10)}${chip(80, 90, 24, "#f000e8", "#7a0085", -10)}`),
};

/* ------------------------------------------------------------------ */
/* Render                                                              */
/* ------------------------------------------------------------------ */
const jobs = Object.entries(games).map(([k, fn]) => [`games/${k}.webp`, fn(), 480, 78]);

for (const [out, source, width, quality] of jobs) {
  const file = pub(out);
  await mkdir(path.dirname(file), { recursive: true });
  const info = await sharp(Buffer.from(source), { density: 144 })
    .resize({ width })
    .webp({ quality, effort: 6, alphaQuality: 80 })
    .toFile(file);
  console.log(`${out.padEnd(34)} ${info.width}x${info.height}  ${(info.size / 1024).toFixed(1)} KB`);
}

