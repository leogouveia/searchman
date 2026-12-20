import type { CSSProperties } from "react";

import type { WindowAppearance } from "../../shared/types";
import type { WindowChromeViewModel } from "../hooks/useWindowChrome";

import WindowControlButton from "./WindowControlButton";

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
  appearance = "minimal",

  showMinimize = true,
  showMaximize = true,
  showClose = true,

  className,
  style,
}: WindowControlsProps) {
  const maximized = vm.state?.maximized ?? false;

  const minimize = showMinimize ? (
    <WindowControlButton
      key="minimize"
      action="minimize"
      label="Minimize"
      onClick={vm.minimize}
    />
  ) : null;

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
