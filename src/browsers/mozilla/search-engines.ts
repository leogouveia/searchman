import { readMozLz4 } from "../../codecs/mozlz4";

import {
  MozillaSearchSettingsSchema,
  MozillaUserEngineSchema,
  type MozillaUserEngine,
  type MozillaSearchSettings,
} from "./schemas";

import type { NewSearchEngine, SearchEngine } from "../../domain/search-engine";
import { randomUUID } from "node:crypto";
import {
  validateAlias,
  validateName,
  validateSearchTemplate,
} from "./validation";

/**
 * Converts a Mozilla user engine into Searchman's
 * browser-independent domain model.
 *
 * Applies Mozilla's implicit defaults without modifying
 * the original serialized representation.
 */
export function toSearchEngine(engine: MozillaUserEngine): SearchEngine {
  return {
    id: engine.id,
    name: engine._name,
    alias: engine._metaData?.alias ?? "",
    enabled: !engine._metaData?.hidden,
    order: engine._metaData?.order,
    charset: engine.queryCharset ?? "UTF-8",
    icons: engine._iconMapObj ?? {},

    urls: engine._urls.map((url) => ({
      template: url.template,
      method: url.method ?? "GET",
      type: url.type ?? "text/html",
      params: url.params ?? [],
      rels: url.rels ?? [],
    })),
  };
}

/**
 * Reads user-created search engines from a Mozilla profile.
 *
 * Built-in engines, enterprise policies and extension
 * engines are intentionally excluded.
 *
 * This operation does not alter the browser profile.
 */
export async function listUserEngines(
  filePath: string,
): Promise<SearchEngine[]> {
  const raw = await readMozLz4(filePath);
  const settings = MozillaSearchSettingsSchema.parse(raw);

  return settings.engines
    .filter((engine) => engine._loadPath === "[user]")
    .map((engine) => MozillaUserEngineSchema.parse(engine))
    .map(toSearchEngine);
}

/**
 * Fields currently supported for editing.
 *
 * Additional fields will be introduced as their
 * validation and serialization rules are implemented.
 */
type SearchEngineUpdate = Partial<Pick<SearchEngine, "name" | "alias">>;

/**
 * Updates a user-created search engine by its ID.
 *
 * Preserves unknown Mozilla properties and does not
 * modify the original settings object or write to disk.
 *
 * @param settings - Original browser settings.
 * @param id - Search engine identifier.
 * @param changes - Fields to update.
 * @returns Updated browser settings.
 */
export function updateUserEngine(
  settings: MozillaSearchSettings,
  id: string,
  changes: SearchEngineUpdate,
): MozillaSearchSettings {
  const existing = settings.engines.find((engine) => engine.id === id);

  if (!existing) {
    throw new Error("Search engine not found");
  }

  // Reject changes to built-in, policy and extension engines.
  const engine = MozillaUserEngineSchema.parse(existing);

  // Preserve all properties that are not being edited.
  const updated = { ...engine };

  // Validate and modify only explicitly supplied fields.
  if (changes.name !== undefined) {
    const name = changes.name.trim();

    validateName(settings, name, id);

    updated._name = name;
  }

  if (changes.alias !== undefined) {
    const alias = changes.alias.trim();

    validateAlias(settings, alias, id);

    updated._metaData = {
      ...engine._metaData,
      alias,
    };
  }

  // Return a new settings object instead of mutating the original.
  return {
    ...settings,
    engines: settings.engines.map((item) => (item.id === id ? updated : item)),
  };
}

/**
 * Creates a custom search engine using Mozilla's
 * serialized representation.
 *
 * Supports GET requests and preserves the original
 * browser settings.
 *
 * @param settings - Original browser settings.
 * @param input - New search engine configuration.
 * @returns Updated browser settings.
 */
export function createUserEngine(
  settings: MozillaSearchSettings,
  input: NewSearchEngine,
): MozillaSearchSettings {
  const name = input.name.trim();
  const alias = input.alias?.trim() ?? "";
  const template = input.template.trim();

  // Validate the configuration before creating the engine.
  validateName(settings, name);
  validateAlias(settings, alias);
  validateSearchTemplate(template);

  // Prevent duplicate names among existing engines.
  if (
    settings.engines.some(
      (engine) => engine._name.toLowerCase() === name.toLowerCase(),
    )
  ) {
    throw new Error("Search engine name already exists");
  }

  // Place the new engine after the highest saved position.
  const order =
    Math.max(
      0,
      ...settings.engines.map((engine) => engine._metaData?.order ?? 0),
    ) + 1;

  // Build and validate Mozilla's serialized representation.
  const engine = MozillaUserEngineSchema.parse({
    id: randomUUID(),
    _name: name,
    _loadPath: "[user]",
    _metaData: {
      alias,
      order,
    },
    _urls: [
      {
        template,
        params: [],
        rels: [],
      },
    ],
    _filePath: null,
    _definedAliases: [],
  });

  // Append the new engine without modifying existing records.
  return {
    ...settings,
    engines: [...settings.engines, engine],
  };
}

/**
 * Removes a user-created search engine by its ID.
 *
 * Protects built-in engines and engines referenced as
 * default search engines.
 *
 * Does not modify the original settings or write to disk.
 *
 * @param settings - Original browser settings.
 * @param id - Search engine identifier.
 * @returns Updated browser settings.
 */
export function deleteUserEngine(
  settings: MozillaSearchSettings,
  id: string,
): MozillaSearchSettings {
  const engine = settings.engines.find((engine) => engine.id === id);

  if (!engine) {
    throw new Error("Search engine not found");
  }

  // Only user-created engines can be removed.
  MozillaUserEngineSchema.parse(engine);

  const { metaData } = settings;

  // Prevent dangling default engine references.
  if (
    id === metaData.defaultEngineId ||
    id === metaData.privateDefaultEngineId ||
    id === metaData.appDefaultEngineId
  ) {
    throw new Error("Cannot delete a default search engine");
  }

  // Preserve all remaining engines and global metadata.
  return MozillaSearchSettingsSchema.parse({
    ...settings,
    engines: settings.engines.filter((engine) => engine.id !== id),
  });
}
