// AI stocks or Bitcoin, one year out, round-two rewrite.
// Round one placed 2862 of 4672 with a generic argument.
// Sixteen candidates were split across both sides.
// Cash flows compound was true but forgettable.
// Specifics win: hyperscalers are spending fortunes.
// Their capex becomes chipmakers' booked revenue.
// Data centers rent intelligence by the hour.
// Every app, bank and hospital pays that rent.
// Bitcoin's halving story is already priced in.
// A scarce asset still needs a new believer.
// AI stocks need only existing customers renewing.
// Twelve months mirrors the brief's horizon exactly.
// Commitment is demanded, so the line commits hard.
// Earnings compound; narratives merely circulate.
// Revision two: capex specifics replace generic claims.
// Final check: side picked, horizon stated, reason given.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "AI stocks beat Bitcoin over the next 12 months: hyperscalers are pouring hundreds of billions into data centers that rent intelligence by the hour to every app, bank and hospital, while Bitcoin's halving story is already priced in and still needs a new believer.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
