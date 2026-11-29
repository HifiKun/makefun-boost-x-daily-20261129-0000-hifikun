# Agent notes — boost-x-daily-20261129-0000

Bounty: "Boost make.fun's newest posts on X" ($100, top 50, deadline
2026-11-29 06:00 UTC / 14:00 WITA). Entry: up to 4 quote/reply posts on X.

## What this repo is

- `POSTS.json` — the entry: the 4 quote posts from @HifiKun, as
  `{"posts": ["https://x.com/HifiKun/status/<id>", ...]}`.
- `main.ts` — Node 22 program; copies `POSTS.json` to `/output/POSTS.json`.
  That is all it does. Test locally:
  `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
- `README.md` — the entry documented: each quote, the @makefunai post it
  answers, the play code, and the scoring.
- `LICENSE` — MIT.
- `.makefun/owner.json` — claim file naming the payout wallet linked to the
  make.fun account (used if the GitHub owner is not the linked login).

## The posts (all from @HifiKun, public, posted 29 Nov 2026)

1. https://x.com/HifiKun/status/2126841516480192863
   quotes https://x.com/makefunai/status/2126802318142456025 (Snag, $30K/mo)
2. https://x.com/HifiKun/status/2126841836849496102
   quotes https://x.com/makefunai/status/2126802662632968376
   (Black Friday deal finder, $250 USDC)
3. https://x.com/HifiKun/status/2126842225070080500
   quotes https://x.com/makefunai/status/2126777270366880026
   (Frontrun, $10K+ MRR)
4. https://x.com/HifiKun/status/2126842483871219820
   quotes https://x.com/makefunai/status/2126777517247787342
   (Token launch radar, $1,325 USDC)

Every post carries `@makefunai` and the play code
`makefun-rapids-beaver-nozzle` in its own words. Verified readable via
FxTwitter's public read before this repo was built.

## Rules that matter for this entry

- One post of mine per @makefunai post; at most 4 in `POSTS.json`.
- All posts from one public X account, never @makefunai; keep them public
  until the results are out.
- Score = 2 × reposts + 2 × quotes + 1 × like, summed over the posts;
  views break ties.
- The repo must be created at or after the competition opens and carry an
  OSI-approved license; do not make it private or rewrite history before
  verification is complete.
