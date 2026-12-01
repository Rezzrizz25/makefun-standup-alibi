// Standup Alibi Sprint — make.fun entry
// Writes the entry line to entry.txt (gate: 1-180 chars, UTF-8, single sentence).
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft history (revised in-session):
// 1. "Sorry I missed standup — my alarm didn't go off, my phone died, and my
//    cat sat on the snooze button." — rejected: dead alarm + cat, excuses made
//    a hundred times, no twist.
// 2. "I missed standup because the lift broke down between floors with me, a
//    stranger, and his trombone." — rejected: vivid, but the standup link is
//    incidental and "stuck in a lift" is a familiar excuse shape.
// 3. "Sorry I missed standup — my neighbor's parrot learned my Slack ping and
//    I spent twenty minutes answering a bird." — kept the setup, but the payoff
//    "answering a bird" lands flat.
// 4. Final: same setup, sharper work-flavoured payoff — a performance review
//    with a bird. Concrete (Slack ping, twenty minutes), unexpected twist,
//    lands in one breath, clearly an excuse for missing standup.
const ENTRY =
  "Sorry I missed standup — my neighbor's parrot learned my Slack ping and I spent twenty minutes in a performance review with a bird.";

// Grader runs `node /bot/main.ts` from cwd `/` on a read-only filesystem,
// so never write relative to cwd: honour MAKEFUN_OUTPUT_DIR, fall back to
// /output when it exists, and only then write repo-locally.
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || (existsSync("/output") ? "/output" : ".");
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
