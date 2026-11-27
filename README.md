# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/agungherman/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/agungherman/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

The Friday Ledger — a Black Friday and Cyber Monday deal finder with 30 real deals
from 5 stores, each checked on 27 November 2026 at its store or in a deals source
that names the store. Search and filter by category, store and discount, sort by
biggest discount or biggest saving, and read an honest verdict on every deal —
all-time low, deep cut, strong deal, good deal or modest saving — computed from
the two prices, never from a feeling. Every deal carries its store link, sale
price, usual price, the time its price was checked and the source that showed it.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — the board, with a page for every deal on
`#/deal/<id>`, and linkable filtered views such as `?minoff=50&sort=discount`.
The site is static files under `app/` only: no build step, no network request.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` there with the vendored make.fun library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=5wyg9qx0&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
