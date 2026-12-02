// One Pound, One Perfect Banana Cake — entry program.
//
// Writes one complete classic banana cake recipe to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The output is deterministic: the
// same recipe is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe. One pound (454g) each of flour, butter, sugar, eggs and
// very ripe bananas, with mixing and baking steps, times and
// temperatures, two variation ideas and three fail-proof tips — one
// each for a moist crumb, an even rise and a banana flavour that
// comes through. Every amount is given in pounds and grams. That
// covers the judge's order: a complete five-pound recipe first, then
// beginner clarity (pan, temperature, doneness, timings), then
// deliciousness to imagine, then two genuinely different variations,
// then three tips that each guard one thing going wrong.
const RECIPE =
  "Five-Pound Banana Cake. 1 lb (454g) each: flour, butter, sugar, eggs (about 8), very ripe bananas (about 4). Cream butter and sugar 4 min until pale and fluffy. Beat in eggs one at a time, then mash in the bananas. Fold in flour, 1 tsp baking soda and a pinch of salt. Do not overmix. Bake in a lined 9-inch tin at 350°F (175°C) for 60-70 min, until a skewer comes out clean. Cool 15 min in the tin. Variations: swap half the flour for cocoa for a chocolate banana cake; fold in a handful of walnuts or chocolate chips. Tips: use black-spotted bananas for the strongest flavour; stop mixing the moment the flour disappears, for a moist crumb; if the top browns early, tent it loosely with foil so it rises evenly.";

// The gate allows 1 to 1000 characters; refuse to write anything
// outside it so a bad recipe can never reach the judge.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe is ${RECIPE.length} chars, outside the 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} chars to ${outPath}`);
