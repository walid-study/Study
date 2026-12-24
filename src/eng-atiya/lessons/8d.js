// Lesson 8d: Project: a diary entry (Student's Book p. 97)
const S = "Practice from the textbook (Module 8 Project, p. 97)";
module.exports = {
  title: "8d Project: Afaf's diary", unit: "Module 8: In the future", pages: "Student's Book p. 97",
  concepts: { c1: "Writing tip: how to write a diary entry", c2: "Intensifiers: very, really, so", c3: "Adjectives before nouns and after be" },
  cards: [
    { c: "c1", title: "How to write a diary entry",
      body: ["1. Write the <b>day and date</b> at the top (Tuesday, 15 March).", "2. Start with <b>'Dear Diary,'</b>", "3. Use the <b>Future to be going to</b> to write about things you plan to do in the future.", "4. Use <b>adjectives</b> to describe people and things.", "5. Use <b>intensifiers</b> (very, really, so) for emphasis."],
      between: "Afaf's diary: 'This is going to be a special weekend for my family. I'm so excited. On Friday, we're going to visit the Science Museum.'",
      check: { q: "How do you start a diary entry?", o: ["Dear Diary,", "Hello teacher,", "Yours,", "Once upon a time"], a: 0, why: "Start with 'Dear Diary,'." } },
    { c: "c3", title: "Adjectives (interesting, big, scary, beautiful)",
      body: ["Adjectives go <b>before nouns</b> or <b>after verbs</b> like be, look and feel.", "<b>Before the noun:</b> Look at those <b>beautiful</b> flowers. <b>After be:</b> This house is <b>big</b>.", "Afaf's diary words: <b>interesting, big, scary, beautiful</b>."],
      between: "Rewrite: Reema has got a cute cat. Khalil works in a big building. There is a small sofa in my bedroom. This is a delicious pizza.",
      check: { q: "Choose the correct sentence.", o: ["Reema has got a cute cat.", "Reema has got a cat cute.", "Reema has cute got a cat.", "Reema cute has got a cat."], a: 0, why: "The adjective goes before the noun." } },
    { c: "c2", title: "Intensifiers: very, really, so",
      body: ["Intensifiers make an adjective or an adverb stronger: <b>I'm very / so excited. He's walking very / so slowly.</b>", "<b>Examples:</b> I am so thirsty. Ali and Majed are very excited. That plane is so fast. Noora had a very good idea."],
      between: "Put very or so before the adjective: very excited, so thirsty.",
      check: { q: "Choose the correct sentence.", o: ["I am so thirsty.", "I so am thirsty.", "So I am thirsty.", "I am thirsty so."], a: 0, why: "so comes before the adjective." } }
  ],
  summary: { sections: [{ h: "Diary", list: ["day and date, Dear Diary", "going to for plans, adjectives, intensifiers (very, really, so)"] }], between: ["very / so + adjective."] },
  drills: E => [
    E.ch("writing", "c2", S, "Choose the correct answer.", "I'm ______ excited!", ["so", "to", "at", "of"], 0),
    E.ch("writing", "c3", S, "Choose the correct answer.", "That is a ______ pizza.", ["delicious", "pizza", "deliciously", "delicious a"], 0),
    E.ch("writing", "c1", S, "Choose the correct answer.", "In a diary we write about our plans using ______.", ["going to", "was / were", "should", "must"], 0)
  ]
};
