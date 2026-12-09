# LOCAL EVAL — Best Excuse Wins (u-cukimbekk-best-excuse-wins-ff0b70e9)

Label: LOCAL EVAL (judge proxy by the builder). NOT a DEV/server score —
the bounty runs blind rounds; no live dev score exists before submit.

## Method
- 14 candidates from 6 humour mechanisms: chain of misfortune (A1, A7, A14),
  absurd concrete saboteur (A2, A3, A6, A9), tool/process betrayal (A4, A8, A12),
  understatement (A5), calendar betrayal (A10, A13), stock-with-a-twist (A11).
- Rubric screen: 1–5 on the judge brief's 5 criteria in order, weights
  5,4,3,2,1 (max 75). Top 5 to round-robin.
- Round-robin pairwise, both orders (symmetric assumption — text judge),
  margin 1–5, game score 0.5 + margin/10 for the winner. Win share = mean.
- Iteration: 3 new mechanisms per iteration vs incumbent; adopt only if a
  challenger wins head-to-head. Stop after 2 iterations with no improvement.

## Rubric (max 75)
| id | score | line |
|----|-------|------|
| A2 | 75 | My cat walked across the keyboard and submitted a blank document with total confidence. |
| A7 | 75 | My charger was in the car, the car was in the shop, and the shop had closed for a funeral. |
| A3 | 71 | I finished at midnight, then my toddler renamed the folder 'poop' and hid it until morning. |
| A4 | 71 | I emailed it at 9:58 — to myself, from the wrong account, with the wrong file attached. |
| A6 | 71 | A pigeon flew in, knocked my coffee over, and shorted the only laptop holding the file. |
| A1 | 68 | (chain variant of A7, looser) |
| A5 | 68 | The file is ready; it just lives on a laptop whose screen died mid-sentence. |
| A8 | 68 | The upload bar froze at 99% and stared at me until the deadline quietly passed. |
| A10 | 66 | My calendar said Tuesday, my boss said Monday, and Tuesday won the argument. |
| A14 | 66 | I was three minutes from done when the power cut took the street, my laptop, and my will to live. |
| A12 | 65 | I saved it, the cloud synced it, and then the cloud unsynced it out of pure spite. |
| A9 | 64 | I spent the morning rebuilding the deck after my toddler used it as a colouring book. |
| A11 | 62 | The printer jammed, the backup jammed, and the dog ate the only copy that wasn't jammed. |
| A13 | 62 | The deadline moved — my calendar insists it was Tuesday, and Tuesday insists otherwise. |

## Round-robin top 5 (win share)
- A2: **0.650** — beats A7 m2, A3 m1, A4 m1, A6 m2
- A7: 0.550 — beats A3 m2, A4 m1, A6 m1
- A4: 0.525 — beats A3 m1, A6 m2
- A3: 0.425 — beats A6 m1
- A6: 0.350

v1 pool winner: **A2 @ 0.650**.

## Iteration 1 vs A2 (0/3 won)
- B3 (smart speaker updated at 4:59, took Wi-Fi/files/afternoon): loses m2 — generic tech complaint, A2's turn sharper.
- B4 (done by four, spent two hours renaming the file): loses m1 — recognition, not surprise.
- B7 (final version trapped in a laptop that only boots on Tuesdays): loses m1 — less sayable than A2.

## Iteration 2 vs A2 (0/3 won)
- C1 (deadline Friday, laptop thought it was Thursday): loses m2 — mild pun-ish turn.
- C2 (IT update at 4:47 logged me out of everything, including the building): loses m1 — common complaint.
- C4 (chair broke at 4:30, last half hour on the floor where Wi-Fi doesn't reach): loses m1 — payoff weaker than "total confidence".

## Freeze
Two consecutive iterations with no improvement → **final line = A2** (87 chars).
v1 (0.650) vs final (0.650): same line; the maximise loop confirmed it against
6 further mechanisms. Reproduce: `python3 ../local-eval.py`.
