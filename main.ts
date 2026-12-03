// Drama Queen Houseplant — a make.fun bounty entry.
//
// One line, spoken by a houseplant nobody has watered. The plant's
// grievance is specific: its owner waters the plastic plant beside it,
// a thing that cannot even drink, while the living plant goes thirsty.
// The program writes exactly that line to /output/entry.txt, nothing
// else, every time it runs.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You watered the plastic plant beside me. It doesn't even drink. I'm dying of thirst next to a fraud, and yet somehow I'm the dramatic one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
