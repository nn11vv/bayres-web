// Prebuild guard: refuses a production build while lib/legal.ts still has
// placeholder ("COMPLETAR") or empty values, so the legal pages are never
// published with markers. Local and preview builds only warn.
//
// Reads the file as text (no TS import) so it runs on any Node version.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const MARKER = "COMPLETAR";
const file = fileURLToPath(new URL("../lib/legal.ts", import.meta.url));
const source = readFileSync(file, "utf8");

const block = source.match(/export const LEGAL = \{([\s\S]*?)\}\s*as const/);
if (!block) {
  console.error("[check-legal] Could not find `export const LEGAL = { … } as const` in lib/legal.ts.");
  process.exit(1);
}

const entries = [...block[1].matchAll(/^\s*(\w+):\s*"([^"]*)"/gm)].map(([, key, value]) => ({
  key,
  value,
}));
// Fields that must exist, so deleting one can't slip past the check.
// "No aplica" is a valid answer for registroMercantil (owner isn't a
// registered company): it passes, and the Aviso legal omits the line.
const REQUIRED_KEYS = [
  "titular",
  "nif",
  "registroMercantil",
  "domicilio",
  "email",
  "telefono",
  "dominio",
  "fechaActualizacion",
];
const NOT_APPLICABLE = "No aplica";
const OPTIONAL_KEYS = new Set(["registroMercantil"]);

const pending = entries
  .filter(({ key, value }) => {
    if (OPTIONAL_KEYS.has(key) && value.trim() === NOT_APPLICABLE) return false;
    return value.trim() === "" || value.includes(MARKER);
  })
  .map(({ key }) => key);
const found = new Set(entries.map(({ key }) => key));
pending.push(...REQUIRED_KEYS.filter((key) => !found.has(key)).map((key) => `${key} (missing)`));

if (entries.length === 0) {
  console.error("[check-legal] No values found in LEGAL (lib/legal.ts).");
  process.exit(1);
}

if (pending.length === 0) {
  console.log("[check-legal] lib/legal.ts complete.");
  process.exit(0);
}

const message = `lib/legal.ts still has placeholder or empty values: ${pending.join(", ")}`;
if (process.env.VERCEL_ENV === "production") {
  console.error(`[check-legal] ${message}. Production build aborted.`);
  process.exit(1);
}
console.warn(`[check-legal] ${message} (allowed outside VERCEL_ENV=production).`);
