import { contextBridge, ipcRenderer } from "electron";
import { exposeWindowChrome } from "../window-chrome/preload/window-chrome";
import type { SearchmanAPI } from "../shared/searchman-api";

/**
 * Implements the public API available to the renderer.
 *
 * Each method delegates its operation to the main process
 * through a dedicated IPC channel.
 */
const searchman: SearchmanAPI = {
  discoverProfiles: () => ipcRenderer.invoke("profiles:discover"),

  listUserEngines: (profile) =>
    ipcRenderer.invoke("engines:list-user", profile),
};

// Expose only the public Searchman API to the renderer.
contextBridge.exposeInMainWorld("searchman", searchman);

exposeWindowChrome();
