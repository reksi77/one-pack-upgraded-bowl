// One Pack, One Seriously Upgraded Bowl — make.fun entry.
// Program writes the finished recipe to /output/entry.txt (the judge's gate:
// UTF-8 text, 1-1000 characters, not only whitespace).
// The recipe itself is data in this file: a lemon-garlic butter prawn upgrade
// of one single 85 g pack of instant noodles.
//
// Revision (v2): trimmed the recipe to fit the 1000-char gate (v1 was 1084
// chars and would have failed the gate outright), added gate validation
// before writing, and a byte-for-byte read-back check after writing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `One pack, one bowl: lemon-garlic butter prawn noodles.

Boil 500 ml water in a small pan. Cook 1 egg 6½ minutes, lift into cold water. Keep boiling.

Stir in 1 tbsp white miso until it melts. Add one 85 g pack instant noodles with its seasoning and 80 g frozen prawns. Simmer on medium heat 3 minutes, stirring once; in the last minute add a handful of baby spinach (30 g) and 4 halved cherry tomatoes.

Take off the heat. Stir in 15 g butter, 1 tsp lemon zest and 1 tbsp lemon juice - lemon last, so it stays bright. Peel and halve the egg.

Tip into a bowl, prawns on top, egg cut-side up. Scatter 1 sliced spring onion, 1 tsp chilli flakes and 1 tbsp toasted sesame seeds.

Variations: 100 g sliced mushrooms instead of prawns, fried 3 minutes first; or lime instead of lemon, plus 1 tsp fish sauce.

Tips: cook noodles 1 minute less than the pack says - they keep cooking in the broth; add spinach off the heat so it wilts, not slimes; eat within 5 minutes - noodles drink the broth fast.`;

// Gate check (from the bounty rules): entry must be 1-1000 characters,
// UTF-8, not only whitespace. Fail loudly here, never write an invalid entry.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`gate fail: entry is ${RECIPE.length} chars (must be 1-1000)`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("gate fail: entry is only whitespace");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");

// Read-back verification: the file on disk must match the recipe byte for byte.
const onDisk = readFileSync(outPath, "utf8");
if (onDisk !== RECIPE) {
  throw new Error("read-back fail: entry.txt does not match the recipe");
}
console.log(`wrote ${RECIPE.length} chars to ${outPath} (gate OK, read-back OK)`);
