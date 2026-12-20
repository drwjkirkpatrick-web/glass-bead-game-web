#!/usr/bin/env python3
"""
Extract the complete transformation catalog from glass-bead-game-v26 into
js/catalog.js for the standalone web build.

Sources:  19 transformer modules in ../glass-bead-game-v26/src
Outputs:  js/catalog.js  (window.GBGCatalog / module.exports)
"""
from __future__ import annotations
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPO = ROOT.parent / "glass-bead-game-v26"
sys.path.insert(0, str(REPO))

# ── Domain metadata (order = the Castalian wheel) ───────────────────────────
DOMAINS = [
    dict(id="musica",      latin="Musica",      name="Music",           glyph="♪", keeper="Magister Musicae",      color="#7fd4e6"),
    dict(id="mathematica", latin="Mathematica", name="Mathematics",     glyph="∑", keeper="Magister Mathematicae", color="#c79bf2"),
    dict(id="historia",    latin="Historia",    name="History",         glyph="⌛", keeper="Magister Historiae",    color="#dcb968"),
    dict(id="natura",      latin="Natura",      name="Natural Science", glyph="⚛", keeper="Magister Naturae",      color="#87d1a0"),
    dict(id="lingua",      latin="Lingua",      name="Language",        glyph="✎", keeper="Magister Linguae",      color="#e6907e"),
    dict(id="philosophia", latin="Philosophia", name="Philosophy",      glyph="◊", keeper="Magister Philosophiae", color="#aaa0ee"),
    dict(id="technologia", latin="Technologia", name="Technology",      glyph="⚙", keeper="Magister Technologiae", color="#e2a862"),
    dict(id="medicina",    latin="Medicina",    name="Medicine",        glyph="✚", keeper="Magister Medicinae",    color="#e793b6"),
    dict(id="coda",        latin="Coda",        name="Computer Code",   glyph="⌘", keeper="Magister Codae",        color="#a6d66a"),
]
DOMAIN_IDS = [d["id"] for d in DOMAINS]

FIELD_TO_DOMAIN = {
    "math": "mathematica",
    "music": "musica",
    "philosophy": "philosophia",
    "language": "lingua",
    "history": "historia",
    "nature": "natura",
    "technology": "technologia",
    "medicine": "medicina",
    "code": "coda",
}
DOMAIN_TO_FIELD = {v: k for k, v in FIELD_TO_DOMAIN.items()}

# Registry order: 11 original Castalian pairs, then 8 Coda pairs
PAIR_ORDER = [
    ("math-music",      "mathematica", "musica",      "original"),
    ("math-philosophy", "mathematica", "philosophia", "original"),
    ("music-language",  "musica",      "lingua",      "original"),
    ("history-philosophy", "historia", "philosophia", "original"),
    ("nature-math",     "natura",      "mathematica", "original"),
    ("philosophy-language", "philosophia", "lingua",  "original"),
    ("nature-music",    "natura",      "musica",      "original"),
    ("technology-math", "technologia", "mathematica", "original"),
    ("medicine-nature", "medicina",    "natura",      "original"),
    ("history-music",   "historia",    "musica",      "original"),
    ("philosophy-music", "philosophia", "musica",     "original"),
    ("code-math",       "coda",        "mathematica", "coda"),
    ("code-music",      "coda",        "musica",      "coda"),
    ("code-language",   "coda",        "lingua",      "coda"),
    ("code-philosophy", "coda",        "philosophia", "coda"),
    ("code-technology", "coda",        "technologia", "coda"),
    ("code-nature",     "coda",        "natura",      "coda"),
    ("code-history",    "coda",        "historia",    "coda"),
    ("code-medicine",   "coda",        "medicina",    "coda"),
]

# Cosmetic fixes for isomorphism ids turned into titles
NAME_FIXES = [
    ("godel", "Gödel"), ("mobius", "Möbius"), ("poincare", "Poincaré"),
    ("euler", "Euler"), ("noether", "Noether"), ("bayes", "Bayes"),
    ("cantor", "Cantor"), ("turing", "Turing"), ("nash", "Nash"),
    ("hegelian", "Hegelian"), ("kantian", "Kantian"), ("aristotelian", "Aristotelian"),
    ("darwinian", "Darwinian"), ("hume", "Hume"), ("fennec", "Fennec"),
    ("wittgenstein", "Wittgenstein"), ("pythagorean", "Pythagorean"),
    ("gadamer", "Gadamer"), ("heidegger", "Heidegger"), ("merleau", "Merleau"),
    ("levi", "Lévi"), ("mcluhan", "McLuhan"), ("shannon", "Shannon"),
    ("wiener", "Wiener"), ("chomsky", "Chomsky"), ("saussure", "Saussure"),
    ("tcp", "TCP"), ("api", "API"), ("dna", "DNA"), ("rna", "RNA"),
    ("cpu", "CPU"), ("gpu", "GPU"), ("http", "HTTP"), ("sql", "SQL"),
]


def title_from_id(iso_id: str) -> str:
    parts = iso_id.split("__")
    out = []
    for p in parts:
        s = p.replace("_", " ").strip()
        s = s[:1].upper() + s[1:] if s else s
        for a, b in NAME_FIXES:
            s = re.sub(rf"\b{a}\b", b, s)
            s = re.sub(rf"\b{a.capitalize()}\b", b, s)
        out.append(s)
    return "  ↔  ".join(out)


def short_label(text: str, maxlen: int = 44) -> str:
    t = " ".join(text.strip().split())
    for sep in (":", " — ", " – ", " (", " with ", " that ", " as ", ", "):
        if sep in t:
            head = t.split(sep, 1)[0].strip()
            if len(head) >= 4:
                t = head
    if len(t) > maxlen:
        cut = t[:maxlen].rsplit(" ", 1)[0].rstrip(",;:.")
        t = cut + "…"
    return t


def main() -> None:
    import importlib
    import inspect
    import src  # noqa: F401  (glass-bead-game-v26/src)

    pairs = []
    repertoire: dict[str, list[str]] = {d: [] for d in DOMAIN_IDS}
    total = 0

    for slug, dom_a, dom_b, group in PAIR_ORDER:
        mod_name = "src." + slug.replace("-", "_") + "_transformer"
        mod = importlib.import_module(mod_name)
        cls = next(
            c for n, c in inspect.getmembers(mod, inspect.isclass)
            if c.__module__ == mod.__name__
            and n.endswith("Transformer")
            and n not in ("TransformationStep", "TransformerResult")
        )
        isos = []
        for iso_id, data in cls.ISOMORPHISMS.items():
            field_a = DOMAIN_TO_FIELD[dom_a]
            field_b = DOMAIN_TO_FIELD[dom_b]
            a_text = data[field_a]
            b_text = data[field_b]
            isos.append({
                "id": iso_id,
                "title": title_from_id(iso_id),
                "a": a_text,
                "aShort": short_label(a_text),
                "b": b_text,
                "bShort": short_label(b_text),
                "rule": data["rule"],
                "confidence": data["confidence"],
            })
            for dom, txt, short in ((dom_a, a_text, isos[-1]["aShort"]), (dom_b, b_text, isos[-1]["bShort"])):
                if short not in repertoire[dom]:
                    repertoire[dom].append(short)
            total += 1
        pairs.append({
            "slug": slug,
            "group": group,
            "a": dom_a,
            "b": dom_b,
            "title": f"{dom_a} ↔ {dom_b}",
            "isos": isos,
        })

    assert len(pairs) == 19, len(pairs)
    assert total == 285, total
    assert all(len(p["isos"]) == 15 for p in pairs), "every pathway must carry 15 isomorphisms"

    catalog = {
        "version": "1.0.0",
        "source": "glass-bead-game-v26",
        "domains": DOMAINS,
        "pairs": pairs,
        "repertoire": repertoire,
        "stats": {"pairs": len(pairs), "isomorphisms": total},
    }

    out = ROOT / "js" / "catalog.js"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(
        "/* Generated from glass-bead-game-v26 by tools/extract_catalog.py — do not edit by hand. */\n"
        "(function (root, factory) {\n"
        "  if (typeof module === 'object' && module.exports) module.exports = factory();\n"
        "  else root.GBGCatalog = factory();\n"
        "})(typeof globalThis !== 'undefined' ? globalThis : this, function () {\n"
        "  return " + json.dumps(catalog, ensure_ascii=False, indent=1) + ";\n"
        "});\n",
        encoding="utf-8",
    )
    print(f"wrote {out} — {len(pairs)} pairs, {total} isomorphisms, {out.stat().st_size} bytes")
    for d in DOMAIN_IDS:
        print(f"  {d:12s} {len(repertoire[d]):2d} concepts; e.g. {repertoire[d][:3]}")


if __name__ == "__main__":
    main()
