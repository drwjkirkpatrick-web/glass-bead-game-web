/* Generated from glass-bead-game-v26 by tools/extract_catalog.py — do not edit by hand. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.GBGCatalog = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  return {
 "version": "1.0.0",
 "source": "glass-bead-game-v26",
 "domains": [
  {
   "id": "musica",
   "latin": "Musica",
   "name": "Music",
   "glyph": "♪",
   "keeper": "Magister Musicae",
   "color": "#7fd4e6"
  },
  {
   "id": "mathematica",
   "latin": "Mathematica",
   "name": "Mathematics",
   "glyph": "∑",
   "keeper": "Magister Mathematicae",
   "color": "#c79bf2"
  },
  {
   "id": "historia",
   "latin": "Historia",
   "name": "History",
   "glyph": "⌛",
   "keeper": "Magister Historiae",
   "color": "#dcb968"
  },
  {
   "id": "natura",
   "latin": "Natura",
   "name": "Natural Science",
   "glyph": "⚛",
   "keeper": "Magister Naturae",
   "color": "#87d1a0"
  },
  {
   "id": "lingua",
   "latin": "Lingua",
   "name": "Language",
   "glyph": "✎",
   "keeper": "Magister Linguae",
   "color": "#e6907e"
  },
  {
   "id": "philosophia",
   "latin": "Philosophia",
   "name": "Philosophy",
   "glyph": "◊",
   "keeper": "Magister Philosophiae",
   "color": "#aaa0ee"
  },
  {
   "id": "technologia",
   "latin": "Technologia",
   "name": "Technology",
   "glyph": "⚙",
   "keeper": "Magister Technologiae",
   "color": "#e2a862"
  },
  {
   "id": "medicina",
   "latin": "Medicina",
   "name": "Medicine",
   "glyph": "✚",
   "keeper": "Magister Medicinae",
   "color": "#e793b6"
  },
  {
   "id": "coda",
   "latin": "Coda",
   "name": "Computer Code",
   "glyph": "⌘",
   "keeper": "Magister Codae",
   "color": "#a6d66a"
  }
 ],
 "pairs": [
  {
   "slug": "math-music",
   "group": "original",
   "a": "mathematica",
   "b": "musica",
   "title": "mathematica ↔ musica",
   "isos": [
    {
     "id": "cyclic_group__circle_of_fifths",
     "title": "Cyclic group  ↔  Circle of fifths",
     "a": "Cyclic group Z_n under addition mod n",
     "aShort": "Cyclic group Z_n under addition mod n",
     "b": "Circle of fifths (P5)^n returns to tonic after 12 steps",
     "bShort": "Circle of fifths",
     "rule": "Z_12 ≅ (interval class 7) under transposition; the generator g=7 generates the full group since gcd(7,12)=1",
     "confidence": 0.97
    },
    {
     "id": "symmetry_group__motivic_inversion",
     "title": "Symmetry group  ↔  Motivic inversion",
     "a": "Dihedral group D_n (symmetries of regular n-gon)",
     "aShort": "Dihedral group D_n",
     "b": "Motivic inversion + retrograde as reflectional symmetry of melodic contour",
     "bShort": "Motivic inversion + retrograde",
     "rule": "A motif with n distinct pitch classes admits D_n symmetries: retrograde = reflection across time axis; inversion = reflection across pitch axis",
     "confidence": 0.94
    },
    {
     "id": "fourier_transform__overtone_series",
     "title": "Fourier transform  ↔  Overtone series",
     "a": "Fourier decomposition of periodic function into harmonic components",
     "aShort": "Fourier decomposition of periodic function…",
     "b": "Overtone series as natural harmonic spectrum of a vibrating string",
     "bShort": "Overtone series",
     "rule": "The vibration eigenfunctions of an ideal string are sin(nπx/L); their frequencies are integer multiples f_n = n·f_1",
     "confidence": 0.99
    },
    {
     "id": "recursive_function__canon_per_tonos",
     "title": "Recursive function  ↔  Canon per tonos",
     "a": "Recursive function f(n) with base case and inductive step",
     "aShort": "Recursive function f(n)",
     "b": "Bach's Canon per tonos: each voice transposes up a whole tone, returning after 6 iterations",
     "bShort": "Bach's Canon per tonos",
     "rule": "f(n) = f(n-1) + 2 semitones mod 12; after 6 iterations f(6) ≡ f(0) (mod 12), producing a locally ascending, globally cyclic structure",
     "confidence": 0.96
    },
    {
     "id": "mobius_strip__endless_canon",
     "title": "Möbius strip  ↔  Endless canon",
     "a": "Möbius strip: non-orientable surface with one boundary, locally Euclidean, globally twisted",
     "aShort": "Möbius strip",
     "b": "Canon that returns to its beginning transformed (inverted, augmented, or transposed) after traversal",
     "bShort": "Canon",
     "rule": "Parameterize the strip as (θ, t) → (cos θ, sin θ, t·cos(θ/2)); the musical analogue is a theme that traverses all 12 pitch-classes before returning to a transformed tonic",
     "confidence": 0.91
    },
    {
     "id": "fibonacci_sequence__golden_ratio_phasing",
     "title": "Fibonacci sequence  ↔  Golden ratio phasing",
     "a": "Fibonacci sequence F_n = F_{n-1} + F_{n-2}; limit ratio → φ",
     "aShort": "Fibonacci sequence F_n = F_{n-1} + F_{n-2}…",
     "b": "Steve Reich-style phasing: two identical lines played at slightly different speeds, creating interference patterns whose beat cycle follows Fibonacci-like growth",
     "bShort": "Steve Reich-style phasing",
     "rule": "Two periodic processes with periods in ratio φ produce a non-repeating superposition whose beat complexity grows as Fibonacci numbers",
     "confidence": 0.89
    },
    {
     "id": "eigenvalue__resonant_frequency",
     "title": "Eigenvalue  ↔  Resonant frequency",
     "a": "Eigenvalue λ of operator L: L(v) = λv",
     "aShort": "Eigenvalue λ of operator L",
     "b": "Resonant frequency of a cavity or string: the mode that sustains vibration without decay",
     "bShort": "Resonant frequency of a cavity or string",
     "rule": "The wave operator ∂²/∂t² - c²∂²/∂x² has eigenfunctions sin(nπx/L) with eigenvalues (nπc/L)²; these correspond to the allowed vibrational modes of a bounded medium",
     "confidence": 0.98
    },
    {
     "id": "graph_theory__voice_leading",
     "title": "Graph theory  ↔  Voice leading",
     "a": "Complete graph K_n with weighted edges representing transformation cost",
     "aShort": "Complete graph K_n",
     "b": "Voice-leading space: each node is a chord, each edge is a voice-leading transformation with smoothness (minimal total displacement) as edge weight",
     "bShort": "Voice-leading space",
     "rule": "Tymoczko voice-leading space: chords are points in orbifolds; minimal voice-leading corresponds to geodesic paths in these spaces",
     "confidence": 0.93
    },
    {
     "id": "category_theory__musical_composition",
     "title": "Category theory  ↔  Musical composition",
     "a": "Category C with objects and morphisms; functor F: C → D preserves structure",
     "aShort": "Category C",
     "b": "Musical composition as morphism: theme (object) → variation (morphism); orchestration as functor between timbral categories",
     "bShort": "Musical composition",
     "rule": "Composition = morphism in a category of musical objects; each compositional technique (inversion, augmentation, fragmentation) is an endofunctor on this category",
     "confidence": 0.87
    },
    {
     "id": "topological_space__tonal_hierarchy",
     "title": "Topological space  ↔  Tonal hierarchy",
     "a": "Topological space (X, τ) with open sets defining neighborhood structure",
     "aShort": "Topological space",
     "b": "Tonal hierarchy: tonic is the most stable point; dominant and subdominant are its immediate neighbors; modulation is a continuous deformation of this space",
     "bShort": "Tonal hierarchy",
     "rule": "Lerdahl's tonal pitch space embeds pitches in a metric lattice where distance correlates with perceived stability; the topology of this space predicts cognitive expectations",
     "confidence": 0.9
    }
   ]
  },
  {
   "slug": "math-philosophy",
   "group": "original",
   "a": "mathematica",
   "b": "philosophia",
   "title": "mathematica ↔ philosophia",
   "isos": [
    {
     "id": "godel_incompleteness__epistemological_limits",
     "title": "Gödel incompleteness  ↔  Epistemological limits",
     "a": "Gödel's incompleteness theorems: any sufficiently strong formal system contains true statements that cannot be proved within it",
     "aShort": "Gödel's incompleteness theorems",
     "b": "Epistemological limits: the boundaries of what can be known from within a given conceptual framework",
     "bShort": "Epistemological limits",
     "rule": "A consistent formal system capable of arithmetic cannot prove its own consistency; the unprovable truth mirrors the Kantian noumenon — knowable only from a standpoint the system itself cannot occupy",
     "confidence": 0.98
    },
    {
     "id": "set_theory__ontology",
     "title": "Set theory  ↔  Ontology",
     "a": "Zermelo-Fraenkel set theory with Choice: foundational hierarchy of sets and membership relations",
     "aShort": "Zermelo-Fraenkel set theory",
     "b": "Ontology: the study of what exists, the categories of being, and the relations between entities",
     "bShort": "Ontology",
     "rule": "The membership relation ∈ structures all mathematical objects just as the relation of being structures all ontological inquiry; the empty set ∅ is the analogue of non-being, the universal set the analogue of the totality of what is",
     "confidence": 0.89
    },
    {
     "id": "group_symmetry__dialectical_synthesis",
     "title": "Group symmetry  ↔  Dialectical synthesis",
     "a": "Group theory: symmetries of a structure form a group under composition; thesis ↔ antithesis ↔ synthesis as group-theoretic inverse and identity",
     "aShort": "Group theory",
     "b": "Hegelian dialectical synthesis: the resolution of thesis and antithesis into a higher unity that preserves both as moments",
     "bShort": "Hegelian dialectical synthesis",
     "rule": "The dialectical triad (thesis, antithesis, synthesis) mirrors the group structure (element, inverse, identity): synthesis is the composite that contains its precursors as self-identical substructures within an enlarged totality",
     "confidence": 0.86
    },
    {
     "id": "topology__phenomenology_of_space",
     "title": "Topology  ↔  Phenomenology of space",
     "a": "Topological space (X, τ): properties preserved under continuous deformation — connectedness, compactness, fundamental group",
     "aShort": "Topological space",
     "b": "Phenomenology of lived space (Merleau-Ponty): space as experienced from within, not as measured from without",
     "bShort": "Phenomenology of lived space",
     "rule": "Homeomorphism = equivalence under continuous deformation; phenomenological space privileges topology over metric — what matters is the structure of experience, not the coordinates of the surveyor",
     "confidence": 0.87
    },
    {
     "id": "probability__induction",
     "title": "Probability  ↔  Induction",
     "a": "Probability theory: Bayesian inference, priors, posterior updates, the law of large numbers",
     "aShort": "Probability theory",
     "b": "Induction (Hume's problem): how finite observations justify universal generalizations",
     "bShort": "Induction",
     "rule": "Bayes' theorem P(H|E) ∝ P(E|H)·P(H) formalizes inductive reasoning; the prior is the philosophical pre-understanding, the posterior is belief updated by experience — induction made rigorous, though its foundations remain axiomatically groundless",
     "confidence": 0.94
    },
    {
     "id": "category_theory__metaphysics",
     "title": "Category theory  ↔  Metaphysics",
     "a": "Category theory: objects and morphisms, functors between categories, natural transformations between functors",
     "aShort": "Category theory",
     "b": "Metaphysics: the most general structure of reality — what categories of being exist and how they relate",
     "bShort": "Metaphysics",
     "rule": "Categories of Being correspond to mathematical categories: objects are the fundamental kinds, morphisms are the relations between them, functors map one metaphysical framework to another; the diagram of categories commutes when reality is consistent",
     "confidence": 0.85
    },
    {
     "id": "formal_logic__syllogistic_reasoning",
     "title": "Formal logic  ↔  Syllogistic reasoning",
     "a": "Formal logic: propositional and first-order predicate calculus, modus ponens, completeness and soundness",
     "aShort": "Formal logic",
     "b": "Aristotelian syllogistic reasoning: the deductive structure of valid arguments",
     "bShort": "Aristotelian syllogistic reasoning",
     "rule": "Modus ponens (P → Q, P ⊢ Q) is the skeleton of every valid syllogism; the soundness theorem (all derivable statements are true) is the formal vindication of rational argument that Aristotle sought",
     "confidence": 0.97
    },
    {
     "id": "cantor_infinity__metaphysical_infinity",
     "title": "Cantor infinity  ↔  Metaphysical infinity",
     "a": "Cantor's transfinite set theory: different cardinalities of infinity (ℵ₀, ℵ₁, …) and the continuum hypothesis",
     "aShort": "Cantor's transfinite set theory",
     "b": "Metaphysical infinity: the infinite as a concept in theology and metaphysics — the absolute, the unbounded, the divine",
     "bShort": "Metaphysical infinity",
     "rule": "Cantor proved infinity has structure (a hierarchy of cardinalities); this mathematical pluralism reframes the metaphysical problem: the infinite is not one but many, and the question 'how infinite is God?' becomes meaningful in a way scholastic philosophy never anticipated",
     "confidence": 0.92
    },
    {
     "id": "game_theory__ethics",
     "title": "Game theory  ↔  Ethics",
     "a": "Game theory: Nash equilibria, cooperative and non-cooperative strategies, utility maximization",
     "aShort": "Game theory",
     "b": "Ethics: the philosophical study of right action, the good, and justice among rational agents",
     "bShort": "Ethics",
     "rule": "The Nash equilibrium formalizes the problem of collective rationality that ethics addresses in natural language: how should agents act when their fates are interdependent? The Prisoner's Dilemma is the tragedy of the commons made mathematically precise — cooperation requires a structure (a 'social contract') the game alone cannot provide",
     "confidence": 0.9
    },
    {
     "id": "fractal_geometry__hermeneutic_circles",
     "title": "Fractal geometry  ↔  Hermeneutic circles",
     "a": "Fractal geometry: self-similar structures at every scale, non-integer Hausdorff dimension, recursive generation",
     "aShort": "Fractal geometry",
     "b": "Hermeneutic circle (Gadamer, Heidegger): understanding moves between part and whole, each illuminating the other in a circular but spiraling ascent",
     "bShort": "Hermeneutic circle",
     "rule": "Self-similarity across scales is the geometric analogue of the hermeneutic circle: the whole is understood through its parts, but each part is only understood through the whole — a recursive process that, like a fractal, never terminates yet deepens at every iteration",
     "confidence": 0.88
    }
   ]
  },
  {
   "slug": "music-language",
   "group": "original",
   "a": "musica",
   "b": "lingua",
   "title": "musica ↔ lingua",
   "isos": [
    {
     "id": "phonology__pitch_intervals",
     "title": "Phonology  ↔  Pitch intervals",
     "a": "Pitch intervals (major/minor/augmented/diminished) as minimal contrastive units",
     "aShort": "Pitch intervals",
     "b": "Phonology: phonemes and distinctive features as minimal contrastive sound units",
     "bShort": "Phonology",
     "rule": "Pitch intervals and phonemes are both minimal perceptual units whose identity depends on relational contrast, not absolute value; the interval is to melody what the phoneme is to the word",
     "confidence": 0.93
    },
    {
     "id": "syntax_tree__voice_leading_hierarchy",
     "title": "Syntax tree  ↔  Voice leading hierarchy",
     "a": "Voice-leading hierarchy: structural tones ( soprano/bass framework) subordinated to foreground diminutions",
     "aShort": "Voice-leading hierarchy",
     "b": "Syntax tree: hierarchical phrase structure with heads and complements (X-bar theory)",
     "bShort": "Syntax tree",
     "rule": "Schenkerian background→foreground reduction parallels syntactic derivation tree: deep structure (Urlinie/Bassbrechung) generates surface elaborations as phrase-structure rules expand into surface syntax",
     "confidence": 0.91
    },
    {
     "id": "prosody__musical_phrasing",
     "title": "Prosody  ↔  Musical phrasing",
     "a": "Musical phrasing: antecedent-consequent periods, cadences, articulation of musical time",
     "aShort": "Musical phrasing",
     "b": "Prosody: intonation, stress, rhythm, and phrasing of spoken language",
     "bShort": "Prosody",
     "rule": "Both domains group atomic events into hierarchical phrases via prominence contours; a musical cadence is to a phrase what an intonation-contour boundary is to a spoken utterance",
     "confidence": 0.96
    },
    {
     "id": "semantics__tonal_function",
     "title": "Semantics  ↔  Tonal function",
     "a": "Tonal function: tonic, dominant, subdominant as harmonic meaning relative to a key",
     "aShort": "Tonal function",
     "b": "Semantics: meaning of a word as determined by its role in a relational system",
     "bShort": "Semantics",
     "rule": "Tonal function is semantic because a chord's identity is determined by its relation to the tonic, not by its absolute pitch content; a dominant means 'expecting resolution' as a word means by its position in a semantic field",
     "confidence": 0.92
    },
    {
     "id": "morphology__motivic_transformation",
     "title": "Morphology  ↔  Motivic transformation",
     "a": "Motivic transformation: inversion, retrograde, augmentation, fragmentation of a motif",
     "aShort": "Motivic transformation",
     "b": "Morphology: affixation, compounding, reduplication, ablaut as morphological operations",
     "bShort": "Morphology",
     "rule": "Both apply a finite set of structural operations to a base form to generate a paradigm of related forms; inversion ≈ prefixation, augmentation ≈ suffixation, fragmentation ≈ clipping",
     "confidence": 0.88
    },
    {
     "id": "pragmatics__performance_practice",
     "title": "Pragmatics  ↔  Performance practice",
     "a": "Performance practice: tempo, rubato, dynamics, articulation determined by context and tradition",
     "aShort": "Performance practice",
     "b": "Pragmatics: meaning in context — speech acts, implicature, deixis, register",
     "bShort": "Pragmatics",
     "rule": "The score is to performance what the literal sentence is to utterance: both require contextual interpretation to determine actual meaning; Gricean implicature ↔ interpretive freedom in performance",
     "confidence": 0.86
    },
    {
     "id": "poetic_meter__rhythmic_meter",
     "title": "Poetic meter  ↔  Rhythmic meter",
     "a": "Rhythmic meter: time signatures, beat grouping, hypermeter in musical structure",
     "aShort": "Rhythmic meter",
     "b": "Poetic meter: iambic, trochaic, dactylic patterns of stressed and unstressed syllables",
     "bShort": "Poetic meter",
     "rule": "Both organize a stream into recurring accentual patterns; an iamb is to a verse what a 2/4 measure with anacrusis is to a melody — grouping weak-strong cells into higher-level periodicities",
     "confidence": 0.97
    },
    {
     "id": "semiotics__musical_semiotics",
     "title": "Semiotics  ↔  Musical semiotics",
     "a": "Musical semiotics: topics, leitmotifs, and musical signs referencing extramusical meaning",
     "aShort": "Musical semiotics",
     "b": "Semiotics: the study of signs — signifier, signified, and the conventions linking them",
     "bShort": "Semiotics",
     "rule": "A leitmotif is a signifier whose signified is a dramatic concept; musical topics (fanfare, sarabande, hunt) function as denotative signs within a stylistic code, exactly as words signify within a linguistic code",
     "confidence": 0.9
    },
    {
     "id": "rhetoric_figures__musical_figures",
     "title": "Rhetoric figures  ↔  Musical figures",
     "a": "Musical figures (Figurenlehre): rhetorical devices transposed into music — anaphora, gradatio, noema in Bach's cantatas",
     "aShort": "Musical figures",
     "b": "Rhetorical figures: anaphora, climax, aposiopesis, chiasmus as structural ornaments of argument",
     "bShort": "Rhetorical figures",
     "rule": "Baroque Figurenlehre maps each rhetorical figure to a musical gesture: anaphora = repeated opening motive; gradatio = sequential pitch staircase; noema = homophonic texture marking a textual point — the same ornament, two media",
     "confidence": 0.95
    },
    {
     "id": "distinctive_features__interval_vectors",
     "title": "Distinctive features  ↔  Interval vectors",
     "a": "Interval vectors (Forte): the multiset of interval classes within a pitch-class set",
     "aShort": "Interval vectors",
     "b": "Distinctive features (Jakobson, Halle): binary features [+/-voice, +/-nasal] defining phoneme identity",
     "bShort": "Distinctive features",
     "rule": "An interval vector characterizes a sonority by its internal interval content exactly as a feature bundle characterizes a phoneme by its internal feature contrasts; both are compact relational signatures determining perceptual identity",
     "confidence": 0.89
    }
   ]
  },
  {
   "slug": "history-philosophy",
   "group": "original",
   "a": "historia",
   "b": "philosophia",
   "title": "historia ↔ philosophia",
   "isos": [
    {
     "id": "hegelian_dialectic__dialectical_history",
     "title": "Hegelian dialectic  ↔  Dialectical history",
     "a": "Dialectical historical process: thesis (status quo) → antithesis (revolution) → synthesis (new order)",
     "aShort": "Dialectical historical process",
     "b": "Hegelian dialectic: thesis-antithesis-synthesis; Aufhebung as sublating negation",
     "bShort": "Hegelian dialectic",
     "rule": "The movement of Spirit (Geist) through history mirrors the logical movement of the dialectic; each historical epoch is a moment of consciousness realizing freedom",
     "confidence": 0.97
    },
    {
     "id": "vico_corsi_ricorsi__cyclical_history",
     "title": "Vico corsi ricorsi  ↔  Cyclical history",
     "a": "Vico's corsi e ricorsi: civilizations pass through divine, heroic, and human ages, then cycle back",
     "aShort": "Vico's corsi e ricorsi",
     "b": "Cyclical philosophy of history: time as eternal recurrence rather than linear progress",
     "bShort": "Cyclical philosophy of history",
     "rule": "Vico's corso (descent into chaos) → ricorso (return to origin) is isomorphic to the philosophical principle that historical time exhibits cyclic structure governed by providence",
     "confidence": 0.93
    },
    {
     "id": "spengler_morphology__organic_philosophy",
     "title": "Spengler morphology  ↔  Organic philosophy",
     "a": "Spengler's morphology of cultures: each civilization has a life-cycle (birth, growth, maturity, decline) like a living organism",
     "aShort": "Spengler's morphology of cultures",
     "b": "Organic philosophy: cultures as organisms with morphology, destiny, and inevitable decline",
     "bShort": "Organic philosophy",
     "rule": "Spengler's cultural morphology maps each High Culture's life-cycle onto an organic template: spring (birth) → summer (maturity) → autumn (civilization) → winter (petrification)",
     "confidence": 0.89
    },
    {
     "id": "renaissance_rebirth__platonic_anamnesis",
     "title": "Renaissance rebirth  ↔  Platonic anamnesis",
     "a": "Renaissance rebirth: rediscovery of classical antiquity, revival of Greek and Roman learning",
     "aShort": "Renaissance rebirth",
     "b": "Platonic anamnesis: knowledge as recollection of eternal forms the soul once knew",
     "bShort": "Platonic anamnesis",
     "rule": "The Renaissance's recovery of antiquity is isomorphic to anamnesis: what was forgotten is remembered; cultural knowledge resurfaces through historical recollection",
     "confidence": 0.91
    },
    {
     "id": "enlightenment_progress__teleological_history",
     "title": "Enlightenment progress  ↔  Teleological history",
     "a": "Enlightenment idea of progress: history as continuous advancement toward reason, liberty, and improvement",
     "aShort": "Enlightenment idea of progress",
     "b": "Teleological philosophy: history has an inherent end (telos) toward which it unfolds purposefully",
     "bShort": "Teleological philosophy",
     "rule": "The Enlightenment doctrine of infinite progress maps to teleological philosophy: time has a directional arrow pointing toward an immanent goal of human perfectibility",
     "confidence": 0.88
    },
    {
     "id": "existentialism__post_war_crisis",
     "title": "Existentialism  ↔  Post war crisis",
     "a": "Post-WWI historical crisis: collapse of European order, loss of meaning, shattered certainties",
     "aShort": "Post-WWI historical crisis",
     "b": "Existentialism: being-in-the-world confronts absurdity, freedom, and radical responsibility",
     "bShort": "Existentialism",
     "rule": "The historical rupture of WWI produced the existential condition: the collapse of historical meaning corresponds to the philosophical discovery of ontological groundlessness",
     "confidence": 0.92
    },
    {
     "id": "hermeneutics__historical_interpretation",
     "title": "Hermeneutics  ↔  Historical interpretation",
     "a": "Historical interpretation: understanding the past requires interpreting texts, events, and traditions within their context (Gadamer's Wirkungsgeschichte)",
     "aShort": "Historical interpretation",
     "b": "Hermeneutics: the science of interpretation; understanding as a fusion of horizons between interpreter and text",
     "bShort": "Hermeneutics",
     "rule": "Gadamer's hermeneutic circle — the whole is understood through parts, parts through the whole — is isomorphic to the historian's task of reconstructing meaning from fragments of the past",
     "confidence": 0.95
    },
    {
     "id": "foucault_genealogy__archaeological_epistemology",
     "title": "Foucault genealogy  ↔  Archaeological epistemology",
     "a": "Foucault's genealogy: tracing the historical descent of present institutions, discourses, and power-relations",
     "aShort": "Foucault's genealogy",
     "b": "Archaeological epistemology: uncovering the episteme — the unconscious rules governing what can be thought in a given epoch",
     "bShort": "Archaeological epistemology",
     "rule": "Foucault's genealogy (descent of practices) and archaeology (epistemic strata) are dual aspects: historical depth reveals the philosophical conditions of possibility for knowledge",
     "confidence": 0.9
    },
    {
     "id": "marx_materialism__dialectical_materialism",
     "title": "Marx materialism  ↔  Dialectical materialism",
     "a": "Marx's historical materialism: modes of production and class struggle drive the development of history",
     "aShort": "Marx's historical materialism",
     "b": "Dialectical materialism: matter as self-moving, contradiction as the motor of development, negation of the negation",
     "bShort": "Dialectical materialism",
     "rule": "The economic base-superstructure relation maps to dialectical materialism: material contradictions (thesis-antithesis) produce historical change (synthesis) through revolutionary sublation",
     "confidence": 0.94
    },
    {
     "id": "collingwood_reenactment__phenomenology_understanding",
     "title": "Collingwood reenactment  ↔  Phenomenology understanding",
     "a": "Collingwood's re-enactment: the historian re-thinks the thought of historical agents in their own mind",
     "aShort": "Collingwood's re-enactment",
     "b": "Phenomenology of understanding: empathy, intentionality, and the reconstruction of lived experience (Erlebnis)",
     "bShort": "Phenomenology of understanding",
     "rule": "Collingwood's re-enactment of past thought is isomorphic to phenomenological empathy: the historian's consciousness intentionally inhabits the agent's experience to grasp its internal meaning",
     "confidence": 0.87
    }
   ]
  },
  {
   "slug": "nature-math",
   "group": "original",
   "a": "natura",
   "b": "mathematica",
   "title": "natura ↔ mathematica",
   "isos": [
    {
     "id": "fibonacci_plants__recursive_sequence",
     "title": "Fibonacci plants  ↔  Recursive sequence",
     "a": "Fibonacci spirals in sunflower seed heads, pinecone scales, and nautilus shells",
     "aShort": "Fibonacci spirals in sunflower seed heads",
     "b": "Recursive sequence F_n = F_{n-1} + F_{n-2}; golden ratio φ = lim F_{n+1}/F_n",
     "bShort": "Recursive sequence F_n = F_{n-1} + F_{n-2}…",
     "rule": "Phyllotaxis: the divergence angle between successive organs is 137.5° = 360°(1-1/φ), maximizing packing efficiency via the continued-fraction properties of φ",
     "confidence": 0.97
    },
    {
     "id": "crystal_lattice__group_theory",
     "title": "Crystal lattice  ↔  Group theory",
     "a": "Crystal lattice symmetry: the 230 space groups classifying atomic arrangements",
     "aShort": "Crystal lattice symmetry",
     "b": "Group theory: discrete subgroups of E(3) generated by rotations, reflections, and translations",
     "bShort": "Group theory",
     "rule": "Each crystal class is an orbit structure of a space group G ≤ E(3); the symmetry operations are the group elements, and the lattice is a G-orbit in ℝ³",
     "confidence": 0.96
    },
    {
     "id": "planetary_orbit__conic_section",
     "title": "Planetary orbit  ↔  Conic section",
     "a": "Planetary orbits under inverse-square gravitational attraction",
     "aShort": "Planetary orbits under inverse-square…",
     "b": "Conic sections as solutions of the Kepler problem: ellipses, parabolas, hyperbolas",
     "bShort": "Conic sections",
     "rule": "Newton's inverse-square law yields r(θ) = p/(1 + e·cos θ); the eccentricity e ∈ [0,∞) selects the conic class and thus the orbit type",
     "confidence": 0.98
    },
    {
     "id": "dna_helix__knot_theory",
     "title": "DNA helix  ↔  Knot theory",
     "a": "DNA double helix: two antiparallel intertwined strands with linking number Lk",
     "aShort": "DNA double helix",
     "b": "Knot theory and DNA topology: linking number Lk = Tw + Wr (Călugăreanu–White theorem)",
     "bShort": "Knot theory and DNA topology",
     "rule": "The topological invariant Lk = Tw (twist) + Wr (writhe) is conserved under continuous deformation; enzymes (topoisomerases) change Lk by passing strands through each other",
     "confidence": 0.93
    },
    {
     "id": "fractal_coastline__fractal_geometry",
     "title": "Fractal coastline  ↔  Fractal geometry",
     "a": "Coastline length depends on measuring scale (Richardson effect); self-similar across scales",
     "aShort": "Coastline length depends on measuring scale",
     "b": "Fractal geometry: Hausdorff dimension D where 1 < D < 2 for coastlines; log L(ε) ∝ (1-D)·log ε",
     "bShort": "Fractal geometry",
     "rule": "Measured length L(ε) = N(ε)·ε scales as ε^{1-D}; the non-integer D quantifies the self-similar roughness absent from Euclidean description",
     "confidence": 0.95
    },
    {
     "id": "butterfly_wings__strange_attractor",
     "title": "Butterfly wings  ↔  Strange attractor",
     "a": "Butterfly wing pattern formation: pigmentation fields shaped by reaction-diffusion dynamics",
     "aShort": "Butterfly wing pattern formation",
     "b": "Chaos theory: strange attractors and Lyapunov exponents in nonlinear dynamical systems",
     "bShort": "Chaos theory",
     "rule": "Turing reaction-diffusion equations ∂u/∂t = D∇²u + f(u,v) produce spontaneous symmetry breaking; sensitive dependence on initial conditions creates the wing's aperiodic, self-organizing pattern",
     "confidence": 0.9
    },
    {
     "id": "spider_web__minimal_surface",
     "title": "Spider web  ↔  Minimal surface",
     "a": "Spider web geometry: radial threads with spiral capture silk minimizing thread length",
     "aShort": "Spider web geometry",
     "b": "Optimization and minimal surfaces: the web approximates a Steiner tree — the shortest network connecting anchor points",
     "bShort": "Optimization and minimal surfaces",
     "rule": "The web minimizes total thread length L = Σ |edge_i| subject to connectivity and load constraints; the radial-hub structure is a local minimum of the functional, analogous to soap-film minimal surfaces",
     "confidence": 0.88
    },
    {
     "id": "neural_network__graph_theory",
     "title": "Neural network  ↔  Graph theory",
     "a": "Biological neural networks: neurons as nodes, synapses as weighted directed edges",
     "aShort": "Biological neural networks",
     "b": "Graph theory: weighted directed graph G = (V, E, w) with adjacency matrix and spectral properties",
     "bShort": "Graph theory",
     "rule": "The connectome is a directed weighted graph; the graph Laplacian L = D - A governs signal propagation and its spectrum characterizes synchronizability and small-world topology",
     "confidence": 0.92
    },
    {
     "id": "quantum_spin__group_representation",
     "title": "Quantum spin  ↔  Group representation",
     "a": "Quantum spin of elementary particles: spin-1/2 fermions, spin-1 gauge bosons",
     "aShort": "Quantum spin of elementary particles",
     "b": "Representation theory of SU(2): irreducible representations labeled by half-integer j; spin states form a (2j+1)-dim vector space",
     "bShort": "Representation theory of SU(2)",
     "rule": "Spin is the eigenvalue spectrum of S² and S_z in the irreducible representation ρ_j: SU(2) → GL(V_j); the Pauli matrices σ_i realize the j=1/2 representation",
     "confidence": 0.99
    },
    {
     "id": "population_dynamics__lotka_volterra",
     "title": "Population dynamics  ↔  Lotka volterra",
     "a": "Predator-prey population cycles: lynx and hare boom-bust oscillations",
     "aShort": "Predator-prey population cycles",
     "b": "Differential equations: Lotka-Volterra system dx/dt = αx - βxy; dy/dt = δxy - γy with conserved quantity",
     "bShort": "Differential equations",
     "rule": "The nonlinear ODE system has a first integral H(x,y) = δx - γln(x) + βy - αln(y); equilibrium orbits in phase space are closed curves, predicting periodic population oscillations",
     "confidence": 0.94
    }
   ]
  },
  {
   "slug": "philosophy-language",
   "group": "original",
   "a": "philosophia",
   "b": "lingua",
   "title": "philosophia ↔ lingua",
   "isos": [
    {
     "id": "wittgenstein_games__speech_act_theory",
     "title": "Wittgenstein games  ↔  Speech act theory",
     "a": "Wittgenstein language games: meaning as use within a form of life",
     "aShort": "Wittgenstein language games",
     "b": "Speech act theory: utterances perform actions (locutionary, illocutionary, perlocutionary)",
     "bShort": "Speech act theory",
     "rule": "Meaning ≡ felicity-conditioned use; an utterance's force is determined by the game-rules of its context, mapping illocutionary force to Wittgensteinian rule-following",
     "confidence": 0.95
    },
    {
     "id": "saussure_signifier__platonic_forms",
     "title": "Saussure signifier  ↔  Platonic forms",
     "a": "Platonic forms: eternal, unchanging ideal archetypes of which particulars are shadows",
     "aShort": "Platonic forms",
     "b": "Saussure signifier/signified: the linguistic sign unites a sound-image to a concept by convention",
     "bShort": "Saussure signifier/signified",
     "rule": "Form : particular :: signified : signifier; both dichotomies separate the ideal (conceptual/formal) from the material (acoustic/particular) under an anchoring relation",
     "confidence": 0.87
    },
    {
     "id": "derrida_différance__semantic_indeterminacy",
     "title": "Derrida différance  ↔  Semantic indeterminacy",
     "a": "Derrida différance: meaning endlessly deferred through chains of signifiers, presence always postponed",
     "aShort": "Derrida différance",
     "b": "Semantic indeterminacy: word senses stabilize only through differential networks with no fixed referent",
     "bShort": "Semantic indeterminacy",
     "rule": "Deferral of presence ↔ differential semantics; the signified is itself always already a signifier, so meaning is produced by spacing and temporal delay",
     "confidence": 0.93
    },
    {
     "id": "heidegger_being__ontological_grammar",
     "title": "Heidegger being  ↔  Ontological grammar",
     "a": "Heidegger Being (Sein): the disclosedness of entities as such, structured by care and temporality",
     "aShort": "Heidegger Being",
     "b": "Ontological grammar: the deep case-role and aspectual skeleton sentences impose on states of affairs",
     "bShort": "Ontological grammar",
     "rule": "The grammar of disclosure ↔ the structure of Dasein's understanding; language is the 'house of Being,' so morphological categories echo ontological categories",
     "confidence": 0.86
    },
    {
     "id": "quine_indeterminacy__hermeneutic_circle",
     "title": "Quine indeterminacy  ↔  Hermeneutic circle",
     "a": "Quine indeterminacy of translation: no fact of the matter fixes a unique utterance-to-meaning map",
     "aShort": "Quine indeterminacy of translation",
     "b": "Hermeneutic circle: understanding the whole requires understanding parts, and vice versa, recursively",
     "bShort": "Hermeneutic circle",
     "rule": "Radical translation ↔ circular interpretation; both deny a foundational anchor, requiring holistic constraint satisfaction to stabilize meaning",
     "confidence": 0.89
    },
    {
     "id": "austin_performatives__pragmatics",
     "title": "Austin performatives  ↔  Pragmatics",
     "a": "Austin performatives: utterances that constitute the act they name (promising, naming, marrying)",
     "aShort": "Austin performatives",
     "b": "Pragmatics: language in use, indexed by context, speaker intention, and conversational maxims",
     "bShort": "Pragmatics",
     "rule": "Performative force ≡ pragmatic effect; an utterance's meaning is exhausted by what it accomplishes in a situated interaction",
     "confidence": 0.97
    },
    {
     "id": "frege_sense_reference__semantics",
     "title": "Frege sense reference  ↔  Semantics",
     "a": "Frege sense (Sinn) and reference (Bedeutung): the mode of presentation vs the object denoted",
     "aShort": "Frege sense",
     "b": "Semantics: the compositional mapping from syntactic structures to truth-conditional content",
     "bShort": "Semantics",
     "rule": "Sinn → intension (truth-function profile); Bedeutung → extension (referent); compositionality preserves sense under substitution",
     "confidence": 0.96
    },
    {
     "id": "whorf_sapir__epistemic_relativism",
     "title": "Whorf sapir  ↔  Epistemic relativism",
     "a": "Epistemic relativism: what counts as knowledge, evidence, or rationality is framework-relative",
     "aShort": "Epistemic relativism",
     "b": "Whorf-Sapir linguistic relativity: the grammatical categories of a language shape habitual cognition",
     "bShort": "Whorf-Sapir linguistic relativity",
     "rule": "Cognitive framework ↔ grammatical system; strong form: thought is bounded by language; weak form: language biases perception",
     "confidence": 0.85
    },
    {
     "id": "grice_implicature__logical_pragmatics",
     "title": "Grice implicature  ↔  Logical pragmatics",
     "a": "Grice implicature: conversational meaning beyond literal content, from cooperative principles",
     "aShort": "Grice implicature",
     "b": "Logical pragmatics: formal reconstruction of what speakers imply and hearers infer beyond entailment",
     "bShort": "Logical pragmatics",
     "rule": "Implicature ≡ defeasible inference under the Cooperative Principle and its maxims; cancelable but rationally reconstructable",
     "confidence": 0.94
    },
    {
     "id": "habermas_communicative_rationality__discourse_ethics",
     "title": "Habermas communicative rationality  ↔  Discourse ethics",
     "a": "Habermas communicative rationality: reason grounded in the validity claims of uncoerced discourse",
     "aShort": "Habermas communicative rationality",
     "b": "Discourse ethics: normative structure of argumentation — who may speak, with what force, under what conditions",
     "bShort": "Discourse ethics",
     "rule": "Communicative action ↔ ideal speech situation; rationality is the capacity to redeem validity claims through argument",
     "confidence": 0.91
    }
   ]
  },
  {
   "slug": "nature-music",
   "group": "original",
   "a": "natura",
   "b": "musica",
   "title": "natura ↔ musica",
   "isos": [
    {
     "id": "birdsong__melodic_ornamentation",
     "title": "Birdsong  ↔  Melodic ornamentation",
     "a": "Birdsong: learned and innate vocalisations of oscine passerines, consisting of motifs, syllables, and trills",
     "aShort": "Birdsong",
     "b": "Melodic ornamentation: grace notes, trills, turns, and appoggiaturas that decorate a cantabile line",
     "bShort": "Melodic ornamentation",
     "rule": "A birdsong motif maps to an ornamented interval: the intervallic leap encodes species identity just as a trill encodes stylistic identity; both are learned via imitation and display constrained variance",
     "confidence": 0.93
    },
    {
     "id": "cricket_stridulation__ostinato",
     "title": "Cricket stridulation  ↔  Ostinato",
     "a": "Cricket stridulation: sustained, periodic chirping produced by forewing file-and-scraper mechanism at a species-specific pulse rate",
     "aShort": "Cricket stridulation",
     "b": "Ostinato: a persistently repeated rhythmic or melodic pattern that underpins a composition",
     "bShort": "Ostinato",
     "rule": "The fixed pulse rate of stridulation maps isomorphically to an ostinato's period; both define a temporal grid against which variation is perceived, and both tolerate small tempo drift but not pattern disruption",
     "confidence": 0.9
    },
    {
     "id": "whale_song__long_form_phrasing",
     "title": "Whale song  ↔  Long form phrasing",
     "a": "Humpback whale song: hierarchical, seasonally evolving phrases assembled into themes lasting tens of minutes",
     "aShort": "Humpback whale song",
     "b": "Long-form phrasing: extended arching phrases (e.g., cantus firmus, lied, raga alap) that build across minutes",
     "bShort": "Long-form phrasing",
     "rule": "Whale theme ↔ musical phrase; whale hierarchy (unit→phrase→theme→song) ↔ musical hierarchy (note→phrase→section→movement); the slow formal evolution maps to the gradual modulation of a raga alap",
     "confidence": 0.88
    },
    {
     "id": "wind_in_trees__aleatoric_music",
     "title": "Wind in trees  ↔  Aleatoric music",
     "a": "Wind through trees: stochastic modulation of leaf resonances, amplitude and timing governed by turbulent airflow",
     "aShort": "Wind through trees",
     "b": "Aleatoric music: composition with controlled chance, where performers choose within bounded parameters set by the composer",
     "bShort": "Aleatoric music",
     "rule": "Turbulent boundary conditions ↔ composer-specified probability ranges; the resulting stochastic field of leaf sounds maps to an indeterminate texture of performer-chosen events, both globally shaped yet locally free",
     "confidence": 0.85
    },
    {
     "id": "water_flow__legato_phrasing",
     "title": "Water flow  ↔  Legato phrasing",
     "a": "Water flow: laminar streamlines that join and part smoothly around obstacles, conserving mass and momentum",
     "aShort": "Water flow",
     "b": "Legato phrasing: smoothly connected notes with minimal articulatory gaps, continuous motion",
     "bShort": "Legato phrasing",
     "rule": "A streamline maps to a legato phrase; the continuity equation (∇·v=0) maps to the absence of articulation gaps; obstacles produce eddies just as cadences produce gentle phrase breaks",
     "confidence": 0.87
    },
    {
     "id": "thunder__percussion_dynamics",
     "title": "Thunder  ↔  Percussion dynamics",
     "a": "Thunder: abrupt atmospheric expansion from lightning heating, producing impulsive broadband sound with exponential decay",
     "aShort": "Thunder",
     "b": "Percussion and dynamics: struck instruments whose envelope is attack + decay, and the dramatic use of loudness as a structural force",
     "bShort": "Percussion and dynamics",
     "rule": "A thunderclap envelope (impulse → exponential decay) maps to a percussion hit; the frequency-dependent attenuation with distance maps to the orchestral use of dynamics to control perceived nearness and weight",
     "confidence": 0.92
    },
    {
     "id": "seasonal_cycle__sonata_form",
     "title": "Seasonal cycle  ↔  Sonata form",
     "a": "Seasonal cycle: annual oscillation between dormancy (winter), renewal (spring), maturation (summer), and senescence (autumn)",
     "aShort": "Seasonal cycle",
     "b": "Sonata form: exposition (theme statement) → development (transformation) → recapitulation (return, transformed) → coda",
     "bShort": "Sonata form",
     "rule": "Spring's renewal ↔ exposition; summer's intensification ↔ development; autumn's resolution and winter's cadence ↔ recapitulation; the year's return is a tonal return — the same cycle, transformed by having been lived",
     "confidence": 0.89
    },
    {
     "id": "cardiac_rhythm__pulse_beat",
     "title": "Cardiac rhythm  ↔  Pulse beat",
     "a": "Cardiac rhythm: autorhythmic sinoatrial node firing, with periodicity, accentuation (systole), and entrainment to demand",
     "aShort": "Cardiac rhythm",
     "b": "Pulse and beat: the regular metrical grid with accented and unaccented beats, accelerando/ritardando under expressive demand",
     "bShort": "Pulse and beat",
     "rule": "The SA node's interbeat interval maps to the musical tactus; systolic accent maps to downbeat; entrainment to autonomic demand maps to tempo rubato and accelerando",
     "confidence": 0.96
    },
    {
     "id": "fibonacci_petals__golden_proportion",
     "title": "Fibonacci petals  ↔  Golden proportion",
     "a": "Fibonacci numbers in flower petals and phyllotaxis: spiral arrangements and petal counts cluster on the Fibonacci sequence, converging to the golden angle",
     "aShort": "Fibonacci numbers in flower petals and…",
     "b": "Golden ratio in musical proportion: phrase lengths, climactic placement, and proportional tempo relationships that approximate φ",
     "bShort": "Golden ratio in musical proportion",
     "rule": "The golden angle 137.5° and Fibonacci petal counts map to musical proportional schemes (e.g., Béla Bartók's φ-based phrase lengths); both realise optimal packing / maximal contrast without periodic collision",
     "confidence": 0.86
    },
    {
     "id": "tectonic_plates__harmonic_progression",
     "title": "Tectonic plates  ↔  Harmonic progression",
     "a": "Tectonic plate motion: slow accumulation of stress at plate boundaries, released as earthquakes when friction is overcome, in a stick-slip cycle",
     "aShort": "Tectonic plate motion",
     "b": "Harmonic progression and tension-release: the build-up and resolution of harmonic tension through dominant–tonic and chromatic voice-leading",
     "bShort": "Harmonic progression and tension-release",
     "rule": "Stress accumulation at a fault ↔ harmonic tension built by prolongation of a dominant; rupture / earthquake ↔ cadential resolution; the seismic recurrence interval maps to the cadential period of a tonal work",
     "confidence": 0.87
    }
   ]
  },
  {
   "slug": "technology-math",
   "group": "original",
   "a": "technologia",
   "b": "mathematica",
   "title": "technologia ↔ mathematica",
   "isos": [
    {
     "id": "boolean_algebra__digital_circuits",
     "title": "Boolean algebra  ↔  Digital circuits",
     "a": "Digital circuits: logic gates implementing boolean operations on bits",
     "aShort": "Digital circuits",
     "b": "Boolean algebra: two-valued lattice with AND, OR, NOT",
     "bShort": "Boolean algebra",
     "rule": "De Morgan's laws and boolean identities map directly to gate equivalence: NOT(A AND B) ≡ (NOT A) OR (NOT B); every combinational circuit is a boolean formula made physical",
     "confidence": 0.99
    },
    {
     "id": "finite_state_machine__cpu_design",
     "title": "Finite state machine  ↔  CPU design",
     "a": "CPU control unit: a finite state machine drives the fetch-decode-execute cycle through clocked state transitions",
     "aShort": "CPU control unit",
     "b": "Finite state machine (FSM): (Q, Σ, δ, q₀, F) — states, alphabet, transition function, initial, accept states",
     "bShort": "Finite state machine",
     "rule": "The control unit's state register + next-state logic = an FSM; each instruction maps to a state path through the transition graph δ",
     "confidence": 0.97
    },
    {
     "id": "graph_algorithms__network_routing",
     "title": "Graph algorithms  ↔  Network routing",
     "a": "Network routing: OSPF/IS-IS compute shortest paths across a topology graph of routers and links",
     "aShort": "Network routing",
     "b": "Weighted graph G=(V,E,w): shortest-path algorithms (Dijkstra, Bellman-Ford, A*) find minimum-cost paths",
     "bShort": "Weighted graph G=(V,E,w)",
     "rule": "A network is a weighted graph where nodes = routers, edges = links, weights = cost/metric; routing protocols compute the shortest-path tree rooted at each node",
     "confidence": 0.98
    },
    {
     "id": "information_theory__data_compression",
     "title": "Information theory  ↔  Data compression",
     "a": "Data compression: Huffman coding, arithmetic coding, LZW approach the entropy limit for symbol streams",
     "aShort": "Data compression",
     "b": "Shannon entropy H(X) = -Σ p(x) log p(x); source coding theorem sets the lower bound on lossless compression",
     "bShort": "Shannon entropy H(X) = -Σ p(x) log p(x)…",
     "rule": "The expected code length L ≥ H(X) with equality iff the code is optimal; compression exploits the statistical redundancy of the source",
     "confidence": 0.96
    },
    {
     "id": "linear_algebra__3d_graphics_matrices",
     "title": "Linear algebra  ↔  3d graphics matrices",
     "a": "3D computer graphics: rotation, translation, scaling, and perspective projection expressed as 4×4 homogeneous matrices",
     "aShort": "3D computer graphics",
     "b": "Linear algebra: vector spaces, matrix operations, affine and projective transformations",
     "bShort": "Linear algebra",
     "rule": "Every 3D transformation is a linear map in homogeneous coordinates; composition of transforms = matrix multiplication in GL(4,R)",
     "confidence": 0.97
    },
    {
     "id": "probability_theory__machine_learning",
     "title": "Probability theory  ↔  Machine learning",
     "a": "Machine learning: models learn by minimizing expected loss; training is stochastic optimization over a data distribution",
     "aShort": "Machine learning",
     "b": "Probability theory: random variables, distributions, Bayesian inference, expectation, variance",
     "bShort": "Probability theory",
     "rule": "Empirical risk minimization approximates expected loss L(θ) = E[ℓ(f_θ(x), y)]; gradient descent follows the negative gradient of the empirical expectation",
     "confidence": 0.95
    },
    {
     "id": "automata_theory__compilers_parsers",
     "title": "Automata theory  ↔  Compilers parsers",
     "a": "Compilers: lexers scan via DFA; parsers build syntax trees via context-free grammar (LL, LR, LALR)",
     "aShort": "Compilers",
     "b": "Formal language hierarchy: regular (DFA/NFA), context-free (PDA), context-sensitive; parse trees as derivations",
     "bShort": "Formal language hierarchy",
     "rule": "Lexing = DFA execution on the character stream; parsing = pushdown automaton deriving the parse tree via grammar productions; each grammar production is a rewrite rule",
     "confidence": 0.98
    },
    {
     "id": "error_correcting_codes__algebraic_coding",
     "title": "Error correcting codes  ↔  Algebraic coding",
     "a": "Error-correcting codes: Hamming, Reed-Solomon, LDPC, and turbo codes detect and correct transmission errors",
     "aShort": "Error-correcting codes",
     "b": "Algebraic coding theory: linear codes over GF(q), minimum distance, generator and parity-check matrices",
     "bShort": "Algebraic coding theory",
     "rule": "A code C ⊆ GF(q)^n with minimum distance d corrects ⌊(d-1)/2⌋ errors; the generator matrix G encodes, the parity-check matrix H verifies: Hx^T = 0 iff x ∈ C",
     "confidence": 0.94
    },
    {
     "id": "cryptography__number_theory",
     "title": "Cryptography  ↔  Number theory",
     "a": "Cryptography: RSA, Diffie-Hellman, ECDSA rely on the computational hardness of factoring and the discrete log problem",
     "aShort": "Cryptography",
     "b": "Number theory: modular arithmetic, primality, discrete logarithm, elliptic curves over finite fields",
     "bShort": "Number theory",
     "rule": "RSA: c = m^e mod n; security rests on factoring n = pq being hard. ECDLP: given G, kG, finding k is infeasible — the discrete log assumption on elliptic curves",
     "confidence": 0.93
    },
    {
     "id": "signal_processing__fourier_analysis",
     "title": "Signal processing  ↔  Fourier analysis",
     "a": "Digital signal processing: FFT hardware, audio/image codecs, radar, and software-defined radio all compute spectra and filter via convolution",
     "aShort": "Digital signal processing",
     "b": "Fourier analysis: the DFT decomposes a discrete signal into orthogonal frequency components; convolution theorem links time and frequency domains",
     "bShort": "Fourier analysis",
     "rule": "DFT: X[k] = Σ x[n] e^{-2πikn/N}; the FFT computes it in O(N log N); filtering is pointwise multiplication in the frequency domain via the convolution theorem",
     "confidence": 0.96
    }
   ]
  },
  {
   "slug": "medicine-nature",
   "group": "original",
   "a": "medicina",
   "b": "natura",
   "title": "medicina ↔ natura",
   "isos": [
    {
     "id": "immune_system__ecological_balance",
     "title": "Immune system  ↔  Ecological balance",
     "a": "Immune system: self/non-self recognition, T-cell and B-cell populations, clonal selection, immune memory",
     "aShort": "Immune system",
     "b": "Ecological balance: predator-prey dynamics, species populations, competitive exclusion, succession, equilibrium after disturbance",
     "bShort": "Ecological balance",
     "rule": "Clonal selection in immunity ≅ Lotka-Volterra population dynamics in ecology; both are self-regulating systems where diversity confers stability and perturbation provokes a return to equilibrium",
     "confidence": 0.9
    },
    {
     "id": "neural_pathways__mycelial_networks",
     "title": "Neural pathways  ↔  Mycelial networks",
     "a": "Neural pathways: neurons, synapses, action potentials, Hebbian strengthening, parallel distributed processing",
     "aShort": "Neural pathways",
     "b": "Mycelial networks: fungal hyphae forming branching webs that route nutrients across the forest floor, strengthening well-used paths",
     "bShort": "Mycelial networks",
     "rule": "Both are adaptive transport networks where usage strengthens connectivity; the Hebbian rule 'neurons that fire together wire together' ≅ mycelial reinforcement of high-flow nutrient channels",
     "confidence": 0.89
    },
    {
     "id": "circulatory_system__river_branching",
     "title": "Circulatory system  ↔  River branching",
     "a": "Circulatory system: arteries, capillaries, veins; branching from large to small with Murray's law r³_branch = r³_1 + r³_2",
     "aShort": "Circulatory system",
     "b": "River branching: drainage basins bifurcate from main trunk to tributaries following Horton's laws and the same power-law scaling",
     "bShort": "River branching",
     "rule": "Murray's law for vessels ≅ Hack's law for river networks: both minimize total hydraulic resistance subject to space-filling constraints, yielding fractal branching with dimension ≈ 3",
     "confidence": 0.93
    },
    {
     "id": "pharmacognosy__plant_chemistry",
     "title": "Pharmacognosy  ↔  Plant chemistry",
     "a": "Pharmacognosy: bioactive plant compounds (alkaloids, glycosides, terpenes) as the source and scaffold of pharmaceuticals",
     "aShort": "Pharmacognosy",
     "b": "Plant secondary metabolism: chemical defense and signaling compounds evolved in the arms race between plants and herbivores",
     "bShort": "Plant secondary metabolism",
     "rule": "A medicinal compound is an ecological signal repurposed: the alkaloid that deters a caterpillar becomes the drug that modulates a human receptor — same molecule, different recipient",
     "confidence": 0.91
    },
    {
     "id": "homeostasis__ecosystem_equilibrium",
     "title": "Homeostasis  ↔  Ecosystem equilibrium",
     "a": "Homeostasis: negative-feedback loops maintaining internal variables (pH, temperature, glucose) within narrow ranges",
     "aShort": "Homeostasis",
     "b": "Ecosystem equilibrium: feedback between populations and resources maintaining a dynamic steady state across biotic and abiotic factors",
     "bShort": "Ecosystem equilibrium",
     "rule": "Both are negative-feedback control systems: deviation from set-point triggers a corrective response; the Lotka-Volterra equilibrium ≅ the glucose-insulin feedback loop",
     "confidence": 0.92
    },
    {
     "id": "bone_structure__crystallography",
     "title": "Bone structure  ↔  Crystallography",
     "a": "Bone structure: hydroxyapatite Ca₁₀(PO₄)₆(OH)₂ biomineral on a collagen scaffold, hierarchical from nano-fibrils to osteons",
     "aShort": "Bone structure",
     "b": "Crystallography: periodic lattices, space-group symmetry, unit cells, and the hierarchical self-assembly of minerals",
     "bShort": "Crystallography",
     "rule": "Hydroxyapatite is a crystalline lattice with hexagonal space group P6₃/m; bone is a biomineral composite whose hierarchical organization ≅ the multiscale structure of self-assembled crystals",
     "confidence": 0.88
    },
    {
     "id": "circadian_rhythm__seasonal_cycles",
     "title": "Circadian rhythm  ↔  Seasonal cycles",
     "a": "Circadian rhythm: SCN-driven ~24h clock, clock genes (CLOCK, BMAL1, PER, CRY), entrainment by light",
     "aShort": "Circadian rhythm",
     "b": "Seasonal cycles: Earth's axial tilt driving annual photoperiod changes that entrain plant flowering, animal migration, and dormancy",
     "bShort": "Seasonal cycles",
     "rule": "Circadian entrainment ≅ seasonal photoperiodism: both are self-sustaining oscillators entrained by an external zeitgeber (light); phase response curves govern both",
     "confidence": 0.95
    },
    {
     "id": "viral_replication__self_replicating_fractals",
     "title": "Viral replication  ↔  Self replicating fractals",
     "a": "Viral replication: virus hijacks host machinery to copy its genome and self-assemble capsids in an exponential cascade",
     "aShort": "Viral replication",
     "b": "Self-replicating fractals: structures (e.g., Mandelbrot iteration, L-systems) that generate copies of themselves at every scale, branching recursively",
     "bShort": "Self-replicating fractals",
     "rule": "Viral self-replication ≅ fractal iteration: both follow a recurrence v_{n+1} = F(v_n) producing exponential proliferation; the capsid self-assembly ≅ the recursive self-similarity of fractal generation",
     "confidence": 0.87
    },
    {
     "id": "dna_repair__error_correction_nature",
     "title": "DNA repair  ↔  Error correction nature",
     "a": "DNA repair: mismatch repair, nucleotide excision repair, double-strand break repair — enzymatic correction of replication errors",
     "aShort": "DNA repair",
     "b": "Error correction in nature: redundancy in genetic code (degenerate codons), checkpoint mechanisms, and redundancy in ecological systems as fault tolerance",
     "bShort": "Error correction in nature",
     "rule": "DNA mismatch repair ≅ error-correcting codes: both detect and correct errors via redundancy; the genetic code's 64→20 mapping is a degenerate code that buffers single-base errors",
     "confidence": 0.9
    },
    {
     "id": "stem_cells__regenerative_growth_plants",
     "title": "Stem cells  ↔  Regenerative growth plants",
     "a": "Stem cells: undifferentiated cells that both self-renew and differentiate into specialized lineages, maintaining tissue regeneration",
     "aShort": "Stem cells",
     "b": "Regenerative growth in plants: meristems — undifferentiated plant tissue that continuously produces roots, shoots, and leaves throughout life",
     "bShort": "Regenerative growth in plants",
     "rule": "Animal stem cell niche ≅ plant meristem: both are populations of undifferentiated, self-renewing cells whose fate is determined by positional signals; Wnt/Notch ≅ auxin/cytokinin gradients",
     "confidence": 0.94
    }
   ]
  },
  {
   "slug": "history-music",
   "group": "original",
   "a": "historia",
   "b": "musica",
   "title": "historia ↔ musica",
   "isos": [
    {
     "id": "baroque_absolutism__fugue",
     "title": "Baroque absolutism  ↔  Fugue",
     "a": "Baroque era: absolutist order, layered court hierarchy, systematic ornamentation",
     "aShort": "Baroque era",
     "b": "Fugue: contrapuntal form with subject, answer, and layered voices under a single governing tonic",
     "bShort": "Fugue",
     "rule": "The many voices of the fugue mirror the many estates of the Baroque polity: each autonomous yet subordinated to a single sovereign subject (tonic/monarch)",
     "confidence": 0.96
    },
    {
     "id": "renaissance_humanism__polyphonic_motet",
     "title": "Renaissance humanism  ↔  Polyphonic motet",
     "a": "Renaissance: humanism, revival of antiquity, plurality of independent voices in society",
     "aShort": "Renaissance",
     "b": "Polyphonic motet: several equally valued melodic lines, each text-bearing, woven in balanced counterpoint",
     "bShort": "Polyphonic motet",
     "rule": "The egalitarian independence of the motet's voices mirrors the Renaissance valuation of the individual human voice; no single line dominates",
     "confidence": 0.94
    },
    {
     "id": "enlightenment_reason__sonata_form",
     "title": "Enlightenment reason  ↔  Sonata form",
     "a": "Enlightenment: rationalism, systematic argument, balance of powers, logical exposition",
     "aShort": "Enlightenment",
     "b": "Sonata form: exposition–development–recapitulation as rational structural argument with thematic thesis, antithesis, and resolution",
     "bShort": "Sonata form",
     "rule": "Sonata form enacts the Enlightenment's discursive logic: a theme is stated, tested through modulation, and rationally restated in the home key",
     "confidence": 0.95
    },
    {
     "id": "romantic_individualism__program_music",
     "title": "Romantic individualism  ↔  Program music",
     "a": "Romantic era: individual feeling, narrative self-expression, the cult of the hero",
     "aShort": "Romantic era",
     "b": "Program music: instrumental music that tells an extramusical story, conveying narrative and emotion without words",
     "bShort": "Program music",
     "rule": "The Romantic elevation of personal narrative maps to program music's rejection of abstract form in favor of storytelling content",
     "confidence": 0.92
    },
    {
     "id": "wwi_crisis__atonality",
     "title": "Wwi crisis  ↔  Atonality",
     "a": "First World War: collapse of old order, shattering of teleological optimism, crisis of Western civilization",
     "aShort": "First World War",
     "b": "Atonality and the Second Viennese School: abandonment of tonal center, dissonance as structural norm",
     "bShort": "Atonality and the Second Viennese School",
     "rule": "The dissolution of the tonal center is the audible image of the dissolution of the political and moral center of Europe",
     "confidence": 0.93
    },
    {
     "id": "civil_rights__spirituals_gospel",
     "title": "Civil rights  ↔  Spirituals gospel",
     "a": "Civil Rights movement: collective struggle for dignity, communal solidarity under oppression, faith as resistance",
     "aShort": "Civil Rights movement",
     "b": "African American spirituals and gospel: communal song as encoded testimony, call-and-response as collective voice",
     "bShort": "African American spirituals and gospel",
     "rule": "The call-and-response structure and coded meaning of spirituals maps the communal organizing structure of the Civil Rights movement",
     "confidence": 0.9
    },
    {
     "id": "french_revolution__beethoven_heroic",
     "title": "French revolution  ↔  Beethoven heroic",
     "a": "French Revolution: overthrow of old order, heroic individualism, transformation of political subject",
     "aShort": "French Revolution",
     "b": "Beethoven's heroic period: expansion of scale, dramatic struggle-to-triumph narrative (Eroica, Fifth Symphony)",
     "bShort": "Beethoven's heroic period",
     "rule": "Beethoven's heroic works embody the Revolutionary ideal of the individual who reshapes history through struggle; form becomes political action",
     "confidence": 0.95
    },
    {
     "id": "industrial_revolution__mechanical_ostinato",
     "title": "Industrial revolution  ↔  Mechanical ostinato",
     "a": "Industrial Revolution: mechanization of labor, repetitive mass production, the rhythm of the machine",
     "aShort": "Industrial Revolution",
     "b": "Mechanical rhythm and ostinato: persistent repeated patterns, rhythmic regularity as structural engine (e.g., Honegger, Varèse)",
     "bShort": "Mechanical rhythm and ostinato",
     "rule": "The relentless ostinato maps the repetitive precision of industrial production; the machine's pulse becomes musical meter",
     "confidence": 0.89
    },
    {
     "id": "cold_war__serialism",
     "title": "Cold war  ↔  Serialism",
     "a": "Cold War: total systemic control, mutually assured anxiety, the logic of deterrence and enumeration",
     "aShort": "Cold War",
     "b": "Serialism: total organization of pitch, rhythm, and dynamics under a controlling series; Schoenberg, Babbitt, Boulez",
     "bShort": "Serialism",
     "rule": "Total serial control over every musical parameter mirrors the Cold War logic of total systemic control and calculated, exhaustive order",
     "confidence": 0.91
    },
    {
     "id": "ancient_greek_modes__gregorian_chant",
     "title": "Ancient greek modes  ↔  Gregorian chant",
     "a": "Ancient Greek modal theory and its transmission through late antiquity into medieval Christendom",
     "aShort": "Ancient Greek modal theory and its…",
     "b": "Gregorian chant modal system: eight church modes descended, via Boethius, from the Greek tonoi",
     "bShort": "Gregorian chant modal system",
     "rule": "The church modes preserve a transformed trace of the Greek modal system; the liturgy inherits the speculative music theory of antiquity",
     "confidence": 0.88
    }
   ]
  },
  {
   "slug": "philosophy-music",
   "group": "original",
   "a": "philosophia",
   "b": "musica",
   "title": "philosophia ↔ musica",
   "isos": [
    {
     "id": "pythagorean_spheres__tonal_harmony",
     "title": "Pythagorean spheres  ↔  Tonal harmony",
     "a": "Pythagorean harmony of the spheres: the cosmos is governed by integer ratios, and music is audible number",
     "aShort": "Pythagorean harmony of the spheres",
     "b": "Tonal harmony: consonance defined by simple integer frequency ratios (octave 2:1, fifth 3:2, fourth 4:3)",
     "bShort": "Tonal harmony",
     "rule": "The Pythagorean insight that consonance arises from small-integer ratios is the foundational axiom of tonal harmony; the cosmos and the scale share one arithmetic",
     "confidence": 0.98
    },
    {
     "id": "nietzsche_apollonian_dionysian__classical_romantic",
     "title": "Nietzsche apollonian dionysian  ↔  Classical romantic",
     "a": "Nietzsche's Apollonian/Dionysian duality: form, measure, individuation vs. intoxication, dissolution, primal unity",
     "aShort": "Nietzsche's Apollonian/Dionysian duality",
     "b": "Classical/Romantic duality: formal clarity and balanced structure vs. expressive excess and formal dissolution",
     "bShort": "Classical/Romantic duality",
     "rule": "The Apollonian maps to classical form (Mozart, early Beethoven) and the Dionysian to Romantic excess (late Beethoven, Wagner, Tristan)",
     "confidence": 0.96
    },
    {
     "id": "schopenhauer_will__melodic_drive",
     "title": "Schopenhauer will  ↔  Melodic drive",
     "a": "Schopenhauer's Will: blind striving that objectifies itself through all phenomena; music is the most direct copy of the Will itself",
     "aShort": "Schopenhauer's Will",
     "b": "Melodic drive: the forward-striving, goal-directed motion of melody as the audible image of blind volitional striving toward a tonic goal",
     "bShort": "Melodic drive",
     "rule": "Schopenhauer declares music alone copies the Will directly, not its ideas; melodic striving toward resolution is the audible signature of the Will's unrest",
     "confidence": 0.97
    },
    {
     "id": "hegel_dialectic__sonata_form",
     "title": "Hegel dialectic  ↔  Sonata form",
     "a": "Hegel's dialectic: thesis → antithesis → synthesis, the self-development of the concept through contradiction",
     "aShort": "Hegel's dialectic",
     "b": "Sonata form: exposition (thesis) → development (antithesis through modulation/fragmentation) → recapitulation (synthesis, reconciled in the home key)",
     "bShort": "Sonata form",
     "rule": "Sonata form enacts a dialectic: the second key area contradicts the first, the development works through the contradiction, and the recapitulation sublates it",
     "confidence": 0.95
    },
    {
     "id": "adorno_negative_dialectics__atonality",
     "title": "Adorno negative dialectics  ↔  Atonality",
     "a": "Adorno's negative dialectics: refusal of synthesis, preservation of contradiction, critique of identity-thinking",
     "aShort": "Adorno's negative dialectics",
     "b": "Atonality: refusal of tonal synthesis, preservation of dissonance, critique of the reconciling tonic",
     "bShort": "Atonality",
     "rule": "Atonal music enacts negative dialectics by refusing the totalizing closure that tonal resolution would impose; dissonance is preserved, not sublated",
     "confidence": 0.93
    },
    {
     "id": "confucian_ritual_music__ceremonial_function",
     "title": "Confucian ritual music  ↔  Ceremonial function",
     "a": "Confucian doctrine of ritual music (礼乐): music and rite together cultivate virtue and order the polity; music completes what rite begins",
     "aShort": "Confucian doctrine of ritual music",
     "b": "Ceremonial function of music: music as a tool of ethical and social ordering, integral to ritual, not autonomous art",
     "bShort": "Ceremonial function of music",
     "rule": "Confucius holds that music (yue) and rite (li) are inseparable; the formal structure of ritual music maps the ethical structure of the well-ordered state",
     "confidence": 0.9
    },
    {
     "id": "stoic_tranquility__minimalism",
     "title": "Stoic tranquility  ↔  Minimalism",
     "a": "Stoic ataraxia: tranquility through acceptance of what cannot be changed, discipline of attention, reduction of desire",
     "aShort": "Stoic ataraxia",
     "b": "Minimalism: repetition, gradual process, acceptance of sustained texture, reduction of expressive will (Reich, Glass, Pärt)",
     "bShort": "Minimalism",
     "rule": "Minimalist repetition enacts Stoic acceptance: the listener's struggle against the sustained pattern gives way to tranquility through disciplined attention",
     "confidence": 0.89
    },
    {
     "id": "buddhist_impermanence__variation_form",
     "title": "Buddhist impermanence  ↔  Variation form",
     "a": "Buddhist doctrine of impermanence (anicca): all conditioned things arise and pass; identity is process, not substance",
     "aShort": "Buddhist doctrine of impermanence",
     "b": "Variation form: a theme arises, transforms, and dissolves; identity is preserved through change, not despite it",
     "bShort": "Variation form",
     "rule": "Variation form makes impermanence audible: the theme is never a fixed substance but a process that persists precisely through its transformations",
     "confidence": 0.91
    },
    {
     "id": "existential_freedom__improvisation",
     "title": "Existential freedom  ↔  Improvisation",
     "a": "Existentialist freedom: existence precedes essence; the subject constitutes itself through choice in each moment without predetermined structure",
     "aShort": "Existentialist freedom",
     "b": "Improvisation (esp. jazz): the performer constitutes the work through free choice in real time, structure emerging from commitment rather than score",
     "bShort": "Improvisation",
     "rule": "Improvisation enacts existential freedom: each note is a choice that constitutes the self of the performance, with no pre-written essence to follow",
     "confidence": 0.92
    },
    {
     "id": "heraclitus_flux__continuous_variation",
     "title": "Heraclitus flux  ↔  Continuous variation",
     "a": "Heraclitus: everything flows (panta rhei); strife and becoming are primary; identity is a river one cannot step into twice",
     "aShort": "Heraclitus",
     "b": "Continuous variation and development: music that never repeats, constantly transforming its material (late Beethoven, Liszt, continuous development)",
     "bShort": "Continuous variation and development",
     "rule": "Continuous variation makes Heraclitean flux audible: the musical substance is always becoming, never resting in a fixed identity",
     "confidence": 0.9
    }
   ]
  },
  {
   "slug": "code-math",
   "group": "coda",
   "a": "coda",
   "b": "mathematica",
   "title": "coda ↔ mathematica",
   "isos": [
    {
     "id": "turing_machine__algorithm",
     "title": "Turing machine  ↔  Algorithm",
     "a": "Algorithm: a finite sequence of computational steps that transforms input to output, executable on a universal machine",
     "aShort": "Algorithm",
     "b": "Turing machine: (Q, Σ, Γ, δ, q₀, F) — a formal model of computation with tape, head, states, and transition function",
     "bShort": "Turing machine",
     "rule": "Church-Turing thesis: every effectively calculable function is computable by a Turing machine; every algorithm is a Turing-machine program, and every Turing machine can be simulated by a program",
     "confidence": 0.99
    },
    {
     "id": "lambda_calculus__functional_programming",
     "title": "Lambda calculus  ↔  Functional programming",
     "a": "Functional programming: pure functions, higher-order combinators, lazy evaluation, and immutability in languages like Haskell and Lisp",
     "aShort": "Functional programming",
     "b": "λ-calculus: a formal system based on function abstraction (λx.M) and application (M N); terms reduced via β-reduction",
     "bShort": "λ-calculus",
     "rule": "λ-abstraction ↔ function definition; β-reduction ↔ function application; currying and closures are direct implementations of λ-calculus semantics",
     "confidence": 0.98
    },
    {
     "id": "type_theory__static_typing",
     "title": "Type theory  ↔  Static typing",
     "a": "Static type systems: compile-time type checking in languages like Haskell, Rust, and TypeScript; types prevent invalid operations before runtime",
     "aShort": "Static type systems",
     "b": "Type theory: a formal system where terms are classified by types; the Curry-Howard correspondence maps propositions to types and proofs to programs",
     "bShort": "Type theory",
     "rule": "Curry-Howard isomorphism: every type is a theorem, every program is a proof; type inhabitation = proof existence; a well-typed program is a constructive proof of its specification",
     "confidence": 0.97
    },
    {
     "id": "recursive_function__recursion",
     "title": "Recursive function  ↔  Recursion",
     "a": "Recursion in code: a function that calls itself with a smaller subproblem until reaching a base case; the fundamental control-flow pattern in divide-and-conquer and tree traversal",
     "aShort": "Recursion in code",
     "b": "Recursive function theory: partial recursive functions defined by composition, primitive recursion, and minimization (μ); the μ-recursive functions coincide with the Turing-computable functions",
     "bShort": "Recursive function theory",
     "rule": "Primitive recursion f(n+1, x) = g(n, f(n, x)) maps directly to recursive function definitions with base cases; every recursive function is a μ-recursive function and vice versa under the Church-Turing thesis",
     "confidence": 0.96
    },
    {
     "id": "automata__regex_engine",
     "title": "Automata  ↔  Regex engine",
     "a": "Regex/pattern matching engines: regular expression libraries compile patterns to DFA/NFA or backtracking matchers for text search and validation",
     "aShort": "Regex/pattern matching engines",
     "b": "Automata theory: finite automata (DFA/NFA) recognize exactly the regular languages; regular expressions denote the same class via Kleene's theorem",
     "bShort": "Automata theory",
     "rule": "Kleene's theorem: regular expressions and finite automata denote the same language class; a regex compiles to an automaton that accepts exactly its denotation",
     "confidence": 0.97
    },
    {
     "id": "category_theory__monads",
     "title": "Category theory  ↔  Monads",
     "a": "Monads in functional programming: computational context wrappers (Maybe, List, IO, State) with bind (>>=) and return, sequencing effectful computations",
     "aShort": "Monads in functional programming",
     "b": "Category theory: monads (T, η, μ) as endofunctors with natural transformations unit and multiplication satisfying associativity and identity laws",
     "bShort": "Category theory",
     "rule": "A monad in FP is a monad in the category of types and functions: return = η (unit), bind = μ ∘ T(f) (Kleisli extension); the monad laws are exactly associativity and unitality",
     "confidence": 0.94
    },
    {
     "id": "graph_theory__data_structures",
     "title": "Graph theory  ↔  Data structures",
     "a": "Tree/list/graph data structures: linked lists, binary trees, adjacency lists, hash maps — all graph-based containers with traversal and connectivity operations",
     "aShort": "Tree/list/graph data structures",
     "b": "Graph theory: G=(V,E) with vertices, edges, and properties (directed/undirected, weighted, cyclic); trees and lists are restricted graphs",
     "bShort": "Graph theory",
     "rule": "Every linked structure is a graph: a linked list is a path graph, a tree is an acyclic connected graph, a hash map is a bipartite incidence structure; traversal algorithms are graph walks",
     "confidence": 0.96
    },
    {
     "id": "boolean_logic__control_flow",
     "title": "Boolean logic  ↔  Control flow",
     "a": "Control flow: if/else branching, boolean expressions, short-circuit evaluation, and conditional logic that determines execution paths",
     "aShort": "Control flow",
     "b": "Boolean algebra: a complemented distributive lattice with operations ∧ (AND), ∨ (OR), ¬ (NOT); Boolean ring with XOR as addition and AND as multiplication",
     "bShort": "Boolean algebra",
     "rule": "Every if/else is a boolean expression evaluated to a truth value selecting a branch; De Morgan's laws optimize compound conditions; boolean algebra governs all conditional control flow",
     "confidence": 0.97
    },
    {
     "id": "complexity_theory__big_o",
     "title": "Complexity theory  ↔  Big o",
     "a": "Big-O analysis: asymptotic complexity classification of algorithms — O(n), O(n log n), O(n²), O(2ⁿ) — measuring growth rate as input size increases",
     "aShort": "Big-O analysis",
     "b": "Computational complexity theory: classification of problems by resource bounds (time, space); P, NP, PSPACE, EXPTIME; the Cook-Levin theorem and NP-completeness",
     "bShort": "Computational complexity theory",
     "rule": "An algorithm's time complexity is its worst-case resource function in asymptotic notation; O(f(n)) bounds the growth rate; complexity classes classify the problems solvable within those bounds",
     "confidence": 0.95
    },
    {
     "id": "set_theory__collections",
     "title": "Set theory  ↔  Collections",
     "a": "Set/dict/collection types: Python sets, dicts, JavaScript Maps/Sets, Java collections — containers with membership, union, intersection, and key-value operations",
     "aShort": "Set/dict/collection types",
     "b": "Set theory: sets, subsets, unions, intersections, differences, power sets; ZFC axioms; functions as sets of ordered pairs",
     "bShort": "Set theory",
     "rule": "A set/dict is a computable set: membership test is the characteristic function, union/intersection/difference implement set operations, dict keys form a set with value annotations",
     "confidence": 0.93
    }
   ]
  },
  {
   "slug": "code-music",
   "group": "coda",
   "a": "coda",
   "b": "musica",
   "title": "coda ↔ musica",
   "isos": [
    {
     "id": "algorithmic_composition__code_as_score",
     "title": "Algorithmic composition  ↔  Code as score",
     "a": "Algorithmic composition: code that generates musical output, treating program logic as a compositional score",
     "aShort": "Algorithmic composition",
     "b": "Code as musical score: the program's control flow read as a sequence of sonic events with timing, dynamics, and phrasing",
     "bShort": "Code",
     "rule": "A program's instruction sequence is isomorphic to a musical score's event sequence: each statement ↔ each note/rest, loop ↔ repeat, conditional ↔ da-capo/alternative-ending; execution order ↔ temporal unfolding",
     "confidence": 0.94
    },
    {
     "id": "midi_encoding__digital_audio",
     "title": "Midi encoding  ↔  Digital audio",
     "a": "MIDI protocol encoding: digital message stream (note-on/note-off, velocity, channel) as a symbolic music representation",
     "aShort": "MIDI protocol encoding",
     "b": "Digital audio encoding: waveform sampling at fixed rate, quantized amplitude — the continuous sound rendered as discrete code",
     "bShort": "Digital audio encoding",
     "rule": "MIDI messages form a discrete event grammar mapping to audio synthesis parameters; sample rate f_s ↔ temporal resolution, bit depth ↔ dynamic resolution; the codec is the isomorphism",
     "confidence": 0.96
    },
    {
     "id": "recursive_structure__canon_fugue",
     "title": "Recursive structure  ↔  Canon fugue",
     "a": "Recursive code structure: function calling itself with modified arguments, base case terminating the call stack",
     "aShort": "Recursive code structure",
     "b": "Canon and fugue form: a theme stated then imitated at temporal offsets, pitch transpositions, and inversions until closure",
     "bShort": "Canon and fugue form",
     "rule": "Recursive call ↔ canon entry: each recursive invocation transposes the theme (by argument change ↔ pitch/time offset); the base case ↔ the final entry that resolves the structure; the call stack ↔ the layered voices",
     "confidence": 0.92
    },
    {
     "id": "fft__audio_dsp",
     "title": "Fft  ↔  Audio dsp",
     "a": "FFT (Fast Fourier Transform) algorithm: O(n log n) computation converting time-domain samples to frequency-domain spectrum",
     "aShort": "FFT (Fast Fourier Transform) algorithm",
     "b": "Audio DSP processing: spectral filtering, convolution reverb, phase vocoder time-stretching — all operating in the frequency domain the FFT reveals",
     "bShort": "Audio DSP processing",
     "rule": "The FFT converts a discrete time signal to its frequency representation; every spectral audio effect (EQ, reverb, pitch-shift) is a transformation in this frequency space, making the FFT the bridge between code and audible timbre",
     "confidence": 0.97
    },
    {
     "id": "pattern_matching__motivic_development",
     "title": "Pattern matching  ↔  Motivic development",
     "a": "Pattern matching algorithms: regex, string search, structural pattern matching that identifies and extracts recurring sub-structures",
     "aShort": "Pattern matching algorithms",
     "b": "Motivic development: identification, transformation, and recombination of a short melodic/rhythmic motive throughout a composition",
     "bShort": "Motivic development",
     "rule": "A motif is a pattern in the musical signal; motivic development (repetition, sequence, fragmentation, augmentation) is pattern matching + transformation — the composer's ear is a regex engine over pitch-rhythm space",
     "confidence": 0.9
    },
    {
     "id": "state_machine__musical_form",
     "title": "State machine  ↔  Musical form",
     "a": "State machine: finite automaton with defined states and transition rules governing movement between them",
     "aShort": "State machine",
     "b": "Musical form transitions: sonata-allegro (exposition→development→recapitulation), rondo (A-B-A-C-A), verse-chorus — formal states with transition rules",
     "bShort": "Musical form transitions",
     "rule": "Musical form is a finite state machine: each section (exposition, development, recapitulation) is a state; modulation and thematic return are state transitions governed by tonal and motivic transition rules",
     "confidence": 0.91
    },
    {
     "id": "seeded_rng__stochastic_composition",
     "title": "Seeded rng  ↔  Stochastic composition",
     "a": "Seeded random number generator: deterministic pseudo-random sequence reproducible from a seed value",
     "aShort": "Seeded random number generator",
     "b": "Stochastic / computer composition: algorithmic music using controlled randomness (Xenakis, Cage) where a seed determines the full sonic outcome",
     "bShort": "Stochastic / computer composition",
     "rule": "A seeded RNG produces a deterministic pseudo-random sequence; stochastic composition uses this sequence to drive pitch/duration/dynamic choices, making the 'random' piece fully reproducible from its seed — the seed is the score",
     "confidence": 0.93
    },
    {
     "id": "dataflow__signal_flow",
     "title": "Dataflow  ↔  Signal flow",
     "a": "Dataflow programming: programs modeled as graphs where data flows between processing nodes, execution driven by data availability",
     "aShort": "Dataflow programming",
     "b": "Audio signal flow / chaining: audio source → effect chain (EQ → compression → reverb → output), a directed graph of DSP nodes",
     "bShort": "Audio signal flow / chaining",
     "rule": "A dataflow program is a directed graph of processing nodes connected by data edges; an audio signal chain is the same graph where edges carry audio buffers and nodes are DSP processors — the topology is identical, only the payload type changes",
     "confidence": 0.95
    },
    {
     "id": "markov_chains__generative_music",
     "title": "Markov chains  ↔  Generative music",
     "a": "Markov chains: stochastic process where next state depends only on current state, defined by a transition probability matrix",
     "aShort": "Markov chains",
     "b": "Generative music algorithms: algorithmic composition using Markov chains to generate melodies/harmonies with learned transition probabilities",
     "bShort": "Generative music algorithms",
     "rule": "A Markov chain over pitch/duration states generates music by sampling transitions; training on a corpus yields the transition matrix, and the chain produces infinite variations preserving the corpus's statistical style",
     "confidence": 0.92
    },
    {
     "id": "abstraction__orchestration",
     "title": "Abstraction  ↔  Orchestration",
     "a": "Code abstraction and encapsulation: functions, classes, modules that hide implementation behind interfaces, composing complexity from hidden parts",
     "aShort": "Code abstraction and encapsulation",
     "b": "Orchestration and arrangement: assigning musical lines to instruments, hiding inner voicing behind the heard timbral surface, composing sonority from concealed parts",
     "bShort": "Orchestration and arrangement",
     "rule": "Abstraction hides implementation behind an interface; orchestration hides inner voices behind the perceived timbral blend — a module's public API ↔ an instrument's heard timbre, its private methods ↔ the concealed inner voices that produce it",
     "confidence": 0.88
    }
   ]
  },
  {
   "slug": "code-language",
   "group": "coda",
   "a": "coda",
   "b": "lingua",
   "title": "coda ↔ lingua",
   "isos": [
    {
     "id": "grammar__parser",
     "title": "Grammar  ↔  Parser",
     "a": "Parser implementation: a program (recursive descent, LL/LR, PEG) that consumes tokens and reconstructs syntactic structure",
     "aShort": "Parser implementation",
     "b": "Formal grammar: a set of production rules (terminal/non-terminal) that generate well-formed strings",
     "bShort": "Formal grammar",
     "rule": "Grammar productions ≡ parser transitions; each non-terminal expands via a rule whose inverse is a parser action, mapping derivation to recognition",
     "confidence": 0.96
    },
    {
     "id": "syntax_tree__parse_tree",
     "title": "Syntax tree  ↔  Parse tree",
     "a": "AST/parse tree: the in-memory hierarchical representation of source code, branching from program-unit to leaf expressions",
     "aShort": "AST/parse tree",
     "b": "Syntactic derivation tree: the hierarchical proof that a sentence belongs to a grammar, branching from S to terminals",
     "bShort": "Syntactic derivation tree",
     "rule": "Derivation node ≡ AST node; parent-child dominance preserves grammatical constituency, so tree-walking algorithms are invariant across domains",
     "confidence": 0.94
    },
    {
     "id": "semantics__type_system",
     "title": "Semantics  ↔  Type system",
     "a": "Type system / contracts: static or runtime enforcement that every expression carries a type satisfying the operations applied to it",
     "aShort": "Type system / contracts",
     "b": "Natural language semantics: compositional mapping from syntax to truth-conditional or denotational meaning",
     "bShort": "Natural language semantics",
     "rule": "Semantic compositionality ≡ type composition; the meaning of a whole is a function of the meanings (types) of parts and their mode of combination",
     "confidence": 0.92
    },
    {
     "id": "pragmatics__api_design",
     "title": "Pragmatics  ↔  API design",
     "a": "API design: interface contracts, naming conventions, affordances, and usage patterns that guide how a programmer interacts with a library",
     "aShort": "API design",
     "b": "Pragmatics / context: speaker intention, deixis, implicature, and felicity conditions that shape utterance meaning in use",
     "bShort": "Pragmatics / context",
     "rule": "Felicity conditions ≡ API usage contracts; just as an utterance misfires outside its context, an API call fails or misleads when invoked against its conventions",
     "confidence": 0.9
    },
    {
     "id": "translation__compilation",
     "title": "Translation  ↔  Compilation",
     "a": "Compilation / transpilation: transforming source from one programming language or IR into another while preserving computational semantics",
     "aShort": "Compilation / transpilation",
     "b": "Language translation: rendering meaning from one natural language into another while preserving semantic content",
     "bShort": "Language translation",
     "rule": "Equivalence of meaning across representation systems; both preserve denotation under a mapping that is compositional and (ideally) invertible modulo idiom",
     "confidence": 0.93
    },
    {
     "id": "phonology__encoding",
     "title": "Phonology  ↔  Encoding",
     "a": "Character encoding / Unicode: the byte-level representation scheme (UTF-8, code points, normalization forms) governing how symbols are stored and transmitted",
     "aShort": "Character encoding / Unicode",
     "b": "Phonology / sound system: the inventory of phonemes and phonotactic constraints governing speech-sound combinations",
     "bShort": "Phonology / sound system",
     "rule": "Minimal distinctive unit ↔ minimal addressable unit; phonemes distinguish meaning the way code points distinguish characters, and phonotactics constrain combinations as encoding rules constrain byte sequences",
     "confidence": 0.87
    },
    {
     "id": "morphology__object_model",
     "title": "Morphology  ↔  Object model",
     "a": "Object model / class hierarchy: base classes, inheritance, composition, and interfaces that build object types from reusable structural units",
     "aShort": "Object model / class hierarchy",
     "b": "Morphology / word formation: roots, affixes, inflection, and derivation that build words from smaller meaningful units",
     "bShort": "Morphology / word formation",
     "rule": "Morpheme ≡ class member; derivation ↔ inheritance (new lexeme from root ↔ subclass from base), inflection ↔ parametric polymorphism (same word, different form ↔ same class, different type arguments)",
     "confidence": 0.91
    },
    {
     "id": "rhetoric__documentation",
     "title": "Rhetoric  ↔  Documentation",
     "a": "Documentation / comments: docstrings, READMEs, inline comments, and examples that persuade a programmer's understanding and guide correct use",
     "aShort": "Documentation / comments",
     "b": "Rhetoric / persuasion: the art of structuring discourse — ethos, pathos, logos, arrangement — to move an audience",
     "bShort": "Rhetoric / persuasion",
     "rule": "Rhetorical arrangement ≡ documentation structure; both select, order, and emphasize information to bridge the gap between author intent and reader comprehension",
     "confidence": 0.88
    },
    {
     "id": "corpus__training_data",
     "title": "Corpus  ↔  Training data",
     "a": "ML training data: a curated, labeled dataset used to fit model parameters and discover statistical regularities of a target distribution",
     "aShort": "ML training data",
     "b": "Linguistic corpus: a curated, annotated collection of texts used to discover statistical and structural regularities of a language",
     "bShort": "Linguistic corpus",
     "rule": "Empirical regularity ↔ learned parameter; corpus linguistics and supervised learning both infer general structure from finite samples under representativeness assumptions",
     "confidence": 0.93
    },
    {
     "id": "dialect__programming_paradigm",
     "title": "Dialect  ↔  Programming paradigm",
     "a": "Programming paradigm (OOP vs FP): a coherent style of program construction — objects/messages vs functions/immutability — that shapes how computation is expressed",
     "aShort": "Programming paradigm",
     "b": "Linguistic dialect: a variety of a language shared by a community, differing in lexicon, syntax, and phonology while remaining mutually intelligible",
     "bShort": "Linguistic dialect",
     "rule": "Dialectal variation ↔ paradigmatic variation; both are coherent systems for expressing the same underlying content, differing in surface structure and habitual patterns of thought",
     "confidence": 0.89
    }
   ]
  },
  {
   "slug": "code-philosophy",
   "group": "coda",
   "a": "coda",
   "b": "philosophia",
   "title": "coda ↔ philosophia",
   "isos": [
    {
     "id": "formal_logic__boolean_code",
     "title": "Formal logic  ↔  Boolean code",
     "a": "Boolean code and conditional logic: if/else branches, truth-valued expressions, short-circuit evaluation, and control flow gates",
     "aShort": "Boolean code and conditional logic",
     "b": "Formal logic and Aristotelian syllogism: deductive inference from premises via modus ponens and valid argument forms",
     "bShort": "Formal logic and Aristotelian syllogism",
     "rule": "The syllogism (major premise, minor premise, conclusion) maps onto the if-statement (condition, branch, effect); modus ponens (P → Q, P ⊢ Q) is the formal skeleton of every conditional branch — code is syllogism made executable",
     "confidence": 0.96
    },
    {
     "id": "ontology__data_model",
     "title": "Ontology  ↔  Data model",
     "a": "Data model and schema design: entity-relationship models, type definitions, foreign keys, and class hierarchies",
     "aShort": "Data model and schema design",
     "b": "Ontology: the study of being — what categories of entities exist, their identity conditions, and the relations between them",
     "bShort": "Ontology",
     "rule": "The ontological category (what kind of thing exists) maps to the data type or table; the relation of being maps to the foreign key or reference; identity conditions map to primary keys — a schema is a crystallized ontology, an ontology is a schema waiting for instances",
     "confidence": 0.91
    },
    {
     "id": "epistemology__machine_learning",
     "title": "Epistemology  ↔  Machine learning",
     "a": "Machine learning: statistical learning from data — training, generalization, overfitting, and model selection",
     "aShort": "Machine learning",
     "b": "Epistemology: the theory of knowledge — how we know, what justifies belief, and the limits of warranted assertion",
     "bShort": "Epistemology",
     "rule": "Epistemology's central question 'how do we know?' maps to ML's central procedure 'learn from data'; the training set is empirical observation, the model is induced belief, generalization is inductive inference, and overfitting is the dogmatism of memorizing without understanding — ML is epistemology operationalized",
     "confidence": 0.93
    },
    {
     "id": "ethics__code_of_conduct",
     "title": "Ethics  ↔  Code of conduct",
     "a": "Code of conduct, professional ethics, and AI ethics: principles for responsible engineering, bias mitigation, and alignment",
     "aShort": "Code of conduct",
     "b": "Ethics and moral philosophy: the study of right action, the good, obligations, and the flourishing of persons",
     "bShort": "Ethics and moral philosophy",
     "rule": "The ethical question 'what ought we to do?' maps to the engineering question 'what ought our systems to do?'; virtue ethics maps to engineering values, deontology maps to compliance rules, consequentialism maps to impact assessment — a code of conduct is ethics compiled into practice",
     "confidence": 0.88
    },
    {
     "id": "dialectic__refactoring",
     "title": "Dialectic  ↔  Refactoring",
     "a": "Code refactoring and software evolution: restructuring existing code without changing external behavior, resolving technical debt through iterative improvement",
     "aShort": "Code refactoring and software evolution",
     "b": "Hegelian dialectic: thesis, antithesis, and synthesis — contradiction drives the evolution of concepts toward higher unity",
     "bShort": "Hegelian dialectic",
     "rule": "The thesis is the current code design; the antithesis is the tension or smell that reveals its inadequacy; the synthesis is the refactored version that preserves behavior while sublating the contradiction — refactoring is dialectical negation made practical, each cycle a sublation that lifts the codebase to a higher order",
     "confidence": 0.87
    },
    {
     "id": "phenomenology__ux_design",
     "title": "Phenomenology  ↔  Ux design",
     "a": "UX design: user experience research, interaction design, affordances, and the felt quality of using a software interface",
     "aShort": "UX design",
     "b": "Phenomenology (Husserl, Merleau-Ponty): the study of lived experience, intentionality, embodiment, and the structure of perception from the first-person standpoint",
     "bShort": "Phenomenology",
     "rule": "Phenomenology's first-person standpoint maps to UX's user-centered design; intentionality (consciousness is always consciousness-of-something) maps to the affordance (an interface is always for-some-action); embodiment maps to the felt friction of interaction — UX is applied phenomenology, designing the lived experience of the digital",
     "confidence": 0.89
    },
    {
     "id": "determinism__algorithmic_predictability",
     "title": "Determinism  ↔  Algorithmic predictability",
     "a": "Algorithmic determinism and predictability: deterministic functions, reproducible builds, state machines, and the property that identical inputs yield identical outputs",
     "aShort": "Algorithmic determinism and predictability",
     "b": "Determinism and the problem of free will: the thesis that every event is necessitated by antecedent causes and laws of nature",
     "bShort": "Determinism and the problem of free will",
     "rule": "Philosophical determinism (same causes, same effects) maps to algorithmic determinism (same inputs, same outputs); the free-will debate maps to the question of non-determinism in computation — randomness and choice enter only through external entropy or oracle calls, mirroring how libertarian free will requires a break in the causal chain",
     "confidence": 0.9
    },
    {
     "id": "teleology__design_patterns",
     "title": "Teleology  ↔  Design patterns",
     "a": "Software design patterns: named, reusable solutions to recurring design problems, encoding intent and structure together",
     "aShort": "Software design patterns",
     "b": "Teleology: the philosophical study of purpose, final causes, and the for-the-sake-of-which that orients beings toward ends",
     "bShort": "Teleology",
     "rule": "Aristotle's final cause (that for the sake of which a thing exists) maps to the design pattern's intent (the problem it exists to solve); the pattern's structure is the material and formal cause realizing that end — a design pattern is a teleological artifact, a piece of code that knows its own purpose",
     "confidence": 0.86
    },
    {
     "id": "axiology__code_quality",
     "title": "Axiology  ↔  Code quality",
     "a": "Code quality metrics: cyclomatic complexity, cohesion, coupling, test coverage, maintainability indices, and technical debt",
     "aShort": "Code quality metrics",
     "b": "Axiology: the theory of value — what is good, what is worth pursuing, and the hierarchy of goods",
     "bShort": "Axiology",
     "rule": "Axiology's inquiry 'what is valuable?' maps to software engineering's inquiry 'what is good code?'; intrinsic value maps to internal quality (readability, elegance), instrumental value maps to external quality (performance, correctness); the hierarchy of goods maps to the priority of metrics — axiology is the implicit philosophy behind every code review",
     "confidence": 0.88
    },
    {
     "id": "metaphysics__virtual_worlds",
     "title": "Metaphysics  ↔  Virtual worlds",
     "a": "Virtual worlds and simulation: game engines, procedural generation, persistent digital environments, and the ontology of simulated entities",
     "aShort": "Virtual worlds and simulation",
     "b": "Metaphysics: the study of the fundamental nature of reality — what exists, what is real, what is mere appearance",
     "bShort": "Metaphysics",
     "rule": "The metaphysical question 'what is real?' maps to the computational question 'what is simulated?'; Plato's cave maps to the rendering pipeline, Leibniz's possible worlds to procedurally generated ones, Baudrillard's simulacra to deepfakes and virtual avatars — a virtual world is a metaphysics experiment, a reality whose substrate is computation rather than matter",
     "confidence": 0.85
    }
   ]
  },
  {
   "slug": "code-technology",
   "group": "coda",
   "a": "coda",
   "b": "technologia",
   "title": "coda ↔ technologia",
   "isos": [
    {
     "id": "api__hardware_interface",
     "title": "API  ↔  Hardware interface",
     "a": "Software API: function signatures, type contracts, parameter and return conventions defining how a library or service exposes its capabilities to callers",
     "aShort": "Software API",
     "b": "Hardware interface/spec: pinout, signal levels, timing diagrams, electrical and mechanical contracts defining how a device exposes its capabilities",
     "bShort": "Hardware interface/spec",
     "rule": "An API is to software what a hardware interface specification is to a device: both define a boundary contract — inputs, outputs, preconditions, guarantees — that decouples the consumer from the internal implementation; changing internals without breaking the contract is the same principle in both domains",
     "confidence": 0.97
    },
    {
     "id": "embedded_code__firmware",
     "title": "Embedded code  ↔  Firmware",
     "a": "Embedded code: C/assembly programs that manipulate memory-mapped registers, manage interrupt service routines, and interface with hardware through bit-level operations and real-time constraints",
     "aShort": "Embedded code",
     "b": "Firmware: persistent low-level software stored in non-volatile memory that directly controls hardware registers, peripherals, and boot sequences on an embedded device",
     "bShort": "Firmware",
     "rule": "Firmware IS embedded code — the distinction is one of deployment context, not structure: both sit at the hardware/software boundary, both speak the language of registers and interrupts; the isomorphism is the identity map mediated by the cross-compiler toolchain that turns source into ROM image",
     "confidence": 0.98
    },
    {
     "id": "network_protocol__network_code",
     "title": "Network protocol  ↔  Network code",
     "a": "Network programming/sockets: socket API calls, buffer management, event loops, and connection-state handling that implement the protocol specification in running software",
     "aShort": "Network programming/sockets",
     "b": "Network protocol specification: RFC-defined packet formats, state machines for handshakes, sequencing rules, and error-handling semantics that govern inter-system communication",
     "bShort": "Network protocol specification",
     "rule": "A protocol spec is the abstract grammar; the socket program is its concrete implementation — each packet field maps to a struct member, each protocol state maps to a code path, each handshake transition maps to a send/recv sequence; the spec is the type and the code is the term inhabiting it",
     "confidence": 0.96
    },
    {
     "id": "database__query_language",
     "title": "Database  ↔  Query language",
     "a": "Query language/SQL: declarative statements (SELECT, JOIN, WHERE) that express what data is desired without specifying how it is retrieved, compiled by the engine into execution plans",
     "aShort": "Query language/SQL",
     "b": "Database engine: storage manager, query optimizer, transaction coordinator, and index structures that physically persist and retrieve data with ACID guarantees",
     "bShort": "Database engine",
     "rule": "The query language is the user-facing algebra of the database's internal relational calculus; every SQL statement is an expression that the optimizer translates into physical operators (scan, hash-join, sort) — the language is the interface and the engine is the evaluator of that language's denotational semantics",
     "confidence": 0.95
    },
    {
     "id": "os_kernel__kernel_code",
     "title": "Os kernel  ↔  Kernel code",
     "a": "Kernel/driver code: C systems programming implementing process tables, page fault handlers, context switches, device drivers, and the syscall dispatch layer",
     "aShort": "Kernel/driver code",
     "b": "OS kernel architecture: scheduler, memory manager, virtual file system, syscall interface, and process abstraction that mediate between hardware and user programs",
     "bShort": "OS kernel architecture",
     "rule": "The kernel architecture is the design; the kernel code is the realization — each architectural component (scheduler, VFS, MMU handler) maps to a concrete subsystem of functions and data structures; the architecture diagram is the type and the source tree is the inhabitant",
     "confidence": 0.97
    },
    {
     "id": "cloud_infrastructure__iac",
     "title": "Cloud infrastructure  ↔  Iac",
     "a": "Infrastructure as Code/Terraform: declarative HCL/YAML resources that describe the desired cloud topology, applied by a planner that converges actual state to declared state",
     "aShort": "Infrastructure",
     "b": "Cloud infrastructure: virtual machines, load balancers, VPCs, subnets, security groups, and managed services provisioned across regions and availability zones",
     "bShort": "Cloud infrastructure",
     "rule": "IaC is the declarative specification of which the cloud infrastructure is the runtime instance — each Terraform resource maps to a cloud API call, each dependency graph edge maps to a creation-ordering constraint; `terraform apply` is the evaluator that reduces the declarative program to a concrete deployed system",
     "confidence": 0.94
    },
    {
     "id": "cryptography__crypto_libraries",
     "title": "Cryptography  ↔  Crypto libraries",
     "a": "Crypto library implementations: OpenSSL, libsodium, and similar libraries that implement algorithms as optimized C/Rust functions with constant-time guarantees, side-channel resistance, and tested test vectors",
     "aShort": "Crypto library implementations",
     "b": "Cryptographic algorithms: AES, SHA-256, RSA, ECC — mathematical primitives defined over finite fields and number-theoretic structures with proven security properties",
     "bShort": "Cryptographic algorithms",
     "rule": "The algorithm is the mathematical object; the library is its faithful implementation — each round function maps to a code block, each field operation maps to a bignum routine, each security proof maps to a constant-time coding discipline; the library is the algorithm compiled from mathematics to machine",
     "confidence": 0.93
    },
    {
     "id": "ui_framework__frontend_code",
     "title": "Ui framework  ↔  Frontend code",
     "a": "Frontend code/React: JSX components, hooks (useState, useEffect), event handlers, and render functions that instantiate the framework's abstractions into a running user interface",
     "aShort": "Frontend code/React",
     "b": "UI framework: React, Vue, or similar systems providing component trees, virtual DOM diffing, state management, and a reactive update lifecycle as architectural abstractions",
     "bShort": "UI framework",
     "rule": "The UI framework is the library of reusable patterns; the frontend code is the specific composition — each component class maps to a JSX element, each framework lifecycle hook maps to a useEffect call, each state container maps to a useState/reducer; the framework is the grammar and the frontend code is the program written in it",
     "confidence": 0.92
    },
    {
     "id": "vcs__git_internals",
     "title": "Vcs  ↔  Git internals",
     "a": "Git internals/implementation: object store (blobs, trees, commits, tags), DAG of commit hashes, pack files, reflog, and the content-addressable filesystem that realizes VCS concepts",
     "aShort": "Git internals/implementation",
     "b": "Version control concepts: commits, branches, merges, diffs, and history graphs as abstractions for tracking changes to a codebase over time",
     "bShort": "Version control concepts",
     "rule": "VCS concepts are the user-facing algebra; git internals are the concrete machinery — each 'commit' maps to a commit object hashing its tree and parent, each 'branch' maps to a movable ref pointer, each 'merge' maps to a tree-merge algorithm over the DAG; the concepts are the interface and the internals are the data structures that satisfy them",
     "confidence": 0.91
    },
    {
     "id": "compiler_toolchain__build_systems",
     "title": "Compiler toolchain  ↔  Build systems",
     "a": "Build systems/CI-CD: Make, Bazel, GitHub Actions — declarative pipelines that orchestrate compilation, testing, and deployment through dependency graphs and incremental execution",
     "aShort": "Build systems/CI-CD",
     "b": "Compiler toolchain: lexer, parser, semantic analyzer, optimizer, and code generator that transform source language into target machine code through well-defined IR stages",
     "bShort": "Compiler toolchain",
     "rule": "The compiler toolchain transforms code through IR stages; the build system transforms the project through pipeline stages — each compiler pass maps to a build step, each IR level maps to an intermediate artifact, each optimization flag maps to a pipeline configuration; both are staged transformations where each stage's output is the next stage's input",
     "confidence": 0.9
    }
   ]
  },
  {
   "slug": "code-nature",
   "group": "coda",
   "a": "coda",
   "b": "natura",
   "title": "coda ↔ natura",
   "isos": [
    {
     "id": "genetic_algorithm__natural_selection",
     "title": "Genetic algorithm  ↔  Natural selection",
     "a": "Genetic algorithm: population of candidate solutions, fitness function, selection, crossover, and mutation operators",
     "aShort": "Genetic algorithm",
     "b": "Natural selection and evolution: heritable variation, differential survival, and reproduction across generations",
     "bShort": "Natural selection and evolution",
     "rule": "Fitness-proportionate selection maps to differential reproductive success; crossover maps to sexual recombination; mutation maps to genetic drift — the search landscape is the ecological niche",
     "confidence": 0.96
    },
    {
     "id": "neural_network__biological_brain",
     "title": "Neural network  ↔  Biological brain",
     "a": "Artificial neural network: weighted nodes, activation functions, backpropagation, layered architecture, gradient descent",
     "aShort": "Artificial neural network",
     "b": "Biological brain and neural networks: neurons, synapses, action potentials, Hebbian plasticity, layered cortical architecture",
     "bShort": "Biological brain and neural networks",
     "rule": "Weights map to synaptic strengths; activation functions map to firing thresholds; backpropagation maps to Hebbian learning — the loss landscape mirrors the brain's adaptive optimization",
     "confidence": 0.94
    },
    {
     "id": "cellular_automaton__biological_growth",
     "title": "Cellular automaton  ↔  Biological growth",
     "a": "Cellular automaton: grid of cells, local transition rules, synchronous updates, emergent global patterns",
     "aShort": "Cellular automaton",
     "b": "Biological growth and pattern formation: Conway's Game of Life, embryonic development, tissue morphogenesis",
     "bShort": "Biological growth and pattern formation",
     "rule": "Local transition rules map to cell-cell signaling; synchronous update maps to developmental timing; emergent patterns map to morphogenetic self-organization — life-like complexity from simple local rules",
     "confidence": 0.93
    },
    {
     "id": "fractal__natural_patterns",
     "title": "Fractal  ↔  Natural patterns",
     "a": "Fractal generation code: recursive subdivision, L-systems, iterated function systems, Mandelbrot/Julia set rendering",
     "aShort": "Fractal generation code",
     "b": "Natural fractal patterns: coastlines, river networks, mountain ranges, fern fronds, snowflakes",
     "bShort": "Natural fractal patterns",
     "rule": "Recursive self-similar iteration maps to natural scale invariance; the Hausdorff dimension of the generated fractal matches the measured roughness of natural forms — code recapitulates nature's geometry",
     "confidence": 0.95
    },
    {
     "id": "swarm_algorithm__flocking",
     "title": "Swarm algorithm  ↔  Flocking",
     "a": "Swarm optimization algorithms: particle swarm optimization, ant colony optimization, local-agent global-emergence search",
     "aShort": "Swarm optimization algorithms",
     "b": "Flocking and schooling behavior: bird flocks, fish schools, insect swarms governed by local interaction rules",
     "bShort": "Flocking and schooling behavior",
     "rule": "Local interaction rules (separation, alignment, cohesion) map to algorithmic agent update rules; emergent flocking maps to convergent search behavior — collective intelligence from simple agents",
     "confidence": 0.92
    },
    {
     "id": "ecological_model__ecosystem_sim",
     "title": "Ecological model  ↔  Ecosystem sim",
     "a": "Ecological simulation code: agent-based ecosystem models, population dynamics ODEs, resource allocation algorithms",
     "aShort": "Ecological simulation code",
     "b": "Ecosystem dynamics: food webs, nutrient cycling, predator-prey relationships, biodiversity, trophic cascades",
     "bShort": "Ecosystem dynamics",
     "rule": "Trophic interactions map to energy-flow data structures; population equations map to ODE solvers; biodiversity maps to agent diversity — the simulation is a formal mirror of ecological complexity",
     "confidence": 0.91
    },
    {
     "id": "molecular_dynamics__protein_folding",
     "title": "Molecular dynamics  ↔  Protein folding",
     "a": "Molecular dynamics code: force-field calculations, integration of Newton's equations, energy minimization algorithms, Monte Carlo sampling",
     "aShort": "Molecular dynamics code",
     "b": "Protein folding: amino acid chains folding into three-dimensional structures via thermodynamic free-energy minimization",
     "bShort": "Protein folding",
     "rule": "Force-field potential maps to physical inter-atomic forces; energy minimization maps to thermodynamic folding pathway; the code simulates the natural search through conformational space to the native state",
     "confidence": 0.9
    },
    {
     "id": "perlin_noise__natural_texture",
     "title": "Perlin noise  ↔  Natural texture",
     "a": "Perlin noise code: gradient noise function, octaves, persistence, lacunarity, fractal noise synthesis",
     "aShort": "Perlin noise code",
     "b": "Natural texture generation: cloud formations, terrain elevation, marble veining, wood grain, organic surface patterns",
     "bShort": "Natural texture generation",
     "rule": "Gradient noise interpolation maps to natural smooth variation; octave layering maps to multi-scale natural detail; persistence parameter controls the roughness that matches real-world textures — procedural code breeds organic appearance",
     "confidence": 0.89
    },
    {
     "id": "phylogenetic_tree__class_hierarchy",
     "title": "Phylogenetic tree  ↔  Class hierarchy",
     "a": "Class hierarchy and inheritance: object-oriented class trees, parent-child inheritance, abstract base classes, polymorphic dispatch",
     "aShort": "Class hierarchy and inheritance",
     "b": "Phylogenetic tree: evolutionary relationships among species, common ancestors, branching divergence, cladistics",
     "bShort": "Phylogenetic tree",
     "rule": "Common ancestor maps to base class; speciation maps to subclass derivation; derived traits map to overridden methods; the phylogenetic tree and the class hierarchy share the same DAG topology of inheritance and divergence",
     "confidence": 0.88
    },
    {
     "id": "homeostasis__feedback_control",
     "title": "Homeostasis  ↔  Feedback control",
     "a": "Feedback control loops in code: PID controllers, thermostat algorithms, sensor-actuator closed loops, error-signal correction",
     "aShort": "Feedback control loops in code",
     "b": "Homeostasis: biological self-regulation maintaining internal stability — temperature, blood sugar, pH, osmotic balance",
     "bShort": "Homeostasis",
     "rule": "Set point maps to desired value; sensory feedback maps to sensor reading; physiological correction maps to actuator output; negative feedback in biology and in code are the same dynamical structure — stability through error-driven correction",
     "confidence": 0.93
    }
   ]
  },
  {
   "slug": "code-history",
   "group": "coda",
   "a": "coda",
   "b": "historia",
   "title": "coda ↔ historia",
   "isos": [
    {
     "id": "version_control__historical_record",
     "title": "Version control  ↔  Historical record",
     "a": "Version control (git): commits as events, branches as narratives, merge as synthesis of parallel histories",
     "aShort": "Version control",
     "b": "Historical record: chronicles, annals, primary sources — the commit log of civilization",
     "bShort": "Historical record",
     "rule": "A git log IS a historical chronicle: each commit is a dated event with an author and message; branches are competing narratives; merge resolves them into a unified timeline; revert undoes a historical event",
     "confidence": 0.96
    },
    {
     "id": "archival_storage__digital_preservation",
     "title": "Archival storage  ↔  Digital preservation",
     "a": "Digital preservation: backups, checksums, redundant storage, format migration",
     "aShort": "Digital preservation",
     "b": "Archival preservation: manuscript conservation, oral tradition, copying traditions, Rosetta Stone as multi-format encoding",
     "bShort": "Archival preservation",
     "rule": "Both aim to preserve information against entropy: the archivist's climate-controlled vault is the engineer's RAID array; the scribe's careful copy is the checksum-verified backup",
     "confidence": 0.93
    },
    {
     "id": "software_layers__archaeological_strata",
     "title": "Software layers  ↔  Archaeological strata",
     "a": "Software stack layers: kernel, libraries, frameworks, application — each built atop the previous",
     "aShort": "Software stack layers",
     "b": "Archaeological strata: each layer of settlement built atop ruins of the previous, deeper = older",
     "bShort": "Archaeological strata",
     "rule": "Software layering IS archaeological stratigraphy: dependency depth = chronological depth; deprecated APIs = abandoned settlements; legacy compatibility = cultural continuity across layers",
     "confidence": 0.94
    },
    {
     "id": "execution_trace__historical_timeline",
     "title": "Execution trace  ↔  Historical timeline",
     "a": "Execution trace: sequential log of program states, function calls, and variable changes over time",
     "aShort": "Execution trace",
     "b": "Historical timeline: chronological sequence of events, actors, and state changes in a civilization",
     "bShort": "Historical timeline",
     "rule": "An execution trace IS a historical timeline: each function call is an event; each variable assignment is a state change; call stack depth = institutional hierarchy; thread = parallel historical narrative",
     "confidence": 0.92
    },
    {
     "id": "paradigm_shift__scientific_revolution",
     "title": "Paradigm shift  ↔  Scientific revolution",
     "a": "Programming paradigm shift: procedural → OOP → functional → reactive, each transforming how code is structured",
     "aShort": "Programming paradigm shift",
     "b": "Scientific revolution (Kuhn): paradigm shifts that redefine what counts as valid inquiry — Ptolemaic → Copernican → Newtonian → Einsteinian",
     "bShort": "Scientific revolution",
     "rule": "A paradigm shift in code IS a Kuhnian revolution: the old paradigm accumulates anomalies (spaghetti code, crisis); a new paradigm resolves them by redefining the fundamental abstractions; old code becomes 'legacy' = pre-revolutionary science",
     "confidence": 0.9
    },
    {
     "id": "language_renaissance__programming_renaissance",
     "title": "Language renaissance  ↔  Programming renaissance",
     "a": "Programming language renaissance: new languages emerging with fresh paradigms (Rust, Go, Zig, Crystal)",
     "aShort": "Programming language renaissance",
     "b": "Renaissance: rebirth of classical learning, explosion of new forms, synthesis of old and new",
     "bShort": "Renaissance",
     "rule": "A programming renaissance IS a cultural renaissance: new languages synthesize forgotten ideas (FP from lambda calculus) with modern needs; each new language is a city-state with its own culture and aesthetic",
     "confidence": 0.88
    },
    {
     "id": "automation__industrial_revolution",
     "title": "Automation  ↔  Industrial revolution",
     "a": "Automation: code replacing manual processes — CI/CD, build scripts, deployment pipelines, IaC",
     "aShort": "Automation",
     "b": "Industrial Revolution: machines replacing manual labor — steam engine, assembly line, mass production",
     "bShort": "Industrial Revolution",
     "rule": "Automation IS the industrial revolution of code: the build pipeline IS the assembly line; manual deployment = cottage industry; CI/CD = factory production; the DevOps engineer is the factory manager",
     "confidence": 0.95
    },
    {
     "id": "documentation__oral_tradition",
     "title": "Documentation  ↔  Oral tradition",
     "a": "Documentation: READMEs, comments, API docs, tutorials — the transmitted knowledge of a codebase",
     "aShort": "Documentation",
     "b": "Oral tradition: stories, songs, proverbs — the transmitted knowledge of a culture before literacy",
     "bShort": "Oral tradition",
     "rule": "Documentation IS oral tradition for code: comments = proverbs (condensed wisdom); README = epic poem (the founding narrative); API docs = genealogy (who descends from whom); Stack Overflow = oral history collected",
     "confidence": 0.89
    },
    {
     "id": "source_code__manuscript",
     "title": "Source code  ↔  Manuscript",
     "a": "Source code: the primary text, carefully authored, with authority derived from authorship and lineage",
     "aShort": "Source code",
     "b": "Manuscript: the primary text, carefully copied, with authority derived from provenance and scribal tradition",
     "bShort": "Manuscript",
     "rule": "Source code IS a manuscript: the author is the scribe; the commit history is the provenance; the license is the seal of authority; forks are competing manuscript traditions; the 'canonical' repo is the authoritative recension",
     "confidence": 0.91
    },
    {
     "id": "dark_age__technological_gap",
     "title": "Dark age  ↔  Technological gap",
     "a": "Technological gap: lost knowledge of legacy systems, abandoned codebases, undocumented internals",
     "aShort": "Technological gap",
     "b": "Dark Age: loss of literacy, infrastructure collapse, knowledge discontinuity between eras",
     "bShort": "Dark Age",
     "rule": "A codebase dark age IS a historical dark age: when institutional knowledge is lost (developers leave without documenting), the code becomes indecipherable; the 'lost arts' of mainframe COBOL = the 'lost arts' of Roman engineering",
     "confidence": 0.87
    }
   ]
  },
  {
   "slug": "code-medicine",
   "group": "coda",
   "a": "coda",
   "b": "medicina",
   "title": "coda ↔ medicina",
   "isos": [
    {
     "id": "error_handling__immune_response",
     "title": "Error handling  ↔  Immune response",
     "a": "Exception handling: try/catch blocks, error codes, signal handlers that detect anomalous states and trigger recovery cascades",
     "aShort": "Exception handling",
     "b": "Immune response: pattern-recognition receptors (TLRs) detect pathogen-associated molecular patterns and trigger inflammatory cascades for defense and recovery",
     "bShort": "Immune response",
     "rule": "Exception handling ≅ innate immune response: both employ sentinel detectors that recognize deviation from expected state and launch a cascading response to restore normal operation; the try/catch boundary ≅ the self/non-self recognition boundary",
     "confidence": 0.92
    },
    {
     "id": "garbage_collection__apoptosis",
     "title": "Garbage collection  ↔  Apoptosis",
     "a": "Garbage collection: runtime reclaims memory from unreachable objects via mark-and-sweep or reference counting, preventing resource exhaustion",
     "aShort": "Garbage collection",
     "b": "Apoptosis: programmed cell death via caspase cascades removes damaged or unneeded cells, maintaining tissue homeostasis and preventing pathological overgrowth",
     "bShort": "Apoptosis",
     "rule": "Garbage collection ≅ apoptosis: both are regulated disposal mechanisms that identify units no longer reachable / viable and dismantle them cleanly; memory leak ≅ failure of apoptosis (cancer); premature collection ≅ premature apoptosis (degeneration)",
     "confidence": 0.9
    },
    {
     "id": "type_system__blood_typing_tissue_matching",
     "title": "Type system  ↔  Blood typing tissue matching",
     "a": "Type system: static type checking ensures operations receive compatible operands; type mismatches are caught at compile time preventing runtime errors",
     "aShort": "Type system",
     "b": "Blood typing and tissue matching: ABO/Rh and HLA typing ensure transfusion and transplant compatibility; mismatch triggers catastrophic immune-mediated rejection",
     "bShort": "Blood typing and tissue matching",
     "rule": "Type system ≅ tissue typing: both enforce compatibility constraints at interfaces — a type error at compile time ≅ a transfusion reaction in vivo; the type checker ≅ the crossmatch assay",
     "confidence": 0.89
    },
    {
     "id": "recursion__viral_replication",
     "title": "Recursion  ↔  Viral replication",
     "a": "Recursion: a function defined in terms of itself with a base case and a recursive case, producing self-similar computational structures (call trees, fractal traversals)",
     "aShort": "Recursion",
     "b": "Viral replication: a virus hijacks host machinery to copy its genome and self-assemble virions in an exponential cascade — each virion is a template for the next",
     "bShort": "Viral replication",
     "rule": "Recursion ≅ viral replication: both follow a recurrence v_{n+1} = F(v_n) with a termination condition; the base case ≅ the depletion of susceptible host cells; the call stack ≅ the chain of infection",
     "confidence": 0.87
    },
    {
     "id": "compiler_optimization__metabolic_efficiency",
     "title": "Compiler optimization  ↔  Metabolic efficiency",
     "a": "Compiler optimization: dead-code elimination, loop unrolling, constant folding, and register allocation minimize execution time and resource use while preserving semantics",
     "aShort": "Compiler optimization",
     "b": "Metabolic efficiency: enzymatic pathways are optimized through allosteric regulation, substrate channeling, and feedforward/feedback to minimize energy expenditure while preserving metabolic output",
     "bShort": "Metabolic efficiency",
     "rule": "Compiler optimization ≅ metabolic pathway optimization: both apply transformations that reduce cost (time / ATP) while preserving the output invariant (program semantics / metabolic flux); dead-code elimination ≅ elimination of futile cycles",
     "confidence": 0.88
    },
    {
     "id": "version_control__dna_repair",
     "title": "Version control  ↔  DNA repair",
     "a": "Version control (git): commits snapshot state, diffs track changes, branching isolates experiments, and rollback restores a known-good version after a bad commit",
     "aShort": "Version control",
     "b": "DNA repair: mismatch repair, nucleotide excision repair, and double-strand break repair detect and correct replication errors, with checkpoint arrest preventing propagation of damaged genomes",
     "bShort": "DNA repair",
     "rule": "Version control ≅ DNA repair: both maintain a history of states and provide mechanisms to detect, revert, and recover from errors; a git revert ≅ nucleotide excision repair; a checkpoint arrest ≅ a failed CI build blocking a merge",
     "confidence": 0.91
    },
    {
     "id": "design_patterns__protein_folding_motifs",
     "title": "Design patterns  ↔  Protein folding motifs",
     "a": "Design patterns: reusable architectural solutions (Singleton, Observer, Factory, Strategy) that encode proven solutions to recurring design problems in software",
     "aShort": "Design patterns",
     "b": "Protein folding motifs: recurrent structural elements (helix-turn-helix, zinc finger, beta-barrel) that encode proven structural solutions to recurring functional problems in biology",
     "bShort": "Protein folding motifs",
     "rule": "Design patterns ≅ protein folding motifs: both are conserved structural templates that solve a recurring problem — the Observer pattern ≅ the allosteric switch motif; both are selected because they are robust, reusable, and evolvable",
     "confidence": 0.89
    },
    {
     "id": "concurrency_locking__neural_refractory_period",
     "title": "Concurrency locking  ↔  Neural refractory period",
     "a": "Concurrency locking: mutexes and semaphores enforce mutual exclusion, preventing simultaneous conflicting access to shared resources; a locked resource is temporarily unavailable",
     "aShort": "Concurrency locking",
     "b": "Neural refractory period: after an action potential, the sodium channels are inactivated and the neuron cannot fire again for a few milliseconds, enforcing temporal exclusion",
     "bShort": "Neural refractory period",
     "rule": "Concurrency lock ≅ refractory period: both enforce temporal exclusion on a shared resource (memory location / ion channel); the lock release ≅ channel recovery from inactivation; both prevent destructive simultaneous activation",
     "confidence": 0.86
    },
    {
     "id": "caching_memoization__immune_memory",
     "title": "Caching memoization  ↔  Immune memory",
     "a": "Caching and memoization: store the results of expensive function calls and return the cached result when the same inputs occur again, trading space for time",
     "aShort": "Caching and memoization",
     "b": "Immune memory: after an initial infection, memory B and T cells persist and mount a faster, stronger response upon re-exposure to the same antigen",
     "bShort": "Immune memory",
     "rule": "Memoization ≅ immune memory: both store the result of a prior computation (function call / immune response) to accelerate future responses to the same input (arguments / antigen); the cache lookup ≅ the secondary immune response",
     "confidence": 0.93
    },
    {
     "id": "debugging_tracing__clinical_diagnosis",
     "title": "Debugging tracing  ↔  Clinical diagnosis",
     "a": "Debugging and tracing: systematic isolation of a fault via breakpoints, logging, stack traces, and hypothesis-driven binary search through the code's execution path",
     "aShort": "Debugging and tracing",
     "b": "Clinical diagnosis: systematic isolation of a disease via history, physical exam, laboratory tests, imaging, and hypothesis-driven differential diagnosis",
     "bShort": "Clinical diagnosis",
     "rule": "Debugging ≅ clinical diagnosis: both follow the hypothetico-deductive method — form a differential, gather evidence, narrow the cause, and confirm via a discriminating test; the stack trace ≅ the diagnostic workup; the root cause ≅ the underlying pathology",
     "confidence": 0.9
    }
   ]
  }
 ],
 "repertoire": {
  "musica": [
   "Circle of fifths",
   "Motivic inversion + retrograde",
   "Overtone series",
   "Bach's Canon per tonos",
   "Canon",
   "Steve Reich-style phasing",
   "Resonant frequency of a cavity or string",
   "Voice-leading space",
   "Musical composition",
   "Tonal hierarchy",
   "Pitch intervals",
   "Voice-leading hierarchy",
   "Musical phrasing",
   "Tonal function",
   "Motivic transformation",
   "Performance practice",
   "Rhythmic meter",
   "Musical semiotics",
   "Musical figures",
   "Interval vectors",
   "Melodic ornamentation",
   "Ostinato",
   "Long-form phrasing",
   "Aleatoric music",
   "Legato phrasing",
   "Percussion and dynamics",
   "Sonata form",
   "Pulse and beat",
   "Golden ratio in musical proportion",
   "Harmonic progression and tension-release",
   "Fugue",
   "Polyphonic motet",
   "Program music",
   "Atonality and the Second Viennese School",
   "African American spirituals and gospel",
   "Beethoven's heroic period",
   "Mechanical rhythm and ostinato",
   "Serialism",
   "Gregorian chant modal system",
   "Tonal harmony",
   "Classical/Romantic duality",
   "Melodic drive",
   "Atonality",
   "Ceremonial function of music",
   "Minimalism",
   "Variation form",
   "Improvisation",
   "Continuous variation and development",
   "Code",
   "Digital audio encoding",
   "Canon and fugue form",
   "Audio DSP processing",
   "Motivic development",
   "Musical form transitions",
   "Stochastic / computer composition",
   "Audio signal flow / chaining",
   "Generative music algorithms",
   "Orchestration and arrangement"
  ],
  "mathematica": [
   "Cyclic group Z_n under addition mod n",
   "Dihedral group D_n",
   "Fourier decomposition of periodic function…",
   "Recursive function f(n)",
   "Möbius strip",
   "Fibonacci sequence F_n = F_{n-1} + F_{n-2}…",
   "Eigenvalue λ of operator L",
   "Complete graph K_n",
   "Category C",
   "Topological space",
   "Gödel's incompleteness theorems",
   "Zermelo-Fraenkel set theory",
   "Group theory",
   "Probability theory",
   "Category theory",
   "Formal logic",
   "Cantor's transfinite set theory",
   "Game theory",
   "Fractal geometry",
   "Recursive sequence F_n = F_{n-1} + F_{n-2}…",
   "Conic sections",
   "Knot theory and DNA topology",
   "Chaos theory",
   "Optimization and minimal surfaces",
   "Graph theory",
   "Representation theory of SU(2)",
   "Differential equations",
   "Boolean algebra",
   "Finite state machine",
   "Weighted graph G=(V,E,w)",
   "Shannon entropy H(X) = -Σ p(x) log p(x)…",
   "Linear algebra",
   "Formal language hierarchy",
   "Algebraic coding theory",
   "Number theory",
   "Fourier analysis",
   "Turing machine",
   "λ-calculus",
   "Type theory",
   "Recursive function theory",
   "Automata theory",
   "Computational complexity theory",
   "Set theory"
  ],
  "historia": [
   "Dialectical historical process",
   "Vico's corsi e ricorsi",
   "Spengler's morphology of cultures",
   "Renaissance rebirth",
   "Enlightenment idea of progress",
   "Post-WWI historical crisis",
   "Historical interpretation",
   "Foucault's genealogy",
   "Marx's historical materialism",
   "Collingwood's re-enactment",
   "Baroque era",
   "Renaissance",
   "Enlightenment",
   "Romantic era",
   "First World War",
   "Civil Rights movement",
   "French Revolution",
   "Industrial Revolution",
   "Cold War",
   "Ancient Greek modal theory and its…",
   "Historical record",
   "Archival preservation",
   "Archaeological strata",
   "Historical timeline",
   "Scientific revolution",
   "Oral tradition",
   "Manuscript",
   "Dark Age"
  ],
  "natura": [
   "Fibonacci spirals in sunflower seed heads",
   "Crystal lattice symmetry",
   "Planetary orbits under inverse-square…",
   "DNA double helix",
   "Coastline length depends on measuring scale",
   "Butterfly wing pattern formation",
   "Spider web geometry",
   "Biological neural networks",
   "Quantum spin of elementary particles",
   "Predator-prey population cycles",
   "Birdsong",
   "Cricket stridulation",
   "Humpback whale song",
   "Wind through trees",
   "Water flow",
   "Thunder",
   "Seasonal cycle",
   "Cardiac rhythm",
   "Fibonacci numbers in flower petals and…",
   "Tectonic plate motion",
   "Ecological balance",
   "Mycelial networks",
   "River branching",
   "Plant secondary metabolism",
   "Ecosystem equilibrium",
   "Crystallography",
   "Seasonal cycles",
   "Self-replicating fractals",
   "Error correction in nature",
   "Regenerative growth in plants",
   "Natural selection and evolution",
   "Biological brain and neural networks",
   "Biological growth and pattern formation",
   "Natural fractal patterns",
   "Flocking and schooling behavior",
   "Ecosystem dynamics",
   "Protein folding",
   "Natural texture generation",
   "Phylogenetic tree",
   "Homeostasis"
  ],
  "lingua": [
   "Phonology",
   "Syntax tree",
   "Prosody",
   "Semantics",
   "Morphology",
   "Pragmatics",
   "Poetic meter",
   "Semiotics",
   "Rhetorical figures",
   "Distinctive features",
   "Speech act theory",
   "Saussure signifier/signified",
   "Semantic indeterminacy",
   "Ontological grammar",
   "Hermeneutic circle",
   "Whorf-Sapir linguistic relativity",
   "Logical pragmatics",
   "Discourse ethics",
   "Formal grammar",
   "Syntactic derivation tree",
   "Natural language semantics",
   "Pragmatics / context",
   "Language translation",
   "Phonology / sound system",
   "Morphology / word formation",
   "Rhetoric / persuasion",
   "Linguistic corpus",
   "Linguistic dialect"
  ],
  "philosophia": [
   "Epistemological limits",
   "Ontology",
   "Hegelian dialectical synthesis",
   "Phenomenology of lived space",
   "Induction",
   "Metaphysics",
   "Aristotelian syllogistic reasoning",
   "Metaphysical infinity",
   "Ethics",
   "Hermeneutic circle",
   "Hegelian dialectic",
   "Cyclical philosophy of history",
   "Organic philosophy",
   "Platonic anamnesis",
   "Teleological philosophy",
   "Existentialism",
   "Hermeneutics",
   "Archaeological epistemology",
   "Dialectical materialism",
   "Phenomenology of understanding",
   "Wittgenstein language games",
   "Platonic forms",
   "Derrida différance",
   "Heidegger Being",
   "Quine indeterminacy of translation",
   "Austin performatives",
   "Frege sense",
   "Epistemic relativism",
   "Grice implicature",
   "Habermas communicative rationality",
   "Pythagorean harmony of the spheres",
   "Nietzsche's Apollonian/Dionysian duality",
   "Schopenhauer's Will",
   "Hegel's dialectic",
   "Adorno's negative dialectics",
   "Confucian doctrine of ritual music",
   "Stoic ataraxia",
   "Buddhist doctrine of impermanence",
   "Existentialist freedom",
   "Heraclitus",
   "Formal logic and Aristotelian syllogism",
   "Epistemology",
   "Ethics and moral philosophy",
   "Phenomenology",
   "Determinism and the problem of free will",
   "Teleology",
   "Axiology"
  ],
  "technologia": [
   "Digital circuits",
   "CPU control unit",
   "Network routing",
   "Data compression",
   "3D computer graphics",
   "Machine learning",
   "Compilers",
   "Error-correcting codes",
   "Cryptography",
   "Digital signal processing",
   "Hardware interface/spec",
   "Firmware",
   "Network protocol specification",
   "Database engine",
   "OS kernel architecture",
   "Cloud infrastructure",
   "Cryptographic algorithms",
   "UI framework",
   "Version control concepts",
   "Compiler toolchain"
  ],
  "medicina": [
   "Immune system",
   "Neural pathways",
   "Circulatory system",
   "Pharmacognosy",
   "Homeostasis",
   "Bone structure",
   "Circadian rhythm",
   "Viral replication",
   "DNA repair",
   "Stem cells",
   "Immune response",
   "Apoptosis",
   "Blood typing and tissue matching",
   "Metabolic efficiency",
   "Protein folding motifs",
   "Neural refractory period",
   "Immune memory",
   "Clinical diagnosis"
  ],
  "coda": [
   "Algorithm",
   "Functional programming",
   "Static type systems",
   "Recursion in code",
   "Regex/pattern matching engines",
   "Monads in functional programming",
   "Tree/list/graph data structures",
   "Control flow",
   "Big-O analysis",
   "Set/dict/collection types",
   "Algorithmic composition",
   "MIDI protocol encoding",
   "Recursive code structure",
   "FFT (Fast Fourier Transform) algorithm",
   "Pattern matching algorithms",
   "State machine",
   "Seeded random number generator",
   "Dataflow programming",
   "Markov chains",
   "Code abstraction and encapsulation",
   "Parser implementation",
   "AST/parse tree",
   "Type system / contracts",
   "API design",
   "Compilation / transpilation",
   "Character encoding / Unicode",
   "Object model / class hierarchy",
   "Documentation / comments",
   "ML training data",
   "Programming paradigm",
   "Boolean code and conditional logic",
   "Data model and schema design",
   "Machine learning",
   "Code of conduct",
   "Code refactoring and software evolution",
   "UX design",
   "Algorithmic determinism and predictability",
   "Software design patterns",
   "Code quality metrics",
   "Virtual worlds and simulation",
   "Software API",
   "Embedded code",
   "Network programming/sockets",
   "Query language/SQL",
   "Kernel/driver code",
   "Infrastructure",
   "Crypto library implementations",
   "Frontend code/React",
   "Git internals/implementation",
   "Build systems/CI-CD",
   "Genetic algorithm",
   "Artificial neural network",
   "Cellular automaton",
   "Fractal generation code",
   "Swarm optimization algorithms",
   "Ecological simulation code",
   "Molecular dynamics code",
   "Perlin noise code",
   "Class hierarchy and inheritance",
   "Feedback control loops in code",
   "Version control",
   "Digital preservation",
   "Software stack layers",
   "Execution trace",
   "Programming paradigm shift",
   "Programming language renaissance",
   "Automation",
   "Documentation",
   "Source code",
   "Technological gap",
   "Exception handling",
   "Garbage collection",
   "Type system",
   "Recursion",
   "Compiler optimization",
   "Design patterns",
   "Concurrency locking",
   "Caching and memoization",
   "Debugging and tracing"
  ]
 },
 "stats": {
  "pairs": 19,
  "isomorphisms": 190
 }
};
});
