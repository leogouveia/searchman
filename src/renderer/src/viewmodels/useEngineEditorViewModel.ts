import { useState } from "react";

import type {
  NewSearchEngine,
  SearchEngine,
} from "../../../domain/search-engine";

const emptyDraft: NewSearchEngine = {
  name: "",
  alias: "",
  template: "",
};

/**
 * Validates the search URL and its required placeholder.
 */
function isValidTemplate(template: string): boolean {
  try {
    const url = new URL(template);

    return (
      ["http:", "https:"].includes(url.protocol) &&
      template.includes("{searchTerms}")
    );
  } catch {
    return false;
  }
}

/**
 * Manages the search engine editor dialog,
 * supporting both creation and editing.
 */
export function useEngineEditorViewModel(
  onCreate: (engine: NewSearchEngine) => void,
  onUpdate: (id: string, changes: Pick<SearchEngine, "name" | "alias">) => void,
) {
  const [isOpen, setIsOpen] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);

  const [draft, setDraft] = useState<NewSearchEngine>(emptyDraft);

  // Derive the editor mode from the selected engine ID.
  const isEditing = editingId !== null;

  // Validate the URL only when creating an engine.
  const canSubmit =
    draft.name.trim().length > 0 &&
    (isEditing || isValidTemplate(draft.template.trim()));

  /**
   * Opens the editor with an empty draft.
   */
  function openCreate(): void {
    setEditingId(null);
    setDraft({ ...emptyDraft });
    setIsOpen(true);
  }

  /**
   * Opens the editor with an existing engine's values.
   */
  function openEdit(engine: SearchEngine): void {
    const searchURL = engine.urls.find((url) => url.type === "text/html");

    setEditingId(engine.id);

    setDraft({
      name: engine.name,
      alias: engine.alias,
      template: searchURL?.template ?? "",
    });

    setIsOpen(true);
  }

  /**
   * Updates an individual form field.
   */
  function setField(field: keyof NewSearchEngine, value: string): void {
    setDraft((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  /**
   * Closes the dialog without applying further changes.
   */
  function close(): void {
    setIsOpen(false);
  }

  /**
   * Confirms either a creation or an update.
   *
   * Changes are delegated to the engines ViewModel.
   */
  function submit(): void {
    if (!canSubmit) {
      return;
    }

    const name = draft.name.trim();
    const alias = draft.alias?.trim() ?? "";

    if (editingId !== null) {
      onUpdate(editingId, {
        name,
        alias,
      });
    } else {
      onCreate({
        name,
        alias,
        template: draft.template.trim(),
      });
    }

    close();
  }

  return {
    isOpen,
    isEditing,
    draft,
    canSubmit,

    openCreate,
    openEdit,
    setField,
    close,
    submit,
  };
}

export type EngineEditorViewModel = ReturnType<typeof useEngineEditorViewModel>;
