import {
  NavDrawer,
  NavDrawerBody,
  NavItem,
  NavSectionHeader,
} from "@fluentui/react-components";
import {
  Library20Regular,
  Library20Filled,
  Person20Filled,
  Person20Regular,
  Globe20Filled,
  Globe20Regular,
} from "@fluentui/react-icons";
import { useSidebarStyles } from "./Sidebar.styles";
import { bundleIcon } from "@fluentui/react-icons/headless";

// Create icon components once, preserving their identity
// across Sidebar renders.
const Library = bundleIcon(Library20Filled, Library20Regular);
const Person = bundleIcon(Person20Filled, Person20Regular);
const Globe = bundleIcon(Globe20Filled, Globe20Regular);

export default function Sidebar() {
  const styles = useSidebarStyles();

  return (
    <NavDrawer
      open={true}
      type="inline"
      className={styles.root}
      defaultSelectedValue="all"
    >
      <NavDrawerBody>
        <NavSectionHeader className={styles.sectionHeader}>
          Library
        </NavSectionHeader>

        <NavItem value="all" icon={<Library />} className={styles.item}>
          All engines
        </NavItem>

        <NavItem value="custom" icon={<Person />} className={styles.item}>
          Custom
        </NavItem>

        <NavItem value="builtin" icon={<Globe />} className={styles.item}>
          Built-in
        </NavItem>
      </NavDrawerBody>
    </NavDrawer>
  );
}
