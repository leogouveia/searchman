import { makeStyles, tokens } from "@fluentui/react-components";

export const useBodyStyles = makeStyles({
  root: {
    display: "flex",
    flexDirection: "column",
    flex: 1,

    minWidth: 0,
    minHeight: 0,

    backgroundColor: tokens.colorNeutralBackground1,
    overflow: "hidden",

    borderRadius: tokens.borderRadiusXLarge,
    marginRight: tokens.spacingHorizontalS,
    marginBottom: tokens.spacingVerticalS,
  },

  header: {
    display: "flex",
    alignItems: "center",

    flexShrink: 0,

    padding: tokens.spacingHorizontalL,
  },

  content: {
    display: "flex",
    flexDirection: "column",
    flex: 1,

    minWidth: 0,
    minHeight: 0,

    overflowY: "auto",
  },
});
