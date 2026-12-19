import { readMozLz4 } from "../src/codecs/mozlz4";

const data = await readMozLz4(
  "/home/leogouveia/Projects/searchman/search.delete.mozlz4",
);

console.log(JSON.stringify(data, null, 2));
