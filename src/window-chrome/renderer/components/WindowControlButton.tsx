import type { WindowControlAction } from "../../shared/types";

interface WindowControlButtonProps {
  action: WindowControlAction;
  label: string;
  disabled?: boolean;
  onClick: () => void;
}

/**
 * Renders an accessible, unstyled window action button.
 *
 * Its visual appearance is controlled entirely by CSS.
 */
export default function WindowControlButton({
  action,
  label,
  disabled = false,
  onClick,
}: WindowControlButtonProps) {
  return (
    <button
      type="button"
      className="wc-button"
      data-action={action}
      data-window-no-drag=""
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
    >
      <span className={`wc-icon wc-icon--${action}`} aria-hidden="true" />
    </button>
  );
}
