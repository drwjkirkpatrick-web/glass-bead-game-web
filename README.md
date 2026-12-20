# The Glass Bead Game · Castalia

A playable browser edition of Hermann Hesse's Glass Bead Game, built in the spirit of *Das Glasperlenspiel* (1943).

> “The Glass Bead Game is thus a mode of playing with the total contents and values of our culture.”
> — Hermann Hesse

**Live:** https://glass-bead-game-web.vercel.app

No build step, no backend, no API keys. One static site — HTML, CSS, and vanilla JavaScript.

![The Glass Bead Game — a move in progress](docs/screenshot.png)

---

## What this is

It is a synthesis engine disguised as a board game.

You begin with an **opening motif** — one concept from one discipline. Every move is a **transformation**: choose a destination discipline, name the structural property that carries across, and the engine finds the formal correspondence (an isomorphism) that carries it there, opening the six stages as it goes. The concept that arrives on the far side becomes the next glass bead on the board.

The board is a wheel of the nine Castalian disciplines:

| | | |
|---|---|---|
| ♪ **Musica** — Music | ∑ **Mathematica** — Mathematics | ⌛ **Historia** — History |
| ⚛ **Natura** — Natural Science | ✎ **Lingua** — Language | ◊ **Philosophia** — Philosophy |
| ⚙ **Technologia** — Technology | ✚ **Medicina** — Medicine | ⌘ **Coda** — Computer Code |

Beads are flat LCARS discs coloured by discipline, brackets mark the active bead, and the thread runs as a line between them; the whole Game is kept in your browser's local storage.

---

## Playing

1. **Choose an opening motif** from the three cards Castalia deals you.
2. **Choose a destination discipline.** Every station is reachable. Where a direct transformer exists, the crossing is one hop; where none does, the Pathway Selector routes the thread through an intermediate discipline (two or three hops, each with its own six stages).
3. **Name the structural property** — not the likeness, the form. “recursive self-reference returning transformed” carries further than “both are beautiful.” Ten characters minimum.
4. **Perform the transformation.** The engine ranks the pathway's fifteen isomorphisms against your words, shows the best three, and opens the six-stage pipeline for the one you choose. Keep revising until the correspondence rings true.
5. **Commit the bead.** The resonance sentence is generated for you; edit it if you like. The move is scored, the bead takes its place on the wheel, and the thread continues — or branch from any earlier bead by clicking it.

The **Ladder** at the foot of the left panel shows where you stand and what the next rank requires. The **Codex** holds every pathway and all 285 isomorphisms — searchable; one click sends a pathway to your desk. Shortcuts: `/` opens the Codex, `?` opens the guide, `Esc` closes a dialog. The **Deck** button opens `cards.html` — all 285 transformations as playing cards (see below).

### Scoring (per move, 1–10)

| Dimension | Weight | What moves it |
|---|---|---|
| **Elegance** | 30% | The reach of the crossing and the confidence of the correspondence |
| **Fertility** | 25% | How many new moves the bead opens: pathways from its discipline, a first visit, a new bead |
| **Surprise** | 25% | Distance travelled — one point per two domain boundaries crossed, plus novelty |
| **Recursion** | 20% | Self-reference: a property that folds back on itself, a resonance that returns, a discipline revisited |

Each dimension runs 1–10 and the total is their weighted sum, out of 10. Every score is explained in the pop-up card after the move.

### The Castalian ladder

| Rank | Requirement |
|---|---|
| **Novice** | the first bead is in your hand |
| **Adept** | 3 moves, average 6.5 |
| **Scholar** | 8 moves, average 7.0 |
| **Magister Ludi** | 15 moves, average 7.5 |

### The Knecht warning

Hesse's Joseph Knecht rose to Magister Ludi and then left Castalia, because a Game sealed from life becomes sterile. When you **Seal the Game**, Castalia asks how this play returns to the world. Name a way and the verdict is Knecht's blessing — *the Game returns to life*. Leave it sealed and it is only Castalia: beautiful, untouched by the world.

---

## The interface — LCARS 2027

The whole game wears the **LCARS** idiom (Star Trek TNG, after Michael Okuda): a black field, a rounded elbow at top-left, a title bar with live readouts, flat colour blocks with pill ends, and Antonio capitals throughout.

- **SIXTEEN 2027 PALETTES.** `css/lcars-2027.css` carries sixteen complete interface colour sets — *Luminous Blue, Bio Teal, Champagne Warm, Dusk Indigo, Energy Orange, Digital Earth, Heat Map, Riso Fluorescent, Deep Teal, Matcha Clay, Butter Cherry, Olive Botanical, Clay Terracotta, Mineral Greige, Pop Pink, Eclipse Neon* — picked from the 2027 palette set in the [lcars-web-design](https://github.com/drwjkirkpatrick-web/lcars-web-design) repo.
- **THE THEME BUTTON.** The **THEME** pill in the title bar (or the **T** key) cycles all sixteen palettes live. The board, the nine discipline colours, the pipeline, the Codex and the modals all shift together; your pick is remembered in local storage alongside the game.
- Each discipline takes one LCARS semantic colour (`frame`, `primary`, `secondary`, `nav`, `data`…) so the Move Desk's destination grid, the board anchors and the thread badges always agree.
- Font: **Antonio** (variable, self-hosted, SIL OFL) — the standard LCARS face.

---

## The Deck — 285 playing cards

**`cards.html`** turns every transformation into a playing card — one card per isomorphism, 19 themes × 15 cards.

- **Each of the 19 transformation themes owns one LCARS 2027 colour.** Every pathway is bound to a named palette from `css/lcars-2027.css` — *Luminous Blue* (Mathematica ↔ Musica), *Dusk Indigo*, *Riso Fluorescent*, *Champagne Warm*, *Digital Earth*, *Mineral Greige*, *Bio Teal*, *Eclipse Neon*, *Matcha Clay*, *Clay Terracotta*, *Butter Cherry*, *Deep Teal*, *Pop Pink*, *Olive Botanical*, *Heat Map*, *Energy Orange*, plus three second-role colours for Coda ↔ Natura, Coda ↔ Historia and Coda ↔ Medicina. The card's top bar, icon block, rank, rule edge, confidence meter and rotated corner index all use that one hex; each section header names the palette (`BIO TEAL · #3BDCA7`).
- **Card anatomy:** LCARS top bar (theme + discipline glyphs + card number), a confidence meter, the related **motif icon in the upper left** (26 hand-drawn SVG glyphs — cycle, recursion, mirror, wave, spiral, infinity, tree, network, lattice, balance, hourglass, clock, key, code, pulse, leaf, cube, orbit, scatter, layers, book, eye, dice, arrow, spark, lens — picked by scoring title, side labels and the formal rule), the isomorphism's title, both sides (`A`/`B` with domain, Latin name and definition), the formal rule, confidence, the catalogue id, and an inverted playing-card index in the bottom-right corner. The same icon is watermarked behind the text.
- **Legend:** nineteen theme chips filter the deck; the search box matches title, rule, definitions, id and theme; **Print** lays the cards out three-up on A4 (colours preserved).
- Reach it from **Deck** in the game's title bar, or directly at `/cards.html`; deep links like `cards.html#card-cyclic_group__circle_of_fifths` jump to one card.
- **Offline copies:** the `deck/` folder holds every card as a high-definition PNG (`1456×2000`, 4×, even 12 px margin): `deck/NN-slug/CC-isomorphism_id.png`, plus one 5 × 3 theme sheet per pathway in `deck/sheets/` — see [`deck/README.md`](deck/README.md) for the theme table. Any single card can also be opened alone at `/card?id=<iso.id>` (`card.html`).

---

## The transformations

**All 19 domain-pair transformers and all 285 isomorphisms** from [glass-bead-game-v26](https://github.com/drwjkirkpatrick-web/glass-bead-game-v26) live here client-side, extracted into `js/catalog.js` by `tools/extract_catalog.py`.

**The Eleven — original Castalian pathways**
`math ↔ music` · `math ↔ philosophy` · `music ↔ language` · `history ↔ philosophy` · `nature ↔ math` · `philosophy ↔ language` · `nature ↔ music` · `technology ↔ math` · `medicine ↔ nature` · `history ↔ music` · `philosophy ↔ music`

**The Coda Eight — code joined to every discipline**
`code ↔ math` · `code ↔ music` · `code ↔ language` · `code ↔ philosophy` · `code ↔ technology` · `code ↔ nature` · `code ↔ history` · `code ↔ medicine`

Each pathway carries fifteen isomorphisms — the original ten plus five new moves — and each isomorphism carries both sides' definitions plus the formal rule that relates them:

> **Cyclic group ↔ Circle of fifths** — `Z₁₂ ≅ (interval class 7) under transposition; the generator g=7 generates the full group since gcd(7,12)=1`

### The six stages

Every transformation — direct or multi-hop — walks the same formal arc:

```
I  PARSE    Decompose the origin into structural primitives
II TAG      Label each primitive with its formal type
III MAP     Map primitives to the target domain via the isomorphism
IV PROJECT  Place mapped elements in target parameter space
V  COMPOSE  Assemble projected elements into coherent structure
VI VERIFY   Check structural fidelity via inverse transformation
```

Each stage shows its confidence, formal rule, human-language thread and input/output representations. Stage confidences combine geometrically into the move's **attunement**; multi-hop moves stack a pipeline per hop, viewable as tabs. The whole catalogue is searchable in the **Codex**, and any pathway touching your current bead can be sent straight to the Move Desk.

### Engine (`js/engine.js`)

Dependency-free, deterministic, and tested:

- keyword-scored isomorphism matching — origin concept words ×2, property words ×3, +5 when the origin concept appears verbatim (ported from the Python transformers), with light stemming;
- six-stage pipeline generation with per-stage confidence multipliers and language threads;
- resonance sentence generation;
- pathway selection — BFS over the domain graph, every shortest route executed and scored, best wins;
- forced-isomorphism selection that stays on the matching route;
- move scoring, rank progression, and the deterministic helpers behind the board.

### Tests

```bash
npm test          # node --test tests/engine.test.cjs — 22 tests
```

Covers catalog integrity (19 × 15), unique ids, reachability of all domain pairs, matching (including the new moves), pipeline structure and geometric confidence, reversibility, multi-hop routes, forced candidates, scoring bounds, rank thresholds, and a clean transformation for every one of the 19 pathways.

---

## Files

```
index.html                 one page — header, board, move desk, modals
cards.html                 The Deck — 285 transformation cards
card.html                  one card, full page (used to render the HD PNGs)
css/app.css                LCARS interface — frame, panels, board, pipeline, modals
css/cards.css              playing-card styles for The Deck
css/lcars-2027.css         sixteen 2027 LCARS palettes (semantic colour aliases)
fonts.css                  @font-face for Antonio (self-hosted)
fonts/antonio-var.woff2    Antonio variable font (OFL)
js/catalog.js              generated: 9 domains, 19 pathways, 285 isomorphisms
js/engine.js               matching · 6-stage pipeline · pathways · scoring · ranks
js/app.js                  SVG board, move desk, pipeline drawer, codex, intro, seal
js/cards.js                The Deck — themes, motif icons, card markup, filter & search
tests/engine.test.cjs      node:test suite
tools/extract_catalog.py   regenerates js/catalog.js from ../glass-bead-game-v26
docs/screenshot.png        README image
deck/                      all 285 card PNGs (19 theme folders) + 19 theme sheets + README
vercel.json                static deploy config
```

---

## Development

```bash
# serve locally
python3 -m http.server 8080     # → http://localhost:8080

# run the engine tests
npm test

# regenerate the catalog (expects a sibling checkout of glass-bead-game-v26)
python3 tools/extract_catalog.py
```

Everything is static; there is no bundler. Edit and refresh.

---

## Deploy to Vercel

```bash
vercel          # preview
vercel --prod   # production
```

Or import the repository at [vercel.com/new](https://vercel.com/new) — no framework, no build command, no environment variables. `vercel.json` enables clean URLs and long-lived caching for the fonts.

---

## Provenance

- Transformations, isomorphism library, pipeline model and scoring dimensions are ported from **[glass-bead-game-v26](https://github.com/drwjkirkpatrick-web/glass-bead-game-v26)** (MIT): 19 transformers, 6-stage `PARSE → TAG → MAP → PROJECT → COMPOSE → VERIFY` pipeline, Pathway Selector, and the four aesthetic dimensions.
- Board, interactions, Move Desk, pipeline drawer, Codex, intro and Seal are new for this browser edition.
- Font: **Antonio**, self-hosted (SIL Open Font License 1.1).
- Interface idiom and the sixteen 2027 palettes follow **[lcars-web-design](https://github.com/drwjkirkpatrick-web/lcars-web-design)** — the elbow, title bar, pills, block buttons and Okuda grammar are that repo's design language.
- No network requests are made at runtime.

## License

MIT — see [LICENSE](LICENSE).
