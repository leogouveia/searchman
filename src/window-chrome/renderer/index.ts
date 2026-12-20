import "./styles/regions.css";
import "./styles/controls.css";
import "./styles/appearances.css";

export { default as WindowControls } from "./components/WindowControls";

export { useWindowChrome } from "./hooks/useWindowChrome";

export type { WindowChromeViewModel } from "./hooks/useWindowChrome";

export type { WindowControlsProps } from "./components/WindowControls";

export type {
  WindowChromeAPI,
  WindowChromeState,
  WindowAppearance,
} from "../shared/types";
