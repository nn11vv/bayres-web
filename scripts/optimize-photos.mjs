// Converts approved originals in _fotos-originales/ (gitignored) into
// optimised WebP files under public/fotos/. HEIC is decoded with
// heic-convert first (sharp's default build can't read HEIC). sharp drops
// all metadata (EXIF/GPS) unless .withMetadata() is called, which we never do.
//
// Usage: node scripts/optimize-photos.mjs
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import heicConvert from "heic-convert";

const SRC = "_fotos-originales";
const OUT = "public/fotos";
const MAX_SIDE = 1600;

// Only photos approved for publication (see PASO 6 review).
const PHOTOS = [
  ["Foto para Automatización.HEIC", "motorizacion-persiana-app-movil-alicante-01"],
  ["Foto para Reparación.HEIC", "reparacion-persiana-recambios-polea-cinta-01"],
  ["IMG_5444.jpg", "equipo-bayres-montando-persiana-alicante-01"],
  ["Zona de trabajo.HEIC", "taller-herramientas-persianista-alicante-01"],
];

await mkdir(OUT, { recursive: true });

for (const [file, name] of PHOTOS) {
  let input = await readFile(path.join(SRC, file));
  if (/\.heic$/i.test(file)) {
    input = Buffer.from(await heicConvert({ buffer: input, format: "JPEG", quality: 0.95 }));
  }
  const info = await sharp(input)
    .rotate() // bake EXIF orientation into pixels before metadata is dropped
    .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toFile(path.join(OUT, `${name}.webp`));
  console.log(`${name}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
