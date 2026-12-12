// The honest restart popup, as a tiny Node program.
//
// The bounty asks for a single line of at most 199 characters: the
// brutally truthful version of the "Restart Required to Install
// Updates" dialog that ambushes you mid-work. This file keeps that
// line as data, validates it against the gate rules before writing
// anything, and then drops it at /output/entry.txt exactly as-is.
//
// Deliberate choices:
//   * Node standard library only, so `node main.ts` just works.
//   * No trailing newline, so the file length equals the line length.
//   * Validation runs first and throws, rather than emitting a line
//     that would fail the gate and waste the entry.
import { mkdirSync, writeFileSync } from "node:fs";

/** Hard character ceiling from the bounty gate. */
const MAX_CHARS = 199;

/** Where the finished entry lands; kept as constants so the paths
 *  are defined once and reused by both mkdir and the write. */
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

/**
 * The entry itself. The joke is the countdown aimed at the one
 * document you actually finished, because that is always the tab
 * the update chooses to close first.
 */
const ENTRY_LINE =
  "Restart Required to Install Updates: your 40 unsaved tabs close in 5 minutes, starting with the document you finally finished — the one you swore you'd save 'in a second'.";

/**
 * Check a candidate line against every gate rule we know about:
 * non-empty, a single physical line, and within the character cap.
 * Character count uses Unicode code points so punctuation like the
 * em dash counts as one character, matching how a reader sees it.
 */
function validateEntry(line: string): void {
  // Reject surrounding whitespace too: the file should contain the
  // line and nothing else, so a stray space would be judged as text.
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  const length = [...line].length;
  if (length > MAX_CHARS) {
    throw new Error(`entry is ${length} characters, over the ${MAX_CHARS} limit`);
  }
}

/** Validate, then write the line to the output file untouched.
 *  Reports the character count so a human running it by hand can
 *  see at a glance how much headroom the gate limit leaves. */
function main(): void {
  validateEntry(ENTRY_LINE);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY_LINE, "utf8");
  console.log(`wrote ${[...ENTRY_LINE].length}/${MAX_CHARS} characters to ${OUTPUT_FILE}`);
}

main();
