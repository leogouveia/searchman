import { makeStyles, tokens } from "@fluentui/react-components";

export const useEngineListItemStyles = makeStyles({
  root: {
    display: "grid",
    gridTemplateColumns: "32px minmax(0, 1fr) minmax(0,120px) 32px",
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

  iconContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",

    width: "34px",
    height: "34px",

    backgroundColor: "#f5f5f5",
    borderRadius: tokens.borderRadiusMedium,
  },
  aliasCell: {
    width: "180px",
    minWidth: 0,
    maxWidth: "100%",
  },

  alias: {
    display: "flex",
    flexWrap: "wrap",
    gap: "4px 6px",
    width: "100%",
    minWidth: 0,
    color: tokens.colorNeutralForeground2,
  },

  aliasItem: {
    whiteSpace: "nowrap",
  },
});
