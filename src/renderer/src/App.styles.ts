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
    backgroundColor: "rgba(32, 32, 32, 0.9)",
    borderRadius: "12px",

    "&[data-window-platform='win32']": {
      borderRadius: 0,
    },

    // Apply themed scrollbars to all descendant elements.
    "& *": {
      scrollbarWidth: "thin",
      scrollbarColor: `${tokens.colorNeutralForeground3} transparent`,
    },
  },

  // Horizontal layout containing the sidebar and body.
  workspace: {
    display: "flex",
    flexGrow: 1,
    minHeight: 0,
    minWidth: 0,
  },

  // Allow content to shrink within the available space.
  body: {
    flex: 1,
    minWidth: 0,
    minHeight: 0,
  },
});
