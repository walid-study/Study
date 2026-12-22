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
      check: { q: "What is the fastest bird in the world?", o: ["the peregrine falcon", "the bullet ant", "the giraffe", "the cheetah"], a: 0, why: "270-350 km per hour." } }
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
