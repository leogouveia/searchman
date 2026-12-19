import { ipcMain } from "electron";
import { discoverProfiles } from "../browsers/mozilla/profiles";
import { BrowserProfile } from "../domain/browser-profile";
import { listUserEngines } from "../browsers/mozilla/search-engines";
/**
 * Registers the IPC handlers available to the renderer process.
 *
 * Must be called once during application initialization.
 */
export function registerIpcHandlers(): void {
  // Discover available browser profiles
  ipcMain.handle("profiles:discover", () => {
    return discoverProfiles();
  });
  // List custom search engines for the selected profile
  ipcMain.handle(
    "engines:list-user",
    async (_event, requested: BrowserProfile) => {
      const profiles = await discoverProfiles();

      // Resolve the requested profile using trusted backend data
      const profile = profiles.find(
        (item) =>
          item.browser === requested?.browser &&
          item.directory === requested?.directory,
      );

      if (!profile?.searchFilePath) {
        throw new Error("Browser profile not found");
      }

      return listUserEngines(profile.searchFilePath);
    },
  );
}
