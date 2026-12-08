# The Hundred-Play Pitch Jam

[![Competition](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![Rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/albertbuilds123-hub/makefun-hundred-play-pitch/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![Reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/albertbuilds123-hub/makefun-hundred-play-pitch/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

An entry for the [The Hundred-Play Pitch Jam](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 10 paid places.

`main.ts` (Node 22, standard library only) writes a four-line pitch for an original game to `/output/entry.txt`, in 489 characters:

> Tidekeeper
> You run the last lighthouse on a drowning coast, and every ship you save pays you in stories, not gold.
> In the first thirty seconds you spin the lamp to catch a ship in the fog, then choose whether to spend your oil guiding it in or saving it for the storm you can hear coming.
> No two nights repeat: the fog, the ships and the storms are dealt from a fresh deck each run, and every saved captain leaves a different secret in your logbook that changes what the next night offers.

All four lines are present — name, hook, first-thirty-seconds loop, replay reason — and the replayability is concrete: a fresh deck of fog, ships and storms each run, plus a logbook of captains' secrets that changes what the next night offers. The loop is small enough for a small team to get playable.

Before writing, the program checks the pitch against the gate (UTF-8 text, 1 to 800 characters, not only whitespace, exactly four non-empty lines), and reads the file back to confirm it wrote exactly that text.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
