// The Friday Ledger — a Black Friday deal finder, handed in by this program.
//
// The site itself is the static files under app/ (index.html, style.css and
// the modules that render the board from deals.js). It needs no build step
// and makes no network request: every deal, price and check time ships in
// its own files, and every store link leaves the site for the store.
//
// This program is the hand-in: it copies app/ and screenshots/ from beside
// this file into the output directory and writes dossier.json there, the
// summary the judge reads (the screenshots, the first load's files and
// bytes, and the source), built with the vendored make.fun library. The
// library must stay exactly as the kit shipped it: the scorer rebuilds the
// dossier with its own copy and compares the two byte for byte.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader /output stands in for out, the repository is read-only
// at /bot, and the program runs with no network on Node 22, standard
// library only, so it does nothing here that needs a package or a socket.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly, before writing anything, when the site is not all here:
// a hand-in with a missing app/ or screenshots/ would grade as a broken
// site, and a silent partial copy would hide that until it was too late.
for (const needed of ["app", "screenshots"]) {
  if (!existsSync(join(here, needed))) {
    throw new Error(`missing ${needed}/ beside main.ts; refusing to write ${out}`);
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
