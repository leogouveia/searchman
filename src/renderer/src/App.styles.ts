import { makeStyles } from "@fluentui/react-components";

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
