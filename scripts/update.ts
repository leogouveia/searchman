import assert from "node:assert/strict";

import { readMozLz4, writeMozLz4 } from "../src/codecs/mozlz4";

import { MozillaSearchSettingsSchema } from "../src/browsers/mozilla/schemas";

import { updateUserEngine } from "../src/browsers/mozilla/search-engines";

const filePath =
  "/home/leogouveia/.config/zen/es1ixzh3.Searchman Test/search.json.mozlz4";

// Read and validate the original settings.
const original = MozillaSearchSettingsSchema.parse(await readMozLz4(filePath));

// Keep an independent copy to verify that the update
// operation does not mutate the original settings.
const snapshot = structuredClone(original);

// Update the GitHub engine using its stable identifier.
const updated = updateUserEngine(
  original,
  "3023d1cb-1481-4a00-b6c8-de25e28aa9ca",
  {
    name: "GitHub Developer",
    alias: "@github",
  },
);

// Verify that the original settings remain unchanged.
assert.deepStrictEqual(original, snapshot);

// Validate the resulting Mozilla document.
MozillaSearchSettingsSchema.parse(updated);

// Preserve the browser profile during development.
await writeMozLz4("search.update.mozlz4", updated);

console.log("Search engine successfully updated!");
