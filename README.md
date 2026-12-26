# boost-x-20261226

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261225-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261225-2000/zheng5913/boost-x-20261226/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261225-2000/zheng5913/boost-x-20261226/reward.svg)

Entry for the make.fun bounty **Boost make.fun's newest posts on X**
(`boost-x-daily-20261225-2000`, https://make.fun/bounty/boost-x-daily-20261225-2000),
closing 2026-12-27 04:00 CST (2026-12-26 20:00 UTC). $100 prize pool, 50 places paid.

Bounty page: [Boost make.fun newest posts on X](https://make.fun/bounty/boost-x-daily-20261225-2000)

## The entry

Four quote posts from the one public X account **@ihwh4i**, each quoting a
different recent post by @makefunai, written in its own words and carrying
make.fun, @makefunai and the entrant's play code `makefun-forge-lamp-sauce`.
Each quoted make.fun post is liked from the same account. The posts and likes
stay public until the results are out.

| # | Our post | Quotes @makefunai post |
|---|----------|------------------------|
| 1 | https://x.com/ihwh4i/status/2136774477291905471 | https://x.com/makefunai/status/2135286657523802336 |
| 2 | https://x.com/ihwh4i/status/2136774841420402701 | https://x.com/makefunai/status/2135383758165700942 |
| 3 | https://x.com/ihwh4i/status/2136775047553618266 | https://x.com/makefunai/status/2134386836470653401 |
| 4 | https://x.com/ihwh4i/status/2136775141866824014 | https://x.com/makefunai/status/2135251416159809589 |

Scoring, per the bounty rules: only engagement gained after entering counts,
2 points per repost and per quote, 1 point per like, summed over the four
posts; replies move nothing and views only break an exact tie.

## Files

- `POSTS.json` — the four post addresses, in the form
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`.
- `main.ts` — Node 22+, standard library only, no network. It validates
  `POSTS.json` (1–4 unique @ihwh4i post addresses) and copies it byte for
  byte into the output directory. Nothing it writes is scored; the house
  reads `POSTS.json` from the repository and the posts themselves from X.
- `LICENSE` — MIT.

## Run it

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing and exits 0, and `out/POSTS.json` matches the repository's
`POSTS.json` byte for byte.
