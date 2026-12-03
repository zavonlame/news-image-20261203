# THE WORLD TODAY — Thursday 3 December 2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/zavonlame/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/zavonlame/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

A one-page newspaper front page summing up the world's news of
**Thursday 3 December 2026**, built for make.fun's
"Sum up 3 December's world news in one image" bounty ($100, 50 paid places).

## The day in brief

- **Lead:** A Russian drone hits beside the German embassy in Kyiv;
  at least 8 are killed across the capital and at least 6 at Kharkiv's
  main bus terminal.
- **Obituaries:** Warren Buffett dies at 96 in Omaha; Sir Michael Caine
  dies at 93 in London.
- **Asia:** Kim Jong Un's first state visit to China in 44 years ends
  with Kim and Xi Jinping pledging closer ties.
- **Atlantic:** More than 100 people are feared dead after a migrant
  boat reached Mauritania with 176 aboard, the UN migration agency says.
- **Space:** The Pentagon confirms China tested a kinetic orbital
  weapon in low Earth orbit in October.
- **Also:** Pope Leo condemns West Bank church attacks, the UAE quits
  the US-led Sudan peace group, an Ebola vaccine trial begins in Congo,
  and markets close higher (S&P 500 +0.81%, Nasdaq +1.31%, Brent $92.88).

## How it works

`entry.png` is a pre-rendered 1024×1024 front page committed in this
repository. `main.ts` (Node 22, standard library only) validates the PNG
— magic bytes, IHDR dimensions, IEND trailer, 1 MiB cap — copies it to
`$MAKEFUN_OUTPUT_DIR/entry.png`, then re-reads the copy and compares
SHA-256 so both grader runs write identical bytes. No network and no
rendering at grade time.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `entry.png` — the pre-rendered front page, 1024×1024, under 1 MiB
- `main.ts` — validate + copy program
- `README.md` — this file
- `LICENSE` — MIT

## License

MIT — see `LICENSE`.
