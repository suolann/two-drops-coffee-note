// Two Drops Left: a note for the shared coffee machine.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const note =
  "Huge thanks to whoever left two drops in the pot: I held my mug under it, felt the caffeine spiritually, then made a fresh pot like a person with coworkers.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), note, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync(join("output", "entry.txt"), note, "utf8");
}
console.log(note);
console.log(`(${note.length} characters)`);
