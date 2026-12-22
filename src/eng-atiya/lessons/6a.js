// Lesson 6a: Song and Top Stars (Student's Book pp. 67-69, Workbook pp. 69-71)
const S = "Practice from the textbook (pp. 67-69)";
module.exports = {
  title: "6a Places and was / were (Song, Top Stars)", unit: "Module 6: Places", pages: "Student's Book pp. 67-69 + Look! p. 127",
  concepts: { c1: "Vocabulary: places", c2: "Grammar: was / were", c3: "Language functions: where were you?", c4: "Reading: Where was Reema?", c5: "Writing" },
  cards: [
    { c: "c1", title: "Places (Song, p. 67 and Top Stars, p. 68)",
      body: ["<b>hot-air balloon</b> · <b>ocean</b> · <b>park</b> · <b>amusement park</b> (it has rides) · <b>sports centre</b> · <b>sky</b> · <b>raccoon</b> (an animal).", "<b>airport</b> · <b>post office</b> (we send a letter there) · <b>bakery</b> (fresh bread) · <b>tired</b> (we feel this after a long day) · <b>supermarket</b> · <b>toy shop</b>."],
      between: "In the song the raccoons fly over the park, the ocean, the amusement park, the shopping centre, the zoo and the sports centre.",
      check: { q: "We send a letter at the ______.", o: ["post office", "bakery", "airport", "sports centre"], a: 0, why: "post office = where we send letters." } },
    { c: "c2", title: "Past Simple of be: was / were",
      body: ["<b>I / he / she / it → was</b>. <b>You / we / they (and plural nouns) → were</b>.", "Negative: <b>wasn't</b> (was not), <b>weren't</b> (were not). Questions: <b>Was</b> he at the park? <b>Were</b> they at the park? Short answers: Yes, he <b>was</b>. / No, they <b>weren't</b>.", "We use them with past time words: <b>yesterday, last week, last Saturday, this morning</b>."],
      between: "Exam trap: 'Ali and Hamad <b>were</b>' (two people = were). 'I <b>was</b>', never 'I were'.",
      check: { q: "Salem and Hamad ______ at the museum last Sunday.", o: ["were", "was", "is", "are"], a: 0, why: "two people = were." } },
    { c: "c3", title: "Where were you? (Top Stars, p. 68-69)",
      body: ["<b>Where were you yesterday at two o'clock?</b> → I was at the bakery.", "<b>Were you at the airport?</b> → No, I wasn't. / Yes, I was.", "<b>How was it?</b> → It was great!"],
      between: "'How was it?' asks about the experience: It was great / boring / exciting.",
      check: { q: "Were you at the post office, Sahar? ______", o: ["Yes, I was.", "Yes, you were.", "Yes, I am.", "Yes, it is."], a: 0, why: "Were you...? → Yes, I was." } },
    { c: "c4", title: "Reading: Where was Reema?",
      body: ["Reema was <b>not</b> at the airport and not at the bakery. She was at the <b>new toy shop</b>. She bought a <b>plane</b> for her baby cousin.", "Sahar was at the post office. Hasna was at the supermarket? (No, she wasn't.)"],
      between: "Answer 'Where was she?' with a place: She was at the toy shop.",
      check: { q: "Who did Reema buy a plane for?", o: ["Her baby cousin", "Sahar", "Hasna", "Her grandmother"], a: 0, why: "I bought a plane for my baby cousin." } }
  ],
  summary: { sections: [
    { h: "Words", list: ["hot-air balloon, ocean, park, amusement park, sports centre, sky, raccoon.", "airport, post office, bakery, supermarket, toy shop, tired."] },
    { h: "Grammar", table: { head: ["Subject", "Past of be"], rows: [["I, he, she, it", "was / wasn't"], ["you, we, they, plural nouns", "were / weren't"]] } }],
    between: ["Question: Was / Were + subject? Answer: Yes, ... was/were. No, ... wasn't/weren't."] },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Ali ______ at the sports centre yesterday.", ["was", "were", "is", "are"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Zoe and Zara ______ at the amusement park yesterday evening.", ["were", "was", "is", "am"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Sophie and her mum ______ in a hot-air balloon yesterday morning.", ["were", "was", "are", "is"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "______ Rania at the airport? No, she wasn't.", ["Was", "Were", "Is", "Are"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "______ they at the supermarket? No, they weren't.", ["Were", "Was", "Is", "Are"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Majed and Hamad ______ at the sports centre yesterday afternoon.", ["were", "was", "wasn't", "is"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "The cat ______ in the house.", ["wasn't", "weren't", "aren't", "were"], 0),
    E.fill("grammar", "c2", S, "Write was or were.", "There ______ a raccoon in the park yesterday morning.", ["was"]),
    E.fill("grammar", "c2", S, "Write was or were.", "Ahmed and I ______ excited about our camping trip.", ["were"]),
    E.fill("vocab", "c1", S, "Complete with a word from the lesson.", "The plane arrived at the ______ at eight o'clock in the morning.", ["airport"]),
    E.fill("vocab", "c1", S, "Complete with a word from the lesson.", "Can you please get some bread from the ______?", ["bakery"]),
    E.fill("vocab", "c1", S, "Complete with a word from the lesson.", "Mum is ______ because she cleaned the house.", ["tired"])
  ]
};
