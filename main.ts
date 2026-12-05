// Bitcoin Closing Price on 7 December — make.fun entry program.
//
// The program writes exactly one price call and one sentence of reasoning
// to /output/entry.txt, as the competition requires.
//
// The call is anchored to the live market observed at build time
// (5 December 2026, ~20:30 WIB):
//   - BTC spot ~$43,400 (Binance BTC/USDT ~$43,409, Coinbase $43,248)
//   - 4 December daily close: $45,500; 3 December close: $52,853
//   - 5 December intraday range: low $41,034, high $48,819 (Blockdeck)
//   - RSI(14) 9.2 — deeply oversold; 24h volume ~$115 billion
//
// Reasoning: after a -10% day and a -24% five-session slide, an oversold
// dead-cat bounce stalls at the 50% retracement of the 5 December range,
// where sellers reload. The price is the midpoint of that range, derived
// from the mechanism itself — not a round guess and not a dramatic call.

import { mkdirSync, writeFileSync } from "node:fs";

// Live market anchors (5 December 2026, build time).
const DEC5_LOW = 41034; // 5 December intraday low, USD
const DEC5_HIGH = 48819; // 5 December intraday high, USD
const RSI_14 = 9.2; // deeply oversold

// The 50% retracement of a range is its midpoint: the level where a
// dead-cat bounce stalls and sellers reload. Derive it two ways and
// require them to agree, so a slip in either formula cannot silently
// move the call: (low + high) / 2 must equal low + (high - low) / 2.
function retrace50(low: number, high: number): number {
  const byMidpoint = Math.round((low + high) / 2);
  const byHalfRange = Math.round(low + (high - low) / 2);
  if (byMidpoint !== byHalfRange) {
    throw new Error(
      `retracement derivations disagree: ${byMidpoint} vs ${byHalfRange}`,
    );
  }
  return byMidpoint;
}

// The call: the 50% retracement (midpoint) of the 5 December range.
const price = retrace50(DEC5_LOW, DEC5_HIGH); // 44927
const priceText = price.toLocaleString("en-US"); // "44,927"

const text =
  `Bitcoin closes at $${priceText} on 7 December as RSI ${RSI_14} forces ` +
  `a dead-cat bounce that stalls at the 50% retracement of the December 5 ` +
  `range, where sellers reload.`;

// The gate requires 1 to 240 characters of UTF-8 text.
if (text.length < 1 || text.length > 240) {
  throw new Error(`entry text is ${text.length} characters, outside 1-240`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote /output/entry.txt (${text.length} chars): ${text}`);
