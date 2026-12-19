import assert from "node:assert/strict";

import { readMozLz4, writeMozLz4 } from "../src/codecs/mozlz4";

import { MozillaSearchSettingsSchema } from "../src/browsers/mozilla/schemas";

import { deleteUserEngine } from "../src/browsers/mozilla/search-engines";

const filePath =
  "/home/leogouveia/.config/zen/es1ixzh3.Searchman Test/search.json.mozlz4";

const original = MozillaSearchSettingsSchema.parse(await readMozLz4(filePath));

const snapshot = structuredClone(original);

// ID of our previously created YouTube search engine.
const id = "de7a19a6-2801-453b-a3a9-d0c7a2d1a705";

const updated = deleteUserEngine(original, id);

// Verify that the original settings remain unchanged.
assert.deepStrictEqual(original, snapshot);

// Verify that exactly one engine was removed.
assert.equal(updated.engines.length, original.engines.length - 1);

// Verify that the removed engine no longer exists.
assert.ok(!updated.engines.some((engine) => engine.id === id));

// Ensure all remaining engines were preserved.
assert.deepStrictEqual(
  updated.engines,
  original.engines.filter((engine) => engine.id !== id),
);

// Ensure global metadata was preserved.
assert.deepStrictEqual(updated.metaData, original.metaData);

await writeMozLz4("search.delete.mozlz4", updated);

console.log("Search engine successfully deleted!");
