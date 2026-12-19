import assert from "node:assert/strict";

import { readMozLz4, writeMozLz4 } from "../src/codecs/mozlz4";

import { MozillaSearchSettingsSchema } from "../src/browsers/mozilla/schemas";

import { createUserEngine } from "../src/browsers/mozilla/search-engines";

const filePath =
  "/home/leogouveia/.config/zen/es1ixzh3.Searchman Test/search.json.mozlz4";

const original = MozillaSearchSettingsSchema.parse(await readMozLz4(filePath));

const snapshot = structuredClone(original);

// Create a new search engine for Nix packages.
const updated = createUserEngine(original, {
  name: "NixOS Packages",
  alias: "@nix",
  template: "https://search.nixos.org/packages?query={searchTerms}",
});

// Verify immutability.
assert.deepStrictEqual(original, snapshot);

// Verify that exactly one engine was added.
assert.equal(updated.engines.length, original.engines.length + 1);

// Inspect the newly created engine.
console.log(JSON.stringify(updated.engines.at(-1), null, 2));

// Write to a separate file for manual inspection.
await writeMozLz4("search.create.mozlz4", updated);

console.log("Search engine successfully created!");
