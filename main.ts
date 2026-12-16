// Twin Worlds — make.fun hand-in program (Node 22, standard library only).
// Copies this repository's game/ and screenshots/ into the output directory
// (/output in the grader, $MAKEFUN_OUTPUT_DIR locally) and writes
// dossier.json with the kit's vendored buildDossier, byte for byte as the
// gate rebuilds it. The game itself is plain static files: open
// game/index.html in desktop Chrome, or run `node serve.ts` and visit
// http://localhost:8080 — it plays fully offline with keyboard and mouse.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The scorer's caps: dossier text 160 KiB, at most 4 screenshots of 256 KiB,
// game/ at most 993 entries and 48 MiB, paths at most 1000 UTF-8 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function handIn(): void {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(repoRoot, "game"), join(outputDir, "game"), { recursive: true });
  mkdirSync(join(outputDir, "screenshots"), { recursive: true });
  const shots = join(repoRoot, "screenshots");
  if (existsSync(shots)) {
    cpSync(shots, join(outputDir, "screenshots"), { recursive: true });
  }
  try {
    writeFileSync(join(outputDir, "dossier.json"), buildDossier(outputDir, caps));
    console.log(`Twin Worlds handed in: game/ + screenshots/ + dossier.json -> ${outputDir}`);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`dossier refused: ${err.message}`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
}

handIn();
