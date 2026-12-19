import z from "zod";

/**
 * Metadata associated with an individual search engine.
 *
 * Unknown attributes must be preserved because Mozilla
 * stores additional internal state in this object.
 */
export const MozillaEngineMetadataSchema = z.looseObject({
  alias: z.string().nullish(),
  order: z.number().int().optional(),
  hidden: z.boolean().optional(),
  hasBeenUsed: z.boolean().optional(),
});

/**
 * Parameter included in a search request.
 *
 * Values may contain OpenSearch placeholders or
 * previously encoded query parameters.
 */
export const MozillaSearchParameterSchema = z.looseObject({
  name: z.string(),
  value: z.string(),
});

/**
 * Serialized URL definition used by Mozilla search engines.
 *
 * Mozilla omits the method when it is GET and the type
 * when it represents a standard search request.
 *
 * Source: SearchEngine.sys.mjs, EngineURL.toJSON().
 */
export const MozillaEngineURLSchema = z.looseObject({
  template: z.string(),
  params: z.array(MozillaSearchParameterSchema).optional(),
  rels: z.array(z.string()).optional(),
  method: z.enum(["GET", "POST"]).optional(),
  type: z.string().optional(),
});

/**
 * Common serialized representation of a Mozilla search engine.
 *
 * Built-in and policy engines may contain only metadata,
 * while user-created engines include their URL definitions.
 */
export const MozillaSearchEngineSchema = z.looseObject({
  id: z.string(),
  _name: z.string(),
  _loadPath: z.string().optional(),
  _isConfigEngine: z.boolean().optional(),
  _metaData: MozillaEngineMetadataSchema.optional(),
});

/**
 * Search engine explicitly created by the user.
 *
 * Unlike configuration engines, user engines must
 * provide their own search URL definitions.
 */
export const MozillaUserEngineSchema = MozillaSearchEngineSchema.extend({
  _loadPath: z.literal("[user]"),
  _urls: z.array(MozillaEngineURLSchema).min(1),
  _iconMapObj: z.record(z.string(), z.string()).nullish(),
  _filePath: z.string().nullish(),
  _definedAliases: z.array(z.string()).optional(),
  queryCharset: z.string().optional(),
});

/**
 * Search settings associated with the browser profile.
 *
 * Default engine IDs and verification hashes must be
 * preserved when editing individual search engines.
 */
export const MozillaSettingsMetadataSchema = z.looseObject({
  locale: z.string().optional(),
  region: z.string().optional(),
  channel: z.string().optional(),
  distroID: z.string().optional(),
  experiment: z.string().optional(),

  appDefaultEngineId: z.string().optional(),

  defaultEngineId: z.string().optional(),
  defaultEngineIdHash: z.string().optional(),

  privateDefaultEngineId: z.string().optional(),
  privateDefaultEngineIdHash: z.string().optional(),

  useSavedOrder: z.boolean().optional(),
});

/**
 * Root structure of Mozilla's search.json.mozlz4 file.
 *
 * Searchman initially supports settings version 14.
 * Unsupported versions must be rejected before writing.
 */
export const MozillaSearchSettingsSchema = z.looseObject({
  version: z.literal(14),
  engines: z.array(MozillaSearchEngineSchema).min(1),
  metaData: MozillaSettingsMetadataSchema,
});

// Infer TypeScript types directly from the runtime schemas.
export type MozillaSearchSettings = z.infer<typeof MozillaSearchSettingsSchema>;

export type MozillaSearchEngine = z.infer<typeof MozillaSearchEngineSchema>;

export type MozillaUserEngine = z.infer<typeof MozillaUserEngineSchema>;
