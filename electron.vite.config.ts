import { defineConfig } from "electron-vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Electron main process: filesystem and application lifecycle.
  main: {
    build: {
      rollupOptions: {
        output: {
          format: "es",
          entryFileNames: "index.mjs",
        },
      },
    },
  },

  // Secure bridge between the main and renderer processes.
  preload: {
    build: {
      rollupOptions: {
        output: {
          format: "cjs",
          entryFileNames: "index.cjs",
        },
      },
    },
  },

  // React user interface and development server.
  renderer: {
    plugins: [react()],
  },
});
