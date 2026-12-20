import { matchSorter } from "match-sorter";
import type { SearchEngine } from "./search-engine";

/**
 * Filters and ranks search engines by name, alias or URL.
 *
 * Preserves the original collection and its order
 * when no search query is provided.
 */
export function searchEngines(
  engines: SearchEngine[],
  query: string,
): SearchEngine[] {
  const term = query.trim();

  if (!term) {
    return engines;
  }

  return matchSorter(engines, term, {
    keys: ["name", "alias", "urls.*.template"],
    threshold: matchSorter.rankings.CONTAINS,
  });
}
