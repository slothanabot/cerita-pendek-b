// cerita-pendek-b — make.fun entry for "Cerita Pendek Terbaik untuk Animasi AI".
//
// Writes one original short story (594 characters, within the 1-1000
// character limit) to <MAKEFUN_OUTPUT_DIR>/entry.txt, default /output.
// Node 22 stdlib only: no dependencies, no network, no reads outside
// this repository. Deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "The salt-harvester's donkey wore goggles made of convex wine bottles. " +
  "Every morning at low tide, old Mara strapped them on so the beast wouldn't " +
  "bolt from the blinding white glare of the flats. Today, the salt crystals " +
  "formed giant, perfect geometric cubes instead of crusts—growing knee-high, " +
  "humming with a low, tuning-fork frequency. Mara struck a cube with her iron " +
  "spade; it shattered into a swarm of glass butterflies that lifted the donkey " +
  "off its hooves. Mara didn't drop her shovel. She grabbed the beast's tail, " +
  "letting the sudden, weightless ascent drag her up into the blinding sky.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space. Refuse to write anything that fails it, so a bad
// edit can never produce an invalid entry by accident.
const chars = [...STORY];
if (chars.length < 1 || chars.length > 1000 || STORY.trim().length === 0) {
  throw new Error(`story is ${chars.length} characters, outside the 1-1000 range`);
}
// The string literal above is the only source of bytes: encoding it as
// UTF-8 and decoding it back must reproduce it exactly.
const bytes = Buffer.from(STORY, "utf8");
if (bytes.toString("utf8") !== STORY) {
  throw new Error("story is not valid UTF-8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, bytes);
console.log(`wrote ${chars.length} characters (${bytes.length} bytes) to ${outPath}`);
