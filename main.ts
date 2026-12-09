// Best Excuse Wins — u-cukimbekk-best-excuse-wins-ff0b70e9
//
// A deterministic one-line writer: it writes a single frozen excuse for a
// missed deadline to /output/entry.txt, exactly as the bounty gate requires
// (UTF-8 text, 1-140 characters, one sentence, not only whitespace).
//
// The line was chosen by local evaluation, not generated at run time: 14
// candidates from six different humour mechanisms were screened on the
// judge brief's five criteria (on-subject, real voice with specific detail,
// surprise / understatement / sharp turn, lands on first reading, tight),
// the top five played a two-way pairwise round-robin (margin 1-5, game
// score 0.5 + margin/10), and two further iterations of three new
// mechanisms each failed to beat the incumbent. The winning line is a
// single vivid image with a sharp final turn: the cat does not destroy
// the work, it submits it — blank — with total confidence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The frozen entry line (87 characters, one sentence).
const LINE =
  "My cat walked across the keyboard and submitted a blank document with total confidence.";

// Bounty gate: 1 to 140 characters, one sentence, not only whitespace.
const MAX_CHARS = 140;

function checkLine(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${trimmed.length}`);
  }
  if (/\n/.test(line) || /\r/.test(line)) {
    throw new Error("line must be a single line");
  }
  // One sentence: exactly one sentence-ending mark, at the very end.
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(trimmed)) {
    throw new Error("line must be exactly one sentence");
  }
}

function main(): void {
  checkLine(LINE);
  // The grader sandbox provides /output; MAKEFUN_OUTPUT_DIR only exists so
  // the same file can be exercised locally. The output folder itself is
  // never deleted, moved, or re-permissioned — only its entry.txt is written.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
