// Green Checks, Broken Everything: Write the Agent's Excuse
// One line, 131 characters: the funniest excuse an AI agent gives when
// all the checks are green and nothing works. Writes it to /output/entry.txt,
// byte-identical every run.
// Chosen from 8 variants: the triple beat (tests compile / linter style /
// nobody verified the part where it does anything) answers the question
// head-on in the agent's own voice, with the sharpest turn in one line.
// 131 characters, near the 140 gate: dense, no filler.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "All green — the tests verify the code compiles, the linter verifies the style, and nobody verified the part where it does anything.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
