/**
 * Generira responzivne WebP verzije iz postojećih slika u public/images.
 * Koristi sharp za konverziju i višestruke širine (srcset).
 *
 * Pokretanje: npm run images:responsive
 *
 * Konfiguracija: HERO (1920, 1200, 828, 640), BRANDS/FEATURES/CATEGORIES (800, 640, 400).
 * Izlaz: iste mape, sufiks -640w.webp, -828w.webp itd.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(__dirname, "..", "public", "images");

const HERO_WIDTHS = [1920, 1200, 828, 640];
const CARD_WIDTHS = [800, 640, 400];
const WEBP_EFFORT = 4;

const CONFIG = [
  { dir: "hero", widths: HERO_WIDTHS, quality: 82, fit: "cover", allowEnlarge: false },
  { dir: "brands", widths: CARD_WIDTHS, quality: 80, fit: "cover", allowEnlarge: true },
  { dir: "features", widths: CARD_WIDTHS, quality: 80, fit: "cover", allowEnlarge: false },
  { dir: "featured", widths: CARD_WIDTHS, quality: 80, fit: "cover", allowEnlarge: false },
  { dir: "categories", widths: CARD_WIDTHS, quality: 80, fit: "cover", allowEnlarge: false },
  { dir: "ponuda3", widths: [1200, 900, 640], quality: 82, fit: "cover", allowEnlarge: false },
];

function getExt(f) {
  const ext = path.extname(f).toLowerCase();
  return [".jpg", ".jpeg", ".png", ".webp"].includes(ext) ? ext : null;
}

function baseName(f) {
  return path.basename(f, path.extname(f));
}

async function processImage(inputPath, widths, quality, fit, allowEnlarge = false) {
  const base = baseName(path.basename(inputPath));
  const results = [];
  let meta;
  try {
    meta = await sharp(inputPath).metadata();
  } catch (e) {
    console.warn("  Preskacem (sharp):", e.message);
    return results;
  }
  const w = meta.width || 0;
  const dir = path.dirname(inputPath);
  for (const targetW of widths) {
    if (!allowEnlarge && targetW > w && w > 0) continue;
    const outName = `${base}-${targetW}w.webp`;
    const outPath = path.join(dir, outName);
    if (fs.existsSync(outPath)) {
      results.push(outName);
      continue;
    }
    try {
      await sharp(inputPath)
        .resize(targetW, null, { fit, withoutEnlargement: !allowEnlarge })
        .webp({ quality, effort: WEBP_EFFORT })
        .toFile(outPath);
      const stat = fs.statSync(outPath);
      results.push(outName);
      console.log("    ", outName, (stat.size / 1024).toFixed(1), "KB");
    } catch (e) {
      console.warn("    Greska:", outName, e.message);
    }
  }
  return results;
}

async function run() {
  console.log("Responzivne slike - generiranje WebP verzija\n");
  let total = 0;
  for (const { dir, widths, quality, fit, allowEnlarge = false } of CONFIG) {
    const dirPath = path.join(PUBLIC, dir);
    if (!fs.existsSync(dirPath)) {
      console.log("Preskacem (ne postoji):", dirPath);
      continue;
    }
    const files = fs.readdirSync(dirPath);
    const images = files.filter((f) => getExt(f));
    if (images.length === 0) continue;
    console.log("Mapa:", dir);
    for (const file of images) {
      const ext = getExt(file);
      if (ext === ".webp" && file.includes("-") && /\d+w\.webp$/.test(file)) continue;
      const inputPath = path.join(dirPath, file);
      console.log("  Izvor:", file);
      const generated = await processImage(inputPath, widths, quality, fit, allowEnlarge);
      total += generated.length;
    }
    console.log("");
  }
  console.log("Ukupno generirano:", total, "WebP datoteka.");
  console.log("\nKomponente ResponsiveImage koriste -400w.webp, -640w.webp, -800w.webp itd.");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
