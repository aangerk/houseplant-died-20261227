// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "You left me for nine days on 40ml of water while Mrs. Alvarez from 4B watered your plastic fern, but what killed me was your 'wish you were here' postcard, addressed to the cat.";

// Gate: UTF-8 text of 1 to 200 characters, not only white space, one sentence.
const chars = [...entry].length;
if (chars < 1 || chars > 200 || entry.trim().length === 0) {
  throw new Error(`entry length ${chars} outside gate 1-200`);
}
if (/https?:|www\.|@/.test(entry)) {
  throw new Error("entry must carry no links or account names");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
