import { makeStyles, tokens } from "@fluentui/react-components";

/**
 * Defines the application command bar layout.
 */
export const useHeaderStyles = makeStyles({
  root: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: tokens.spacingHorizontalL,
    height: "52px",
    paddingLeft: tokens.spacingHorizontalM,
    paddingRight: tokens.spacingHorizontalM,

    backgroundColor: "transparent",

    // borderBottomWidth: "1px",
    // borderBottomStyle: "solid",
    // borderBottomColor: tokens.colorNeutralStroke2,
  },
  searchEngines: {
    flex: 1,
  },
  trailing: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalM,
    marginLeft: "auto",
  },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: tokens.spacingHorizontalXS,
  },
  dragArea: {
    width: "48px",
    alignSelf: "stretch",
    flexShrink: 0,
  },
});
