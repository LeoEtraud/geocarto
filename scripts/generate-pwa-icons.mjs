import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const source = path.join(root, "public/pwa-icon.svg");
const outputDir = path.join(root, "public/icons");

const sizes = [192, 512];

await mkdir(outputDir, { recursive: true });

for (const size of sizes) {
  await sharp(source)
    .resize(size, size)
    .png()
    .toFile(path.join(outputDir, `icon-${size}.png`));
}

console.log("PWA icons generated in public/icons/");
