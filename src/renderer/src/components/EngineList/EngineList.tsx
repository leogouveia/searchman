import { List } from "@fluentui/react-components";

import type { SearchEngine } from "../../../../domain/search-engine";
import EngineListItem from "./EngineListItem/EngineListItem";

interface EngineListProps {
  engines: SearchEngine[];
  selectedEngineId: string | null;
  onSelectionChange: (id: string | null) => void;
  onEditEngine: (engine: SearchEngine) => void;
  onDeleteEngine: (engine: SearchEngine) => void;
}

/**
 * Renders the search engines provided by the ViewModel.
 */
export default function EngineList({
  engines,
  selectedEngineId,
  onSelectionChange,
  onEditEngine,
  onDeleteEngine,
}: EngineListProps) {
  return (
    <List
      aria-label="Search engines"
      selectionMode="single"
      selectedItems={selectedEngineId ? [selectedEngineId] : []}
      onSelectionChange={(_event, data) => {
        const selected = data.selectedItems[0];
        onSelectionChange(typeof selected === "string" ? selected : null);
      }}
      navigationMode="composite"
    >
      {engines.map((engine) => (
        <EngineListItem
          key={engine.id}
          engine={engine}
          onEditEngine={onEditEngine}
          onDeleteEngine={onDeleteEngine}
        />
      ))}
    </List>
  );
}
