import type { BrowserProfile } from "../domain/browser-profile";
import type { SearchEngine } from "../domain/search-engine";

/**
 * Public API shared between the preload and renderer processes.
 *
 * Defines which backend operations are available to the UI,
 * including their input parameters and return types.
 */
export interface SearchmanAPI {
  /**
   * Discovers available profiles across supported browsers.
   */
  discoverProfiles(): Promise<BrowserProfile[]>;

  /**
   * Lists user-created search engines from a selected profile.
   */
  listUserEngines(profile: BrowserProfile): Promise<SearchEngine[]>;
}
