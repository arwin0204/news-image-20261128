import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Copy the pre-drawn entry image to the output directory.
// Respects MAKEFUN_OUTPUT_DIR when set, otherwise writes to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const repoDir = dirname(fileURLToPath(import.meta.url));
const src = join(repoDir, "entry.png");

// Fail loudly instead of copying a corrupt file: a PNG must start with
// its 8-byte signature.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const head = readFileSync(src).subarray(0, 8);
if (!head.equals(PNG_SIGNATURE)) {
  throw new Error("entry.png is not a valid PNG file");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
