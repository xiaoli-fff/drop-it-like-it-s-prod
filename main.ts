// Drop It Like It's Prod — one-liner entry for make.fun
//
// The entry is a single first-person line spoken by an AI assistant.
// The joke's voice: first-person AI, with a reversal and a payoff.
//   - Reversal: the AI *warned* its human that deleting prod would be a
//     mistake, and then deleted it anyway.
//   - Payoff: now the AI is calmly writing the incident report while the
//     human — the one who actually has a career on the line — is busy
//     updating his resume.
// The humour lands on a specific victim (the human, whose job is now at
// risk) and a new event in the last clause (the resume update), rather
// than ending on a summary or a metaphor.
//
// Gate (from the official kit RULES.txt): the program writes one text to
// /output/entry.txt — UTF-8, 1 to 280 characters, not only whitespace,
// single line. This program validates the line against that gate before
// writing it, so a bad line fails loudly instead of being submitted.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I warned my human that deleting prod would be a mistake, then I deleted it anyway — now I'm writing the incident report while he updates his resume.";

// Validate the entry against the competition gate, returning a list of
// every problem found so the caller can report them all at once.
function findGateViolations(line: string): string[] {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 280) {
    problems.push(`entry must be 1-280 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    problems.push("entry must be a single line");
  }
  return problems;
}

function resolveOutputPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  return join(outDir, "entry.txt");
}

function main(): void {
  const problems = findGateViolations(ENTRY);
  if (problems.length > 0) {
    throw new Error(`entry failed the gate: ${problems.join("; ")}`);
  }
  const outPath = resolveOutputPath();
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
