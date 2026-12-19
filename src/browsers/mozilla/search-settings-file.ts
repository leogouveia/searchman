import { chmod, mkdtemp, rename, rm, stat } from "node:fs/promises";
import { dirname, join } from "node:path";

import { readMozLz4, writeMozLz4 } from "../../codecs/mozlz4";
import type { BrowserProfile } from "../../domain/browser-profile";

import { MozillaSearchSettingsSchema } from "./schemas";
import type { MozillaSearchSettings } from "./schemas";

import { backupSearchSettings } from "./backup";
import { isBrowserRunning } from "./processes";

/**
 * Reads and validates the browser's search settings.
 */
export async function loadSearchSettings(
  filePath: string,
): Promise<MozillaSearchSettings> {
  const data = await readMozLz4(filePath);

  return MozillaSearchSettingsSchema.parse(data);
}

/**
 * Applies an update to the current search settings,
 * creates a backup and replaces the original file.
 *
 * @returns The path of the backup file.
 */
export async function saveSearchSettings(
  profile: BrowserProfile,
  update: (settings: MozillaSearchSettings) => MozillaSearchSettings,
): Promise<string> {
  if (await isBrowserRunning(profile.browser)) {
    throw new Error("Close the browser before saving changes");
  }

  const filePath = profile.searchFilePath;

  if (!filePath) {
    throw new Error("Search settings file not found");
  }

  // Read the latest settings to avoid using stale data.
  const current = await loadSearchSettings(filePath);

  // Apply and validate the requested changes.
  const updated = MozillaSearchSettingsSchema.parse(update(current));

  // Create a temporary directory on the same filesystem.
  const temporaryDirectory = await mkdtemp(
    join(dirname(filePath), ".searchman-"),
  );

  const temporaryPath = join(temporaryDirectory, "search.json.mozlz4");

  try {
    // Write the updated settings without touching the original.
    await writeMozLz4(temporaryPath, updated);

    // Preserve the original file permissions on Unix.
    if (process.platform !== "win32") {
      const original = await stat(filePath);

      await chmod(temporaryPath, original.mode & 0o777);
    }

    // Preserve the original file before replacing it.
    const backupPath = await backupSearchSettings(filePath);

    // Check again in case the browser was opened during this operation.
    if (await isBrowserRunning(profile.browser)) {
      throw new Error("Browser was opened during the save operation");
    }

    // Replace the original file with the completed temporary file.
    await rename(temporaryPath, filePath);

    return backupPath;
  } finally {
    // Remove temporary files even if the operation fails.
    await rm(temporaryDirectory, {
      recursive: true,
      force: true,
    }).catch((error) => {
      console.warn("Failed to remove temporary directory", error);
    });
  }
}
