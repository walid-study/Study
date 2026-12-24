// Lesson 8f: Phonics: -ed endings /t/, /d/, /ɪd/ (Student's Book p. 100)
const S = "Practice from the textbook (Module 8 phonics, p. 100)";
module.exports = {
  title: "8f Phonics: the endings of past verbs (-ed)", unit: "Module 8: In the future", pages: "Student's Book p. 100",
  concepts: { c1: "Phonics: -ed endings /t/, /d/ and /ɪd/" },
  cards: [
    { c: "c1", title: "Three sounds for -ed",
      body: ["<b>/d/</b>: smelled, listened, climbed, cleaned, saved, played, rolled.", "<b>/t/</b>: watched, walked, talked, liked, cooked, clapped, jumped, wrapped.", "<b>/ɪd/</b>: painted, invented, wanted, visited."],
      table: { head: ["/d/", "/t/", "/ɪd/"], rows: [["smelled, listened", "watched, walked", "painted, invented"]] },
      between: "After t or d we say /ɪd/ (painted, wanted). After sounds like k, p, ch we say /t/ (walked, clapped, watched). After other sounds we say /d/.",
      check: { q: "Which word ends with /ɪd/?", o: ["painted", "walked", "listened", "watched"], a: 0, why: "painted /ˈpeɪntɪd/." } },
    { c: "c1", title: "The poem: In the past (p. 100)",
      body: ["<b>In the past people liked this city. They talked about it, it was pretty. They lived here in different places, invented things, painted their faces. They fished in the river, played in the sun. They always had lots of fun.</b>", "Circle the /d/, /t/ and /ɪd/ sounds: liked, talked (/t/); lived, played (/d/); invented, painted (/ɪd/)."],
      between: "Listen and say the poem, then circle the /d/, /t/ and /ɪd/ sounds.",
      check: { q: "Which word ends with /t/?", o: ["talked", "lived", "invented", "painted"], a: 0, why: "talked ends with /t/." } }
  ],
  summary: { sections: [{ h: "-ed sounds", table: { head: ["/t/", "/d/", "/ɪd/"], rows: [["watched, walked, talked", "smelled, listened, climbed", "painted, invented, wanted"]] } }], between: ["t / d before -ed gives /ɪd/."] },
  drills: E => [
    E.ch("vocab", "c1", S, "Choose the correct word.", "Which word has the same ending sound as 'smelled'?", ["listened", "walked", "painted", "watched"], 0),
    E.ch("vocab", "c1", S, "Choose the correct word.", "Which word has the same ending sound as 'painted'?", ["invented", "walked", "listened", "talked"], 0),
    E.ch("vocab", "c1", S, "Choose the correct word.", "Which word has the same ending sound as 'walked'?", ["watched", "painted", "listened", "invented"], 0)
  ]
};
