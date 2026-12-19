import { useEffect, useState } from "react";
import { BrowserProfile } from "../../../domain/browser-profile";

/**
 * Manages browser profile discovery and selection.
 *
 * Exposes the presentation state and operations required
 * by views that interact with browser profiles.
 */
export function useProfilesViewModel() {
  const [profiles, setProfiles] = useState<BrowserProfile[]>([]);

  const [selectedProfile, setSelectedProfile] = useState<BrowserProfile | null>(
    null,
  );

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    /**
     * Loads the available profiles through the Searchman API.
     */
    async function loadProfiles(): Promise<void> {
      try {
        const discovered = await window.searchman.discoverProfiles();

        if (!active) {
          return;
        }

        setProfiles(discovered);

        // Prefer a default profile, otherwise use the first one.
        setSelectedProfile(
          discovered.find((p) => p.isDefault) ?? discovered[0] ?? null,
        );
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

    loadProfiles();

    // Ignore pending responses after the component unmounts.
    return () => {
      active = false;
    };
  }, []);

  return {
    profiles,
    selectedProfile,
    isLoading,
    error,
    selectProfile: setSelectedProfile,
  };
}
