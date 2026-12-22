// Lesson 7a: Song and Top Stars (Student's Book pp. 79-81, Workbook pp. 82-84)
const S = "Practice from the textbook (pp. 79-81)";
module.exports = {
  title: "7a Whose is it? Possessives and object pronouns", unit: "Module 7: Make a difference", pages: "Student's Book pp. 79-81 + Look! p. 128",
  concepts: { c1: "Vocabulary: share, care, help, traffic lights", c2: "Grammar: possessives and object pronouns", c3: "Language functions: Whose ...?" },
  cards: [
    { c: "c1", title: "Words",
      body: ["<b>share</b> (use together) · <b>care</b> (about someone/something) · <b>help</b> · <b>carry shopping bags</b> · <b>traffic lights</b> · <b>cross the street</b>."],
      between: "Sharing is caring: we share with other people to show that we care.",
      check: { q: "We stop at the ______ when the light is red.", o: ["traffic lights", "bakery", "bridge", "ocean"], a: 0, why: "traffic lights." } },
    { c: "c2", title: "Possessive adjectives and pronouns",
      body: ["<b>my – mine · your – yours · his – his · her – hers · our – ours · their – theirs</b> (its has no pronoun).", "Possessive adjective + noun: <b>It's my bag</b>. Possessive pronoun, no noun: <b>It's mine</b>. Question: <b>Whose</b> bag is this?"],
      between: "Exam trap: 'Whose' (question about the owner) ≠ 'Who's' (who is). 'These books are <b>yours</b>' but 'This is <b>your</b> book'.",
      check: { q: "These are our bikes. They are ______.", o: ["ours", "our", "us", "we"], a: 0, why: "no noun after → possessive pronoun." } },
    { c: "c2", title: "Object pronouns",
      body: ["<b>I → me · you → you · he → him · she → her · it → it · we → us · they → them</b>.", "We use them <b>after a verb or a preposition</b>: Help <b>me</b>! Look at <b>them</b>! Come with <b>us</b>."],
      between: "Replace the person in the sentence: Kamal is collecting money. Let's help <b>him</b>.",
      check: { q: "Rashid can't carry the box. Can you help ______?", o: ["him", "he", "his", "them"], a: 0, why: "Rashid = him." } },
    { c: "c3", title: "Whose ...? (p. 79)",
      body: ["<b>Whose bag is this?</b> → It's mine. / It's my bag.", "<b>Whose bikes are these?</b> → They're ours."],
      between: "Answer 'Whose...?' with a possessive.",
      check: { q: "Whose cat is this? ______", o: ["It's hers.", "It was sunny.", "At the park.", "Yes, it is."], a: 0, why: "owner answer." } }
  ],
  summary: { sections: [
    { h: "Pronouns", table: { head: ["Subject", "Object", "Adjective", "Pronoun"], rows: [["I", "me", "my", "mine"], ["he", "him", "his", "his"], ["she", "her", "her", "hers"], ["we", "us", "our", "ours"], ["they", "them", "their", "theirs"], ["you", "you", "your", "yours"]] } }],
    between: ["Whose = which owner. Possessive pronoun replaces 'adjective + noun'."] },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Whose camera is this, Hasna? It's ______.", ["mine", "my", "me", "I"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Those books are ______.", ["yours", "your", "you", "yourself"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "______ collage is this?", ["Whose", "Who's", "Who", "What"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Are these letters ______?", ["hers", "her", "she", "he"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Mousa and I are going to the park. Do you want to come with ______?", ["us", "you", "we", "them"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Sheikha's bag is heavy. Can you help ______?", ["her", "it", "she", "his"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Dad! Where's my basketball? I can't find ______.", ["it", "me", "us", "he"], 0),
    E.fill("grammar", "c2", S, "Complete with the correct object pronoun.", "These pictures are beautiful. Look at ______.", ["them"]),
    E.fill("grammar", "c2", S, "Complete with the correct object pronoun.", "Please give ______ the book. I need it. (to me)", ["me"]),
    E.fill("vocab", "c1", S, "Complete with a word from the lesson.", "Can you ______ me set the table, please?", ["help"]),
    E.fill("vocab", "c1", S, "Complete with a word from the lesson.", "Karim doesn't want to ______ his toys with his brother.", ["share"])
  ]
};
