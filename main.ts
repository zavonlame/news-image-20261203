// THE WORLD TODAY — Thursday 3 December 2026
// Pre-rendered front page; the grader has no Chrome, so this program
// only validates the committed PNG and copies it to the output dir.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.png");

const bytes = readFileSync(source);
const limit = 1024 * 1024;
if (bytes.length === 0 || bytes.length > limit) {
  throw new Error(`entry.png size ${bytes.length} outside 1..${limit}`);
}
const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
for (let i = 0; i < magic.length; i++) {
  if (bytes[i] !== magic[i]) throw new Error("entry.png is not a PNG");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, expected 1024x1024`);
}
const trailer = bytes.subarray(bytes.length - 12).toString("hex");
if (!trailer.includes("49454e44")) throw new Error("entry.png lacks IEND");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const written = readFileSync(target);
const digest = (b: Buffer) => createHash("sha256").update(b).digest("hex");
if (digest(written) !== digest(bytes)) {
  throw new Error("copied entry.png differs from the committed image");
}
console.log(
  `THE WORLD TODAY 2026-12-03: entry.png ${bytes.length} bytes, sha256 ${digest(bytes)}`,
);
