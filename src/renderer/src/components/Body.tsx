import type { ReactNode } from "react";
import { Title2 } from "@fluentui/react-components";

import { useBodyStyles } from "./Body.styles";

interface BodyProps {
  children?: ReactNode;
}

/**
 * Renders the main application content area.
 */
export default function Body({ children }: BodyProps) {
  const styles = useBodyStyles();

  return (
    <main className={styles.root}>
      <div className={styles.header}>
        <Title2 as="h1">Search engines</Title2>
      </div>

      <div className={styles.content}>{children}</div>
    </main>
  );
}
