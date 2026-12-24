// Lesson 8e: Reading Time, Use it again! (Student's Book pp. 98-99)
const S = "Practice from the textbook (pp. 98-99)";
module.exports = {
  title: "8e Reading Time: Use it again! (upcycling)", unit: "Module 8: Go green!", pages: "Student's Book pp. 98-99",
  concepts: { c1: "Vocabulary: upcycling words", c2: "Grammar: if type 1 and can", c3: "Language functions", c4: "Reading: Use it again!", c5: "Writing" },
  cards: [
    { c: "c1", title: "Words: upcycling",
      body: ["<b>upcycling</b> = a creative way to make new things from old things. <b>empty</b> = with nothing inside. <b>throw away</b> = put in the rubbish. <b>wood</b>, <b>plastic</b>, <b>furniture</b> (tables, chairs, beds). <b>vase</b> = a pot for flowers. <b>pencil holder</b> = a pot for pencils. <b>bird feeder</b> = a container with food for birds."],
      between: "Plastic is a material we can't recycle easily, but it is <b>very strong</b>.",
      check: { q: "______ is a creative way to make new things from old things.", o: ["Upcycling", "Polluting", "Boiling", "Freezing"], a: 0, why: "That is the definition of upcycling." } },
    { c: "c4", title: "Reading: Use it again!",
      body: ["Before you <b>throw away</b> old bottles, cans or furniture, think again!", "<b>Glass bottles and jars:</b> decorate your house; paint them and use them as glasses or vases; great presents for friends.", "<b>Cans:</b> pencil holders, vases and bird feeders; grow small plants in the garden or on the balcony.", "<b>Plastic bottles and wood:</b> plastic is very strong, so with a lot of plastic bottles you can make tables and chairs; an old bed can become a table, some chairs or a bookcase.", "The most important thing: upcycling helps protect the environment because there is <b>less rubbish</b>. You also save money and have fun with family and friends."],
      between: "Answer 'Why is upcycling important?': it helps protect the environment because there is less rubbish.",
      check: { q: "Why is upcycling important?", o: ["It helps protect the environment because there is less rubbish.", "It makes more plastic.", "It is very expensive.", "It needs a factory."], a: 0, why: "Text: it helps protect the environment because there is less rubbish." } },
    { c: "c2", title: "If + can in the text",
      body: ["If you have got empty cans, you <b>can</b> make really interesting things. If you surf the Net, you <b>will</b> find many great ideas. If you have got an old bed, you can make a table."],
      between: "After the if clause (present simple) we can use <b>will</b> or <b>can</b>.",
      check: { q: "If you surf the Net, you ______ many great ideas.", o: ["will find", "found", "finding", "finds"], a: 0, why: "if + present simple, will + verb." } }
  ],
  summary: { sections: [{ h: "Upcycling ideas", table: { head: ["Old thing", "New thing"], rows: [["glass bottles and jars", "glasses, vases, presents"], ["cans", "pencil holders, vases, bird feeders, plant pots"], ["plastic bottles", "tables and chairs"], ["old bed (wood)", "table, chairs, bookcase"]] } }], between: ["Upcycling = less rubbish, saves money, fun."] },
  drills: E => [
    E.ch("reading", "c4", S, "Read and complete.", "Upcycling is a way to make ______ from old things.", ["new things", "rubbish", "plastic only", "food"], 0),
    E.ch("reading", "c4", S, "Read and complete.", "You can use cans to grow ______ on your balcony.", ["small plants", "big trees", "fish", "furniture"], 0),
    E.ch("reading", "c4", S, "Read and complete.", "Plastic is a(n) ______ material.", ["strong", "empty", "soft", "weak"], 0),
    E.ch("reading", "c4", S, "Read and complete.", "An old bed can become a table, some chairs or a ______.", ["bookcase", "mug", "filter", "vase"], 0),
    E.ch("reading", "c4", S, "Read and complete.", "If you decorate old bottles, you can give them to people as ______.", ["presents", "rubbish", "food", "tickets"], 0),
    E.ch("vocab", "c1", S, "Choose the correct word.", "You can put pencils in a ______.", ["pencil holder", "bird feeder", "tap", "filter"], 0),
    E.ch("vocab", "c1", S, "Choose the correct word.", "Birds eat from a ______.", ["bird feeder", "vase", "mug", "factory"], 0),
    E.fill("vocab", "c1", S, "Complete the sentence.", "Before you ______ away old cans, think again.", ["throw"]),
    E.fill("vocab", "c1", S, "Complete the sentence.", "This box is ______. There is nothing in it.", ["empty"]),
    E.wr("reading", "c4", S, "Discuss: Do you think upcycling is a good idea? Why? Why not?", "Your opinion", "Yes, because it reduces rubbish, saves money and protects the environment.")
  ]
};
