// Renders the original Y888 SVG artwork to optimized WebP / JPG files.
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
const crown = (x, y, s = 1) => `
<g transform="translate(${x} ${y}) scale(${s})" filter="url(#shadow)">
  <path d="M-90 40 L-110 -55 L-55 -10 L0 -80 L55 -10 L110 -55 L90 40 Z" fill="url(#gold)" stroke="#8a4b00" stroke-width="4" stroke-linejoin="round"/>
  <rect x="-95" y="38" width="190" height="34" rx="8" fill="url(#goldSide)" stroke="#8a4b00" stroke-width="4"/>
  <circle cx="-110" cy="-58" r="12" fill="url(#gold)" stroke="#8a4b00" stroke-width="3"/>
  <circle cx="0" cy="-84" r="13" fill="url(#gold)" stroke="#8a4b00" stroke-width="3"/>
  <circle cx="110" cy="-58" r="12" fill="url(#gold)" stroke="#8a4b00" stroke-width="3"/>
  <ellipse cx="0" cy="55" rx="16" ry="11" fill="#f000e8"/><ellipse cx="-4" cy="51" rx="5" ry="3" fill="#fff" opacity=".8"/>
  <ellipse cx="-55" cy="55" rx="11" ry="9" fill="#8b00ff"/><ellipse cx="55" cy="55" rx="11" ry="9" fill="#8b00ff"/>
  <path d="M0 -10 l16 22 -16 22 -16 -22 Z" fill="#f000e8" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
  <path d="M-60 0 Q-20 -30 30 -20" stroke="#fff" stroke-opacity=".6" stroke-width="5" fill="none" stroke-linecap="round"/>
</g>`;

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

const phone = (x, y, w, h, rot = 0, label = "Y888") => {
  const r = w * 0.13;
  const tile = (tx, ty, c) =>
    `<rect x="${tx}" y="${ty}" width="${w * 0.34}" height="${w * 0.26}" rx="${w * 0.05}" fill="${c}" stroke="#ff7bf8" stroke-opacity=".6" stroke-width="2"/>`;
  return `
<g transform="translate(${x} ${y}) rotate(${rot})" filter="url(#shadow)">
  <rect x="${-w / 2 - 6}" y="${-h / 2 - 6}" width="${w + 12}" height="${h + 12}" rx="${r + 6}" fill="#f000e8" filter="url(#neon)" opacity=".85"/>
  <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${r}" fill="#0d060f" stroke="#2d1533" stroke-width="4"/>
  <rect x="${-w / 2 + 8}" y="${-h / 2 + 8}" width="${w - 16}" height="${h - 16}" rx="${r - 6}" fill="url(#screen)"/>
  <rect x="${-w * 0.14}" y="${-h / 2 + 14}" width="${w * 0.28}" height="${w * 0.06}" rx="${w * 0.03}" fill="#000"/>
  <text x="0" y="${-h * 0.18}" font-family="${FONT}" font-size="${w * 0.3}" font-style="italic" fill="#fff" stroke="#f000e8" stroke-width="${w * 0.016}" text-anchor="middle" filter="url(#neon)">${label}</text>
  ${tile(-w * 0.38, -h * 0.06, "#5a0a6b")}${tile(w * 0.04, -h * 0.06, "#3d0a75")}
  ${tile(-w * 0.38, h * 0.13, "#3d0a75")}${tile(w * 0.04, h * 0.13, "#5a0a6b")}
  <circle cx="${-w * 0.21}" cy="${-h * 0.06 + w * 0.13}" r="${w * 0.07}" fill="url(#gold)"/>
  <path transform="translate(${w * 0.21} ${-h * 0.06 + w * 0.13}) scale(${w / 400})" d="M0 -34 L26 0 L0 34 L-26 0 Z" fill="#f000e8"/>
  <text x="${-w * 0.21}" y="${h * 0.13 + w * 0.17}" font-family="${FONT}" font-size="${w * 0.12}" fill="#ffd75a" text-anchor="middle">777</text>
  <path transform="translate(${w * 0.21} ${h * 0.13 + w * 0.13}) scale(${w / 400})" d="M0 30 C-40 0 -40 -30 -20 -34 C-8 -36 0 -26 0 -18 C0 -26 8 -36 20 -34 C40 -30 40 0 0 30 Z" fill="#ff4d8a"/>
  <rect x="${-w * 0.32}" y="${h * 0.36}" width="${w * 0.64}" height="${w * 0.12}" rx="${w * 0.06}" fill="url(#pink)"/>
  <text x="0" y="${h * 0.36 + w * 0.085}" font-family="Arial, sans-serif" font-weight="700" font-size="${w * 0.065}" fill="#fff" text-anchor="middle">PLAY NOW</text>
  <path d="M${-w / 2 + 14} ${-h / 2 + 30} L${-w / 2 + 40} ${-h / 2 + 14}" stroke="#fff" stroke-opacity=".25" stroke-width="10" stroke-linecap="round"/>
</g>`;
};

/* ------------------------------------------------------------------ */
/* Hero: original female gaming mascot with phone, crown and chips     */
/* ------------------------------------------------------------------ */
const mascot = () => `
<!-- back hair -->
<path d="M372 330 C350 210 440 170 500 178 C590 186 630 260 610 360 C606 420 622 470 640 520 C600 530 560 500 548 470 L400 470 C380 500 340 520 300 515 C330 470 380 420 372 330 Z" fill="url(#hair)"/>
<path d="M600 300 C625 380 615 450 640 520" stroke="#f000e8" stroke-opacity=".55" stroke-width="5" fill="none"/>
<!-- neck -->
<path d="M455 420 L455 478 Q480 492 505 478 L505 420 Z" fill="#e9a988"/>
<!-- jacket body -->
<path d="M300 560 Q320 492 400 470 L460 462 Q480 480 500 462 L560 470 Q640 492 660 560 L700 800 L262 800 Z" fill="url(#jacket)" stroke="#f000e8" stroke-width="3"/>
<!-- top/shirt -->
<path d="M440 466 L480 560 L520 466 Q480 484 440 466 Z" fill="#f000e8"/>
<path d="M452 470 L480 540 L508 470" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>
<!-- lapels with pink trim -->
<path d="M400 470 L450 470 L480 600 L420 560 Z" fill="#1a0d1e" stroke="#ff4df6" stroke-width="4"/>
<path d="M560 470 L510 470 L480 600 L540 560 Z" fill="#1a0d1e" stroke="#ff4df6" stroke-width="4"/>
<path d="M480 600 L480 800" stroke="#ff4df6" stroke-width="4"/>
<circle cx="500" cy="650" r="7" fill="url(#gold)"/><circle cx="500" cy="700" r="7" fill="url(#gold)"/>
<!-- chest logo badge -->
<g transform="translate(590 620) rotate(-6)">
  <rect x="-44" y="-20" width="88" height="40" rx="10" fill="#f000e8"/>
  <text x="0" y="10" font-family="${FONT}" font-size="26" font-style="italic" fill="#fff" text-anchor="middle">Y888</text>
</g>
<!-- shoulder pads -->
<path d="M330 520 Q360 480 410 474" stroke="#ff4df6" stroke-width="10" fill="none" stroke-linecap="round"/>
<path d="M630 520 Q600 480 550 474" stroke="#ff4df6" stroke-width="10" fill="none" stroke-linecap="round"/>
<!-- face -->
<ellipse cx="480" cy="335" rx="82" ry="96" fill="url(#skin)"/>
<ellipse cx="400" cy="345" rx="14" ry="22" fill="#f2b896"/>
<ellipse cx="560" cy="345" rx="14" ry="22" fill="#f2b896"/>
<!-- eyes -->
<g>
  <path d="M428 330 Q448 312 470 330 Q448 346 428 330 Z" fill="#fff"/>
  <path d="M490 330 Q512 312 532 330 Q512 346 490 330 Z" fill="#fff"/>
  <circle cx="450" cy="330" r="11" fill="#b000d9"/><circle cx="510" cy="330" r="11" fill="#b000d9"/>
  <circle cx="450" cy="330" r="5" fill="#1a0010"/><circle cx="510" cy="330" r="5" fill="#1a0010"/>
  <circle cx="454" cy="326" r="3.5" fill="#fff"/><circle cx="514" cy="326" r="3.5" fill="#fff"/>
  <path d="M424 328 Q448 306 474 326" stroke="#1a0010" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M486 326 Q512 306 536 328" stroke="#1a0010" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M428 302 Q448 292 468 300" stroke="#3a1530" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M492 300 Q512 292 532 302" stroke="#3a1530" stroke-width="5" fill="none" stroke-linecap="round"/>
</g>
<path d="M480 340 Q476 362 486 366" stroke="#d48c6c" stroke-width="3" fill="none" stroke-linecap="round"/>
<ellipse cx="432" cy="370" rx="16" ry="8" fill="#ff6fa8" opacity=".35"/>
<ellipse cx="528" cy="370" rx="16" ry="8" fill="#ff6fa8" opacity=".35"/>
<path d="M454 386 Q480 410 506 386 Q480 398 454 386 Z" fill="#d6246e"/>
<path d="M462 389 Q480 396 498 389" stroke="#fff" stroke-width="3" fill="none"/>
<!-- bangs -->
<path d="M396 318 C392 230 450 214 494 220 C556 226 580 270 566 320 C548 290 530 262 500 252 C500 280 470 292 440 272 C430 296 410 306 396 318 Z" fill="url(#hair)"/>
<path d="M470 228 C520 228 548 250 560 284" stroke="#ff4df6" stroke-opacity=".5" stroke-width="5" fill="none" stroke-linecap="round"/>
<!-- headset -->
<path d="M384 330 C376 200 584 200 576 330" stroke="#1a0d1e" stroke-width="22" fill="none"/>
<path d="M384 330 C376 200 584 200 576 330" stroke="#f000e8" stroke-width="7" fill="none" filter="url(#neon)"/>
<rect x="366" y="310" width="40" height="72" rx="18" fill="#1a0d1e" stroke="#f000e8" stroke-width="5"/>
<rect x="554" y="310" width="40" height="72" rx="18" fill="#1a0d1e" stroke="#f000e8" stroke-width="5"/>
<path d="M386 372 Q400 420 448 412" stroke="#1a0d1e" stroke-width="8" fill="none" stroke-linecap="round"/>
<circle cx="452" cy="411" r="8" fill="#f000e8"/>
<!-- raised arm holding the phone -->
<path d="M335 540 Q270 600 262 650 Q256 690 290 690 Q320 680 330 620 L360 560 Z" fill="url(#jacket)" stroke="#f000e8" stroke-width="3"/>
<path d="M262 650 Q232 560 240 470 L290 462 Q296 560 300 640 Z" fill="url(#jacket)" stroke="#f000e8" stroke-width="3"/>
<rect x="236" y="452" width="60" height="22" rx="8" fill="#f000e8" transform="rotate(-4 266 463)"/>
`;

const hero = () => {
  const W = 800, H = 800;
  const body = `
<circle cx="440" cy="420" r="360" fill="url(#glowPink)"/>
<circle cx="450" cy="430" r="300" fill="none" stroke="#f000e8" stroke-width="3" opacity=".5" filter="url(#neon)"/>
<circle cx="450" cy="430" r="240" fill="none" stroke="#8b00ff" stroke-width="2" opacity=".5"/>
<ellipse cx="450" cy="800" rx="330" ry="60" fill="#f000e8" opacity=".35" filter="url(#blur30)"/>
${suit("spade", 690, 150, 1.1, "#ff7bf8")}
${suit("heart", 640, 70, 0.8, "#ff3da8")}
${suit("diamond", 735, 330, 0.7, "#b000d9")}
${suit("club", 120, 560, 0.7, "#a64dff")}
${mascot()}
${phone(262, 360, 150, 270, -9)}
<!-- hand over the phone -->
<path d="M208 455 Q206 425 232 420 L300 430 Q320 440 312 470 L240 486 Q212 484 208 455 Z" fill="url(#skin)" stroke="#d48c6c" stroke-width="2"/>
<path d="M300 432 Q326 412 330 394 Q332 384 322 388 Q310 404 292 416" fill="url(#skin)" stroke="#d48c6c" stroke-width="2"/>
${crown(150, 130, 0.62)}
${chip(700, 560, 42, "#f000e8", "#7a0085", 12)}
${chip(120, 700, 34, "#8b00ff", "#3b006b", -18)}
${chip(745, 460, 26, "#ffc83a", "#9a5a00", 20)}
${chip(70, 300, 24, "#f000e8", "#7a0085", 30)}
<circle cx="610" cy="210" r="5" fill="#fff" filter="url(#neon)"/>
<circle cx="350" cy="120" r="4" fill="#fff" filter="url(#neon)"/>
<circle cx="760" cy="640" r="4" fill="#fff" filter="url(#neon)"/>
`;
  return svg(W, H, body);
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
/* Section illustrations                                               */
/* ------------------------------------------------------------------ */
const controllerCrown = () =>
  svg(640, 560, `
<circle cx="320" cy="300" r="260" fill="url(#glowPink)"/>
<ellipse cx="320" cy="430" rx="250" ry="70" fill="none" stroke="#f000e8" stroke-width="6" filter="url(#neon)"/>
<ellipse cx="320" cy="430" rx="200" ry="50" fill="none" stroke="#8b00ff" stroke-width="3" opacity=".7"/>
<g transform="translate(320 340) rotate(-10)" filter="url(#shadow)">
  <path d="M-200 -50 C-200 -120 -130 -132 -80 -112 L80 -112 C130 -132 200 -120 200 -50 L226 90 C236 156 160 170 128 116 L94 66 L-94 66 L-128 116 C-160 170 -236 156 -226 90 Z" fill="url(#purple)" stroke="#d29bff" stroke-width="5"/>
  <path d="M-196 -50 C-196 -110 -130 -124 -80 -106 L80 -106" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="8"/>
  <rect x="-150" y="-40" width="84" height="26" rx="8" fill="#1a0d1e"/><rect x="-121" y="-69" width="26" height="84" rx="8" fill="#1a0d1e"/>
  <circle cx="110" cy="-62" r="18" fill="#f000e8"/><circle cx="148" cy="-26" r="18" fill="#f000e8"/>
  <circle cx="72" cy="-26" r="18" fill="#f000e8"/><circle cx="110" cy="10" r="18" fill="#f000e8"/>
  <circle cx="-50" cy="30" r="28" fill="#1a0d1e" stroke="#f000e8" stroke-width="4"/><circle cx="50" cy="30" r="28" fill="#1a0d1e" stroke="#f000e8" stroke-width="4"/>
</g>
${crown(400, 150, 0.85)}
${suit("diamond", 560, 110, 0.7, "#ff4df6")}${suit("heart", 80, 160, 0.6, "#b000d9")}`);

const giftBox = () =>
  svg(400, 340, `
<circle cx="200" cy="190" r="170" fill="url(#glowPink)"/>
<g filter="url(#shadow)">
  <rect x="70" y="150" width="190" height="150" rx="10" fill="url(#pink)"/>
  <rect x="58" y="118" width="214" height="44" rx="8" fill="#ff4df6"/>
  <rect x="150" y="118" width="30" height="182" fill="url(#gold)"/>
  <path d="M165 118 C120 60 80 90 110 118 Z M165 118 C210 60 250 90 220 118 Z" fill="url(#gold)" stroke="#8a4b00" stroke-width="3"/>
  <rect x="230" y="200" width="120" height="100" rx="8" fill="url(#purple)"/>
  <rect x="222" y="178" width="136" height="30" rx="6" fill="#a64dff"/>
  <rect x="279" y="178" width="22" height="122" fill="url(#gold)"/>
</g>
${chip(70, 300, 26, "#ffc83a", "#9a5a00", 10)}${chip(350, 130, 20, "#f000e8", "#7a0085", 0)}`);

const chest = () =>
  svg(520, 400, `
<circle cx="270" cy="220" r="210" fill="#ffb300" opacity=".35" filter="url(#blur30)"/>
<g filter="url(#shadow)">
  <path d="M110 170 Q270 60 430 170 L430 200 L110 200 Z" fill="#8d4a1f" stroke="url(#gold)" stroke-width="10"/>
  <ellipse cx="270" cy="185" rx="150" ry="40" fill="url(#gold)"/>
  ${Array.from({ length: 16 }, (_, i) => `<ellipse cx="${150 + (i % 8) * 34}" cy="${168 + Math.floor(i / 8) * 18}" rx="20" ry="8" fill="#ffd75a" stroke="#b37400" stroke-width="2"/>`).join("")}
  <rect x="100" y="200" width="340" height="150" rx="14" fill="#6d3412" stroke="url(#gold)" stroke-width="10"/>
  <rect x="100" y="240" width="340" height="16" fill="url(#goldSide)"/>
  <rect x="245" y="230" width="50" height="60" rx="8" fill="url(#gold)" stroke="#8a4b00" stroke-width="3"/>
  <circle cx="270" cy="255" r="8" fill="#3b1a00"/>
</g>
${[[70, 360], [470, 350], [430, 380], [120, 385]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="11" fill="url(#gold)" stroke="#b37400" stroke-width="2" transform="rotate(${i * 12} ${x} ${y})"/>`).join("")}
${crown(270, 70, 0.4)}`);

const downloadPhone = () =>
  svg(600, 600, `
<circle cx="300" cy="300" r="270" fill="url(#glowPink)"/>
<ellipse cx="300" cy="540" rx="220" ry="40" fill="none" stroke="#f000e8" stroke-width="5" filter="url(#neon)"/>
${phone(330, 290, 230, 420, 10)}
<g transform="translate(150 380)" filter="url(#shadow)">
  <circle r="80" fill="url(#pink)"/>
  <path d="M0 -40 L0 22 M-28 -4 L0 26 L28 -4" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="-36" y="34" width="72" height="12" rx="6" fill="#fff"/>
</g>
${chip(520, 140, 30, "#ffc83a", "#9a5a00", 10)}${chip(90, 170, 24, "#8b00ff", "#3b006b", -10)}`);

const headset = () =>
  svg(520, 420, `
<circle cx="260" cy="220" r="200" fill="url(#glowPink)"/>
<g filter="url(#shadow)">
  <path d="M120 250 C110 80 410 80 400 250" stroke="#1a0d1e" stroke-width="36" fill="none" stroke-linecap="round"/>
  <path d="M120 250 C110 80 410 80 400 250" stroke="url(#purple)" stroke-width="22" fill="none" stroke-linecap="round"/>
  <path d="M120 250 C110 80 410 80 400 250" stroke="#f000e8" stroke-width="5" fill="none" filter="url(#neon)"/>
  <rect x="78" y="220" width="90" height="140" rx="40" fill="#1a0d1e" stroke="#f000e8" stroke-width="6"/>
  <rect x="352" y="220" width="90" height="140" rx="40" fill="#1a0d1e" stroke="#f000e8" stroke-width="6"/>
  <rect x="98" y="244" width="50" height="92" rx="24" fill="url(#pink)"/>
  <rect x="372" y="244" width="50" height="92" rx="24" fill="url(#pink)"/>
  <path d="M120 350 Q150 410 240 400" stroke="#1a0d1e" stroke-width="12" fill="none" stroke-linecap="round"/>
  <circle cx="246" cy="398" r="14" fill="#f000e8"/>
</g>`);

const shieldArt = () =>
  svg(400, 400, `
<circle cx="200" cy="200" r="180" fill="url(#glowPink)"/>
<g filter="url(#shadow)">
  <path d="M200 50 L320 96 L320 200 C320 280 260 330 200 356 C140 330 80 280 80 200 L80 96 Z" fill="url(#pink)" stroke="#ffb3fb" stroke-width="6"/>
  <path d="M200 76 L298 114 L298 200 C298 266 250 308 200 330 Z" fill="#fff" opacity=".12"/>
  <path d="M140 204 L184 248 L266 160" stroke="#fff" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
</g>`);

const og = () =>
  svg(1200, 630, `
<rect width="1200" height="630" fill="#080609"/>
<circle cx="900" cy="320" r="380" fill="url(#glowPink)"/>
<text x="80" y="230" font-family="${FONT}" font-size="120" font-style="italic" fill="#f000e8" filter="url(#neon)">Y888</text>
<text x="80" y="330" font-family="${FONT}" font-size="64" fill="#fff">Game APK Download</text>
<text x="80" y="410" font-family="Arial, sans-serif" font-size="40" fill="#d0c8d3">Slots · Cards · Fishing · Mini Games</text>
<rect x="80" y="460" width="360" height="80" rx="40" fill="#f000e8"/>
<text x="260" y="512" font-family="Arial, sans-serif" font-weight="700" font-size="34" fill="#fff" text-anchor="middle">for Android</text>
${phone(930, 330, 230, 420, 8)}
${crown(760, 130, 0.5)}`);

/* ------------------------------------------------------------------ */
/* Render                                                              */
/* ------------------------------------------------------------------ */
const jobs = [
  ["hero/y888-hero-mascot.webp", hero(), 800, 85],
  ["images/controller-crown.webp", controllerCrown(), 640, 80],
  ["images/gift-box.webp", giftBox(), 400, 80],
  ["images/treasure-chest.webp", chest(), 520, 80],
  ["images/download-phone.webp", downloadPhone(), 600, 80],
  ["images/support-headset.webp", headset(), 520, 80],
  ["images/shield.webp", shieldArt(), 400, 80],
  ["images/crown.webp", svg(300, 220, crown(150, 120, 1)), 300, 80],
  ...Object.entries(games).map(([k, fn]) => [`games/${k}.webp`, fn(), 480, 78]),
];

for (const [out, source, width, quality] of jobs) {
  const file = pub(out);
  await mkdir(path.dirname(file), { recursive: true });
  const info = await sharp(Buffer.from(source), { density: 144 })
    .resize({ width })
    .webp({ quality, effort: 6, alphaQuality: 80 })
    .toFile(file);
  console.log(`${out.padEnd(34)} ${info.width}x${info.height}  ${(info.size / 1024).toFixed(1)} KB`);
}

const ogInfo = await sharp(Buffer.from(og()), { density: 72 })
  .resize({ width: 1200 })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(pub("images/og-image.jpg"));
console.log(`images/og-image.jpg                ${ogInfo.width}x${ogInfo.height}  ${(ogInfo.size / 1024).toFixed(1)} KB`);
