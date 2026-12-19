import assert from "node:assert/strict";
import { readMozLz4 } from "../src/codecs/mozlz4";

import {
  MozillaSearchSettingsSchema,
  MozillaUserEngineSchema,
} from "../src/browsers/mozilla/schemas";

const filePath =
  "/home/leogouveia/.config/zen/es1ixzh3.Searchman Test/search.json.mozlz4";

// Read untrusted data from the browser profile.
const raw = await readMozLz4(filePath);

// Validate the root document and common engine properties.
const settings = MozillaSearchSettingsSchema.parse(raw);

// Ensure validation has not removed or modified any data.
assert.deepStrictEqual(settings, raw);

// Validate user-created engines using their specific schema.
const userEngines = settings.engines
  .filter((engine) => engine._loadPath === "[user]")
  .map((engine) => MozillaUserEngineSchema.parse(engine));

console.table(
  userEngines.map((engine) => ({
    id: engine.id,
    name: engine._name,
    alias: engine._metaData?.alias,
    urls: engine._urls.length,
  })),
);

console.log("Schema validation passed!");
