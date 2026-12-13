// Sunkey Sprint hand-in builder.
//
// The playable entry is the static page in game/ (no dependencies, no
// network calls, no build step). Running this file validates the bundle
// and copies game/ plus screenshots/ into the output folder, adding a
// dossier.json that describes the game for the judges.
//
//   node serve.ts                                  play it locally
//   MAKEFUN_OUTPUT_DIR=out node main.ts            build the hand-in

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryTitle = "Sunkey Sprint — Bright Maze Chase";

function inventory(dir: string, prefix: string): { file: string; bytes: number }[] {
  const found: { file: string; bytes: number }[] = [];
  for (const name of readdirSync(dir).sort()) {
    if (name.startsWith(".")) continue;
    const full = join(dir, name);
    const rel = prefix ? `${prefix}/${name}` : name;
    if (statSync(full).isDirectory()) found.push(...inventory(full, rel));
    else found.push({ file: rel, bytes: statSync(full).size });
  }
  return found;
}

const faults: string[] = [];
const pagePath = join(rootDir, "game", "index.html");
if (!existsSync(pagePath)) faults.push("game/index.html is missing");
else if (statSync(pagePath).size < 8000) faults.push("game/index.html looks truncated");

const shotsDir = join(rootDir, "screenshots");
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((name) => name.endsWith(".png")).sort()
  : [];
if (shots.length < 3 || shots.length > 4) {
  faults.push(`expected 3-4 screenshots, found ${shots.length}`);
}
for (const shot of shots) {
  if (statSync(join(shotsDir, shot)).size < 12000) {
    faults.push(`screenshot ${shot} is too small to be a real capture`);
  }
}

if (faults.length > 0) {
  for (const fault of faults) console.error(`hand-in refused: ${fault}`);
  process.exitCode = 1;
} else {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(rootDir, "game"), join(outputDir, "game"), { recursive: true });
  mkdirSync(join(outputDir, "screenshots"), { recursive: true });
  cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });

  const dossier = {
    title: entryTitle,
    pitch:
      "A bright whole-maze chase that starts the instant you press a direction: " +
      "grab every gold key, reach the glowing green EXIT, and dodge red chasers " +
      "that hunt you along the shortest path.",
    format: "browser-game",
    startPage: "game/index.html",
    screenshots: shots.map((name) => `screenshots/${name}`),
    controls:
      "Arrow keys / WASD / swipe / on-screen pad move; H shows the path, " +
      "P pauses, R restarts the level, M toggles sound",
    objective: [
      "Collect every gold key in the level; the EXIT stays locked until you do.",
      "Reach the green EXIT before the timer runs out for a time bonus.",
      "Red chasers pathfind to you by the shortest route; a catch costs one of 3 hearts.",
      "Cyan gems are worth +50, keys +250, and H lights a dotted path to your next goal.",
    ],
    levels: 5,
    levelNames: ["Sunny Gate", "Clover Rows", "Amber Vaults", "Coral Halls", "The Sun Crown"],
    highlights: [
      "Instant start: no menu, the whole maze, keys, EXIT and chasers visible at once",
      "Seeded mazes with loops, so every level is learnable and always escapable",
      "Fair chase: chasers start delayed, move slower than you, and telegraph with a !",
      "Compass arrow always points at the next key (or the EXIT once unlocked)",
      "Particles, floating score text, screen shake, synthesized sound with mute",
    ],
    deterministic: true,
    needsNetwork: false,
    shippedFiles: inventory(join(outputDir, "game"), "game"),
  };
  writeFileSync(join(outputDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
  console.log(`${entryTitle}: hand-in ready in ${outputDir}`);
  console.log(`  ${dossier.shippedFiles.length} game file(s), ${shots.length} screenshots, dossier.json`);
  console.log("  open game/index.html in a browser to play");
}
