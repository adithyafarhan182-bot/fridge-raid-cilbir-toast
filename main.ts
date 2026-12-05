// Fridge Raid Breakfast entry: one recipe, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "9 A.M. CILBIR TOAST (serves 1, 8 minutes)",
  "Garlicky yogurt, jammy chilli eggs and sweet peas on crunchy toast.",
  "",
  "Ingredients",
  "- 2 thick slices wholemeal bread",
  "- 100g Greek yogurt (0% or 2%)",
  "- 1 garlic clove, grated (or 1/4 tsp powder); pinch of salt; lemon squeeze",
  "- 3 eggs; 80g frozen peas",
  "- 1 tsp butter or olive oil; 1/2 tsp chilli flakes",
  "- 20g grated cheddar or crumbled feta; black pepper",
  "",
  "Steps",
  "1. Toast bread until properly crisp. Stir yogurt, garlic, salt and lemon; leave out to lose its chill.",
  "2. Non-stick pan, medium heat: melt butter, sizzle chilli 30 seconds until brick-red, not brown.",
  "3. Crack in eggs, scatter peas around them, cover 3-4 minutes until whites set but yolks wobble. Season.",
  "4. Yogurt thick on toast, eggs and peas over, spoon on all the chilli butter, then cheese and pepper. Break yolks into the yogurt.",
  "",
  "Protein: ~38g/serving (eggs 18g, yogurt 10g, bread/cheese/peas 10g). One pan, well under $5. Swap cottage cheese for yogurt, spinach for peas.",
];

const entry = lines.join("\n") + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
