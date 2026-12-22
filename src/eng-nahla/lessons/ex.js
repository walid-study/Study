// Exam practice: unseen reading passages and general questions from the worksheets (not tied to one lesson)
const S = "Exam practice";
module.exports = {
  title: "Exam practice: unseen reading and general questions", unit: "Exam practice (Modules 6 & 7)", pages: "School worksheets and past papers",
  concepts: { c1: "Language Functions: everyday responses", c2: "Reading: unseen passages", c3: "Vocabulary: general words from the worksheets", c4: "Grammar: general practice" },
  cards: [
    { c: "c2", title: "How to answer an unseen reading passage",
      body: ["In the exam, the reading text is <b>new</b>. The questions follow the same pattern every time:", "1. <b>What is the text MAINLY about?</b> → choose the answer that covers the <b>whole</b> text, not one paragraph. Read the title and the first sentence.", "2. <b>What does the underlined word mean?</b> → read the whole sentence and try each option in its place.", "3. <b>Why / How / What … ?</b> → find the key word of the question in the text and copy the answer in a short, complete way.", "4. <b>True or False</b> → if the text says something different, the answer is False."],
      between: "Read the questions first, then the text. Short answers are enough: copy the part of the sentence that answers the question.",
      check: { q: "'What is the text MAINLY about?' asks for ______.", o: ["the main idea of the whole text", "one small detail", "the meaning of a word", "the writer's name"], a: 0, why: "mainly = the main idea." } },
    { c: "c3", title: "General vocabulary from the sheets",
      body: ["Words that appear in school worksheets: <b>extinct</b> (no longer alive, like dinosaurs), <b>climate</b> (the usual weather of a place), <b>warm / grow / popular / fry</b>, <b>dentist</b> (fixes teeth), <b>journalist</b> (works on TV or in newspapers), <b>greenhouse</b> (a glass building for plants), <b>amount</b> (how much), <b>painter</b> (paints pictures), <b>sandstorm</b> (a strong wind with sand), <b>air</b>."],
      between: "Always read the whole sentence: the other words show which word from the box fits.",
      check: { q: "A ______ is someone who fixes teeth.", o: ["dentist", "journalist", "painter", "poet"], a: 0, why: "dentist." } },
    { c: "c1", title: "Language functions: matching questions with answers",
      body: ["<b>Do you like …?</b> → Yes, I do / Not really. <b>Let's …!</b> → Great idea! / We can't. It's dangerous. <b>Who …?</b> → a person. <b>Where …?</b> → a place. <b>When …?</b> → In July. <b>How much …?</b> → 70 QR. <b>What time …?</b> → From nine to six o'clock."],
      between: "Match the question word first (Who → person, Where → place, When → time, How much → price).",
      check: { q: "A: How much is the ticket? B: ______", o: ["70 QR", "In July", "a poet", "It's windy."], a: 0, why: "How much → price." } },
    { c: "c4", title: "Grammar summary for Modules 6 and 7",
      body: ["<b>-ing form</b>: after like / love / enjoy / hate / can't stand; after prepositions (good at cooking); after go (go fishing); as a subject (Playing tennis is fun).", "<b>too + adjective (+ to + verb)</b>, <b>adjective + enough (+ to + verb)</b>, <b>enough + noun</b>.", "<b>Comparative</b>: adjective + -er / more + adjective + than. <b>Superlative</b>: the + adjective + -est / the most + adjective. <b>(not) as … as</b>.", "<b>Prepositions of time</b>: in, on, at, during, from … to, after.", "<b>Relative clauses</b>: who (people), which (things), that (both), where (places)."],
      table: { head: ["Grammar point", "Example"], rows: [["-ing form", "I hate watching TV."], ["too / enough", "It's too expensive. / It's warm enough."], ["comparative", "The cheetah is faster than the lion."], ["superlative", "The giraffe is the tallest animal."], ["as … as", "John is as tall as Matt."], ["time prepositions", "on Mondays, in July, during summer"], ["relative clauses", "a place where you can see paintings"]] },
      between: "In a grammar question, find the clue word first: than → comparative; the … in the world → superlative; where → place; who → person.",
      check: { q: "She is good at ______.", o: ["swimming", "swim", "swims", "swam"], a: 0, why: "preposition (at) + verb-ing." } }
  ],
  summary: { sections: [{ h: "Unseen reading", list: ["Main idea · word meaning · short answers copied from the text · True / False."] }, { h: "Question words", list: ["Who → person · Where → place · When → time · How much → price."] }], between: ["Read the questions before the text."] },
  drills: E => [
    E.ch("lf", "c1", S, "Choose the correct response.", "A: When do you have your holiday? B: ______", ["In July.", "70 QR.", "a poet", "My brother."], 0),
    E.ch("lf", "c1", S, "Choose the correct response.", "A: How much is the ticket? B: ______", ["70 QR.", "In July.", "a poet", "The cheetah."], 0),
    E.ch("vocab", "c3", S, "Choose the correct answer.", "A glass building where plants grow is a ______.", ["greenhouse", "castle", "station", "gift shop"], 0),
    E.ch("vocab", "c3", S, "Choose the correct answer.", "The usual weather of a place is its ______.", ["climate", "speed", "weight", "length"], 0)
  ]
};
