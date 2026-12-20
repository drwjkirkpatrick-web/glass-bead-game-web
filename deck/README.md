# The Deck — card images

Every transformation in the Glass Bead Game as a playing card: **285 PNG cards**, one per isomorphism, in **19 theme folders** (15 cards each), plus 19 **theme sheets** (5 × 3 contact sheets with the theme header).

Rendered from `card.html` (one card per page) at **4× pixel density — 1456 × 2000 px** — inside an exact 12 px black margin on all four sides (card box 1360 × 1904 px).

| | File |
|---|---|
| Card images | `deck/NN-slug/CC-isomorphism_id.png` — NN = theme 01–19, CC = card 01–15 (e.g. `deck/01-math-music/01-cyclic_group__circle_of_fifths.png`) |
| Theme sheets | `deck/sheets/NN-slug.png` — the theme header + its 15 cards, 5 × 3 |
| Live deck | https://glass-bead-game-web.vercel.app/cards |
| Single card view | https://glass-bead-game-web.vercel.app/card?id=cyclic_group__circle_of_fifths (any `iso.id`) |

Each card carries its theme's LCARS 2027 colour in `--tc`: top bar, icon block, rank, rule edge, confidence meter and rotated corner index.

## The nineteen transformation themes

| # | Theme | Folder | LCARS 2027 colour | Cards |
|---|---|---|---|---|
| 01 | ∑ Mathematica ↔ ♪ Musica | `01-math-music/` | Luminous Blue `#629AE8` (`--lcars-frame`) | 15 |
| 02 | ∑ Mathematica ↔ ◊ Philosophia | `02-math-philosophy/` | Dusk Indigo `#B293D1` (`--lcars-secondary`) | 15 |
| 03 | ♪ Musica ↔ ✎ Lingua | `03-music-language/` | Riso Fluorescent `#ED5EA5` (`--lcars-data`) | 15 |
| 04 | ⌛ Historia ↔ ◊ Philosophia | `04-history-philosophy/` | Champagne Warm `#D68C41` (`--lcars-primary`) | 15 |
| 05 | ⚛ Natura ↔ ∑ Mathematica | `05-nature-math/` | Digital Earth `#A3BA5E` (`--lcars-frame`) | 15 |
| 06 | ◊ Philosophia ↔ ✎ Lingua | `06-philosophy-language/` | Mineral Greige `#9284AD` (`--lcars-data-2`) | 15 |
| 07 | ⚛ Natura ↔ ♪ Musica | `07-nature-music/` | Bio Teal `#3BDCA7` (`--lcars-frame`) | 15 |
| 08 | ⚙ Technologia ↔ ∑ Mathematica | `08-technology-math/` | Eclipse Neon `#19C3E5` (`--lcars-primary`) | 15 |
| 09 | ✚ Medicina ↔ ⚛ Natura | `09-medicine-nature/` | Matcha Clay `#84CD7D` (`--lcars-secondary`) | 15 |
| 10 | ⌛ Historia ↔ ♪ Musica | `10-history-music/` | Clay Terracotta `#CC8865` (`--lcars-frame`) | 15 |
| 11 | ◊ Philosophia ↔ ♪ Musica | `11-philosophy-music/` | Butter Cherry `#EDD55E` (`--lcars-frame`) | 15 |
| 12 | ⌘ Coda ↔ ∑ Mathematica | `12-code-math/` | Deep Teal `#39B9C5` (`--lcars-frame`) | 15 |
| 13 | ⌘ Coda ↔ ♪ Musica | `13-code-music/` | Pop Pink `#E05199` (`--lcars-frame`) | 15 |
| 14 | ⌘ Coda ↔ ✎ Lingua | `14-code-language/` | Olive Botanical `#95AC52` (`--lcars-frame`) | 15 |
| 15 | ⌘ Coda ↔ ◊ Philosophia | `15-code-philosophy/` | Heat Map `#A855F7` (`--lcars-frame`) | 15 |
| 16 | ⌘ Coda ↔ ⚙ Technologia | `16-code-technology/` | Energy Orange `#EF8A42` (`--lcars-frame`) | 15 |
| 17 | ⌘ Coda ↔ ⚛ Natura | `17-code-nature/` | Digital Earth `#7BA63F` (`--lcars-primary`) | 15 |
| 18 | ⌘ Coda ↔ ⌛ Historia | `18-code-history/` | Champagne Warm `#E2CFB5` (`--lcars-secondary`) | 15 |
| 19 | ⌘ Coda ↔ ✚ Medicina | `19-code-medicine/` | Pop Pink `#E598AC` (`--lcars-secondary`) | 15 |

Colours are the palette variables from `css/lcars-2027.css`; the same table lives in `js/cards.js` (`THEMES`). Card anatomy: top bar (theme glyphs + `CC / 15`), confidence meter, motif icon (upper left, 26 SVG motifs picked from title / labels / rule), rank, title, sides A/B (discipline + definition), formal rule, confidence, catalogue id, palette footer, inverted corner index, watermark motif.
