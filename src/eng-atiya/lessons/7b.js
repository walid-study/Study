// Lesson 7b: Our world (Student's Book pp. 82-83, Workbook pp. 85-86)
const S = "Practice from the textbook (pp. 82-83)";
module.exports = {
  title: "7b Our world: protect the oceans", unit: "Module 7: Make a difference", pages: "Student's Book pp. 82-83 + Look! p. 129",
  concepts: { c1: "Vocabulary: plastic, cloth, dangerous, protect", c2: "Grammar: someone, something, everyone", c4: "Reading: The Ocean Blog", c5: "Writing: how to help the Earth" },
  cards: [
    { c: "c1", title: "Words",
      body: ["<b>plastic</b> (bottles and bags) · <b>cloth</b> (cloth shopping bags) · <b>dangerous</b> (can hurt you or animals) · <b>protect</b> (keep safe) · <b>oceans</b> (five in the world)."],
      between: "Animals in the ocean often eat plastic bags and bottles, so plastic is dangerous for sea life.",
      check: { q: "We can ______ the Earth by recycling.", o: ["protect", "carry", "cross", "share"], a: 0, why: "protect = keep safe." } },
    { c: "c4", title: "The Ocean Blog",
      body: ["Five oceans in the world. We can protect them: keep the beaches clean, don't leave rubbish on the beach, don't touch or feed animals in the ocean, don't use plastic bottles and bags, use <b>cloth</b> shopping bags, recycle.", "World Oceans Day is on <b>8 June</b>."],
      between: "True or False: It's good to feed animals in the ocean (False).",
      check: { q: "What can you use instead of plastic bags?", o: ["cloth shopping bags", "plastic bottles", "paper planes", "rubbish"], a: 0, why: "cloth shopping bags." } },
    { c: "c2", title: "Someone, something, everyone (p. 129)",
      body: ["<b>some-</b> in positive sentences: There is <b>someone</b> in the car. There is <b>something</b> on the desk.", "<b>any-</b> in questions and negatives: Is there <b>anyone</b> at the door? There isn't <b>anything</b> on the table.", "<b>no-</b> with a positive verb: There's <b>no one</b> at the door. There's <b>nothing</b> in the basket.", "<b>every-</b> = all: <b>Everyone</b> is here. We can't recycle <b>everything</b>."],
      between: "isn't / aren't + any-; never 'isn't no one'. no one = nobody (people), nothing (things).",
      check: { q: "There isn't ______ in the car.", o: ["anyone", "no one", "someone", "nothing"], a: 0, why: "negative verb + anyone." } }
  ],
  summary: { sections: [{ h: "Compounds", table: { head: ["", "People", "Things"], rows: [["some-", "someone", "something"], ["any-", "anyone", "anything"], ["no-", "no one", "nothing"], ["every-", "everyone", "everything"]] } }, { h: "Words", list: ["plastic, cloth, dangerous, protect."] }], between: ["Positive → some-. Question / negative verb → any-. Positive verb with 'nothing / no one'."] },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "There is ______ in the living room.", ["someone", "anyone", "no one", "nothing"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Is there ______ in the basket?", ["anything", "something", "no one", "nothing"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "There's ______ in the basket. It's empty.", ["nothing", "anything", "everyone", "someone"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "We can't recycle ______.", ["everything", "everyone", "someone", "no one"], 0),
    E.fill("grammar", "c2", S, "Complete the sentence.", "Is there ______ at the door? (a person)", ["anyone"]),
    E.fill("vocab", "c1", S, "Complete with a word from the lesson.", "Animals in the ocean eat ______ bags and bottles.", ["plastic"]),
    E.ch("reading", "c4", S, "Read and choose.", "World Oceans Day is on ______.", ["8 June", "8 July", "18 June", "1 January"], 0)
  ]
};
