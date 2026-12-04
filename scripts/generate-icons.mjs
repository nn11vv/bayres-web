// Generates the site icons from the Persianas Bayres isotipo (the "PB"
// blind mark, without the "Persianas Bayres" wordmark, which is unreadable
// at tab size):
//   app/icon.png        512x512 — rounded brand square, transparent corners
//   app/apple-icon.png  180x180 — full square (iOS rounds it itself)
//   app/favicon.ico     16, 32 and 48 px (PNG-encoded ICO entries)
//
// Source: public/logo/Logo_alternativo.png (navy isotipo + wordmark on a
// transparent 504x504 canvas). The isotipo is cropped from it and painted
// white over the brand navy, so it reads on light and dark tab bars.
// There is no larger master, so the 512 px icon is upscaled (~3x).
//
// Usage: node scripts/generate-icons.mjs
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const SRC = "public/logo/Logo_alternativo.png";
// Isotipo bounding box inside SRC (measured from the alpha channel; the
// canvas has a faint border, so the outer 8 px are ignored).
const ISO = { left: 18, top: 203, width: 126, height: 104 };
const BRAND = "#1A117A"; // navy of the official logo (PB_Logotipo.png)

// White isotipo. In the source the mark is navy and the "PB" letters carry a
// white outline, so the mask is alpha × darkness: navy becomes white, the
// white outline becomes transparent (the brand navy shows through) — the
// same look as the white-on-navy official logo.
async function isotipo(width) {
  const { data, info } = await sharp(SRC)
    .extract(ISO)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const [r, g, b, a] = data.subarray(i * 4, i * 4 + 4);
    const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    out.fill(255, i * 4, i * 4 + 3);
    // Navy (luma ≈ 25) → fully white, white outline (255) → clear; the ramp
    // keeps anti-aliased edges smooth.
    const darkness = Math.min(1, Math.max(0, (200 - luma) / 140));
    out[i * 4 + 3] = Math.round(a * darkness);
  }
  const white = await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toBuffer();
  return sharp(white).resize({ width, kernel: "lanczos3" }).png().toBuffer();
}

// Square icon: isotipo at `fill` of the side, centred on the brand colour.
// `radius` (0–0.5 of the side) rounds the corners, leaving them transparent.
async function icon(size, { fill, radius }) {
  const mark = await isotipo(Math.round(size * fill));
  const { height: markH } = await sharp(mark).metadata();
  const r = Math.round(size * radius);
  const bg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">` +
      `<rect width="${size}" height="${size}" rx="${r}" ry="${r}" fill="${BRAND}"/></svg>`,
  );
  return sharp(bg)
    .composite([
      {
        input: mark,
        left: Math.round((size - Math.round(size * fill)) / 2),
        top: Math.round((size - markH) / 2),
      },
    ])
    .png()
    .toBuffer();
}

// ICO container with PNG-encoded images (supported by every current browser).
function ico(pngs) {
  const header = Buffer.alloc(6 + 16 * pngs.length);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(pngs.length, 4);
  let offset = header.length;
  pngs.forEach(({ size, data }, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(size >= 256 ? 0 : size, e); // width
    header.writeUInt8(size >= 256 ? 0 : size, e + 1); // height
    header.writeUInt8(0, e + 2); // palette
    header.writeUInt8(0, e + 3); // reserved
    header.writeUInt16LE(1, e + 4); // colour planes
    header.writeUInt16LE(32, e + 6); // bits per pixel
    header.writeUInt32LE(data.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...pngs.map((p) => p.data)]);
}

await writeFile("app/icon.png", await icon(512, { fill: 0.72, radius: 0.22 }));
await writeFile("app/apple-icon.png", await icon(180, { fill: 0.72, radius: 0 }));

// Small sizes: bigger mark (less padding) so it stays legible in a tab.
const small = await Promise.all(
  [16, 32, 48].map(async (size) => ({
    size,
    data: await icon(size, { fill: 0.86, radius: 0.18 }),
  })),
);
await writeFile("app/favicon.ico", ico(small));

console.log("app/icon.png 512, app/apple-icon.png 180, app/favicon.ico 16/32/48");
