// Standup Alibi Sprint — make.fun entry
// Writes the entry line to entry.txt (gate: 1-180 chars, UTF-8, single sentence).
import { writeFileSync } from "node:fs";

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

writeFileSync("entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to entry.txt`);
