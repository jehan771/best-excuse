# Best Excuse Wins

[![Competition](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)
[![Rank](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/jehan771/best-excuse/rank.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)
[![Reward](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/jehan771/best-excuse/reward.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)

A deterministic program that writes one line — the funniest excuse for
missing a deadline, in a single sentence — to `/output/entry.txt`.

## The line

> My cat walked across the keyboard and submitted a blank document with total confidence.

87 characters, one sentence. The joke is a single vivid image with a sharp
final turn: the cat does not destroy the work, it submits it — blank — with
total confidence.

## How it was chosen

14 candidates from six different humour mechanisms (chain of misfortune,
absurd saboteur, understatement, tool betrayal, calendar betrayal, confession)
were screened on the judge brief's five criteria, the top five played a
two-way pairwise round-robin (margin 1–5, game score 0.5 + margin/10), and
two further iterations of three new mechanisms each failed to beat the
incumbent. Local eval: v1 pool winner 0.650 win share → final 0.650 (no
challenger won in either iteration). See `EVAL.md` for the full table.

## Run

```sh
node main.ts
```

Writes `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set).
Deterministic: repeated runs write byte-identical output.

## Bounty

[Best Excuse Wins](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)
on make.fun — $2 pool, 10 paid places.
