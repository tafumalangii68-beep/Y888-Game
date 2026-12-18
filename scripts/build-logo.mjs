// Converts the black-background brand logo into transparent, optimized WebP files.
// Transparency is derived from brightness so the neon glow blends into any dark background.
// Also writes a light-theme variant where the white lettering becomes deep purple,
// so the logo stays readable on the light pink background.
// Run with: npm run logo
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "assets/brand/y888-logo-source.png");

const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const out = Buffer.alloc(info.width * info.height * 4);
for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
  const r = data[i], g = data[i + 1], b = data[i + 2];
  const m = Math.max(r, g, b);
  // Treat near-black (JPEG noise) as fully transparent, then ramp up quickly.
  const a = m < 14 ? 0 : Math.min(255, Math.round(((m - 14) / 241) ** 0.8 * 255 * 1.25));
  const k = a ? 255 / Math.max(m, 1) : 0; // un-premultiply against black
  out[j] = Math.min(255, Math.round(r * k));
  out[j + 1] = Math.min(255, Math.round(g * k));
  out[j + 2] = Math.min(255, Math.round(b * k));
  out[j + 3] = a;
}

const base = sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } });
const trimmed = await base.png().toBuffer().then((b) => sharp(b).trim({ threshold: 1 }).png().toBuffer({ resolveWithObject: true }));
console.log(`trimmed: ${trimmed.info.width}x${trimmed.info.height}`);

// Light-theme variant: recolour low-saturation (white/grey) pixels to deep purple.
const dark = [43, 8, 56];
const light = Buffer.from(trimmed.data.length ? await sharp(trimmed.data).raw().toBuffer() : []);
const meta = await sharp(trimmed.data).metadata();
for (let j = 0; j < light.length; j += 4) {
  const r = light[j], g = light[j + 1], b = light[j + 2];
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  const white = mx ? (mn / mx) ** 1.4 : 0; // 1 = white/grey, 0 = pure pink
  light[j] = Math.round(r + (dark[0] - r) * white);
  light[j + 1] = Math.round(g + (dark[1] - g) * white);
  light[j + 2] = Math.round(b + (dark[2] - b) * white);
}
const lightPng = await sharp(light, { raw: { width: meta.width, height: meta.height, channels: 4 } }).png().toBuffer();

for (const [name, input] of [["y888-logo", trimmed.data], ["y888-logo-light", lightPng]]) {
  for (const h of [240]) {
    const file = path.join(root, `public/brand/${name}-${h}.webp`);
    const r = await sharp(input).resize({ height: h }).webp({ quality: 88, alphaQuality: 90, effort: 6 }).toFile(file);
    console.log(`${path.basename(file)} ${r.width}x${r.height} ${(r.size / 1024).toFixed(1)} KB`);
  }
}
