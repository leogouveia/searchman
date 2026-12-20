import { contextBridge, ipcRenderer } from "electron";

import type { IpcRendererEvent } from "electron";

import { WINDOW_CHROME_CHANNELS } from "../shared/channels";

import type { WindowChromeAPI, WindowChromeState } from "../shared/types";

/**
 * Exposes the Window Chrome API to the renderer.
 *
 * Only explicitly supported operations are exposed.
 */
export function exposeWindowChrome(): void {
  const api: WindowChromeAPI = {
    minimize: () => {
      ipcRenderer.send(WINDOW_CHROME_CHANNELS.minimize);
    },

    toggleMaximize: () => {
      ipcRenderer.send(WINDOW_CHROME_CHANNELS.toggleMaximize);
    },

    close: () => {
      ipcRenderer.send(WINDOW_CHROME_CHANNELS.close);
    },

    getState: () => {
      return ipcRenderer.invoke(WINDOW_CHROME_CHANNELS.getState);
    },

    subscribe: (listener) => {
      /**
       * Forward only the window state,
       * never the privileged Electron event.
       */
      function handler(
        _event: IpcRendererEvent,
        state: WindowChromeState,
      ): void {
        listener(state);
      }

      ipcRenderer.on(WINDOW_CHROME_CHANNELS.stateChanged, handler);

      // Allow the renderer to dispose of its subscription.
      return () => {
        ipcRenderer.removeListener(
          WINDOW_CHROME_CHANNELS.stateChanged,
          handler,
        );
      };
    },
  };

  contextBridge.exposeInMainWorld("windowChrome", api);
}
