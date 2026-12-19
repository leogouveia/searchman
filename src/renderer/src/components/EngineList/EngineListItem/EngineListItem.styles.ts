import { makeStyles, tokens } from "@fluentui/react-components";

export const useEngineListItemStyles = makeStyles({
  root: {
    display: "grid",
    gridTemplateColumns: "32px minmax(0, 1fr) 96px 32px",
    alignItems: "center",
    columnGap: tokens.spacingHorizontalL,

    minHeight: "52px",
    paddingInline: tokens.spacingHorizontalM,
    paddingBlock: tokens.spacingVerticalS,

    borderBottomWidth: "1px",
    borderBottomStyle: "solid",
    borderBottomColor: tokens.colorNeutralStroke2,

    cursor: "pointer",

    ":hover": {
      backgroundColor: tokens.colorSubtleBackgroundHover,
    },

    '&[aria-selected="true"]': {
      backgroundColor: tokens.colorSubtleBackgroundSelected,
    },
  },

  details: {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    gap: tokens.spacingVerticalXXS,
  },

  url: {
    color: tokens.colorNeutralForeground3,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },

  alias: {
    color: tokens.colorNeutralForeground2,
    textAlign: "right",
  },

  iconContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",

    width: "34px",
    height: "34px",

    backgroundColor: "#f5f5f5",
    borderRadius: tokens.borderRadiusMedium,
  },
});
