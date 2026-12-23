import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { useAppStyles } from "./App.styles";
import Body from "./components/Body";
import { useProfilesViewModel } from "./viewmodels/useProfilesViewModel";
import ProfileSelector from "./components/ProfileSelector";
import { useEnginesViewModel } from "./viewmodels/useEnginesViewModel";
import EngineList from "./components/EngineList/EngineList";
import { useEngineEditorViewModel } from "./viewmodels/useEngineEditorViewModel";
import EngineEditorDialog from "./components/dialogs/EngineEditorDialog/EngineEditorDialog";
import { Button, Text } from "@fluentui/react-components";
import DeleteEngineDialog from "./components/dialogs/DeleteEngineDialog/DeleteEngineDialog";
import { WindowControls, useWindowChrome } from "../../window-chrome/renderer";

/**
 * Root application component.
 */
export default function App() {
  const styles = useAppStyles();

  const windowVM = useWindowChrome(window.windowChrome);
  const profilesVM = useProfilesViewModel();

  const enginesVM = useEnginesViewModel(profilesVM.selectedProfile);

  const editorVM = useEngineEditorViewModel(
    enginesVM.addEngine,
    enginesVM.updateEngine,
  );
  return (
    <div className={styles.root} data-window-platform={windowVM.state?.platform}>
      <Header
        searchQuery={enginesVM.searchQuery}
        onSearchQueryChange={enginesVM.setSearchQuery}

        trailing={
          <>
            <ProfileSelector
              profiles={profilesVM.profiles}
              selectedProfile={profilesVM.selectedProfile}
              onProfileChange={profilesVM.selectProfile}
            />
            <WindowControls vm={windowVM} />
          </>
        }
        onNewEngine={editorVM.openCreate}
      ></Header>
      <aside className={styles.workspace}>
        <Sidebar />
        <Body>
          <EngineList
            engines={enginesVM.visibleEngines}
            selectedEngineId={enginesVM.selectedEngineId}
            onSelectionChange={enginesVM.selectEngine}
            onEditEngine={editorVM.openEdit}
            onDeleteEngine={enginesVM.requestDelete}
          />
        </Body>
      </aside>
      {enginesVM.hasChanges && (
        <div>
          <div>Unsaved changes</div>

          <Button onClick={enginesVM.discardChanges}>Discard changes</Button>
        </div>
      )}
      <EngineEditorDialog vm={editorVM} />
      <DeleteEngineDialog
        engine={enginesVM.pendingDeletionEngine}
        onCancel={enginesVM.cancelDelete}
        onConfirm={enginesVM.confirmDelete}
      />
    </div>
  );
}
