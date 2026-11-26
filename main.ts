// NusaStat entry hand-in (Node 22, standard library only).
//
// The site itself is plain static files in app/ next to this file: an
// index.html that opens in any browser, its styles, its data and its
// scripts, with no build step and no network request. The screenshots in
// screenshots/ are real renders of that site, taken in a browser.
//
// This program is the hand-in step. It copies app/ and screenshots/ into
// the output folder and writes dossier.json there — the summary the judge
// reads (the screenshots, the files a first load fetches and their sizes,
// and the site's source) — using the vendored make.fun library. The
// library file under vendor/ must stay exactly as the kit shipped it: the
// scorer rebuilds the dossier with its own copy and compares byte for byte.
//
// When run outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// Folder this file lives in, and the folder the grader reads.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The site, as it is: every file under app/ goes across unchanged.
mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outputDir, "app"), { recursive: true });

// The screenshots, when they exist. The gate wants 3 or 4 of them.
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
const shotsDir = join(repoRoot, "screenshots");
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });
}

// The dossier, with the same caps the gate enforces: text at most 160 KiB,
// at most 4 screenshots of at most 256 KiB each, app/ at most 993 files
// and directories and 16 MiB in all.
writeFileSync(
  join(outputDir, "dossier.json"),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
