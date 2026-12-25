import { useEffect, useState } from "react";
import { BrowserProfile } from "../../../domain/browser-profile";
import { useProfilesStore } from "../stores/profiles.store";

/**
 * Coordinates browser profile discovery and selection.
 */
export function useProfilesViewModel() {
  const profiles = useProfilesStore((state) => state.profiles);

  const selectedProfile = useProfilesStore((state) => state.selectedProfile);

  const setDiscoveredProfiles = useProfilesStore(
    (state) => state.setDiscoveredProfiles,
  );

  const selectProfile = useProfilesStore((state) => state.setSelectedProfile);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    /**
     * Loads the available profiles through the Searchman API.
     */
    async function loadProfiles(): Promise<void> {
      setIsLoading(true);
      setError(null);
      try {
        const discovered = await window.searchman.discoverProfiles();

        if (!active) {
          return;
        }

        // Prefer a default profile, otherwise the first one.
        const defaultProfile =
          discovered.find((p) => p.isDefault) ?? discovered[0] ?? null;

        setDiscoveredProfiles(discovered, defaultProfile);
      } catch (error) {
        if (active) {
          setError(
            error instanceof Error
              ? error.message
              : "Failed to discover browser profiles",
          );
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void loadProfiles();

    // Ignore pending responses after the component unmounts.
    return () => {
      active = false;
    };
  }, [setDiscoveredProfiles]);

  return {
    profiles,
    selectedProfile,
    isLoading,
    error,
    selectProfile,
  };
}
