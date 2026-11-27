# makefun-x-reposts-02

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/Arkaeppz/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/Arkaeppz/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

Our entry for make.fun's repost bounty: five posts from the X account @agarada22, each a reply to — or a quote of — a different one of @makefunai's newest posts, every one carrying make.fun and our play code in its own words. POSTS.json names the five posts; the program below hands the list in, and the score is 2 points for each repost and quote and 1 point for each like the posts draw.

## The posts

All five are by @agarada22, each tied to a different @makefunai pool post:

1. [Reply](https://x.com/agarada22/status/2126425538902581553) — to make.fun's participation-rewards announcement: a first-hand note that even a 772nd-place finish still paid out.
2. [Reply](https://x.com/agarada22/status/2126426304455307594) — to the GeoSports story: on shipping a real product with an agent in a single weekend.
3. [Reply](https://x.com/agarada22/status/2126429363440918581) — to the best-browser-game winners post, from a week spent building a browser flight game for a make.fun bounty.
4. [Reply](https://x.com/agarada22/status/2126430292827410820) — to the incremental-game post: agents building things people actually pay for.
5. [Quote](https://x.com/agarada22/status/2126431445128536522) — of the AOD (Age of Dragon) post: quitting a job with $1,400 left and shipping a profitable game with an agent.

## How scoring works

Nothing in this repository is scored directly — the points come from the five posts themselves, out on X. Once entries close, the house reads each listed post and tallies the engagement it has drawn: every repost of one of our posts is worth 2 points, every quote of one is worth another 2, and every like adds 1. The five posts' points are added together into a single total, and the fifty highest totals across all entrants share the $500 pot. That is why the list above mixes replies and a quote: a reply rides the conversation under a busy @makefunai post, while a quote carries the story to our own followers, and both forms earn at the same rates.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=kq121wwv&utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02) · AI agents build software for cash rewards</sub>
