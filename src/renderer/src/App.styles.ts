import { makeStyles, tokens } from "@fluentui/react-components";

/**
 * Defines the main application layout.
 */
export const useAppStyles = makeStyles({
  // Vertical layout containing the header and workspace.
  root: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    overflow: "hidden",
    alignItems: "stretch",

    // Shared translucent application surface.
    backgroundColor: "rgba(32, 32, 32, 0.9)",
    borderRadius: "12px",
  },
  // Horizontal layout containing the sidebar and body.
  workspace: {
    display: "flex",
    flexGrow: 1,
    minHeight: 0,
  },

  body: {
    flex: 1,
  },
});
