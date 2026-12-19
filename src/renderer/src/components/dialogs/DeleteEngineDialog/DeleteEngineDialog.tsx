import {
  Button,
  Dialog,
  DialogSurface,
  DialogBody,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@fluentui/react-components";

import type { SearchEngine } from "../../../../../domain/search-engine";

interface DeleteEngineDialogProps {
  engine: SearchEngine | null;
  onCancel: () => void;
  onConfirm: () => void;
}

/**
 * Requests confirmation before removing a search engine
 * from the local draft.
 */
export default function DeleteEngineDialog({
  engine,
  onCancel,
  onConfirm,
}: DeleteEngineDialogProps) {
  return (
    <Dialog
      modalType="alert"
      open={engine !== null}
      onOpenChange={(_event, data) => {
        if (!data.open) {
          onCancel();
        }
      }}
    >
      <DialogSurface>
        <DialogBody>
          <DialogTitle>Remove search engine?</DialogTitle>

          <DialogContent>
            Are you sure you want to remove <strong>{engine?.name}</strong>? The
            browser will not be modified until you apply the changes.
          </DialogContent>

          <DialogActions>
            <Button appearance="secondary" onClick={onCancel}>
              Cancel
            </Button>

            <Button appearance="primary" onClick={onConfirm}>
              Remove
            </Button>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
}
