import { copyFile, constants } from "node:fs/promises";

/**
 * Creates a timestamped backup of the original search settings.
 *
 * The original file is not modified.
 *
 * @returns The path of the backup file.
 */
export async function backupSearchSettings(filePath: string): Promise<string> {
  // Replace colons to ensure Windows-compatible filenames.
  const timestamp = new Date().toISOString().replaceAll(":", "-");

  const backupPath = `${filePath}.${timestamp}.bak`;

  // Prevent accidentally overwriting an existing backup.
  await copyFile(filePath, backupPath, constants.COPYFILE_EXCL);

  return backupPath;
}
