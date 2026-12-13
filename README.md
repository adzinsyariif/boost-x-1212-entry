# Boost-X 1212 entry — @adzinsyariif

[![make.fun · boost-x-daily-20261212-2000](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/adzinsyariif/boost-x-1212-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/adzinsyariif/boost-x-1212-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)

Entry for make.fun's Boost-X round `boost-x-daily-20261212-2000`: four quote
posts on X, each answering a different @makefunai pool post, listed in
`POSTS.json`. The score is the posts' engagement at the deadline
(2 points per repost and quote, 1 per like).

`main.ts` copies `POSTS.json` next to itself into the output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`) and exits 0. Nothing it writes is
scored; the house reads the post list from this repository and the counts
from X.

Run it locally:

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

## The four posts

Each post quotes a different @makefunai pool post and carries this round's
play code; the pool posts are liked from the same account. The addresses are
in `POSTS.json`, in the order they were posted on 13 Dec 2026.
