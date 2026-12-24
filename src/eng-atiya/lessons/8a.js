// Lesson 8a: Song: jobs and the Future to be + going to (Student's Book p. 91 + Grammar Reference p. 129)
const S = "Practice from the textbook (Module 8 song and grammar reference)";
module.exports = {
  title: "8a Song: jobs and going to", unit: "Module 8: In the future", pages: "Student's Book p. 91 + Grammar Reference (Module 8)",
  concepts: { c1: "Vocabulary: jobs and cooking words (pilot, vet, cook, teacher, farmer, dentist, firefighter, pot, pan)", c2: "Grammar: the Future to be + going to", c3: "Language functions: plans and the future" },
  cards: [
    { c: "c1", title: "Song words: In the future",
      body: ["<b>pilot</b> = flies a plane. <b>vet</b> = a doctor for animals. <b>cook</b> = makes food. <b>teacher</b> = works in a school. <b>farmer</b> = works on a farm. <b>dentist</b> = looks after teeth. <b>firefighter</b> = puts out fires.", "<b>pot</b> = a round container for cooking soup or rice. <b>pan</b> = a flat pot for frying an egg."],
      between: "The song: 'I'm going to be a vet / a pilot / a cook / a teacher.' Each verse says what the singer is going to be in the future.",
      check: { q: "A ______ looks after sick animals.", o: ["vet", "pilot", "cook", "farmer"], a: 0, why: "A vet is a doctor for animals." } },
    { c: "c2", title: "Future to be + going to",
      body: ["We use <b>going to</b> to talk about future plans: <b>Mark is going to buy a car next week.</b>", "<b>Positive:</b> I am / You are / He, She, It is / We, You, They are + going to + verb. Short forms: I'm, you're, he's, she's, it's, we're, they're going to play.", "<b>Negative:</b> I'm not going to play. He isn't going to play. They aren't going to play.", "<b>Questions:</b> Am I going to play? Is he going to play? Are they going to play? <b>Short answers:</b> Yes, I am. / No, he isn't. / Yes, they are."],
      table: { head: ["Subject", "to be", "going to + verb"], rows: [["I", "am", "going to be a vet"], ["He / She / It", "is", "going to fly"], ["We / You / They", "are", "going to cook"]] },
      between: "After going to we always use the base verb (not -s, -ed or -ing): going to <b>watch</b>, not going to watches.",
      check: { q: "They ______ going to start the game.", o: ["are", "is", "am", "was"], a: 0, why: "They takes are." } },
    { c: "c3", title: "Talking about plans",
      body: ["<b>What are you going to be in the future?</b> I'm going to be a teacher.", "<b>What are they going to be?</b> Bob is going to be a vet in the future. Tim is going to be a pilot. They are going to be teachers.", "<b>Are you going to ...?</b> Yes, I am. / No, I'm not.", "Time words for the future: <b>tomorrow, next week, next weekend, in the future, tonight, this summer</b>."],
      between: "The song: 'I love English, maths and IT. I'm going to be a teacher.'",
      check: { q: "He is going to be a teacher ______.", o: ["in the future", "yesterday", "in the past", "now"], a: 0, why: "going to is for the future." } }
  ],
  summary: { sections: [{ h: "Jobs", list: ["pilot, vet, cook, teacher, farmer, dentist, firefighter", "pot (soup/rice), pan (frying an egg)"] }, { h: "Grammar", table: { head: ["Form", "Example"], rows: [["+", "I am going to be a vet."], ["-", "He isn't going to watch TV."], ["?", "Are you going to visit the zoo? Yes, I am. / No, I'm not."]] } }], between: ["going to + base verb. Subject and to be must agree: I am / he is / they are."] },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "I ______ going to be a pilot.", ["am", "is", "are", "be"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Sara is going to ______ a cake.", ["make", "makes", "making", "made"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "We aren't going ______ TV tonight.", ["to watch", "watch", "watching", "to watching"], 0),
    E.ch("vocab", "c1", S, "Choose the correct answer.", "We use a ______ to fry an egg.", ["pan", "pot", "pilot", "vet"], 0),
    E.wr("grammar", "c2", S, "Make a question.", "Tim / be / a pilot / going to", "Is Tim going to be a pilot?"),
    E.wr("grammar", "c2", S, "Write a negative sentence.", "They / visit / the zoo / going to", "They aren't going to visit the zoo.")
  ]
};
