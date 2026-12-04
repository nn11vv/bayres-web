// Converts the approved iPhone clips in _fotos-originales/videos/ (gitignored)
// into web MP4s + WebP posters under public/videos/.
//
// - H.264 / yuv420p, 720 px wide (vertical 720x1280 after the iPhone's
//   -90° display rotation is applied), no audio, +faststart.
// - Only the first video stream is mapped and all container metadata is
//   dropped (-map_metadata -1): the iPhone's "mebx" data tracks carry
//   location and device info, none of which should be published.
// - Target ≤ 3 MB per clip: if CRF 27 overshoots, it re-encodes at CRF 29.
// - Poster: one clean frame (posterAt seconds), 720 px wide, WebP via sharp.
//   Keep posterAt near the start so the poster matches the first frame
//   when playback begins.
//
// File names are versioned (-v1): bump the suffix when a clip changes,
// since /videos/* is served with a one-year immutable Cache-Control.
//
// Usage: node scripts/optimize-videos.mjs
import { execFile } from "node:child_process";
import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import ffmpegPath from "ffmpeg-static";
import sharp from "sharp";

const run = promisify(execFile);

const SRC = "_fotos-originales/videos";
const OUT = "public/videos";
const WIDTH = 720;
const MAX_BYTES = 3 * 1024 * 1024;
const CRF_STEPS = [27, 29];

const VIDEOS = [
  { file: "IMG_6637.MOV", name: "persiana-motorizada-bajando-vivienda-v1", posterAt: 0.2 },
  { file: "IMG_6786.MOV", name: "mosquitera-plisada-puerta-corredera-v1", posterAt: 0.2 },
];

async function encode(input, output, crf) {
  await run(ffmpegPath, [
    "-y",
    "-hide_banner",
    "-loglevel", "error",
    "-i", input,
    "-map", "0:v:0",
    "-map_metadata", "-1",
    "-an",
    "-vf", `scale=${WIDTH}:-2`,
    "-c:v", "libx264",
    "-pix_fmt", "yuv420p",
    "-preset", "veryfast",
    "-crf", String(crf),
    "-movflags", "+faststart",
    output,
  ]);
  return (await stat(output)).size;
}

async function poster(input, output, at) {
  const { stdout } = await run(
    ffmpegPath,
    [
      "-hide_banner",
      "-loglevel", "error",
      "-ss", String(at),
      "-i", input,
      "-frames:v", "1",
      "-f", "image2pipe",
      "-c:v", "png",
      "pipe:1",
    ],
    { encoding: "buffer", maxBuffer: 256 * 1024 * 1024 },
  );
  return sharp(stdout)
    .resize({ width: WIDTH, withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toFile(output);
}

await mkdir(OUT, { recursive: true });

for (const { file, name, posterAt } of VIDEOS) {
  const input = path.join(SRC, file);
  const mp4 = path.join(OUT, `${name}.mp4`);

  let size = 0;
  let usedCrf = 0;
  for (const crf of CRF_STEPS) {
    size = await encode(input, mp4, crf);
    usedCrf = crf;
    if (size <= MAX_BYTES) break;
  }
  const over = size > MAX_BYTES ? "  ⚠ over 3 MB" : "";
  console.log(`${name}.mp4 crf ${usedCrf} ${(size / 1024 / 1024).toFixed(2)} MB${over}`);

  const info = await poster(input, path.join(OUT, `${name}.webp`), posterAt);
  console.log(`${name}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
