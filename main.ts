// Luxury Vanilla Coffee Room Scent Recipe — make.fun entry
// Gate: /output/entry.txt, UTF-8, 1-800 characters.
// Judge brief priorities: (1) short English recipe from ordinary kitchen
// ingredients with quantities, steps, scent description; (2) balanced
// luxury aroma, vanilla and coffee in harmony, nothing overwhelming;
// (3) exact, reproducible quantities; (4) originality beyond the obvious
// combination; (5) safe, room-only, no skin use, no flammable solvents,
// vivid rather than generic aroma description.
//
// Design choices:
// - Vanilla pod (seeds + pod) instead of extract: no alcohol solvent at
//   all, and a rounder, less sharp vanilla than extract gives.
// - Cracked whole beans, not ground coffee: slower release keeps coffee
//   level with vanilla instead of dominating, and the liquid stays clear.
// - Original supporting notes in small, weighed amounts: dark brown sugar
//   and cocoa for a caramelised depth, orange peel (no bitter pith) and
//   cardamom for lift, a measured pinch of salt to round the sweetness.
// - Safety is explicit: just below boiling, lowest heat, lid ajar, top
//   the water back up, never boil dry, heatproof mat, room scent only.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Amber Hour — Vanilla-Coffee Room Scent
Need: 750 ml water; 18 g cracked dark-roast coffee beans; 1 split, scraped vanilla pod; 6 g dark brown sugar; 3 g cocoa; 1 cinnamon stick (5 g); 2 crushed cardamom pods; 4 g orange peel (no pith); 0.5 g salt.
1. Add all to a pan; stir once so cocoa does not clump.
2. Heat till small bubbles edge the pan, then lowest heat, lid ajar — a gentle simmer, never a boil.
3. Simmer 25 minutes, topping back to 750 ml if needed; never boil dry.
4. Rest 5 minutes; set pan on a heatproof mat in the room. Rewarm once next day with 250 ml water, then discard.
Scent: vanilla custard and dark coffee in equal measure over cocoa and brown sugar, orange and cardamom lifting the finish — a hotel lounge after dessert. Room scent only: never drink or apply to skin.`;

// Gate guard: refuse to write anything outside 1-800 characters.
const length = [...entry].length;
if (length < 1 || length > 800 || entry.trim().length === 0) {
  throw new Error(`entry length ${length} outside gate 1-800`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`\n[${[...entry].length} characters]`);
