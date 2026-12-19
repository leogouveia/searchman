import { isAbsolute, join, resolve } from "path";
import { BrowserProfile } from "../../domain/browser-profile";
import { readFile, realpath, stat } from "fs/promises";
import { parse } from "ini";
import { getMozillaLocations } from "./locations";

/**
 * Reads the registered profiles of a Mozilla-based browser
 * and locates their search settings files.
 */
export async function readProfiles(
  browser: BrowserProfile["browser"],
  directory: string,
): Promise<BrowserProfile[]> {
  const profilesPath = join(directory, "profiles.ini");

  let content: string;

  try {
    content = await readFile(profilesPath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw error;
  }

  const sections = parse(content);
  const profiles: BrowserProfile[] = [];

  for (const [section, entry] of Object.entries(sections)) {
    // Ignore sections that do not represent browser profiles.
    if (!/^Profile\d+$/.test(section)) {
      continue;
    }

    const { Name, Path, IsRelative, Default } = entry;

    // Ignore incomplete or malformed profile entries.
    if (
      typeof Name !== "string" ||
      !Name ||
      typeof Path !== "string" ||
      !Path ||
      !["0", "1"].includes(IsRelative)
    ) {
      continue;
    }

    // Resolve relative paths against the browser directory.
    const profileDirectory =
      IsRelative === "1" ? resolve(directory, Path) : Path;

    if (!isAbsolute(profileDirectory)) {
      continue;
    }

    const searchFilePath = join(profileDirectory, "search.json.mozlz4");

    // Only include profiles with an existing search settings file.
    try {
      const info = await stat(searchFilePath);

      if (!info.isFile()) {
        continue;
      }
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") {
        continue;
      }

      throw error;
    }

    profiles.push({
      browser,
      name: Name,
      directory: profileDirectory,
      searchFilePath,
      isDefault: Default === "1",
    });
  }

  return profiles;
}

/**
 * Discovers available profiles across all supported
 * Mozilla-based browsers on the current operating system.
 */
export async function discoverProfiles(): Promise<BrowserProfile[]> {
  const locations = getMozillaLocations();

  const profiles: BrowserProfile[] = [];
  const seen = new Set<string>();

  for (const location of locations) {
    const discovered = await readProfiles(location.browser, location.directory);

    for (const profile of discovered) {
      // Resolve symbolic links to avoid duplicate profiles;
      const canonicalPath = await realpath(profile.directory);

      const key = `${profile.browser}:${canonicalPath}`;
      if (seen.has(key)) {
        continue;
      }

      seen.add(key);
      profiles.push(profile);
    }
  }
  return profiles;
}
