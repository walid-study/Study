// Lesson 6f: Phonics (Student's Book p. 76, Workbook p. 77)
const S = "Practice from the textbook (p. 76)";
module.exports = {
  title: "6f Phonics: or and o sounds", unit: "Module 6: Places", pages: "Student's Book p. 76 + Workbook p. 77",
  concepts: { c2: "Phonics: /ɔː/ and /əʊ/" },
  cards: [
    { c: "c2", title: "Two sounds",
      body: ["/ɔː/ (or): <b>morning · stork · short · fork · horse · uniform</b>.", "/əʊ/ (long o): <b>ocean · mango · stone · robot · tomato</b>."],
      between: "In the exam you choose the word with the same sound, or the word that doesn't belong. ocean, mango and stone share one sound; morning, stork and short share the other.",
      check: { q: "Which word has the same sound as 'stork'?", o: ["fork", "mango", "ocean", "stone"], a: 0, why: "stork and fork have /ɔː/." } },
    { c: "c2", title: "Stan the stork (p. 76)",
      body: ["Poem: <b>By the ocean, you can see a stork. Its wings are white; and its legs aren't short. In the morning, Stan sits on a stone by the sea. In the evening, Stan sits in a mango tree.</b>", "Task: listen, then circle the /əʊ/ sounds (ocean, <b>stone</b>, <b>mango</b>, <b>so</b>…) and underline the /ɔː/ sounds (<b>stork</b>, <b>short</b>, <b>morning</b>, <b>or</b>…) in the poem.", "Key words in the book: <b>morning · stork · short</b> (/ɔː/) and <b>ocean · mango · stone</b> (/əʊ/)."],
      between: "Spelling clues: /ɔː/ is often spelled <b>or</b> (morning, stork, short, fork, horse, uniform). /əʊ/ is often spelled <b>o</b> (ocean, mango, stone, robot, tomato).",
      check: { q: "Which word has the /ɔː/ sound?", o: ["horse", "robot", "tomato", "stone"], a: 0, why: "horse = /hɔːs/." } },
    { c: "c2", title: "Workbook practice (p. 77)",
      body: ["Complete the words: h<b>or</b>se, r<b>o</b>bot, t<b>o</b>mato, unif<b>or</b>m.", "Tick the sound you hear: stone (/əʊ/), morning (/ɔː/), mango (/əʊ/), stork (/ɔː/), short (/ɔː/), ocean (/əʊ/).", "'Which one doesn't belong?': find the word whose vowel sound is different from the other two."],
      between: "Say each word aloud to hear the vowel: 'stork' and 'short' both sound like 'or'; 'stone' and 'mango' both have the long 'o'.",
      check: { q: "Which word does NOT belong? stork - short - stone", o: ["stone", "stork", "short"], a: 0, why: "stone has /əʊ/; the others have /ɔː/." } }
  ],
  summary: { sections: [{ h: "Sounds", table: { head: ["/ɔː/", "/əʊ/"], rows: [["morning, stork, short, fork", "ocean, mango, stone, robot"]] } }], between: ["Odd one out: find the word with a different vowel sound."] },
  drills: E => [
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word has the same sound as 'short'?", ["morning", "mango", "stone", "ocean"], 0),
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word has the same sound as 'stone'?", ["robot", "stork", "fork", "short"], 0),
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word doesn't belong?", ["mango", "ocean", "stone", "horse"], 3),
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word doesn't belong?", ["uniform", "short", "stork", "tomato"], 3)
  ]
};
