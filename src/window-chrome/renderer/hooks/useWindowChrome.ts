import { useEffect, useState } from "react";

import type { WindowChromeAPI, WindowChromeState } from "../../shared/types";

/**
 * Synchronizes the renderer with the native window state
 * and exposes window management operations.
 *
 * The API is injected to keep this hook independent
 * of the Electron preload implementation.
 */
export function useWindowChrome(api: WindowChromeAPI) {
  const [state, setState] = useState<WindowChromeState | null>(null);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let receivedUpdate = false;

    // Reset state when the API instance changes.
    setState(null);
    setError(null);

    // Subscribe before requesting the initial state
    // to avoid missing native window events.
    const unsubscribe = api.subscribe((updatedState) => {
      if (!active) {
        return;
      }

      receivedUpdate = true;

      setState(updatedState);
      setError(null);
    });

    // Retrieve the current native window state.
    void api
      .getState()
      .then((initialState) => {
        // Do not overwrite a more recent event.
        if (active && !receivedUpdate) {
          setState(initialState);
        }
      })
      .catch((error: unknown) => {
        if (active && !receivedUpdate) {
          setError(
            error instanceof Error
              ? error.message
              : "Failed to load window state",
          );
        }
      });

    // Dispose of the subscription and ignore pending responses.
    return () => {
      active = false;
      unsubscribe();
    };
  }, [api]);

  return {
    state,
    error,

    isLoading: state === null && error === null,

    // Wrap bridge functions to avoid forwarding React events
    // or other non-cloneable arguments across contexts.
    minimize: () => api.minimize(),
    toggleMaximize: () => api.toggleMaximize(),
    close: () => api.close(),
  };
}

/**
 * Public view model consumed by window control components.
 */
export type WindowChromeViewModel = ReturnType<typeof useWindowChrome>;
