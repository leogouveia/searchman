/**
 * Mozilla-based browsers supported by Searchman.
 */
export type Browser = "firefox" | "zen";

/**
 * Represents a discovered browser profile.
 */
export interface BrowserProfile {
  browser: Browser;
  name: string;
  directory: string;
  searchFilePath: string | null;
  isDefault: boolean;
}
