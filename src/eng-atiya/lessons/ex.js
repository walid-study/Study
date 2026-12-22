// Exam practice: unseen reading passages and general questions
const S = "Exam practice";
module.exports = {
  title: "Exam practice: unseen reading and general questions", unit: "Exam practice (Modules 6 & 7)", pages: "School worksheets and past papers",
  concepts: { c1: "Language Functions: everyday responses", c2: "Reading: unseen passages", c3: "Vocabulary: general words from the worksheets", c4: "Grammar: general practice" },
  cards: [
    { c: "c2", title: "How to answer an unseen reading passage",
      body: ["The passage is <b>new</b>. The questions follow the same pattern:", "1. <b>What is the text MAINLY about?</b> → the idea of the <b>whole</b> text (look at the title and first sentence).", "2. <b>What does the underlined word mean?</b> → choose the word with the same meaning.", "3. Two short-answer questions → copy the part of the text that answers."],
      between: "Read the questions first, then the text. Short answers are enough.",
      check: { q: "'What is the text MAINLY about?' asks for ______.", o: ["the main idea of the whole text", "one small detail", "the meaning of a word", "the writer's name"], a: 0, why: "mainly = main idea." } }
  ],
  summary: { sections: [{ h: "Unseen reading", list: ["Main idea · word meaning · two short answers."] }], between: ["Copy the answer from the text; do not guess."] },
  drills: E => [
    E.ch("lf", "c1", S, "Choose the correct response.", "A: Where do you live? B: ______", ["I live in Qatar.", "Four o'clock.", "Yes, he was.", "It was cloudy."], 0),
    E.ch("lf", "c1", S, "Choose the correct response.", "A: What time do you get up? B: ______", ["At six o'clock.", "In Qatar.", "At the park.", "It's mine."], 0),
    E.ch("vocab", "c3", S, "Choose the correct answer.", "Mum cleaned the house and now she is very ______.", ["tired", "famous", "windy", "plastic"], 0),
    E.ch("grammar", "c4", S, "Choose the correct answer.", "Last Saturday we ______ at the shopping centre.", ["were", "was", "is", "are"], 0)
  ]
};
