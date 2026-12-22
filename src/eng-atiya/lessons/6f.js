// Lesson 6f: Phonics (Student's Book p. 76, Workbook p. 77)
const S = "Practice from the textbook (p. 76)";
module.exports = {
  title: "6f Phonics: or and o sounds", unit: "Module 6: Places", pages: "Student's Book p. 76 + Workbook p. 77",
  concepts: { c2: "Phonics: /ɔː/ and /əʊ/" , c3: "Art CLIL: Famous buildings", c4: "Round-up Module 6"},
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
      check: { q: "Which word does NOT belong? stork - short - stone", o: ["stone", "stork", "short"], a: 0, why: "stone has /əʊ/; the others have /ɔː/." } },
    { c: "c3", title: "Art CLIL: Famous buildings around the world (p. 77)",
      body: ["<b>Words:</b> design, architect, roof, strange, spiral, minaret.", "<b>A. Al-Fanar, the Qatar Islamic Cultural Centre</b> is a very interesting building in the centre of Doha. Inside Fanar, you can see the Fanar mosque, a very large and beautiful mosque. A lot of people visit it to pray, see exhibitions or take Arabic lessons. It has a very tall minaret too. It looks like a big spiral and it lights up at night!", "<b>B. The Lee Valley Velodrome:</b> In 2012, the Olympic Games were in London. Hopkins Architects designed the building for the cycling events. It is an amazing building with seats for 6,000 people. And look at that strange roof! It looks like a wave! Now there is a park there too, and visitors can ride their bikes there.", "<b>Read again and tick:</b> 1. It's in the UK: Lee Valley Velodrome. 2. A part of it looks like a spiral: Al-Fanar (the minaret). 3. You can learn a language there: Al-Fanar (Arabic lessons). 4. You can pray there: Al-Fanar. 5. You can ride a bike there: Lee Valley Velodrome."],
      between: "The Velodrome's roof looks like a wave; Fanar's minaret looks like a spiral and lights up at night.",
      check: { q: "Where can you learn Arabic lessons?", o: ["Al-Fanar", "Lee Valley Velodrome", "Aspire Tower", "Empire State Building"], a: 0, why: "Visitors can take Arabic lessons at Al-Fanar." } },
    { c: "c4", title: "Round-up Module 6 (p. 78)",
      body: ["<b>Weather in the past:</b> What was the weather like? On Monday, it was ... (use <i>was</i> for the past of <i>is</i>).", "<b>Questions with Were you...?</b> Were you in a hot-air balloon yesterday? No, I wasn't. Were you at the amusement park? Yes, I was. How was it? It was exciting. (Adjectives in the book: exciting, boring, fun.)", "<b>Other tasks:</b> Where did Toby and his family go hiking? Where did Kate take the photo? What game was there yesterday? (listening tasks); then a guessing game with a partner: Were you ... ? Yes, I was. / No, I wasn't."],
      between: "The audio answers are not in the text of the book, so they are not given here.",
      check: { q: "Choose the correct answer: 'Were you at the amusement park?'", o: ["Yes, I was.", "Yes, I am.", "Yes, I did.", "Yes, I were."], a: 0, why: "Were you...? is answered with I was / I wasn't." } }
  ],
  summary: { sections: [{ h: "Sounds", table: { head: ["/ɔː/", "/əʊ/"], rows: [["morning, stork, short, fork", "ocean, mango, stone, robot"]] } }], between: ["Odd one out: find the word with a different vowel sound."] },
  drills: E => [
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word has the same sound as 'short'?", ["morning", "mango", "stone", "ocean"], 0),
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word has the same sound as 'stone'?", ["robot", "stork", "fork", "short"], 0),
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word doesn't belong?", ["mango", "ocean", "stone", "horse"], 3),
    E.ch("vocab", "c2", S, "Choose the correct word.", "Which word doesn't belong?", ["uniform", "short", "stork", "tomato"], 3)
  ]
};
