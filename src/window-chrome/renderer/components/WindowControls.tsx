import type { CSSProperties } from "react";

import type { WindowAppearance, WindowPlatform } from "../../shared/types";
import type { WindowChromeViewModel } from "../hooks/useWindowChrome";

import WindowControlButton from "./WindowControlButton";

/**
 * Resolves the default appearance for the platform
 * reported by the main process.
 *
 * Unknown platforms fall back to the minimal preset.
 */
function platformAppearance(
  platform: WindowPlatform | undefined,
): WindowAppearance {
  switch (platform) {
    case "win32":
      return "windows";
    case "darwin":
      return "macos";
    case "linux":
      return "gnome";
    default:
      return "minimal";
  }
}

export interface WindowControlsProps {
  vm: WindowChromeViewModel;

  appearance?: WindowAppearance;

  showMinimize?: boolean;
  showMaximize?: boolean;
  showClose?: boolean;

  className?: string;
  style?: CSSProperties;
}

/**
 * Displays native window commands using configurable
 * visual presets.
 */
export default function WindowControls({
  vm,
  appearance: requestedAppearance,

  showMinimize = true,
  showMaximize = true,
  showClose = true,

  className,
  style,
}: WindowControlsProps) {
  // The platform is only known after the initial state arrives.
  // Render nothing until then to avoid flashing an incorrect preset,
  // unless the caller explicitly selected an appearance.
  if (!requestedAppearance && vm.state === null && !vm.error) {
    return null;
  }

  const maximized = vm.state?.maximized ?? false;

  const minimize = showMinimize ? (
    <WindowControlButton
      key="minimize"
      action="minimize"
      label="Minimize"
      onClick={vm.minimize}
    />
  ) : null;

  // Resolve the default appearance from the operating system.
  const appearance: WindowAppearance =
    requestedAppearance ?? platformAppearance(vm.state?.platform);

  const maximize = showMaximize ? (
    <WindowControlButton
      key="maximize"
      action={maximized ? "restore" : "maximize"}
      label={maximized ? "Restore" : "Maximize"}
      disabled={!vm.state || vm.state.fullscreen}
      onClick={vm.toggleMaximize}
    />
  ) : null;

  const close = showClose ? (
    <WindowControlButton
      key="close"
      action="close"
      label="Close"
      onClick={vm.close}
    />
  ) : null;

  // macOS-inspired controls follow a different visual order.
  const controls =
    appearance === "macos"
      ? [close, minimize, maximize]
      : [minimize, maximize, close];

  return (
    <div
      role="group"
      aria-label="Window controls"
      className={["wc-controls", className].filter(Boolean).join(" ")}
      data-appearance={appearance}
      data-window-no-drag=""
      style={style}
    >
      {controls}
    </div>
  );
}
