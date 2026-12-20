/**
 * Desktop platforms supported by Window Chrome.
 */
export type WindowPlatform = "linux" | "win32" | "darwin" | "other";

/**
 * Represents the current native window state.
 *
 * Electron is the source of truth for these values.
 */
export interface WindowChromeState {
  platform: WindowPlatform;
  maximized: boolean;
  fullscreen: boolean;
}

/**
 * Receives native window state updates.
 */
export type WindowStateListener = (state: WindowChromeState) => void;

/**
 * Public API exposed to the renderer.
 */
export interface WindowChromeAPI {
  minimize(): void;

  toggleMaximize(): void;

  close(): void;

  getState(): Promise<WindowChromeState>;

  /**
   * Subscribes to native window state changes.
   *
   * Returns a function that removes the subscription.
   */
  subscribe(listener: WindowStateListener): () => void;
}
/**
 * Visual presets for the window controls.
 *
 * Appearance is independent of the host operating system.
 */
export type WindowAppearance = "minimal" | "gnome" | "windows" | "macos";

/**
 * Visual representation of a window action.
 */
export type WindowControlAction = "minimize" | "maximize" | "restore" | "close";
