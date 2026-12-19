import { getMozillaLocations } from "../src/browsers/mozilla/locations";

import { isBrowserRunning } from "../src/browsers/mozilla/processes";
console.log("========= LOCATIONS ==========");
console.table(getMozillaLocations());

console.log("=========== DISCOVERED PROFILES ==========");
const discovered = await (
  await import("../src/browsers/mozilla/profiles")
).discoverProfiles();

console.table(discovered);

console.log("================ PROCESSES RUNNING ================");
console.table({
  zen: await isBrowserRunning("zen"),
  firefox: await isBrowserRunning("firefox"),
});
