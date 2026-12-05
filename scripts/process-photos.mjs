// Optimizes the supplied artwork in assets/photos/ into web-ready WebP files.
// Edges are faded to transparent so each image blends into the dark site background
// (the sources have a purple backdrop that would otherwise show as a box).
// Run with: npm run photos
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = (f) => path.join(root, "assets/photos", f);
const out = (f) => path.join(root, "public", f);

/** Feathered-rectangle alpha mask: opaque in the middle, softly fading to transparent at every edge. */
const fadeMask = (w, h, feather = 0.08) => {
  const m = Math.round(Math.min(w, h) * feather);
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
      <defs><filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${m * 0.6}"/></filter></defs>
      <rect x="${m}" y="${m}" width="${w - 2 * m}" height="${h - 2 * m}" rx="${m}" fill="#fff" filter="url(#f)"/>
    </svg>`,
  );
};

async function faded(input, file, width, { feather = 0.08, quality = 78, extract } = {}) {
  let img = sharp(input);
  if (extract) img = img.extract(extract);
  const resized = await img.resize({ width }).ensureAlpha().png().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = resized.info;
  await mkdir(path.dirname(out(file)), { recursive: true });
  const r = await sharp(resized.data)
    .composite([{ input: fadeMask(w, h, feather), blend: "dest-in" }])
    .webp({ quality, alphaQuality: 85, effort: 6 })
    .toFile(out(file));
  console.log(`${file.padEnd(36)} ${r.width}x${r.height}  ${(r.size / 1024).toFixed(1)} KB`);
}

await faded(src("hero-mascot.webp"), "hero/y888-hero-girl.webp", 1000);
await faded(src("controller-crown.webp"), "images/controller-crown-3d.webp", 800);
await faded(src("treasure-chest.webp"), "images/treasure-chest-gold.webp", 800);
await faded(src("gift-box.webp"), "images/gift-boxes.webp", 640);
await faded(src("support-headset.webp"), "images/support-headset-neon.webp", 640);
await faded(src("download-phone.webp"), "images/download-phone-app.webp", 900);
await faded(src("crown.webp"), "images/crown-gold.webp", 600);
await faded(src("location-pin.webp"), "images/location-pin.webp", 480);
await faded(src("404-controller.webp"), "images/404-controller.webp", 800);
await faded(src("play-smart-banner.webp"), "images/play-smart-banner.webp", 1600, { feather: 0.1 });

// Split the 3x2 installation-steps grid (separated by thin white lines) into six images.
const grid = await sharp(src("install-steps-grid.webp")).metadata();
const cell = Math.floor(grid.width / 3);
const inset = 10;
for (let i = 0; i < 6; i++) {
  const c = i % 3;
  const r = Math.floor(i / 3);
  await faded(src("install-steps-grid.webp"), `install/step-${i + 1}.webp`, 420, {
    feather: 0.06,
    extract: { left: c * cell + inset, top: r * cell + inset, width: cell - inset * 2, height: cell - inset * 2 },
  });
}

// Social share image (Open Graph / Twitter): 1200x630 JPEG.
const og = await sharp(src("og-banner.webp"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(out("images/og-y888.jpg"));
console.log(`images/og-y888.jpg                  ${og.width}x${og.height}  ${(og.size / 1024).toFixed(1)} KB`);
