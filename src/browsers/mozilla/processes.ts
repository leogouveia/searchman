import psList from "ps-list";

import type { BrowserProfile } from "../../domain/browser-profile";

/**
 * Checks whether a supported browser has running processes.
 *
 * This is a conservative safety check. It does not determine
 * which individual browser profile is currently in use.
 */
export async function isBrowserRunning(
  browser: BrowserProfile["browser"],
): Promise<boolean> {
  const processes = await psList();

  return processes.some((process) => {
    // Normalize process names across operating systems.
    const name = process.name.toLowerCase().replace(/\.exe$/, "");

    // Match the browser and common executable variants.
    return name === browser || name.startsWith(`${browser}-`);
  });
}
