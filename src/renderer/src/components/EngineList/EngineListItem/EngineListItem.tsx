import { Image, ListItem, Text } from "@fluentui/react-components";

import { Globe24Regular } from "@fluentui/react-icons";

import { useEngineListItemStyles } from "./EngineListItem.styles";
import { SearchEngine } from "../../../../../domain/search-engine";
import ActionsMenu from "../ActionsMenu/ActionsMenu";

interface EngineListItemProps {
  engine: SearchEngine;
  onEditEngine: (engine: SearchEngine) => void;
  onDeleteEngine: (engine: SearchEngine) => void;
}

/**
 * Displays a single search engine in the engine list.
 */
export default function EngineListItem({
  engine,
  onEditEngine,
  onDeleteEngine,
}: EngineListItemProps) {
  const styles = useEngineListItemStyles();

  // Prefer the 32px icon when available.
  const icon = engine.icons["32"] ?? Object.values(engine.icons)[0];

  // Locate the search results endpoint.
  const searchURL = engine.urls.find((url) => url.type === "text/html");

  return (
    <ListItem
      className={styles.root}
      value={engine.id}
      checkmark={null}
      role="row"
    >
      <div role="gridcell">
        {icon ? (
          <div className={styles.iconContainer}>
            <Image src={icon} width={24} height={24} alt="" />
          </div>
        ) : (
          <Globe24Regular />
        )}
      </div>

      <div className={styles.details} role="gridcell">
        <Text weight="semibold">{engine.name}</Text>

        <Text size={200} className={styles.url} title={searchURL?.template}>
          {searchURL?.template}
        </Text>
      </div>
      <div role="gridcell" className={styles.aliasCell}>
        <div className={styles.alias}>
          {engine.alias
            .split(",")
            .filter(Boolean)
            .map((alias, index) => (
              <span key={index} className={styles.aliasItem}>
                {alias.trim()}
              </span>
            ))}
        </div>
      </div>
      <div role="gridcell">
        <ActionsMenu
          engine={engine}
          onEditEngine={onEditEngine}
          onDeleteEngine={onDeleteEngine}
        ></ActionsMenu>
      </div>
    </ListItem>
  );
}
