import { BrowserWindow, ipcMain } from "electron";

import type { IpcMainEvent, IpcMainInvokeEvent } from "electron";

import { WINDOW_CHROME_CHANNELS } from "../shared/channels";

import type { WindowChromeState, WindowPlatform } from "../shared/types";

/**
 * Tracks windows explicitly registered with Window Chrome
 * and their trusted renderer document URLs.
 */
const attachedWindows = new WeakMap<BrowserWindow, string>();

/**
 * Indicates whether the global IPC handlers
 * have already been registered.
 */
let registered = false;

/**
 * Resolves the current desktop platform.
 */
function getPlatform(): WindowPlatform {
  switch (process.platform) {
    case "linux":
    case "win32":
    case "darwin":
      return process.platform;

    default:
      return "other";
  }
}

/**
 * Reads the actual state from Electron.
 */
function getState(window: BrowserWindow): WindowChromeState {
  return {
    platform: getPlatform(),
    maximized: window.isMaximized(),
    fullscreen: window.isFullScreen(),
  };
}

/**
 * Normalizes a document URL while ignoring its fragment.
 */
function normalizeURL(value: string): string {
  const url = new URL(value);

  url.hash = "";

  return url.href;
}

/**
 * Resolves and validates the window that originated
 * an IPC request.
 */
function resolveWindow(
  event: IpcMainEvent | IpcMainInvokeEvent,
): BrowserWindow | null {
  const window = BrowserWindow.fromWebContents(event.sender);

  if (!window || window.isDestroyed()) {
    return null;
  }

  const trustedURL = attachedWindows.get(window);

  if (!trustedURL) {
    return null;
  }

  // Reject requests originating from child frames.
  const frame = event.senderFrame;

  if (!frame || frame !== event.sender.mainFrame) {
    return null;
  }

  // Only accept requests from the registered document.
  try {
    if (normalizeURL(frame.url) !== trustedURL) {
      return null;
    }
  } catch {
    return null;
  }

  return window;
}

/**
 * Registers global IPC handlers.
 *
 * This operation is idempotent and does not own
 * any specific BrowserWindow instance.
 */
export function registerWindowChrome(): void {
  if (registered) {
    return;
  }

  ipcMain.on(WINDOW_CHROME_CHANNELS.minimize, (event) => {
    resolveWindow(event)?.minimize();
  });

  ipcMain.on(WINDOW_CHROME_CHANNELS.toggleMaximize, (event) => {
    const window = resolveWindow(event);

    if (!window || window.isFullScreen()) {
      return;
    }

    if (window.isMaximized()) {
      window.unmaximize();
    } else if (window.isMaximizable()) {
      window.maximize();
    }
  });

  ipcMain.on(WINDOW_CHROME_CHANNELS.close, (event) => {
    resolveWindow(event)?.close();
  });

  ipcMain.handle(WINDOW_CHROME_CHANNELS.getState, (event) => {
    const window = resolveWindow(event);

    if (!window) {
      throw new Error("Window Chrome is not available");
    }

    return getState(window);
  });

  registered = true;
}

/**
 * Attaches Window Chrome to a native browser window.
 *
 * All subsequent native state changes are forwarded
 * to the corresponding renderer.
 */
export function attachWindowChrome(
  window: BrowserWindow,
  rendererURL: string,
): void {
  if (attachedWindows.has(window)) {
    return;
  }

  attachedWindows.set(window, normalizeURL(rendererURL));

  // macOS keeps its native traffic lights visible on hidden-title-bar
  // windows. Hide them so the rendered controls are not duplicated.
  if (process.platform === "darwin") {
    window.setWindowButtonVisibility(false);
  }

  function publishState(): void {
    if (window.isDestroyed() || window.webContents.isDestroyed()) {
      return;
    }

    window.webContents.send(
      WINDOW_CHROME_CHANNELS.stateChanged,
      getState(window),
    );
  }

  window.on("maximize", publishState);
  window.on("unmaximize", publishState);
  window.on("enter-full-screen", publishState);
  window.on("leave-full-screen", publishState);

  window.once("closed", () => {
    attachedWindows.delete(window);
  });
}
