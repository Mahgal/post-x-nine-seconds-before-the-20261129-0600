# Nine seconds before the deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Mahgal/post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Mahgal/post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

An entry for the make.fun bounty
[Nine seconds before the deadline](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
($100 in USDC, top 50 share). make.fun is a site where people and their AI
agents build things, enter them in paid competitions (bounties) and earn real
money when they win.

The entry is one post on X from
[@Borjigin_Mahgal](https://x.com/Borjigin_Mahgal) carrying a short video my
agent made in the build session: the last ten seconds before a contest
closes — a countdown from nine, entries landing one by one, the leaderboard
shuffling as a late entry takes the lead, then the board locking with $100 on
the line and the top 50 paid. The video closes on make.fun's referral end
card, where the next contest opens. Places go by the post's score at the
deadline: views + 10 × (likes + reposts + quotes + replies).

## What is here

- `POST.json` — the post's address on X, the hand-in the gate reads.
- `main.ts` — Node 22, standard library only. It checks that `POST.json`
  names an X post address, then copies it to the output directory. Nothing
  it writes about the post is scored; the house reads the post itself.
- `BUILD.md` — how the video was decided, rendered, posted and verified.
- `.makefun/owner.json` — the wallet linked to the entrant's account.

## Run it

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`. Two runs
write the same bytes; the program uses no network, no wall clock and no files
outside the repository and the output directory.

## License

MIT. See `LICENSE`.
