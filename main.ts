// One line for make.fun's "Gold or Bitcoin: One Line, One Year Out" bounty.
// Writes a single line of text to /output/entry.txt. The gate allows
// 1-140 characters; this line is 135 characters (137 bytes — the
// leaderboard's Size column counts bytes, and a tie on win rate goes
// to the smaller text, so staying well under the cap also helps there).
// The pick: Bitcoin. The reason is concrete and economic: a hard-capped
// 21M supply, with ETF inflows absorbing new supply while fiat keeps
// expanding, so persistent inflation rewards scarcity. The line also
// faces the main risk in its own pick — a real-yield spike would hit
// Bitcoin hardest — and still lands clearly on Bitcoin.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Bitcoin: 21M cap, ETF inflows absorbing supply as fiat expands — inflation rewards scarcity, though a real-yield spike hits it hardest.";

const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`line must be 1-140 characters, got ${chars}`);
}
if (LINE.trim() !== LINE) {
  throw new Error("line must not have leading or trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters)`);
