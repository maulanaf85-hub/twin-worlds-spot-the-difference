# Twin Worlds — Spot the Difference

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/maulanaf85-hub/twin-worlds-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/maulanaf85-hub/twin-worlds-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

**10 hand-drawn procedural scenes × 9 differences = 90 finds**, with twin
magnifiers, twin keyboard crosshairs, pulsing hints, streak scoring, a
countdown timer and a fully procedural WebAudio music-box soundtrack.
No images, no audio files, no network: every pixel and every note is drawn
and synthesised by the game's own code.

![Twin Worlds cover](screenshots/1-cover-night-market-hunt.jpg)

## The 10 scenes

| # | Scene | Tier | Time |
|---|-------|------|------|
| 1 | Lantern Reef | Warm-up | 2:30 |
| 2 | Clockwork Orchard | Warm-up | 2:25 |
| 3 | Night Market Alley | Warm-up | 2:20 |
| 4 | Alpine Cable Car | Tricky | 2:15 |
| 5 | Desert Oasis Caravan | Tricky | 2:10 |
| 6 | Rainy Bookshop Street | Tricky | 2:05 |
| 7 | Greenhouse Observatory | Expert | 2:00 |
| 8 | Harbor at Dawn | Expert | 1:55 |
| 9 | Mushroom Hollow | Expert | 1:50 |
| 10 | Aurora Ice Village | Expert | 1:45 |

Each scene hides exactly 9 differences — colour swaps, vanished objects,
changed signs and prices, missing rungs, bees, bells, passengers and
penguins. Clear all 10 to become Twin Worlds Champion.

## How to play

- **Mouse:** click a difference on *either* picture. Found differences get a
  numbered gold ring on both panels; the big counter shows how many remain.
- **Keyboard:** steer the twin crosshairs with `←→↑↓` or `WASD`
  (`Shift` = fast) and guess with `Enter`/`Space`.
- **Magnifier (`M`):** twin 2.1× lenses follow your pointer over both
  panels at the same relative spot, markers included.
- **Hint (`H`):** 3 per scene; pulsing rings circle one unfound difference
  on both panels (−150 pts).
- **Streaks:** consecutive finds climb a ×1–×5 multiplier and a pentatonic
  chime ladder. A wrong guess costs 3 seconds and resets the streak.
- **Scoring:** 100 × streak multiplier + time bonus per find, plus
  end-of-scene time and unused-hint bonuses, and a 1–3 star rating.
- **Scene strip:** click any of the 10 chips (or press `1`–`0`) to jump
  between scenes; `N` next, `R` restart, `P` pause.

## Run it

Static files only — open `game/index.html` in desktop Chrome, or:

```sh
node serve.ts        # then visit http://localhost:8080
```

## Hand-in (make.fun)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with the
kit's vendored `vendor/makefun-game.ts`, unchanged.

## Source layout

- `game/index.html` + `game/style.css` — page shell and control bar
- `game/src/main.js` — engine: state, input, HUD, markers, magnifier, timer
- `game/src/art-kit.js` — shared procedural drawing primitives
- `game/src/scenes-a.js` — scenes 1–5 (Warm-up / Tricky)
- `game/src/scenes-b.js` — scenes 6–10 (Tricky / Expert)
- `game/src/audio.js` — procedural WebAudio chimes, fanfares, music box
- `game/src/particles.js` — confetti bursts, sparkles, score popups
- `screenshots/` — 4 real renders of the game mid-hunt (first is the cover)

Built for the make.fun competition
[best-spot-the-difference-game-20261216-0400](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
MIT licensed — see [LICENSE](LICENSE).
