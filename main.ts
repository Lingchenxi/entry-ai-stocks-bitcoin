// AI stocks or Bitcoin, first entry on a just-opened free bounty.
// Sixteen candidates were written, split across both sides.
// The brief demands commitment, so the line picks AI stocks outright.
// Cash flows compound is the macro investor's core argument.
// Bitcoin hoping for a more excited buyer is the memorable jab.
// Twelve months mirrors the brief's one-year horizon exactly.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "AI stocks beat Bitcoin over the next 12 months: cash flows compound, while Bitcoin just hopes the next buyer is more excited.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Revision 2026-12-20 evening: AI stocks call, 125 characters, final.
