import assert from "node:assert/strict";
import { stat } from "node:fs/promises";
import { readMozLz4, writeMozLz4 } from "../src/codecs/mozlz4";

const sourcePath = "/home/leogouveia/.config/zen/es9qb2ed.Default Profile";

const targetPath = "./search.test.mozlz4";

// Decode the original browser file without modifying it.
const original = await readMozLz4(sourcePath);

// Encode the same data into a separate MozLz4 file.
await writeMozLz4(targetPath, original);

// Decode the newly generated file.
const restored = await readMozLz4(targetPath);

// Compare the complete JSON structure, including nested values.
assert.deepStrictEqual(restored, original);

// Compare compressed file sizes for informational purposes.
const source = await stat(sourcePath);
const target = await stat(targetPath);

console.table({
  original: {
    bytes: source.size,
  },
  recompressed: {
    bytes: target.size,
  },
});

console.log("Round-trip test passed!");
