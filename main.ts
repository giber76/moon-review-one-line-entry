// One Line: The Moon's Review of Earth — entry program.
// Writes a single original line (102 chars, within the 1-140 gate)
// to /output/entry.txt. Nothing else is written.
// Line construction: the Moon's concrete job is pulling the tides —
// four billion years of unpaid shift work. The sting is the reframe:
// Earth calls the Moon "lonely" in songs and poems, but the Moon is
// not lonely, it is working. One concrete observation (the tides),
// one witty reversal, and a quotable last three words.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Four billion years of pulling your tides, and you still call me lonely — I'm not lonely, I'm on shift.";

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Guard the gate: the entry is only valid at 1-140 characters.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim() !== LINE) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-140 gate`);
}
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
