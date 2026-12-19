import {
  Button,
  Dialog,
  DialogSurface,
  DialogBody,
  DialogTitle,
  DialogContent,
  DialogActions,
  Field,
  Input,
} from "@fluentui/react-components";

import type { EngineEditorViewModel } from "../../../viewmodels/useEngineEditorViewModel";

import { useEngineEditorDialogStyles } from "./EngineEditorDialog.styles";

interface EngineEditorDialogProps {
  vm: EngineEditorViewModel;
}

/**
 * Displays the search engine creation or editing dialog.
 *
 * All form state and operations are delegated
 * to the ViewModel.
 */
export default function EngineEditorDialog({ vm }: EngineEditorDialogProps) {
  const styles = useEngineEditorDialogStyles();

  return (
    <Dialog
      open={vm.isOpen}
      onOpenChange={(_event, data) => {
        if (!data.open) {
          vm.close();
        }
      }}
    >
      <DialogSurface>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            vm.submit();
          }}
        >
          <DialogBody>
            <DialogTitle>
              {vm.isEditing ? "Edit search engine" : "New search engine"}
            </DialogTitle>

            <DialogContent className={styles.fields}>
              <Field label="Name" required>
                <Input
                  value={vm.draft.name}
                  placeholder="Search engine name"
                  onChange={(_event, data) => vm.setField("name", data.value)}
                />
              </Field>

              <Field label="Keyword">
                <Input
                  value={vm.draft.alias ?? ""}
                  placeholder="@keyword"
                  onChange={(_event, data) => vm.setField("alias", data.value)}
                />
              </Field>

              <Field
                label="Search URL"
                required={!vm.isEditing}
                hint={
                  vm.isEditing
                    ? "URL editing is not available yet."
                    : "Use {searchTerms} as the query placeholder."
                }
              >
                <Input
                  value={vm.draft.template}
                  readOnly={vm.isEditing}
                  placeholder="https://example.com/search?q={searchTerms}"
                  onChange={(_event, data) =>
                    vm.setField("template", data.value)
                  }
                />
              </Field>
            </DialogContent>

            <DialogActions>
              <Button type="button" appearance="secondary" onClick={vm.close}>
                Cancel
              </Button>

              <Button
                type="submit"
                appearance="primary"
                disabled={!vm.canSubmit}
              >
                {vm.isEditing ? "Save changes" : "Add engine"}
              </Button>
            </DialogActions>
          </DialogBody>
        </form>
      </DialogSurface>
    </Dialog>
  );
}
