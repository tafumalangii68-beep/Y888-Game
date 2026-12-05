// Optimizes real app screenshots from assets/screenshots/ into public/screenshots/.
// Trims thin capture borders, resizes for the web and converts to WebP.
// Run with: npm run screenshots
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// [source file, output name, pixels to trim from the left, pixels to trim from the right]
const shots = [
  ["home-screen.png", "y888-app-home-screen.webp", 8, 0],
  ["game-lobby.png", "y888-app-game-lobby.webp", 0, 0],
  ["promotions.png", "y888-app-promotions.webp", 0, 10],
  ["register.png", "y888-app-register.webp", 0, 16],
  ["login.png", "y888-app-login.webp", 16, 0],
];

await mkdir(path.join(root, "public/screenshots"), { recursive: true });
for (const [src, out, left, right] of shots) {
  const file = path.join(root, "assets/screenshots", src);
  const { width, height } = await sharp(file).metadata();
  const r = await sharp(file)
    .extract({ left, top: 0, width: width - left - right, height })
    .resize({ width: 560 })
    .webp({ quality: 80, effort: 6 })
    .toFile(path.join(root, "public/screenshots", out));
  console.log(`${out.padEnd(30)} ${r.width}x${r.height}  ${(r.size / 1024).toFixed(1)} KB`);
}
