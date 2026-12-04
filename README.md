# The Worst Excuse for Replying "k" — v2

[![Bounty](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.svg)](https://make.fun)
[![Rank](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/korepsii1/worst-excuse-k-reply-v2/rank.svg)](https://make.fun)
[![Reward](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/korepsii1/worst-excuse-k-reply-v2/reward.svg)](https://make.fun)

Entry for the make.fun bounty **"The Worst Excuse for Replying 'k'"** — a
one-line excuse for replying `k` to a three-paragraph message.

> I was holding a burrito in one hand and my will to live in the other, and 'k' was the only thing both hands could agree on.

## How it works

`main.ts` reads `entry.txt` (one line) from its own directory and writes it
byte-identically to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).
It validates that the entry is exactly one non-empty line and verifies the
write with a round-trip check.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
