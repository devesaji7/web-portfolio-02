import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const media = "src/assets/media";
const pub = "public/images";

async function cutout(name: string, width: number) {
  const { data, info } = await sharp(`raw/${name}.jpg`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const limit = Math.max(r, b);
    const spill = g - limit;
    const alpha = spill <= 24 ? 255 : spill >= 100 ? 0 : Math.round(255 * (1 - (spill - 24) / 76));
    data[i + 3] = alpha;
    if (spill > 0) data[i + 1] = limit;
  }
  const keyed = await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
  const trimmed = await sharp(keyed).trim({ threshold: 10 }).png().toBuffer();
  await sharp(trimmed).resize({ width, withoutEnlargement: true }).webp({ quality: 80, alphaQuality: 90 }).toFile(`${media}/${name}.webp`);
}

async function photo(name: string, width: number, quality = 68) {
  const input = sharp(`raw/${name}.jpg`).resize({ width, withoutEnlargement: true });
  await input.clone().webp({ quality }).toFile(`${media}/${name}.webp`);
}

const mark = (size: number) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64"><rect width="64" height="64" fill="#0f3a4a"/><path d="M12 50 28 14h8l16 36h-9l-11-26-11 26z" fill="#f4f1e8"/><rect x="36" y="44" width="28" height="8" fill="#ffb000"/><rect x="0" y="44" width="8" height="8" fill="#ffb000"/></svg>`,
  );

async function main() {
  await mkdir(media, { recursive: true });
  await mkdir(pub, { recursive: true });
  await cutout("athlete", 760);
  await cutout("phonewoman", 700);
  await photo("avatar", 640, 76);
  await photo("towers", 1280, 58);
  await photo("studio", 1100, 62);
  await photo("travel", 900);
  await photo("room", 900);
  await photo("packaging", 1100, 72);
  await photo("city", 1100, 62);
  await photo("poster", 800);
  await sharp("raw/avatar.jpg").resize(400, 400).jpeg({ quality: 80 }).toFile(`${pub}/avatar.jpg`);
  await sharp("raw/packaging.jpg").resize(1200, 900, { fit: "cover" }).jpeg({ quality: 76 }).toFile(`${pub}/brand-system-1.jpg`);
  await sharp("raw/poster.jpg").resize(960, 1200, { fit: "cover" }).jpeg({ quality: 76 }).toFile(`${pub}/brand-system-2.jpg`);
  await sharp(mark(512)).png().toFile("public/logo.png");
  await sharp(mark(64)).png().toFile("public/favicon.png");
  await sharp(mark(180)).png().toFile("public/apple-touch-icon.png");
  const strip = await sharp("raw/avatar.jpg").resize(440, 630, { fit: "cover" }).toBuffer();
  const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0f3a4a"/><text x="80" y="250" font-family="sans-serif" font-weight="bold" font-size="84" fill="#f4f1e8">Elliot Marsh</text><text x="80" y="320" font-family="sans-serif" font-size="30" fill="#f4f1e8">Product &amp; Brand Designer — Portfolio</text><rect x="80" y="380" width="28" height="40" fill="#ffb000"/><rect x="120" y="380" width="420" height="40" fill="#ffb000"/></svg>`;
  await sharp(Buffer.from(card)).composite([{ input: strip, left: 760, top: 0 }]).jpeg({ quality: 84 }).toFile("public/og.jpg");
  await writeFile(`${media}/.gitkeep`, "");
}

main();
