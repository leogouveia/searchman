import { app, BrowserWindow } from "electron";
import { fileURLToPath } from "node:url";
import appIconPng from "../../build/icons/512x512.png?asset";
import appIconIco from "../../build/icon.ico?asset&asarUnpack";
import { registerIpcHandlers } from "./ipc";
import {
  registerWindowChrome,
  attachWindowChrome,
} from "../window-chrome/main/window-chrome";
/**
 * Creates the main application window and loads the React interface.
 */
function createWindow(): void {
  const window = new BrowserWindow({
    title: "Searchman",
    icon: process.platform === "win32" ? appIconIco : appIconPng,
    width: 1100,
    height: 750,
    minWidth: 800,
    minHeight: 500,

    // Prevent the white flash during initialization.
    show: false,

    titleBarStyle: "hidden",
    frame: false,
    hasShadow: false,

    ...(process.platform === "win32"
      ? {
          backgroundMaterial: "acrylic" as const,
          transparent: false,
          backgroundColor: "#00000000",
        }
      : {
          transparent: true,
          backgroundColor: "#00000000",
        }),

    webPreferences: {
      preload: fileURLToPath(new URL("../preload/index.cjs", import.meta.url)),

      // Isolate the renderer from privileged Node.js APIs.
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
    },
  });

  // Show the window after the document has finished loading.
  window.webContents.once("did-finish-load", () => {
    console.log("Renderer loaded successfully");
    window.show();
  });

  // Report renderer loading failures.
  window.webContents.on("did-fail-load", (_, code, description) => {
    console.error("Renderer failed to load:", code, description);
  });

  // Development: load the Vite server with hot reload.
  const rendererUrl = process.env.ELECTRON_RENDERER_URL;

  if (!app.isPackaged && rendererUrl) {
    attachWindowChrome(window, rendererUrl);
    void window.loadURL(rendererUrl);
  } else {
    const rendererFile = new URL("../renderer/index.html", import.meta.url);

    attachWindowChrome(window, rendererFile.href);

    // Production: load the compiled React application.
    void window.loadFile(
      fileURLToPath(new URL("../renderer/index.html", import.meta.url)),
    );
  }
}

/**
 * Initializes the application after Electron is ready.
 */
app.whenReady().then(() => {
  if (process.platform === "win32") {
    app.setAppUserModelId("io.github.leogouveia.searchman");
  }

  // In development the Dock uses the Electron binary's icon by default.
  if (process.platform === "darwin" && !app.isPackaged) {
    app.dock?.setIcon(appIconPng);
  }

  // Register backend operations before opening the renderer;
  registerIpcHandlers();
  registerWindowChrome();
  createWindow();

  // macOS: reopen the window when activating the application.
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

/**
 * Handles application shutdown according to platform conventions.
 */
app.on("window-all-closed", () => {
  // macOS keeps the application running after closing its windows.
  if (process.platform !== "darwin") {
    app.quit();
  }
});
