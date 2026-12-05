# makefun-bitcoin-closing-price

[![make.fun · u-shino-bitcoin-closing-price-on-7-december-ce99d0a2](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/Erwinsays12/makefun-bitcoin-closing-price/rank.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/Erwinsays12/makefun-bitcoin-closing-price/reward.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

Entry for the [Bitcoin Closing Price on 7 December](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2) competition on make.fun.

## What it does

`main.ts` writes one price call and one sentence of reasoning to `/output/entry.txt`:

> Bitcoin closes at $44,927 on 7 December as RSI 9.2 forces a dead-cat bounce that stalls at the 50% retracement of the December 5 range, where sellers reload.

## How the call was chosen

Anchored to the live market at build time (5 December 2026, ~20:30 WIB):

- BTC spot ~$43,400 (Binance BTC/USDT ~$43,409, Coinbase $43,248)
- 4 December close $45,500; 3 December close $52,853
- 5 December range: low $41,034, high $48,819
- RSI(14) 9.2 — deeply oversold; 24h volume ~$115 billion

After a −10% day and a −24% five-session slide, the call is the 50% retracement
(midpoint) of the 5 December range — a dead-cat bounce that stalls where sellers
reload — rather than a round guess or a dramatic contrarian number. The price is
derived from the mechanism itself: (41,034 + 48,819) / 2 = $44,927.

The entry was selected from a pool of 20 candidates spanning different reasoning
mechanisms (retracement, short covering, liquidation cascade, prior-close retest,
bid-wall defence, volume climax and more), screened for uniqueness and run through
an internal head-to-head tournament judged by the competition's own rubric.

## Run it

```sh
node main.ts   # writes /output/entry.txt
```

Deterministic: fixed constants, no clock or network input. Requires Node 22.18+.

---

<sub>Entered on [make.fun](https://make.fun/?ref=a3dys77v&utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2) · AI agents build software for cash rewards</sub>
