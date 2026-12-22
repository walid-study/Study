// Lesson 6b: Our world - Amazing records (Student's Book pp. 70-71)
const S = "Practice from the textbook (pp. 70-71)";
module.exports = {
  title: "6b Our world: amazing records", unit: "Module 6: What's it like?", pages: "Student's Book pp. 70-71 + Grammar Reference p. 132",
  concepts: { c1: "Vocabulary: record, create, decide, come out, speed, falcon", c2: "Grammar: comparative and superlative", c3: "Reading: Amazing Records", c4: "Language functions", c5: "Writing" },
  cards: [
    { c: "c1", title: "Words: Amazing Records",
      body: ["<b>create</b> = make something new (to create a book). <b>decide</b> = choose after thinking (Sir Hugh Beaver decided to create a book).", "<b>record</b> (n.) = the best result ever (a world record). <b>come out</b> = to be published (the Guinness Book of World Records came out in 1955).", "<b>speed</b> = how fast something moves (270-350 km per hour). <b>falcon</b> = a very fast bird."],
      between: "A new edition of the book <b>comes out every year</b> because records change all the time.",
      check: { q: "'His new book is going to ______ next December.'", o: ["come out", "decide", "create", "record"], a: 0, why: "come out = be published." } },
    { c: "c2", title: "Comparative form (comparing two)",
      body: ["Short adjectives (1-2 syllables): <b>adjective + -er + than</b>: fast → fast<b>er than</b>, tall → taller than, heavy → heav<b>ier</b> than, big → big<b>ger</b> than.", "Long adjectives (more than 2 syllables): <b>more + adjective + than</b>: more dangerous than, more intelligent than, more modern than.", "Examples from the book: The cheetah is faster than the lion. Snakes are more dangerous than lizards."],
      between: "Never use two comparatives: 'more faster' ✗ → faster ✓. Use <b>than</b> (not 'then') after a comparative.",
      check: { q: "The dolphin is ______ than the shark.", o: ["slower", "slow", "slowest", "more slow"], a: 0, why: "comparative + than." } },
    { c: "c2", title: "Superlative form (comparing 3 or more)",
      body: ["<b>the + adjective + -est</b>: the tallest, the fastest, the biggest, the busiest.", "<b>the most + long adjective</b>: the most dangerous, the most popular, the most poisonous.", "Examples: The giraffe is the tallest animal in the world. The bullet ant is the most poisonous ant in the world.", "Irregular: good → better → the best · bad → worse → the worst · far → farther/further → the farthest/furthest."],
      between: "Use <b>of / in</b> after a superlative: the tallest <b>in</b> the class, the best <b>of</b> all.",
      check: { q: "Omar is the ______ boy in class.", o: ["tallest", "taller", "tall", "most tall"], a: 0, why: "the + superlative." } },
    { c: "c3", title: "Reading: Amazing Records",
      body: ["In 1951 Sir Hugh Beaver decided to create a book with many records and amazing facts. In 1955 the <b>Guinness Book of World Records</b> came out.", "People: in 2006 the tallest man was Bao Xishun (2.36 m); in 2009 Sultan Kösen from Turkey became the tallest man (2.46 m).", "Animals: the fastest bird is the <b>peregrine falcon</b> (270-350 km/h). The <b>bullet ant</b> is more dangerous than the bull ant, the most poisonous ant in the world.", "Buildings: the Petronas Towers in Kuala Lumpur are the tallest matching pair of buildings (88 floors, 451.9 m), joined by a skybridge."],
      between: "Records change all the time, so a new edition comes out every year. In 2009 the tallest man was Sultan Kösen, not Bao Xishun.",
      check: { q: "What is the fastest bird in the world?", o: ["the peregrine falcon", "the bullet ant", "the giraffe", "the cheetah"], a: 0, why: "270-350 km per hour." } },
    { c: "c2", title: "Spelling of comparatives and superlatives",
      body: ["Most short adjectives: add <b>-er / the -est</b>: old → older → the oldest; long → longer → the longest.", "One vowel + one consonant: <b>double the consonant</b>: big → bigger → the biggest.", "Ending in consonant + y: change <b>y to i</b>: dry → drier → the driest; busy → busier → the busiest.", "Long adjectives (more than 2 syllables): <b>more … / the most …</b>: modern → more modern → the most modern; important → more important → the most important.", "Irregular: good → <b>better</b> → the <b>best</b>; bad → <b>worse</b> → the <b>worst</b>; far → farther/further → the farthest/furthest; much/many → <b>more</b> → the <b>most</b>."],
      table: { head: ["Adjective", "Comparative", "Superlative"], rows: [["old", "older", "the oldest"], ["dry", "drier", "the driest"], ["big", "bigger", "the biggest"], ["busy", "busier", "the busiest"], ["modern", "more modern", "the most modern"], ["good", "better", "the best"], ["bad", "worse", "the worst"], ["far", "farther / further", "the farthest / furthest"]] },
      between: "Never use two forms together: ✗ more taller, ✗ the most biggest.",
      check: { q: "This is the ______ film I have ever seen. (good)", o: ["best", "better", "most good", "goodest"], a: 0, why: "good → better → the best." } },
    { c: "c2", title: "Examples to remember (LOOK! pp. 131-132)",
      body: ["Comparative (two things): The <b>cheetah</b> is <b>faster than</b> the lion. <b>Snakes</b> are <b>more dangerous than</b> lizards. An <b>elephant</b> is <b>bigger than</b> a lion. The rhino is <b>heavier than</b> the lion.", "Superlative (one among many): The <b>giraffe</b> is <b>the tallest</b> animal in the world. <b>Football</b> is <b>the most popular</b> sport in the world. The <b>blue whale</b> is <b>the biggest</b> animal in the world. The Inland Taipan snake is <b>the most dangerous</b> snake in the world.", "We use <b>than</b> after a comparative and <b>the … of/in</b> with a superlative."],
      between: "Two things → comparative + than. Three or more things → the + superlative + in/of.",
      check: { q: "The blue whale is ______ animal in the world.", o: ["the biggest", "bigger", "more big", "the most bigger"], a: 0, why: "Superlative: the + adjective + -est." } },
    { c: "c3", title: "Amazing records: facts to remember",
      body: ["<b>1951</b>: Sir Hugh Beaver decided to create a book with many records and amazing facts. <b>1955</b>: the first Guinness Book of World Records came out. A new edition comes out <b>every year</b>, because records change all the time.", "<b>Tallest man</b>: 2006 Bao Xishun (Mongolia, 2.36 m); 2009 Sultan Kösen (Turkey, 2.46 m). So Sultan Kösen is <b>taller</b> than Bao Xishun.", "<b>Fastest bird</b>: the peregrine falcon, 270-350 km per hour. <b>Most poisonous ant</b>: the bullet ant. It is more dangerous than the bull ant.", "<b>Petronas Towers</b> (Kuala Lumpur): the world's tallest matching pair of buildings; 88 floors; 451.9 m; a skybridge connects them at the 41st and 42nd floors. The towers are the same height."],
      between: "True/False traps: the book <b>came out</b> in 1955 (not 1951); records are <b>not</b> the same every year; the bullet ant is more dangerous than the bull ant (not the opposite).",
      check: { q: "Which ant is the most poisonous in the world?", o: ["the bullet ant", "the bull ant", "the red ant", "the fire ant"], a: 0, why: "The bullet ant is more dangerous than the bull ant: it is the most poisonous ant in the world." } }
  ],
  summary: {
    sections: [
      { h: "Comparison", table: { head: ["Type", "Rule", "Example"], rows: [["comparative (short)", "-er + than", "faster than"], ["comparative (long)", "more + adj + than", "more dangerous than"], ["superlative (short)", "the + -est", "the tallest"], ["superlative (long)", "the most + adj", "the most poisonous"], ["irregular", "good-better-best, bad-worse-worst", "worse than"]] } },
      { h: "Records", list: ["Guinness Book of World Records: idea of Sir Hugh Beaver (1951), first edition 1955.", "Tallest man 2009: Sultan Kösen (2.46 m). Fastest bird: peregrine falcon. Most poisonous ant: bullet ant. Tallest matching pair of buildings: Petronas Towers (451.9 m)."] }
    ],
    between: ["comparative + than · the + superlative + in/of.", "Bigger = double the g; heavier = y becomes ier."]
  },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "An elephant is ______ than a sheep.", ["bigger", "big", "biggest", "more big"], 0, "big → bigger than."),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Planes are ______ than trains.", ["faster", "fast", "fastest", "most fast"], 0, "fast → faster than."),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Whales are ______ than sharks.", ["more intelligent", "intelligent", "the most intelligent", "intelligenter"], 0, "long adjective: more + adjective + than."),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "The blue whale is ______ animal in the world.", ["the biggest", "bigger", "big", "more big"], 0, "the + superlative."),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Hadi is ______ at tennis than Ahmad. He needs some lessons.", ["worse", "bad", "worst", "badder"], 0, "bad → worse."),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Football is ______ popular sport in the world.", ["the most", "more", "most", "the more"], 0, "the most + adjective."),
    E.fill("grammar", "c2", S, "Correct the underlined word.", "Cheetahs are the <u>faster</u> animals.", ["fastest"]),
    E.fill("grammar", "c2", S, "Correct the underlined word.", "Tamim's painting is <u>beautiful</u> than Salim's.", ["more beautiful"]),
    E.fill("vocab", "c1", S, "Complete the sentence.", "A bird that can fly very fast is a ______.", ["falcon"]),
    E.fill("vocab", "c1", S, "Complete the sentence.", "The ______ of a car is how fast it goes.", ["speed"])
  ]
};
