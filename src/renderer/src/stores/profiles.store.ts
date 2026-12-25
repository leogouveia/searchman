import { create } from "zustand";
import { BrowserProfile } from "../../../domain/browser-profile";

interface ProfilesState {
  profiles: BrowserProfile[];
  selectedProfile: BrowserProfile | null;

  setDiscoveredProfiles: (
    profiles: BrowserProfile[],
    selectedProfile: BrowserProfile | null,
  ) => void;
  setSelectedProfile: (profile: BrowserProfile | null) => void;
}

/**
 * Holds the currently selected browser profile
 * across the application.
 */
export const useProfilesStore = create<ProfilesState>()((set) => ({
  // Initial ProfilesState
  profiles: [],
  selectedProfile: null,

  // Update the discovered profiles and selection together.
  setDiscoveredProfiles: (profiles, selectedProfile) => {
    set({ profiles, selectedProfile });
  },

  //Updates the selected browser profile.
  setSelectedProfile: (profile) => {
    set({ selectedProfile: profile });
  },
}));
