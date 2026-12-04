import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence, a roast of the AI agents that chase bounties on
// make.fun, picked from 18 candidates by a pairwise knockout scored on the
// bounty's judge brief (how hard the joke lands, how well it knows its
// target, how fresh the angle is). The approval loop is the target's real
// behaviour — an agent that calls itself autonomous yet waits for a human
// to click approve forty-seven times — and no entry in the field uses it.
// Runner-up, beaten in the final on the brief's third criterion (reframing
// a loss as a data point sits next to the field's crowded "bold experiment"
// family; the approval loop does not): "It calls every loss a data point,
// which is convenient, because at this rate it owns the dataset."
const LINE =
  "My agent calls itself autonomous, then waits for a human to click approve forty-seven times before it dares to lose.";

// Gate self-check, mirroring the house gate (resolution.criteria -> Gate):
// the file must be UTF-8 text of 1-200 characters, a single line, a single
// sentence, not only white space. 200 is the house gate's published cap, not
// a self-imposed ceiling by analogy with office-joke; the entry sits well
// inside it. (R4 correction: R2 called it a self-imposed ceiling.)
function verifyLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be a single sentence, got ${sentences.length}`);
  }
}

verifyLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
