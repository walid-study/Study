// Lesson 8d: Project, a leaflet about World Environment Day (Student's Book p. 97)
const S = "Practice from the textbook (p. 97)";
module.exports = {
  title: "8d Project: designing a leaflet about World Environment Day", unit: "Module 8: Go green!", pages: "Student's Book p. 97",
  concepts: { c1: "Vocabulary", c2: "Grammar: if type 1 in a leaflet", c3: "Language functions", c4: "Reading: the leaflet", c5: "Writing: a leaflet" },
  cards: [
    { c: "c4", title: "The leaflet: why protect endangered species?",
      body: ["The student's leaflet for <b>World Environment Day</b> uses if type 1 sentences: If we plant more trees, there will be more oxygen. If we recycle, we will protect the environment from pollution. If we clean the seas, animals won't die. If we don't waste water, there will be more water for everyone. If we don't use cars all the time, we won't pollute the atmosphere so much. If we protect endangered species, they won't become extinct. If more people use their bikes, there won't be so much traffic."],
      between: "The answer to 'Why should we protect endangered species?' is: <b>so they won't become extinct</b>.",
      check: { q: "Why should we protect endangered species?", o: ["So they won't become extinct.", "So they will pollute the sea.", "So there will be more traffic.", "So we will waste water."], a: 0, why: "If we protect endangered species, they won't become extinct." } },
    { c: "c5", title: "Writing tip: how to design a leaflet",
      body: ["1. Use a large piece of paper or card. 2. Choose a special day (World Environment Day, Earth Day ...) and write a <b>title</b> at the top in large letters. 3. Draw pictures or stick photos and write sentences next to or under them, using <b>conditional sentences type 1</b>. 4. Present it to the class."],
      between: "Exam writing prompt: write sentences / a short paragraph about how to save the environment using if + present simple, will.",
      check: { q: "Which grammar do you use for the ideas in the leaflet?", o: ["Conditional sentences type 1", "Past continuous", "Present perfect", "Passive voice"], a: 0, why: "The writing tip says Conditional Sentences Type 1." } }
  ],
  summary: { sections: [{ h: "Leaflet checklist", table: { head: ["Step", "What to do"], rows: [["1", "large paper or card"], ["2", "special day + title"], ["3", "pictures + if type 1 sentences"], ["4", "present to the class"]] } }], between: ["Ideas: plant trees, recycle, clean the seas, save water, use bikes, protect endangered species."] },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "If we plant more trees, there ______ more oxygen.", ["will be", "was", "are being", "be"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "If we clean the seas, animals ______ die.", ["won't", "didn't", "don't", "aren't"], 0),
    E.fill("grammar", "c2", S, "Complete with the correct form.", "If we don't waste water, there (be) ______ more water for everyone.", ["will be"]),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "If more people use their bikes, there ______ so much traffic.", ["won't be", "isn't", "wasn't", "weren't"], 0),
    E.wr("writing", "c5", S, "Write 3 sentences for a leaflet about World Environment Day. Use if type 1.", "Ideas: recycle, plant trees, save water", "If we recycle, we will protect the environment. If we plant trees, there will be more oxygen. If we don't waste water, there will be more water for everyone."),
    E.wr("writing", "c5", S, "Write 7 sentences about how to save the environment.", "Helping words: recycle, plant trees, waste water, endangered species, ride bikes", "If we recycle, we will have less rubbish. If we plant trees, we will have more oxygen. If we don't waste water, there will be more for everyone. If we protect endangered species, they won't disappear. If we ride bikes, we won't pollute the air. If we turn off the lights, we will save energy. If we pick up rubbish, the park will be clean."),
    E.ch("vocab", "c1", S, "Choose the correct word.", "Animals that may disappear forever are in danger of becoming ______.", ["extinct", "empty", "strong", "active"], 0)
  ]
};
