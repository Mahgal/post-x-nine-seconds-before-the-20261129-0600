# post-x-nine-seconds-before-the-20261129-0600 — BUILD.md

Competition: post-x-nine-seconds-before-the-20261129-0600, $100, deadline 2026-12-01T06:00Z (12-01 14:00 CST), opened 2026-11-29T06:00Z. Account @mahgal.

## Status: BLOCKED at rules-read step

- Kit download: PASS. Official kit fetched to /tmp/nine-kit.zip (17M, gzip) and extracted under ~/workspace/makefun/post-x-nine-seconds-before-the-20261129-0600-kit/. File inventory confirmed (RULES.txt 431 lines, competition.yaml 523 lines, starter/main.ts 26 lines, starter/AGENT.md 144 lines, starter/README.md 103 lines, starter/POST.json 1 line). Starter main.ts and POST.json were read in a clean step.
- Rules full read: BLOCKED. The step reading RULES.txt returned a tool result that did not pass the security check. Per task stop condition, work stopped at this step without bypassing the gate or fetching the same material from another source.
- Downstream units not started: press-pack end-card asset fetch and referral/play code official verification, video production, X post, GitHub repo, bundle preparation, kit check. No post was made, no repo was created, no submission was sent.
- Previous-session code values were not reused: task requires re-verification through official kit/API, which remains incomplete due to the block above.
- competitions-state.md was not edited.

## Next step for parent

Re-dispatch the rules-read and asset-verification step through a clean path that passes the security check, then continue video, post, repo, and bundle from that verified basis. Do not treat prior unverified assets or codes as confirmed.

## Continuation 2026-11-30 (new build session)

- Creative decided in this session: a 16:9, 23-second text-and-animation
  video. Hook: "Nine seconds before the deadline" over a live countdown
  (00:09 to 00:00) while entries 47-50 land one by one and the leaderboard
  shuffles (a late entry takes the lead, the last one in takes third), then
  "LOCKED." with the stakes stated plainly ($100 on the line, top 50 get
  paid), a bridge line ("The next contest is already open"), and make.fun's
  referral end card. Why it holds a viewer: the countdown is the tension,
  the moving board is the payoff, and every line reads muted, the way most
  X video is watched.
- Official assets verified in this session: press manifest and llms.txt
  fetched from make.fun; the 16:9 end card
  (referral-card/16x9/makefun-card-16x9.mp4) downloaded from the manifest
  URL, sha256 dfe0994b3d9d5570ef9b0907ed172495357bb34203872fcf2a6c6b54d50ada9e
  matching the manifest. Referral code 6d6dq8sh confirmed via
  GET /api/me/referrals (and the kit CLI referrals command); play code
  makefun-squash-swan-ferret confirmed via
  GET /api/competitions/post-x-nine-seconds-before-the-20261129-0600/play-code?n=0.
  Temporary fetch scripts were deleted after use.
- Video rendered in this session with ffmpeg: 1920x1080, 30 fps, H.264 +
  AAC, 23.0 s. The end card is appended as shipped (not redrawn, recoloured
  or cropped); the referral code is typed into its field at the manifest's
  coordinates once the field comes to rest. Frames at 1 s, 8 s, 15 s and
  22 s were extracted and inspected: title, countdown with leaderboard,
  LOCKED stakes card, and the referral card carrying the code all read
  correctly. A first render showed two countdown digits overlapping on the
  exact second boundary; the intervals were made half-open and the video
  re-rendered and re-inspected clean.
- Post: https://x.com/Borjigin_Mahgal/status/2127218694883512337
  (2026-11-30T01:50:33Z, inside the window), native 23-second video,
  text carries the bounty line with @makefunai and the make.fun link plus
  play code makefun-squash-swan-ferret. Verified through FxTwitter's public
  read (author, text, one native video of 23 s). The seat was idle before
  posting and the profile showed no earlier post for this bounty.
- Program: main.ts written in this session (then revised once to validate
  the post address before copying). Two runs exit 0 and write identical
  bytes; output sha256 b1e1e18959881d3354c2e3f048e95af6371597d0ace4a20654c3fb5c98c59a5d,
  equal to POST.json.
- No Solana keypair was generated, held or used by this build; the wallet
  in .makefun/owner.json is the account's linked public address only.
