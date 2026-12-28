# Boost-X entry — boost-x-daily-20261227-2000

[![make.fun · boost-x-daily-20261227-2000](https://make.fun/badge/boost-x-daily-20261227-2000.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261227-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261227-2000/sura19/boost-x-1227-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261227-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261227-2000/sura19/boost-x-1227-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261227-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261227-2000)

Entry for the make.fun bounty "Boost make.fun's newest posts on X"
(boost-x-daily-20261227-2000, deadline 29 December 2026, 03:00 WIB).

The entry itself is up to four posts on X from one public account, each a
quote of a different one of make.fun's newest posts (@makefunai), each in its
own words carrying make.fun and/or a tag of @makefunai plus the entrant's
play code, with a like on each make.fun post answered. `POSTS.json` at the
repository root names the four real post addresses from @Surabos19, each
quoting a different @makefunai pool post that the same account liked.

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json`
byte for byte into the output directory and exits 0 — the same output on
every run. Nothing the program writes is scored; the house reads
`POSTS.json` from this repository and the posts' counts from X.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Licensed under the MIT License; see `LICENSE`.
