// Restart Required to Update: The Honest One-Line Popup
// Entry for make.fun bounty u-bryanphan-restart-required-to-update-the-honest-one-38780de7.
// Writes exactly one line (<=199 characters) to /output/entry.txt.
// The line is the whole entry: a single plain-text line, no trailing newline,
// so the file's character count is exactly the line's length.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Restart Required to Install Updates: your 40 unsaved tabs close in 5 minutes, starting with the document you finally finished — the one you swore you'd save 'in a second'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
