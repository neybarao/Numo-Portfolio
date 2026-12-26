// Turns the original photos into web files.
// Everything becomes neutral black and white, except the coral frame, which is
// matched to the brand accent. Uses the enlarged master in masters-4k/ when there is one
// (see scripts/upscale.swift). Usage: node scripts/prepare-images.mjs [name...]
import sharp from "sharp";
import { access, mkdir, readdir, readFile, writeFile } from "node:fs/promises";

const SRC = "output/photos-2026/originals";
const MASTERS = "output/photos-2026/masters-4k";
const OUT = "public/images";
const WIDTHS = [640, 1024, 1536, 2048, 2560];
const LONG_EDGE = 3840;

// Shifts the generated orange towards #FC6F4F without flattening its light and shade.
function grade(data, channels) {
  for (let i = 0; i < data.length; i += channels) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const sat = max ? (max - min) / max : 0;
    // Coral pixels: red leads, blue is lowest, clearly saturated and not near black.
    const isWarm = r > g && g >= b * 0.85;
    const k = isWarm ? Math.min(1, Math.max(0, (sat - 0.38) / 0.17)) * Math.min(1, max / 60) : 0;
    const level = max / 255;
    const target = [252 * level, 111 * level, 79 * level];
    const own = [r, g, b];
    for (let c = 0; c < 3; c++) {
      const coral = own[c] * 0.35 + target[c] * 0.65;
      data[i + c] = Math.round(luma * (1 - k) + coral * k);
    }
  }
}

await mkdir(OUT, { recursive: true });
const only = process.argv.slice(2);
const files = (await readdir(SRC)).filter((f) => f.endsWith(".png"));

const MANIFEST = "app/images.json";
const manifest = JSON.parse(await readFile(MANIFEST, "utf8").catch(() => "{}"));

await Promise.all(files.map(async (file) => {
  const name = file.replace(".png", "");
  if (only.length && !only.includes(name)) return;
  const master = `${MASTERS}/${file}`;
  const source = await access(master).then(() => master, () => `${SRC}/${file}`);
  const sized = sharp(source).resize(LONG_EDGE, LONG_EDGE, { fit: "inside", withoutEnlargement: true });
  if (source === master) sized.sharpen({ sigma: 1.1, m1: 0.4, m2: 1.6 });
  const { data, info } = await sized
    .removeAlpha().raw().toBuffer({ resolveWithObject: true });
  grade(data, info.channels);
  const image = sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } });
  const widths = WIDTHS.filter((w) => w < info.width).concat(info.width);
  await Promise.all(widths.map((w) =>
    image.clone().resize(w).webp({ quality: 84, effort: 6, smartSubsample: true }).toFile(`${OUT}/${name}-${w}.webp`)));
  // Tiny inline version, shown blurred until the photo arrives.
  const tiny = await image.clone().resize(20).webp({ lossless: true, effort: 6 }).toBuffer();
  manifest[name] = { width: info.width, height: info.height, widths, blur: `data:image/webp;base64,${tiny.toString("base64")}` };
  console.log(name, `${info.width}x${info.height}`, widths.join(","));
}));

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(MANIFEST, JSON.stringify(sorted, null, 2) + "\n");
