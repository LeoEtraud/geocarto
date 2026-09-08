import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const source = path.join(root, "public/android-chrome-512x512.png");
const outputDir = path.join(root, "public/icons");

const sizes = [192, 512];

await mkdir(outputDir, { recursive: true });

for (const size of sizes) {
  await sharp(source)
    .resize(size, size)
    .png()
    .toFile(path.join(outputDir, `icon-${size}.png`));
}

const maskableSize = 512;
const inner = Math.round(maskableSize * 0.8);
const padding = Math.round((maskableSize - inner) / 2);
const resized = await sharp(source).resize(inner, inner).png().toBuffer();

await sharp({
  create: {
    width: maskableSize,
    height: maskableSize,
    channels: 4,
    background: { r: 255, g: 255, b: 255, alpha: 1 },
  },
})
  .composite([{ input: resized, left: padding, top: padding }])
  .png()
  .toFile(path.join(outputDir, "icon-512-maskable.png"));

console.log("PWA icons generated in public/icons/");
