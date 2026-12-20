import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { FluentProvider, webDarkTheme } from "@fluentui/react-components";

import App from "./App";

/**
 * Initializes React and provides the Fluent UI theme
 * to all application components.
 */
const root = document.getElementById("root");

if (!root) {
  throw new Error("Application root element not found");
}

createRoot(root).render(
  <StrictMode>
    <FluentProvider
      theme={webDarkTheme}
      style={{
        minHeight: "100vh", // Allow transparency through the application root.
        backgroundColor: "transparent",
      }}
    >
      <App />
    </FluentProvider>
  </StrictMode>,
);
