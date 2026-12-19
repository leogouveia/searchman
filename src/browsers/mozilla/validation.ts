import type { MozillaSearchSettings } from "./schemas";

/**
 * Validates a search engine name against existing engines.
 *
 * The excluded ID allows an existing engine to retain
 * its own name during an update.
 */
export function validateName(
  settings: MozillaSearchSettings,
  name: string,
  excludeId?: string,
): void {
  if (!name.trim()) {
    throw new Error("Search engine name cannot be empty");
  }

  const exists = settings.engines.some(
    (engine) =>
      engine.id !== excludeId &&
      engine._name.toLowerCase() === name.toLowerCase(),
  );

  if (exists) {
    throw new Error("Search engine name already exists");
  }
}

/**
 * Validates an alias against aliases stored in the profile.
 *
 * Empty aliases are allowed. Comparisons are
 * case-insensitive.
 */
export function validateAlias(
  settings: MozillaSearchSettings,
  alias: string,
  excludeId?: string,
): void {
  if (!alias) {
    return;
  }

  const exists = settings.engines.some(
    (engine) =>
      engine.id !== excludeId &&
      engine._metaData?.alias?.toLowerCase() === alias.toLowerCase(),
  );

  if (exists) {
    throw new Error("Search engine alias already exists");
  }
}

/**
 * Validates an HTTP or HTTPS search URL template.
 *
 * Replaces the search placeholder only for validation.
 * The original template remains unchanged.
 *
 * Currently supports GET search URL templates.
 */
export function validateSearchTemplate(template: string): void {
  if (!template.includes("{searchTerms}")) {
    throw new Error("Missing search terms placeholder");
  }

  const url = new URL(template.replaceAll("{searchTerms}", "searchman"));

  if (!["http:", "https:"].includes(url.protocol)) {
    throw new Error("Unsupported URL protocol");
  }
}
