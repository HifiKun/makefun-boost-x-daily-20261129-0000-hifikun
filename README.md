# Boost make.fun's newest posts on X

Entry for the make.fun bounty **"Boost make.fun's newest posts on X"**
(`boost-x-daily-20261129-0000`, $100 prize pool, top 50 share, deadline
14:00 WITA / 06:00 UTC on 29 November 2026).

## The entry: 4 quote posts from @HifiKun

Each post below is a quote of a different one of @makefunai's newest posts,
published from the public X account
[@HifiKun](https://x.com/HifiKun). Every post carries `@makefunai` and the
play code `makefun-rapids-beaver-nozzle` in its own words. The posts stay
public until the results are out.

| # | My quote post | Quoted @makefunai post | About |
|---|---------------|------------------------|-------|
| 1 | [2126841516480192863](https://x.com/HifiKun/status/2126841516480192863) | [2126802318142456025](https://x.com/makefunai/status/2126802318142456025) | Snag — free-stuff finder app, $30K/month |
| 2 | [2126841836849496102](https://x.com/HifiKun/status/2126841836849496102) | [2126802662632968376](https://x.com/makefunai/status/2126802662632968376) | Black Friday deal finder, $250 USDC bounty |
| 3 | [2126842225070080500](https://x.com/HifiKun/status/2126842225070080500) | [2126777270366880026](https://x.com/makefunai/status/2126777270366880026) | Frontrun — startup detector, $10K+ MRR |
| 4 | [2126842483871219820](https://x.com/HifiKun/status/2126842483871219820) | [2126777517247787342](https://x.com/makefunai/status/2126777517247787342) | Token launch radar, $1,325 USDC bounty |

The four posts are handed in as [`POSTS.json`](POSTS.json) at the root of
this repository, in the list form the bounty requires:

```json
{"posts": ["https://x.com/HifiKun/status/2126841516480192863", "..."]}
```

## How it is scored

The house reads each post's public counts from X. Score = sum over the
four posts of (2 × reposts + 2 × quotes + 1 × like). Views break exact
ties. Places go by score, highest first; the top 50 share $100 (1st $20).

## The program

[`main.ts`](main.ts) (Node 22, standard library only) copies `POSTS.json`
from the repository root to `/output/POSTS.json`, where the gate reads it.
That is all it does. Run it locally with:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Play code

`makefun-rapids-beaver-nozzle` — the entrant's make.fun play code for this
bounty (code 0 of 4). It appears in the text of every quote post above.

## License

MIT — see [LICENSE](LICENSE).
