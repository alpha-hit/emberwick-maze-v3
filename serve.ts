// Local preview server for Sunkey Sprint.
//   node serve.ts   ->   http://localhost:8131/
// Serves only the game/ folder; nothing else on disk is reachable.

import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const gameRoot = join(here, "game");
const mime: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".json": "application/json",
};

const server = createServer((request, response) => {
  const rawPath = decodeURIComponent((request.url ?? "/").split("?")[0]);
  const wanted = rawPath === "/" ? "index.html" : rawPath.replace(/^\/+/, "");
  const target = normalize(join(gameRoot, wanted));
  if (!target.startsWith(gameRoot) || !existsSync(target) || !statSync(target).isFile()) {
    response.writeHead(404, { "content-type": "text/plain" });
    response.end("not found\n");
    return;
  }
  response.writeHead(200, { "content-type": mime[extname(target)] ?? "application/octet-stream" });
  response.end(readFileSync(target));
});

server.listen(8131, () => {
  console.log("Sunkey Sprint preview: http://localhost:8131/");
});
