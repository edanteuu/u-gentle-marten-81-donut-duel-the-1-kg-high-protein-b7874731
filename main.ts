// Donut Duel entry — "Donut Duel: The 1 kg High-Protein Recipe" (make.fun).
//
// Writes one complete donut recipe for 1 kg of high-protein flour to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). Node 22 standard
// library only: no network, no installs, no randomness, so two runs write
// the same bytes.
//
// The recipe itself: exact amounts for 1 kg of high-protein flour (11 g
// instant yeast, 120 g sugar, 15 g salt, 2 eggs, 300 ml warm milk,
// 80 g butter), kneading / proofing / frying steps with times and
// temperatures, two toppings (vanilla glaze, cinnamon sugar) and three
// fail-proof tips (oil temperature, never rush the rise, fry few at a
// time and cool on a rack). A 20-minute rest after mixing lets the
// strong gluten relax before kneading; the full 60-90 minute proof is
// what makes the donuts rise fully instead of staying dense.
//
// Verified locally: the joined text is 996 characters, inside the
// gate's 1-1000 range, and two runs write byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is five paragraphs. Keeping them as separate strings makes
// the structure visible and lets the length gate be checked paragraph
// by paragraph while the joined text stays byte-identical every run.
const PARAGRAPHS: string[] = [
  "FLUFFY HIGH-PROTEIN DONUTS (makes 30)",

  "Dough: 1 kg high-protein flour, 11 g instant yeast, 120 g sugar, 15 g salt, 2 eggs, 300 ml warm milk (38 C), 80 g soft butter.",

  "1. Mix flour, yeast, sugar and salt. Add milk and eggs; rest 20 minutes to let the strong gluten relax, then knead 8 minutes. Add butter; knead 8 minutes more until smooth and stretchy.\n2. Cover; proof 60-90 minutes at 26 C until doubled.\n3. Roll 1.5 cm thick, cut 8 cm rings; proof 30-40 minutes until puffy and springy.\n4. Fry at 175-180 C, 60-90 seconds a side, until deep golden. Drain on a wire rack.",

  "Toppings: (a) Vanilla glaze: 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip while warm. (b) Cinnamon sugar: 150 g caster sugar, 2 tsp cinnamon; toss warm donuts to coat.",

  "Tips: 1) Keep oil at 175-180 C - cooler oil soaks in and makes greasy donuts. 2) Never rush the rise - under-proofed dough stays dense and small. 3) Fry 3-4 at a time so the oil stays hot; cool on a rack, not paper, so they stay soft, never soggy.",
];

const RECIPE = PARAGRAPHS.join("\n\n");

// The gate accepts 1-1000 characters of non-whitespace UTF-8 text,
// so refuse to write anything outside that shape.
if (RECIPE.length < 1 || RECIPE.length > 1000 || !/\S/.test(RECIPE)) {
  throw new Error(
    `entry must be 1-1000 characters of non-whitespace text, got ${RECIPE.length} characters`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
