import type { SearchmanAPI } from "../../shared/searchman-api";

/**
 * Extends the browser's Window interface with the
 * API exposed by the Electron preload script.
 */
declare global {
  interface Window {
    searchman: SearchmanAPI;
    windowChrome: WindowChromeAPI;
  }
}

export {};
