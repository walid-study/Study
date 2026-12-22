// Lesson 7e: Phonics (Student's Book Module 7 phonics)
const S = "Practice from the textbook (Module 7 phonics)";
module.exports = {
  title: "7e Phonics: air sounds and -ed endings", unit: "Module 7: Make a difference", pages: "Student's Book Module 7 phonics page + syllabus p. 4",
  concepts: { c2: "Phonics: hair, chair, where, there, pear, bear; -ed endings" },
  cards: [
    { c: "c2", title: "The /eə/ sound and -ed endings",
      body: ["/eə/: <b>hair · chair · pear · bear · where · there · fair</b>. These words rhyme in sound: all have the same vowel sound.", "<b>here · near · year · deer</b> have a different sound (/ɪə/): they don't belong.", "-ed endings: <b>smelled · listened · watched · walked · invented · painted</b>. The ending can sound /d/ (listened, smelled), /t/ (watched, walked) or /ɪd/ (invented, painted)."],
      between: "Odd one out: here/near/year/deer ≠ hair/chair/pear/where.",
      check: { q: "Which word doesn't belong?", o: ["here", "where", "chair", "hair"], a: 0, why: "here has a different vowel sound." } }
  ],
  summary: { sections: [{ h: "Sounds", table: { head: ["/eə/", "different"], rows: [["hair, chair, pear, bear, where, there", "here, near, year, deer"]] }, }], between: ["listened and smelled end with /d/; invented and painted end with /ɪd/."] },
  drills: E => [
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word doesn't belong?", ["chair", "hair", "year", "pear"], 2),
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word doesn't belong?", ["near", "deer", "here", "bear"], 3),
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word has the same ending sound as 'listened'?", ["smelled", "walked", "painted", "watched"], 0),
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word has the same sound as 'chair'?", ["hair", "here", "near", "year"], 0),
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word has the same ending sound as 'watched'?", ["walked", "listened", "smelled", "painted"], 0),
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word has the same ending sound as 'invented'?", ["painted", "walked", "listened", "smelled"], 0)
  ]
};
