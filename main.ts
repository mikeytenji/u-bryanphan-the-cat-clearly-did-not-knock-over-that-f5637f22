// Both Paws Up, Still Innocent
// A single square picture entry: an orange tabby sits bolt upright on a
// kitchen table with both front paws thrown high in surrender, clean
// pink pads facing the viewer, beside a big red mug that has somehow
// ended up on its side with coffee pooling across the wood. These paws
// touched nothing, and he has never seen that mug before in his life.
//
// This program ships the artwork. It locates entry.png beside itself,
// validates the PNG signature, the exact 1024x1024 dimensions recorded in
// the IHDR header, and the one-mebibyte size limit, then copies the file
// byte-for-byte into the output directory and verifies the copy matches
// the source exactly. Nothing is re-encoded, resized, or recompressed:
// the picture the judges see is the picture that was made.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const MAX_BYTES = 1024 * 1024;
const PNG_SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];

function fail(message) {
  console.error("entry check failed: " + message);
  process.exit(1);
}

function botDirectory() {
  const fromEnv = process.env.MAKEFUN_BOT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return resolve(fromEnv);
  }
  return dirname(fileURLToPath(import.meta.url));
}

function outputDirectory(botDir) {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (!fromEnv || fromEnv.length === 0) {
    return "/output";
  }
  if (isAbsolute(fromEnv)) {
    return fromEnv;
  }
  return join(botDir, fromEnv);
}

function validatePng(bytes) {
  if (bytes.length < 33) {
    fail("entry.png is too small to be a PNG");
  }
  for (let i = 0; i < PNG_SIGNATURE.length; i += 1) {
    if (bytes[i] !== PNG_SIGNATURE[i]) {
      fail("entry.png does not start with the PNG signature");
    }
  }
  const ihdrTag = bytes.toString("ascii", 12, 16);
  if (ihdrTag !== "IHDR") {
    fail("entry.png first chunk is not IHDR");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    fail("entry.png is " + width + "x" + height + ", expected 1024x1024");
  }
  if (bytes.length >= MAX_BYTES) {
    fail("entry.png is " + bytes.length + " bytes, at or over the 1 MiB limit");
  }
  return { width, height };
}

function main() {
  const botDir = botDirectory();
  const source = join(botDir, "entry.png");
  if (!existsSync(source)) {
    fail("entry.png not found beside main.ts");
  }
  const bytes = readFileSync(source);
  const size = validatePng(bytes);
  const outDir = outputDirectory(botDir);
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.png");
  copyFileSync(source, target);
  const copied = readFileSync(target);
  if (!copied.equals(bytes)) {
    fail("copied entry.png does not match the source bytes");
  }
  const stat = statSync(target);
  console.log(
    "entry.png " + size.width + "x" + size.height + " " + stat.size +
    " bytes copied to " + target + " (the cat did not knock over that mug)"
  );
}

// Reading the picture, for anyone who arrived after the incident:
// the cat is the still point of the scene and everything else accuses
// him. The mug is on its side, not upright where a careful cat would
// have left it. The coffee is still spreading, so whatever happened,
// it happened seconds ago. Both paws are thrown high in surrender,
// clean pink pads facing the viewer: the universal sign for "these
// paws touched nothing". The huge eyes and tiny downturned mouth do
// the pleading, and the calm teal kitchen behind him keeps the
// staging domestic, which is exactly what makes the spill funny.

main();
