import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The First $1,000 Playbook v2 — AI quote-chaser for local tradespeople.
// Deterministic: no network, no clock, no randomness. Writes one text
// (1–900 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.

const lines = [
  "Sell an AI quote-chaser to local plumbers, electricians, HVAC firms who lose jobs replying hours late. It watches inbox and missed calls, answers each request in 5 minutes with a priced quote and booking link, then books it. Price: $50 per booked job, no setup fee, 7-day free trial.",
  "",
  "Day 1: list 250 local trades with owner emails off Google Maps — $0 to start. Day 2: send 250 short trial emails; expect ~25 replies, 10 trials. Days 3–7: each trial gets ~2 quote requests a day; the agent answers in under 5 minutes and books ~1 in 5. Math: 10 trials x 2 requests x 5 days x 20% = 20 booked jobs x $50 = $1,000. Day 7: invoice by card link — money lands the same day.",
  "",
  "Even if 3 trials quit early and one day is slow, 7 active trials still book ~14 jobs ($700); 2 trials converting to a $150/mo retainer closes the gap past $1,000. Start today: pick plumbers, list 50 firms, send 20 trial emails.",
];

const entry = lines.join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
