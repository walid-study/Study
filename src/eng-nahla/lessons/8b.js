// Lesson 8b: Our world (Student's Book pp. 94-95)
const S = "Practice from the textbook (pp. 94-95)";
module.exports = {
  title: "8b Our world: pollution and conditional sentences type 1", unit: "Module 8: Go green!", pages: "Student's Book pp. 94-95 + Grammar Reference p. 134",
  concepts: { c1: "Vocabulary: pollution and saving energy", c2: "Grammar: if + present simple, will", c3: "Language functions", c4: "Reading: Save the environment!", c5: "Writing" },
  cards: [
    { c: "c1", title: "Words: pollution and energy",
      body: ["<b>filter</b> = a machine part that cleans smoke or water. <b>rubbish</b> = things we throw away. <b>turn off the lights</b> = stop the electricity of the lights. <b>factory</b> = a building where things are made. <b>oxygen</b> = the gas we breathe. <b>energy</b> = power (electricity). <b>organisation</b> = a group of people working for a purpose. <b>waste</b> = use too much / not use well."],
      between: "<b>waste</b> can be a verb (waste energy / waste water) and a noun (waste = rubbish).",
      check: { q: "If factories use ______, they won't pollute the atmosphere.", o: ["filters", "mugs", "vases", "tickets"], a: 0, why: "Filters clean the smoke." } },
    { c: "c4", title: "Reading: Save the environment!",
      body: ["The best title is <b>Save the environment!</b> Young readers say what we can do to stop pollution.", "<b>Derek Broody, 12:</b> smoke from factories pollutes the atmosphere; if factories use filters, this won't happen and it won't be dangerous for people and animals.", "<b>Jay Styler, 13:</b> many organisations plant trees and pick up rubbish; if we join them we can protect our forests; if there are lots of trees, there will be more oxygen.", "<b>Carl Peters, 12:</b> people waste energy when they leave the lights on all day; if we turn off the lights when we leave a room, we will save energy and have a better future."],
      table: { head: ["Who says...", "Answer"], rows: [["smoke in the air is bad for people's health", "Derek Broody"], ["we can work with others to protect the environment", "Jay Styler"], ["factories should use filters", "Derek Broody"], ["something about planting trees", "Jay Styler"], ["we will have a better future if we save energy", "Carl Peters"]] },
      between: "Earth Hour: people turn off the lights they don't need; it started in Sydney, Australia (2007) and takes place from 8:30 to 9:30 pm.",
      check: { q: "Who says we can join organisations to protect the forests?", o: ["Jay Styler", "Derek Broody", "Carl Peters", "Ian"], a: 0, why: "Jay Styler, 13." } },
    { c: "c2", title: "Conditional sentences type 1",
      body: ["<b>If + present simple, will / won't + verb</b> = something real that is possible in the future.", "If we pollute the sea, we won't have any clean beaches. You won't be late for school if you get up early. If factories use filters, this won't happen.", "The <b>if</b> clause can come first (with a comma) or second (no comma): We will save energy if we turn off the lights."],
      between: "Never put <b>will</b> in the if clause: 'If it will rain' ✗ → 'If it rains' ✓.",
      check: { q: "If we turn off the lights, we ______ energy.", o: ["will save", "saved", "save", "would saving"], a: 0, why: "If + present simple, will + verb." } },
    { c: "c2", title: "Ideas to stop pollution (speaking box)",
      body: ["recycle more → less rubbish · walk to school → less air pollution · turn off the lights → save energy · factories use filters → not pollute the atmosphere · pick up rubbish → help keep the environment clean."],
      table: { head: ["If we ...", "... we will"], rows: [["recycle more", "have less rubbish"], ["walk to school", "have less air pollution"], ["turn off the lights", "save energy"], ["use filters in factories", "not pollute the atmosphere"], ["pick up rubbish", "keep the environment clean"]] },
      between: "Write full sentences: If we walk to school, there will be less air pollution.",
      check: { q: "If we walk to school, there ______ less air pollution.", o: ["will be", "was", "is being", "were"], a: 0, why: "will be after the if clause." } }
  ],
  summary: {
    sections: [
      { h: "If type 1", table: { head: ["If clause", "Main clause"], rows: [["If + present simple", "will / won't + verb"], ["If we recycle,", "we will protect the environment."], ["If it rains,", "I won't go out."]] } },
      { h: "Key words", table: { head: ["Word", "Meaning"], rows: [["filter", "cleans smoke or water"], ["oxygen", "gas we breathe"], ["energy", "electric power"], ["waste", "use too much"], ["organisation", "group working for a purpose"]] } }
    ],
    between: ["If + present simple, will + verb. Never 'if ... will'.", "Trees give oxygen; filters stop factory smoke; turning off lights saves energy."]
  },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "If it rains, I ______ at home.", ["will stay", "stayed", "staying", "stays"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "If we pollute the sea, we ______ any clean beaches.", ["won't have", "didn't have", "doesn't have", "hadn't"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "You won't be late if you ______ up early.", ["get", "will get", "got", "getting"], 0, "Present simple in the if clause."),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "If more people ______ bikes, there will be less traffic.", ["use", "will use", "used", "using"], 0),
    E.fill("grammar", "c2", S, "Put the verb in the correct form.", "If he (study) ______ hard, he will pass the exam.", ["studies"]),
    E.fill("grammar", "c2", S, "Put the verb in the correct form.", "If we plant more trees, there (be) ______ more oxygen.", ["will be"]),
    E.fill("grammar", "c2", S, "Correct the underlined words.", "If we <u>will recycle</u>, we will protect the environment.", ["recycle"]),
    E.wr("grammar", "c2", S, "Write a sentence with if type 1.", "turn off the lights / save energy", "If we turn off the lights, we will save energy."),
    E.ch("vocab", "c1", S, "Choose the correct word.", "Factories use ______ to clean the smoke.", ["filters", "mugs", "vases", "scales"], 0),
    E.ch("vocab", "c1", S, "Choose the correct word.", "Trees give us ______ to breathe.", ["oxygen", "rubbish", "plastic", "energy"], 0),
    E.ch("vocab", "c1", S, "Choose the correct word.", "People ______ energy when they leave the lights on all day.", ["waste", "protect", "adopt", "donate"], 0),
    E.fill("vocab", "c1", S, "Complete the sentence.", "We should pick up ______ in the park.", ["rubbish"]),
    E.fill("vocab", "c1", S, "Complete the sentence.", "Greenpeace is an ______ that protects the environment.", ["organisation"])
  ]
};
