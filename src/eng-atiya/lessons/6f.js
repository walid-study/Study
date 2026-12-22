// Lesson 6f: Phonics (Student's Book p. 76, Workbook p. 77)
const S = "Practice from the textbook (p. 76)";
module.exports = {
  title: "6f Phonics: or and o sounds", unit: "Module 6: Places", pages: "Student's Book p. 76 + Workbook p. 77",
  concepts: { c2: "Phonics: /ɔː/ and /əʊ/" },
  cards: [
    { c: "c2", title: "Two sounds",
      body: ["/ɔː/ (or): <b>morning · stork · short · fork · horse · uniform</b>.", "/əʊ/ (long o): <b>ocean · mango · stone · robot · tomato</b>."],
      between: "In the exam you choose the word with the same sound, or the word that doesn't belong. ocean, mango and stone share one sound; morning, stork and short share the other.",
      check: { q: "Which word has the same sound as 'stork'?", o: ["fork", "mango", "ocean", "stone"], a: 0, why: "stork and fork have /ɔː/." } }
  ],
  summary: { sections: [{ h: "Sounds", table: { head: ["/ɔː/", "/əʊ/"], rows: [["morning, stork, short, fork", "ocean, mango, stone, robot"]] } }], between: ["Odd one out: find the word with a different vowel sound."] },
  drills: E => [
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word has the same sound as 'short'?", ["morning", "mango", "stone", "ocean"], 0),
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word has the same sound as 'stone'?", ["robot", "stork", "fork", "short"], 0),
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word doesn't belong?", ["mango", "ocean", "stone", "horse"], 3),
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word doesn't belong?", ["uniform", "short", "stork", "tomato"], 3)
  ]
};
