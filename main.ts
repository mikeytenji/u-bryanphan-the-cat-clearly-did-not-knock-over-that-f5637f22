// The Cat Clearly Did Not Knock Over That Mug
//
// An orange tabby sits bolt upright beside a red mug lying on its
// side, coffee pooled across the table, wearing the wide-eyed,
// ears-up innocence of a cat who was definitely somewhere else.
// The spill is still spreading. The cat is not looking at it.
// The cat has never seen that mug before in its life.
//
// This program ships that single square artwork: it validates the
// PNG sitting beside this file and copies it, byte for byte, into
// the output directory the runner provides.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ARTWORK_TITLE = "The Cat Clearly Did Not Knock Over That Mug";
const SOURCE_NAME = "entry.png";
const MAX_BYTES = 1048576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const DEFAULT_OUTPUT_DIR = "/output";

// The eight bytes every PNG file starts with, in order.
const PNG_SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];

function fail(message: string): never {
  throw new Error(message);
}

function sourcePath(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, SOURCE_NAME);
}

function outputDir(): string {
  const raw = process.env.MAKEFUN_OUTPUT_DIR;
  if (raw === undefined || raw.trim() === "") {
    return DEFAULT_OUTPUT_DIR;
  }
  return isAbsolute(raw) ? raw : resolve(process.cwd(), raw);
}

function validateArtwork(path: string): number {
  if (!existsSync(path)) {
    fail("entry.png is missing next to main.ts: " + path);
  }
  const size = statSync(path).size;
  if (size === 0) {
    fail("entry.png is empty");
  }
  if (size > MAX_BYTES) {
    fail("entry.png is " + size + " bytes, over the " + MAX_BYTES + " byte limit");
  }
  const bytes = readFileSync(path);
  if (bytes.length < 33) {
    fail("entry.png is too short to hold a PNG header: " + bytes.length + " bytes");
  }
  for (let i = 0; i < PNG_SIGNATURE.length; i += 1) {
    if (bytes[i] !== PNG_SIGNATURE[i]) {
      fail("entry.png does not start with the standard PNG signature");
    }
  }
  const chunkType = bytes.toString("ascii", 12, 16);
  if (chunkType !== "IHDR") {
    fail("entry.png first chunk is " + chunkType + ", expected IHDR");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    fail(
      "entry.png is " + width + "x" + height +
        ", expected " + EXPECTED_WIDTH + "x" + EXPECTED_HEIGHT,
    );
  }
  return size;
}

function main(): void {
  const source = sourcePath();
  const size = validateArtwork(source);
  const destinationDir = outputDir();
  mkdirSync(destinationDir, { recursive: true });
  const destination = join(destinationDir, SOURCE_NAME);
  copyFileSync(source, destination);
  const copiedSize = statSync(destination).size;
  if (copiedSize !== size) {
    fail(
      "copied entry.png is " + copiedSize + " bytes, source is " + size + " bytes",
    );
  }
  // Size alone could hide a corrupted copy, so compare every byte:
  // the judged picture must be the shipped picture, unchanged.
  if (!readFileSync(destination).equals(readFileSync(source))) {
    fail("copied entry.png differs from the source artwork byte for byte");
  }
  console.log(
    ARTWORK_TITLE + " -> " + destination +
      " (" + EXPECTED_WIDTH + "x" + EXPECTED_HEIGHT + ", " + copiedSize + " bytes)",
  );
}

main();
