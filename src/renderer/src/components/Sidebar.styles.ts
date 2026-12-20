import { makeStyles, tokens } from "@fluentui/react-components";

export const useSidebarStyles = makeStyles({
  /**
   * Sidebar container.
   */
  root: {
    width: "220px",
    flexShrink: 0,
    // backgroundColor: tokens.colorNeutralBackground2,
    // Translucent dark surface.
    // Inherit the shared translucent surface.
    backgroundColor: "transparent",
  },

  /**
   * Navigation item appearance.
   */
  item: {
    backgroundColor: "transparent",

    // Pointer hover state.
    ":hover": {
      backgroundColor: tokens.colorSubtleBackgroundHover,
    },

    // Currently selected navigation item.
    "&[aria-current='page']": {
      backgroundColor: tokens.colorSubtleBackgroundSelected,
    },
  },

  /**
   * Navigation section title.
   */
  sectionHeader: {
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground3,
  },
});
