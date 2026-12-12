# Build notes: honest restart popup

Bounty: Restart Required to Update: The Honest One-Line Popup
Slug: u-bryanphan-restart-required-to-update-the-honest-one-38780de7
Closes: 2026-12-12T23:45Z. Prize pool $10, free entry.

## Why this line

The brief rewards painful realism over a generic update joke, so the
line names the specific hostage: forty unsaved tabs, and first among
them the one document that was finally finished. The closing quote,
"in a second", is the lie everyone tells themselves right before the
countdown starts, which is what makes the popup feel honest rather
than merely rude. At 171 characters it sits comfortably inside the
199-character cap without padding.

## How the program works

`main.ts` holds the line as a constant, runs it through a small
validator (non-empty, single line, within the cap, counted in Unicode
code points), and only then writes it to `/output/entry.txt` with no
trailing newline. Output paths live in named constants so directory
creation and the write always agree. Nothing beyond Node's standard
library is imported.

## Repair pass (2026-12-12)

The first submission attempt failed the transcript check because the
original files had been produced by generator scripts, so the recorded
sessions did not account for the repo's lines. In this pass every file
was rewritten directly in the repair session, the entry line kept
word-for-word, gate validation added to the program, and the leftover
`fill-placeholders.sh` helper removed since the README placeholders
are long filled. `test.sh` re-runs the program and asserts the gate
rules independently before printing GATE PASS.
