/**
 * IPC channels owned by the Window Chrome module.
 *
 * The namespace prevents accidental collisions
 * with application-specific IPC channels.
 */
export const WINDOW_CHROME_CHANNELS = {
  minimize: "window-chrome:minimize",
  toggleMaximize: "window-chrome:toggle-maximize",
  close: "window-chrome:close",
  getState: "window-chrome:get-state",
  stateChanged: "window-chrome:state-changed",
} as const;
