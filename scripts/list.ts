import { listUserEngines } from "../src/browsers/mozilla/search-engines";

const filePath =
  "/home/leogouveia/.config/zen/es1ixzh3.Searchman Test/search.json.mozlz4";

const engines = await listUserEngines(filePath);

console.log(JSON.stringify(engines, null, 2));
