import { useEffect, useState } from "react";
import { searchEngines } from "../../../domain/search-engine-filter";

import type { BrowserProfile } from "../../../domain/browser-profile";
import type {
  SearchEngine,
  NewSearchEngine,
} from "../../../domain/search-engine";
import { useProfilesStore } from "../stores/profiles.store";
import { useEnginesStore } from "../stores/engines.store";

/**
 * Represents the original and draft search engines
 * associated with a browser profile.
 */
interface EngineLoadResult {
  profile: BrowserProfile;
  engines: SearchEngine[];
  draftEngines: SearchEngine[] | null;
  error: string | null;
}

/**
 * Manages search engine loading, selection and pending changes.
 */
export function useEnginesViewModel() {
  const profile = useProfilesStore((state) => state.selectedProfile);
  const [result, setResult] = useState<EngineLoadResult | null>(null);

  const [selectedEngineId, setSelectedEngineId] = useState<string | null>(null);

  const [pendingDeletionId, setPendingDeletionId] = useState<string | null>(
    null,
  );

  const searchQuery = useEnginesStore((state) => state.searchQuery);

  const setSearchQuery = useEnginesStore((state) => state.setSearchQuery);

  /**
   * Reload engines whenever the selected profile changes.
   */
  useEffect(() => {
    let active = true;

    // Clear previous results and selection.
    setResult(null);
    setSelectedEngineId(null);

    if (!profile) {
      return;
    }

    async function loadEngines(selectedProfile: BrowserProfile): Promise<void> {
      try {
        const engines = await window.searchman.listUserEngines(selectedProfile);

        if (active) {
          setResult({
            profile: selectedProfile,
            engines,
            draftEngines: null,
            error: null,
          });
        }
      } catch (error) {
        if (active) {
          setResult({
            profile: selectedProfile,
            engines: [],
            draftEngines: null,
            error:
              error instanceof Error
                ? error.message
                : "Failed to load search engines",
          });
        }
      }
    }

    void loadEngines(profile);

    // Ignore responses from a previously selected profile.
    return () => {
      active = false;
    };
  }, [profile]);

  // Never expose results belonging to another profile.
  const current = result?.profile === profile ? result : null;

  // Prefer the draft whenever there are pending changes.
  const engines = current?.draftEngines ?? current?.engines ?? [];

  // Derive the visible collection without modifying
  // the original or draft search engines.
  const visibleEngines = searchEngines(engines, searchQuery);

  const hasChanges = current?.draftEngines != null;
  const canEdit = current !== null && current.error === null;

  const pendingDeletionEngine =
    engines.find((engine) => engine.id === pendingDeletionId) ?? null;

  // Resolve the selected engine from the current list.
  const selectedEngine =
    engines.find((engine) => engine.id === selectedEngineId) ?? null;

  /**
   * Adds a new search engine to the local draft.
   *
   * Does not modify the browser's search settings file.
   */
  function addEngine(input: NewSearchEngine): void {
    if (!canEdit) {
      return;
    }

    // Create a temporary domain object for presentation.
    const engine: SearchEngine = {
      id: crypto.randomUUID(),
      name: input.name,
      alias: input.alias ?? "",
      enabled: true,
      charset: "UTF-8",
      icons: {},
      urls: [
        {
          template: input.template,
          method: "GET",
          type: "text/html",
          params: [],
          rels: [],
        },
      ],
    };

    setResult((previous) => {
      if (
        !previous ||
        previous.profile !== profile ||
        previous.error !== null
      ) {
        return previous;
      }

      return {
        ...previous,
        draftEngines: [...(previous.draftEngines ?? previous.engines), engine],
      };
    });

    setSelectedEngineId(engine.id);
  }

  /**
   * Updates an existing search engine in the local draft.
   *
   * Preserves properties not included in the update.
   */
  function updateEngine(
    id: string,
    changes: Pick<SearchEngine, "name" | "alias">,
  ): void {
    setResult((previous) => {
      if (
        !previous ||
        previous.profile !== profile ||
        previous.error !== null
      ) {
        return previous;
      }

      const engines = previous.draftEngines ?? previous.engines;

      const existing = engines.find((engine) => engine.id === id);

      // Avoid creating a draft when nothing has changed.
      if (
        !existing ||
        (existing.name === changes.name && existing.alias === changes.alias)
      ) {
        return previous;
      }

      return {
        ...previous,
        draftEngines: engines.map((engine) =>
          engine.id === id ? { ...engine, ...changes } : engine,
        ),
      };
    });
  }

  /**
   * Opens the deletion confirmation dialog.
   */
  function requestDelete(engine: SearchEngine): void {
    setPendingDeletionId(engine.id);
  }

  /**
   * Cancels the pending deletion.
   */
  function cancelDelete(): void {
    setPendingDeletionId(null);
  }

  /**
   * Removes the requested engine from the local draft.
   *
   * The original browser settings remain unchanged.
   */
  function confirmDelete(): void {
    const id = pendingDeletionId;

    if (id === null) {
      return;
    }

    setResult((previous) => {
      if (
        !previous ||
        previous.profile !== profile ||
        previous.error !== null
      ) {
        return previous;
      }

      const engines = previous.draftEngines ?? previous.engines;

      if (!engines.some((engine) => engine.id === id)) {
        return previous;
      }

      return {
        ...previous,
        draftEngines: engines.filter((engine) => engine.id !== id),
      };
    });

    // Clear selection only if the selected engine was removed.
    setSelectedEngineId((selected) => (selected === id ? null : selected));

    setPendingDeletionId(null);
  }

  /**
   * Discards all pending changes and restores
   * the original search engines.
   */
  function discardChanges(): void {
    setResult((previous) => {
      if (!previous || previous.profile !== profile) {
        return previous;
      }

      return {
        ...previous,
        draftEngines: null,
      };
    });

    setSelectedEngineId(null);
  }

  return {
    engines,
    selectedEngine,
    selectedEngineId: selectedEngine?.id ?? null,
    selectEngine: setSelectedEngineId,

    visibleEngines,
    searchQuery,
    setSearchQuery,

    isLoading: profile !== null && current === null,
    error: current?.error ?? null,

    canEdit,
    hasChanges,

    addEngine,
    updateEngine,
    discardChanges,

    pendingDeletionEngine,
    requestDelete,
    cancelDelete,
    confirmDelete,
  };
}
