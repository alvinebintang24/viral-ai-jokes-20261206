// Viral AI One-Line Jokes — make.fun entry.
// A small deterministic program: writes one original one-line joke to
// /output/entry.txt. No network, no randomness, no dependencies.
// Final text (102 chars, Hermes pick C, 6 Dec 2026): the AI assistant
// apologizes to the printer before delivering the bad news.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My AI assistant is so polite it apologizes to the printer before telling me the printer is out of ink.";

// Validation guard: the joke must be one line, 1–280 chars, with no
// leading/trailing whitespace, before anything is written — the gate
// rejects anything outside that range.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(
    `ENTRY must be 1–280 chars, got ${ENTRY.length} chars.`,
  );
}
if (/\n/.test(ENTRY)) {
  throw new Error("ENTRY must be a single line.");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not have leading or trailing whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
