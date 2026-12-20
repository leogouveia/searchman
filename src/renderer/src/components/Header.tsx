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
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
}

export default function Header({
  trailing,
  onNewEngine,
  searchQuery,
  onSearchQueryChange,
}: HeaderProps) {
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
        value={searchQuery}
        onChange={(_, data) => onSearchQueryChange(data.value)}
      />
      <div className={styles.trailing}>{trailing}</div>
    </header>
  );
}
