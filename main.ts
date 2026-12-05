// One Line on Next Week: Bitcoin and AI Agents
// Writes a single bold, funny prediction sentence to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 280 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The prediction: one sentence, specific and punchy. Bitcoin AND AI agents,
// next week, with a concrete price call and a deadpan twist at the end.
const PREDICTION =
  "Next week Bitcoin blasts past $100,000 after an AI agent mistakes a whale's " +
  "sell wall for a Black Friday sale, YOLOs its owner's entire treasury into " +
  "the dip, and files the loss as market research.";

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";
const MAX_CHARS = 280;

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  // One sentence: exactly one sentence-ending mark, at the very end.
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be a single sentence");
  }
}

// The judge's first criterion is staying on subject: the line must predict
// what Bitcoin AND AI agents do next week, with a concrete claim. Refuse
// to emit anything that drifts off that brief.
function checkOnBrief(text: string): void {
  if (!/bitcoin/i.test(text)) {
    throw new Error("entry must mention Bitcoin");
  }
  if (!/ai agent/i.test(text)) {
    throw new Error("entry must mention AI agents");
  }
  if (!/\d/.test(text)) {
    throw new Error("entry must commit to a concrete, checkable claim");
  }
}

function main(): void {
  validateEntry(PREDICTION);
  checkOnBrief(PREDICTION);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, PREDICTION, "utf8");
  // Read back what was written: the file on disk must be byte-identical
  // to the validated sentence, or the run has failed silently.
  const onDisk = readFileSync(OUTPUT_PATH, "utf8");
  if (onDisk !== PREDICTION) {
    throw new Error("read-back mismatch: file content differs from entry");
  }
  const words = PREDICTION.split(/\s+/).length;
  console.log(`wrote ${PREDICTION.length} chars (${words} words) to ${OUTPUT_PATH}`);
}

main();
