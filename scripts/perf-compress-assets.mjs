import sharp from "sharp";
import { rename, stat, unlink } from "fs/promises";
import path from "path";

const assets = path.resolve("src/assets");

function formatSize(bytes) {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${bytes} B`;
}

async function compressPng(file, width) {
  const input = path.join(assets, file);
  const tmp = path.join(assets, `.${file}.tmp`);
  const before = (await stat(input)).size;
  await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .png({ compressionLevel: 9, palette: true, quality: 80, effort: 10 })
    .toFile(tmp);
  await unlink(input);
  await rename(tmp, input);
  const after = (await stat(input)).size;
  console.log(`${file}: ${formatSize(before)} -> ${formatSize(after)}`);
}

async function gifToWebpPoster(gif, out, width) {
  const input = path.join(assets, gif);
  const output = path.join(assets, out);
  await sharp(input, { pages: 1 })
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toFile(output);
  console.log(`${out}: ${formatSize((await stat(output)).size)}`);
}

async function compressGif(file, width, colours) {
  const input = path.join(assets, file);
  const tmp = path.join(assets, `.${file}.tmp`);
  const before = (await stat(input)).size;
  await sharp(input, { animated: true, limitInputPixels: false })
    .resize({ width, withoutEnlargement: true })
    .gif({ colours, effort: 10, dither: 0.6 })
    .toFile(tmp);
  await unlink(input);
  await rename(tmp, input);
  const after = (await stat(input)).size;
  console.log(`${file}: ${formatSize(before)} -> ${formatSize(after)}`);
}

await compressPng("logo.png", 192);
await compressPng("leaf-doctor-doodle.png", 256);
await gifToWebpPoster(
  "doctor-patient-panchakarma-conversation.gif",
  "hero-consultation-poster.webp",
  720,
);
await compressGif("doctor-patient-panchakarma-conversation.gif", 480, 48);

const doodleGifs = [
  "leaf-doctor.gif",
  "leaf-doctor-wave.gif",
  "leaf-doctor-thinking.gif",
  "leaf-doctor-writing.gif",
  "leaf-doctor-pointing.gif",
  "leaf-doctor-heart.gif",
];

for (const file of doodleGifs) {
  try {
    await compressGif(file, 280, 40);
  } catch (err) {
    console.warn(`skip ${file}:`, err.message);
  }
}
