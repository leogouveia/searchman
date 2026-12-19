import { homedir, platform } from "node:os";
import { join, isAbsolute } from "node:path";

import type { Browser } from "../../domain/browser-profile";

/**
 * Directory containing the browser's profiles.ini file.
 */
export interface BrowserLocation {
  browser: Browser;
  directory: string;
}

/**
 * Returns known browser configuration directories
 * for the current operating system.
 *
 * These are candidate locations, not necessarily
 * existing installations.
 */
export function getMozillaLocations(): BrowserLocation[] {
  const home = homedir();

  switch (platform()) {
    case "linux": {
      const xdg = process.env.XDG_CONFIG_HOME;

      const configHome = xdg && isAbsolute(xdg) ? xdg : join(home, ".config");

      return [
        {
          browser: "zen",
          directory: join(configHome, "zen"),
        },
        {
          browser: "zen",
          directory: join(home, ".zen"),
        },
        {
          browser: "firefox",
          directory: join(configHome, "mozilla", "firefox"),
        },
        {
          browser: "firefox",
          directory: join(home, ".mozilla", "firefox"),
        },
      ];
    }

    case "darwin": {
      const appSupport = join(home, "Library", "Application Support");

      return [
        {
          browser: "zen",
          directory: join(appSupport, "zen"),
        },
        {
          browser: "firefox",
          directory: join(appSupport, "Firefox"),
        },
      ];
    }

    case "win32": {
      const appData = process.env.APPDATA ?? join(home, "AppData", "Roaming");

      return [
        {
          browser: "zen",
          directory: join(appData, "zen"),
        },
        {
          browser: "firefox",
          directory: join(appData, "Mozilla", "Firefox"),
        },
      ];
    }

    default:
      return [];
  }
}
