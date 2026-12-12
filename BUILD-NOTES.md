# Build notes — makefun-restart-required

Fresh repair build (B2) for make.fun bounty `u-bryanphan-restart-required-to-update-the-honest-one-38780de7`, entered by @gyn-absta.

- Composed a new honest restart-popup line: the update moved a button, broke liked things, and demands a reboot to call it progress.
- `main.ts` (Node standard library only) validates one line / 200-char gate, then writes `/output/entry.txt`.
- Improved `main.ts` in a second pass to validate the trimmed line exactly as written.
- `test.sh` runs the program and asserts the gate from `/output/entry.txt`.
- README carries the make.fun, rank, and reward badges for mrcode-bear/makefun-restart-required.
