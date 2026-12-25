import {
  Dropdown,
  Option,
  OptionOnSelectData,
  SelectionEvents,
} from "@fluentui/react-components";
import { BrowserProfile } from "../../../domain/browser-profile";
import { useProfilesStore } from "../stores/profiles.store";

interface ProfileSelectorProps {
  profiles: BrowserProfile[];
  selectedProfile: BrowserProfile | null;
  onProfileChange: (profile: BrowserProfile) => void;
}

export default function ProfileSelector() {
  const profiles = useProfilesStore((state) => state.profiles);
  const selectedProfile = useProfilesStore((state) => state.selectedProfile);
  const onProfileChange = useProfilesStore((state) => state.setSelectedProfile);

  const handleOptionSelect = (
    _event: SelectionEvents,
    data: OptionOnSelectData,
  ) => {
    const profile = profiles.find(
      (item) => getProfileKey(item) === data.optionValue,
    );

    if (profile) {
      onProfileChange(profile);
    }
  };
  return (
    <Dropdown
      data-window-no-drag
      aria-label="Browser profile"
      placeholder="Select a profile"
      value={selectedProfile ? getProfileLabel(selectedProfile) : ""}
      selectedOptions={selectedProfile ? [getProfileKey(selectedProfile)] : []}
      onOptionSelect={handleOptionSelect}
    >
      {profiles.map((profile) => (
        <Option
          key={getProfileKey(profile)}
          value={getProfileKey(profile)}
          text={getProfileLabel(profile)}
        >
          {getProfileLabel(profile)}
        </Option>
      ))}
    </Dropdown>
  );
}

/**
 * Generates a unique key for a browser profile.
 */
function getProfileKey(profile: BrowserProfile): string {
  return `${profile.browser}:${profile.directory}`;
}

/**
 * Generates the human-readable profile label.
 */
function getProfileLabel(profile: BrowserProfile): string {
  const browser = profile.browser === "zen" ? "Zen" : "Firefox";

  return `${browser} — ${profile.name}`;
}
