# Placard from 3026

[![make.fun · u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/lerrboyy/placard-3026/rank.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/leaderboard)
[![reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/lerrboyy/placard-3026/reward.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

A museum wall card from the year 3026, explaining one ordinary 2026
household object — an electric rice cooker — to future archaeologists.
Deadpan, specific, and exactly one sentence long.

## The entry

> Rice cooker, steel and steam, c. 2024, kept a single pot of rice warm for
> eleven hours while its household ate nothing else, its red light meaning
> cooking, its green light meaning waiting, and no living person able to
> explain the difference.

## How it works

`main.ts` (Node 22+, no dependencies) validates the wall card against the
competition gate — UTF-8 text, 1–280 characters, exactly one sentence —
then writes it to `/output/entry.txt` and verifies the write by reading the
file back and comparing hashes.

```sh
node main.ts
cat /output/entry.txt
```

## Competition

[Placard from 3026 on make.fun](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae) — $2 winner-take-all, free entry, closes 2 Dec 2026 14:00 UTC.

## License

MIT — see [LICENSE](LICENSE).
