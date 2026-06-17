# Doing Agile Wrong

A satirical web-comic. **Petrocyne Global** — a fictional multinational oil & gas
company — decides to "go agile," is handed the real, genuinely-good book
*Doing Agile Right* (Rigby, Elk & Berez)… and proceeds to do the exact opposite
on every page. The book is the wise voice everyone ignores. The joke is entirely
on the company.

> **This is satire about clumsy corporate transformation programmes — not about
> agile itself, and not about the real book or its authors**, who are portrayed
> (respectfully) as the advice that goes unread. All characters, invoices and
> "maturity scores" are fictional. The diverse cast is simply realism for a
> multinational; every punchline lands on a role, never on anyone's identity.

## What's here

- `index.html` — landing page (premise + parody dashboard)
- `comic.html` — the 28-panel comic, scroll-driven, with a live "Agile Maturity"
  HUD that climbs to Level ∞ as gas throughput falls to 0%
- `characters.html` — the nine-person cast and the five running gags
- `story/script.json` — the canonical script (cast, acts, panels, gags)
- `build_data.py` — regenerates `js/comic-data.js` from `story/script.json`
- `assets/` — flat-vector cartoon panels and character references
- `css/`, `js/` — vanilla, no build step, no backend

## Run locally

```bash
python3 -m http.server 8099
# open http://localhost:8099
```

## Editing the story

Edit `story/script.json`, then regenerate the embedded data:

```bash
python3 build_data.py
```

Art style is a deliberately flat, illustrated vector-cartoon look so the nine
characters stay recognisable across panels. Image consistency is maximised by
reusing each character's fixed visual descriptor verbatim in every prompt plus a
locked art-style string — perfect consistency isn't achievable with image
generation, so signature accessories (Fatima's sticker-covered hard hat, Joe's
flat cap, Priya's red glasses and slide-clicker, Bea's *ACTUAL WORK* notebook…)
do the heavy lifting.

## Running gags

1. **The Kanban board that ate the plant** — grows until it's visible from orbit.
2. **The Agile Maturity Score** — rises in perfect inverse lockstep with gas output.
3. **The consultant's invoice** — doubles to £64,000,000 and one yacht named *Velocity*.
4. **The unread book** — stays shrink-wrapped, used as furniture, ends up load-bearing.
5. **Joe's retirement countdown** — somehow goes *up* by the end.
