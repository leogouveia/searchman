import {
  Input,
  Toolbar,
  ToolbarButton,
  Tooltip,
} from "@fluentui/react-components";
import { Add24Regular, Search24Regular } from "@fluentui/react-icons";
import { ReactNode } from "react";
import { useHeaderStyles } from "./Header.styles";

interface HeaderProps {
  trailing?: ReactNode;
  onNewEngine: () => void;
}

export default function Header({ trailing, onNewEngine }: HeaderProps) {
  const styles = useHeaderStyles();
  return (
    <header className={styles.root}>
      <Toolbar aria-label="Search engine commands">
        <ToolbarButton
          appearance="primary"
          icon={<Add24Regular />}
          onClick={onNewEngine}
        >
          New Engine
        </ToolbarButton>
      </Toolbar>
      <Input
        className={styles.searchEngines}
        aria-label="Search engines"
        placeholder="Search engines..."
        contentBefore={<Search24Regular />}
      />
      <div className={styles.trailing}>{trailing}</div>
    </header>
  );
}
