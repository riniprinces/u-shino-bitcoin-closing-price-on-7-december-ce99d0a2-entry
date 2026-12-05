// Bitcoin Closing Price on 7 December — make.fun entry (v2).
//
// This program emits exactly one text: one exact Bitcoin price in USD
// for the Binance BTC/USDT daily close on 7 December 2026, plus one
// sentence of concrete reasoning naming the levels behind that number.
// It writes the text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR) and
// prints it. The call is fixed at authoring time from the tape up to
// 6 December 2026, so the output is fully deterministic — the same
// bytes on every run. Only the Node standard library is used.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ---- The call ---------------------------------------------------------
//
// $44,217 for the 7 December daily close.
//
// The tape: 3 December flushed to a $50,854 low and closed $52,857;
// 4 December crashed to $41,500 and closed $45,499; 5 December probed
// $40,842 and closed $43,165. The bounce off that capitulation low
// runs into the $45,500 shelf — the 4 December close — and stalls just
// under it as thin weekend buying fades into Monday's open.
const CALL = {
  closeDate: "7 December 2026",
  priceUsd: 44217,
  levelLow: "$40,842",
  levelShelf: "$45,500",
  reason:
    "Bitcoin's bounce off the $40,842 capitulation low stalls just " +
    "under the $45,500 shelf of the 4 December close as thin weekend " +
    "buying fades into Monday.",
};

// ---- Entry text -------------------------------------------------------

function renderEntry(call: typeof CALL): string {
  const price = call.priceUsd.toLocaleString("en-US");
  return `$${price} — ${call.reason}`;
}

function assertValid(entry: string, call: typeof CALL): void {
  if (entry.length < 1 || entry.length > 240) {
    throw new Error(`entry must be 1-240 chars, got ${entry.length}`);
  }
  const priceMatches = entry.match(/\$\d[\d,]*/g) ?? [];
  if (priceMatches.length !== 3) {
    // One called price plus the two levels named in the reasoning.
    throw new Error(`expected 3 dollar figures, found ${priceMatches.length}`);
  }
  if (!entry.includes(call.levelLow) || !entry.includes(call.levelShelf)) {
    throw new Error("reasoning must name the low and the shelf levels");
  }
  const sentences = entry.split(/[.!?]/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`reasoning must be exactly one sentence, found ${sentences.length}`);
  }
  if (!Number.isInteger(call.priceUsd) || call.priceUsd <= 0) {
    throw new Error("price must be a positive whole number of dollars");
  }
}

// ---- Run --------------------------------------------------------------

function main(): void {
  const entry = renderEntry(CALL);
  assertValid(entry, CALL);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
  console.log(entry);
  console.log(`close: ${CALL.closeDate} · ${entry.length} chars`);
}

main();
