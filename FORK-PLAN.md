# Volta fork — plan

Fork of [jcllobet/volta](https://github.com/jcllobet/volta) (MIT), created 2026-12-30.
Local path: `/Users/aswin/gita/volta-fork`. Upstream remote: `upstream`.

## Ground rules

- **License.** Inherited files stay MIT — they cannot be relicensed. Only code written
  for this fork can carry a stricter license (BUSL/PolyForm under decision). Sell the
  *service and content*, not the inherited code.
- **Sync.** Merge `upstream` into `main` regularly; never rebase published history.
  Keep fork work on feature branches (`feat/mobile-lite`, …).
- **Deploy.** The fork must never deploy with upstream's identity: `deploy/wrangler.json`
  currently names the Worker `volta`, R2 bucket `barcelona-by-bike`, and the production
  domain `tourbarcelona.live`. Give the fork its own Worker name, bucket, and domain
  before any `PUBLIC=1` build is published.

## Monetization, in order

1. **Viral funnel (now, free).** Render 30–60 s vertical clips from gameplay with the
   HyperFrames + Bloodshot QA pipeline (the duel-viral workflow) and post to
   TikTok/IG/Shorts driving to the live site. The visitor counter measures which clips
   convert. No paywall on the first ride — the demo is the funnel.
2. **Mobile lite mode (the unlock).** Phones are currently turned away: the 5×5 cell
   window exhausts memory. A lite mode — 3×3 window, lower LOD, streamed cells, touch
   steering — creates an installable surface where ads, IAP, and shares live.
   Branch: `feat/mobile-lite`.
3. **Freemium on new content only.** Charge for what upstream doesn't ship: new cities
   (London first — the Boris Bikes lineage), interiors pack, cosmetics, multiplayer
   seasons. One-time purchase or supporter tier. Never gate Barcelona.
4. **B2B (the real money).** License the data pipeline — 593 cells, façade rules, real
   timetables, 127 landmarks — as "your city, playable" for tourism boards, hotel
   chains, and bike-share operators. White-label the engine, keep the game free.

## Status

- [x] Fork created (`masapasa/volta`), cloned, `upstream` remote wired, `npm run build` green
- [x] `feat/mobile-lite` spike: 3×3 window + touch controls — verified 2026-12-30
  (`?lite` boots on touch, pad drives the same `K`/`analog`/`act` plumbing, plain
  touch still gated; `node tools/test.mjs touch` 5/5, unit tests 86/86, build green).
  Spike, not a promise: keyboard-hint cards and phone memory headroom unaddressed.
- [ ] First three viral clips rendered and posted
  - [x] `viral/volta-01` rendered 2027-01-01 (final quality: `--hd --size 1080x1920`,
    60 fps, motion blur; 14.4 s, rambla → sagrada → pigeon → sea;
    `renders/volta-01_2027-01-01_10-42-40.mp4`, 34.2 MB, 864 frames;
    `hyperframes check` 0 errors, 8/8 WCAG AA; MusicGen caper bed at
    -15.3 LUFS, true peak -1.4 dB; QA frames from the encode clean).
- [ ] Fork deploy identity (own Worker, bucket, domain)
- [ ] License decision for fork-only code
