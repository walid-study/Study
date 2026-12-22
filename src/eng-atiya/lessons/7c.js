// Lesson 7c: Let's talk (Student's Book p. 84)
const S = "Practice from the textbook (p. 84)";
module.exports = {
  title: "7c Let's talk: Is there anything...?", unit: "Module 7: Make a difference", pages: "Student's Book p. 84",
  concepts: { c2: "Grammar: anyone / anything / no one / nothing", c4: "Reading: the three rooms" },
  cards: [
    { c: "c2", title: "Questions and answers",
      body: ["<b>Is there anyone at the door?</b> → There's no one at the door. / Yes, there is someone.", "<b>Is there anything in the basket?</b> → There's nothing in the basket. / Yes, there is something in the basket.", "Negative with any-: <b>There isn't anyone in the house. There isn't anything on the table.</b>"],
      between: "Same meaning: There's nothing = There isn't anything. There's no one = There isn't anyone.",
      check: { q: "There's no one at the door = There isn't ______ at the door.", o: ["anyone", "anything", "someone", "everyone"], a: 0, why: "no one = not anyone." } }
  ],
  summary: { sections: [{ h: "Answers", list: ["Yes, there is someone / something.", "No, there is no one / nothing.", "No, there isn't anyone / anything."] }], between: ["Ask with any-, answer with some- (yes) or no- (no)."] },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Is there anything under the bed? No, there is ______.", ["nothing", "anything", "someone", "everything"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Is there anyone in the house? No, there isn't ______.", ["anyone", "no one", "someone", "something"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Is there anything on the table? Yes, there is ______ on the table.", ["something", "nothing", "no one", "anyone"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "There is ______ in my bag. I can hear it moving!", ["something", "nothing", "no one", "anyone"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Is there anyone at the door? No, there is ______ at the door.", ["no one", "nothing", "anything", "everyone"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Is there anything in the wardrobe? No, there ______ anything in the wardrobe.", ["isn't", "is", "aren't", "wasn't"], 0)
  ]
};
