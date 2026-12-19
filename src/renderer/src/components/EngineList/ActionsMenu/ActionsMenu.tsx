import {
  Button,
  Menu,
  MenuDivider,
  MenuItem,
  MenuList,
  MenuPopover,
  MenuTrigger,
} from "@fluentui/react-components";
import {
  MoreVertical20Regular,
  Edit20Regular,
  Delete20Regular,
  Copy20Regular,
} from "@fluentui/react-icons";
import { useActionsMenuStyle } from "./ActionsMenu.styles";
import { SearchEngine } from "../../../../../domain/search-engine";

interface ActionsMenuProps {
  engine: SearchEngine;
  onEditEngine: (engine: SearchEngine) => void;
  onDeleteEngine: (engine: SearchEngine) => void;
}
export default function ActionsMenu({
  engine,
  onEditEngine,
  onDeleteEngine,
}: ActionsMenuProps) {
  const styles = useActionsMenuStyle();
  return (
    <Menu>
      <MenuTrigger disableButtonEnhancement>
        <Button
          icon={<MoreVertical20Regular />}
          appearance="subtle"
          aria-label={`Actions for ${engine.name}`}
        ></Button>
      </MenuTrigger>

      <MenuPopover>
        <MenuList>
          <MenuItem
            icon={<Edit20Regular />}
            onClick={() => onEditEngine(engine)}
          >
            Edit
          </MenuItem>
          <MenuItem icon={<Copy20Regular />} disabled>
            Duplicate
          </MenuItem>
          <MenuDivider />
          <MenuItem
            onClick={() => onDeleteEngine(engine)}
            icon={<Delete20Regular />}
            className={styles.danger}
          >
            Delete
          </MenuItem>
        </MenuList>
      </MenuPopover>
    </Menu>
  );
}
