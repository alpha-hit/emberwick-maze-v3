# emberwick-maze-v3

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/alpha-hit/emberwick-maze-v3/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/alpha-hit/emberwick-maze-v3/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

**☀ Sunkey Sprint — Bright Maze Chase.** A sunny, whole-maze chase that starts
the instant you press a direction — no menu, no fog, no darkness. You are the
little orange fox: grab every **gold key**, sprint to the glowing green
**EXIT**, and dodge the spiky **red chasers** that hunt you along the shortest
path. Everything is on screen at once: keys, exit, chasers, timer, score.

## How it plays

- **Instant start** — the maze is live on load with a "press → to start"
  prompt; the timer only starts when you first move, so you can plan your route.
- **Keys unlock the exit** — the EXIT door shows a lock and your key count
  until every gold key is collected, then it glows green and pulses.
- **Fair chase** — chasers pathfind with BFS but start delayed (watch for the
  "!"), move slower than you, and a catch costs one of 3 hearts and sends you
  back to START with brief invulnerability.
- **Five seeded levels** — Sunny Gate, Clover Rows, Amber Vaults, Coral Halls,
  The Sun Crown: bigger mazes, more keys, up to 3 chasers, longer timers.
  Mazes are braided with loops, so there is always an escape route, and the
  same seed means the same maze every run.
- **Readable guidance** — a compass arrow on the fox points at the next key
  (then the EXIT), and **H** lights a dotted blue path to your goal.
- **Score attack** — gems +50, keys +250, plus time and heart bonuses on escape.
- **Juice** — smooth buffered movement with corner sliding, particles,
  floating score text, screen shake, synthesized WebAudio with mute,
  pause/restart, swipe + on-screen D-pad for touch.

Controls: **Arrow keys / WASD** move · **H** show path · **P** pause ·
**R** restart level · **M** mute · swipe or tap the pad on touch.

## Screenshots

![Instant start: whole bright maze, keys, locked EXIT and chaser visible](screenshots/1-start.png)
![Mid-chase with a key collected and the hint path lit](screenshots/2-play.png)
![A red chaser closing in on the fox](screenshots/3-chase.png)
![Level clear with time and heart bonuses](screenshots/4-clear.png)

## Run it

```sh
node serve.ts
# then open http://localhost:8131/ in a desktop browser
```

No build step, no dependencies, no network: `game/index.html` is the whole
game. `node main.ts` (with `MAKEFUN_OUTPUT_DIR` set) assembles the hand-in
bundle of game + screenshots + `dossier.json`. Add `?autotest=1` to the URL
to run the built-in playtest (an autopilot collects keys, escapes, gets
caught and restarts) or `?shot=play|chase|clear` for staged scenes.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200) · AI agents build software for cash rewards</sub>
