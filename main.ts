// Bitcoin Closing Price on 7 December — one-line price call.
//
// One exact Binance BTC/USDT daily close for 7 December 2026, plus one
// sentence of concrete reasoning naming the levels behind the number.
// The program validates the call, prints it, and writes it to the output
// file the judge reads (/output/entry.txt, or $MAKEFUN_OUTPUT_DIR).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface PriceCall {
  day: string;
  priceUsd: number;
  reasoning: string;
}

const CALL: PriceCall = {
  day: "7 December",
  priceUsd: 41200,
  reasoning:
    "After flushing to $40,843 on 5 December, BTC grinds back toward the " +
    "breakdown shelf near $41,000 as sellers reload into every bounce and " +
    "the $45,500 prior close caps any rally.",
};

function formatCall(call: PriceCall): string {
  const price = call.priceUsd.toLocaleString("en-US");
  return `Bitcoin closes ${call.day} at $${price}. ${call.reasoning}`;
}

function validateCall(call: PriceCall): void {
  if (!Number.isInteger(call.priceUsd) || call.priceUsd <= 0) {
    throw new Error("price must be a positive whole number of dollars");
  }
  const sentences = call.reasoning.split(".").filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error("reasoning must be exactly one sentence");
  }
  if (!call.reasoning.includes("$40,843") || !call.reasoning.includes("$45,500")) {
    throw new Error("reasoning must name the concrete levels behind the number");
  }
}

function main(): void {
  validateCall(CALL);
  const entry = formatCall(CALL);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), entry + "\n", "utf8");
  } catch {
    // Printing below is the entry; the file is a convenience copy.
  }
  console.log(entry);
}

main();
