import { join } from "node:path";
import { readMozLz4, writeMozLz4 } from "../src/codecs/mozlz4";
import { randomUUID } from "node:crypto";

/**
 * Temporary types for the interoperability test.
 * These will be replaced by our Mozilla domain types later.
 */
interface SearchEngine {
  id: string;
  _name: string;
  _loadPath?: string;
  _metaData: {
    alias?: string;
  };
}

interface SearchSettings {
  engines: SearchEngine[];
}

// This must point to the disposable Zen profile.
const profilePath = "/home/leogouveia/.config/zen/es1ixzh3.Searchman Test";

const sourcePath = join(profilePath, "search.json.mozlz4");
const targetPath = join(profilePath, "search.json.mozlz4.new");

// Load existing settings, preserving all browser metadata.
const settings = (await readMozLz4(sourcePath)) as SearchSettings;

// Modify only the search engine name and alias.
// Create a custom search engine using Mozilla's storage format.
const engine = {
  id: randomUUID(),
  _name: "YouTube Searchman",
  _loadPath: "[user]",
  _metaData: {
    alias: "@yt",
    order: settings.engines.length + 1,
  },
  _urls: [
    {
      params: [],
      rels: [],
      template: "https://www.youtube.com/results?search_query={searchTerms}",
    },
  ],
  _filePath: null,
  _definedAliases: [],
};

// Append the new engine without modifying existing ones.
settings.engines.push(engine);

// Generate a separate file for the interoperability test.
await writeMozLz4(targetPath, settings);

console.log(`File generated: ${targetPath}`);
