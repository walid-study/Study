// Lesson 7d: Project, make a bookmark (Student's Book p. 85)
const S = "Practice from the textbook (p. 85)";
module.exports = {
  title: "7d Project: how to make a bookmark", unit: "Module 7: Make a difference", pages: "Student's Book p. 85",
  concepts: { c4: "Reading: instructions", c5: "Writing: instructions with sequence words" },
  cards: [
    { c: "c4", title: "Make a bookmark from recycled paper",
      body: ["You need: <b>cereal box, pencil, ruler, scissors, glue, hole punch, string or ribbon</b>.", "<b>First</b>, take an empty cereal box. <b>Then</b>, use a pencil and a ruler to draw two rectangles of the same size (4 cm x 15 cm). <b>Next</b>, cut them out and glue them together (coloured sides outside). <b>Then</b> use a hole punch to make a hole at the top. <b>Finally</b>, put a piece of string or ribbon through the hole and tie it."],
      between: "Instruction sentences start with a verb: take, use, cut, glue, put. Sequence words: First, Then, Next, Finally.",
      check: { q: "______, put a piece of ribbon through the hole.", o: ["Finally", "First", "Next", "Then"], a: 0, why: "last step = Finally." } },
    { c: "c5", title: "Writing: instructions",
      body: ["Write five sentences. Use <b>First, Then, Next, Finally</b> and verbs like take, cut, glue, use, decorate, make.", "Example: First, take an empty can. Then, clean it. Next, cover it with paper. Finally, decorate it with stickers."],
      between: "A comma follows each sequence word: First, take ...",
      check: { q: "Choose the best first step to make a pencil holder.", o: ["First, take an empty can.", "Finally, put your pens in it.", "Next, decorate it.", "Then, clean it."], a: 0, why: "First step." } }
  ],
  summary: { sections: [{ h: "Instruction writing", list: ["First, Then, Next, Finally + comma.", "Start each step with a verb.", "Five sentences, correct spelling and punctuation."] }], between: ["Order matters: first → last."] },
  drills: E => [
    E.ch("reading", "c4", S, "Choose the correct answer.", "What do you use to make a hole in the bookmark?", ["a hole punch", "scissors", "a ruler", "glue"], 0),
    E.ch("reading", "c4", S, "Choose the correct answer.", "How big are the two rectangles?", ["4 cm x 15 cm", "10 cm x 10 cm", "2 cm x 5 cm", "15 cm x 15 cm"], 0),
    E.wr("writing", "c5", S, "Write five sentences about how to make a bookmark using First, Then, Next, Finally.", "", "First, take an empty cereal box. Then, draw two rectangles with a pencil and a ruler. Next, cut them out and glue them together. After that, make a hole at the top with a hole punch. Finally, tie a ribbon through the hole.")
  ]
};
