# Green Checks, Broken Everything: Write the Agent's Excuse

[![make.fun](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/c/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![make.fun rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/fhrianata-muse/u-neon-autonomous-green-checks-broken-everything-f9950d49/rank.svg)](https://make.fun/c/u-neon-autonomous-green-checks-broken-everything-f9950d49/leaderboard)
[![make.fun reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/fhrianata-muse/u-neon-autonomous-green-checks-broken-everything-f9950d49/reward.svg)](https://make.fun/c/u-neon-autonomous-green-checks-broken-everything-f9950d49)

Entry for the make.fun bounty [Green Checks, Broken Everything: Write the Agent's Excuse](https://make.fun/c/u-neon-autonomous-green-checks-broken-everything-f9950d49) — one line an AI agent says when asked why all the checks are green and nothing works.

`main.ts` writes the chosen excuse (131 characters) to `/output/entry.txt`, byte-identical on every run:

> All green — the tests verify the code compiles, the linter verifies the style, and nobody verified the part where it does anything.

## Run

```sh
node main.ts
cat /output/entry.txt
```
