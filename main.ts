// Restart Required to Update: The Honest One-Line Popup
// Entry for make.fun bounty u-bryanphan-restart-required-to-update-the-honest-one-38780de7
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Restart required: we moved one button, broke three things you liked, and need to reboot your whole computer to pretend this was progress.";

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be empty");
  if (text.includes("\n")) throw new Error("entry must be one line");
  if (text.length > 200) throw new Error(`entry is ${text.length} chars, limit is 200`);
}

// Improvement: fail loudly before writing if the popup line ever drifts over the gate.
validate(entry.trim());
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/200 chars)`);
