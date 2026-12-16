# spot-difference-lantern-20261216

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/freysiatiara/spot-difference-lantern-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/freysiatiara/spot-difference-lantern-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Lantern Lane — Spot the Difference.** Three hand-drawn procedural scenes
(a lantern-lit night market, a harbor at dawn, and a garden tea party), each
shown as two near-identical pictures side by side with 7 differences to find.
Click a difference in either picture and a gold ring with a check badge marks
it in both; the red counter always shows how many are left. Wrong clicks cost
points and shake the picture, hints pulse a dashed ring around a hiding
difference, and finishing a level awards a time bonus and stars. Original art,
names and synthesized WebAudio chimes — no image, sound or font files, and no
network requests.

Controls: mouse click to spot · `H` hint · `R` restart · `N` next level ·
`1`–`3` jump to a level.

## Run it

```sh
python3 -m http.server -d game 8080   # then open http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand-in build (Node 22)
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
