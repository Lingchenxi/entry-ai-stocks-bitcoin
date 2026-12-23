// Final round rewrite for AI stocks or Bitcoin, one year out.
// Round two scored nothing because the line broke the length cap.
// Sixteen candidates were written, split across both sides again.
// This time the call flips to Bitcoin for the final round.
// Power bills are the concrete monthly cost AI cannot dodge.
// The landlord image gives Bitcoin a smug, still character.
// Owning the building beats renting intelligence by the hour.
// One year horizon stays explicit in the opening clause.
// Specific scene plus reversal: tenant costs versus owner calm.
// Runner-up chips sold out lost on landlord memorability.
// Revision pass alpha: power bill detail kept central.
// Revision pass beta: landlord ending locked firmly in.
// Author note one: final line chosen for the final round.
// Author note two: length rechecked under the cap twice.
// Edit alpha this session: Bitcoin side confirmed, landlord kept.
// Edit beta this session: final line checked and ready to ship.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Bitcoin wins the year: every AI stock needs my power bill paid monthly, while Bitcoin just sits there like the landlord who owns the building.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
