// Lesson 8a: Song and Top Stars (Student's Book pp. 91-93 + Grammar Reference p. 134)
const S = "Practice from the textbook (pp. 91-93)";
module.exports = {
  title: "8a Song and Top Stars: the future with will, may and might", unit: "Module 8: Go green!", pages: "Student's Book pp. 91-93 + Grammar Reference p. 134",
  concepts: { c1: "Vocabulary: the environment and wildlife rescue", c2: "Grammar: will / won't, may / might", c3: "Language functions", c4: "Reading: At the wildlife rescue centre", c5: "Writing" },
  cards: [
    { c: "c1", title: "Song words: Go green!",
      body: ["<b>atmosphere</b> = the layer of air round the Earth. <b>rainforest</b> = a thick forest where it rains a lot. <b>pollution</b> = dirty air, water or land. <b>pollute</b> = make air, water or land dirty. <b>endangered species</b> = animals or plants that may disappear. <b>habitat</b> = the natural home of animals or plants. <b>protect</b> = keep safe. <b>environment</b> = the natural world around us. <b>grow up</b> = become an adult.", "The song says: when we grow up we will find ways to be green, we won't pollute the atmosphere, we'll keep the air clean, we won't destroy the habitats that endangered species need, we'll protect the rivers and seas and save the rainforests by not cutting down trees."],
      between: "In the song every promise uses <b>will / won't</b>: We'll keep the air clean. We won't pollute the atmosphere.",
      check: { q: "A habitat is the natural ______ of animals or plants.", o: ["home", "food", "colour", "school"], a: 0, why: "habitat = natural home." } },
    { c: "c1", title: "Top Stars words: wildlife rescue centre",
      body: ["<b>wildlife rescue centre</b> = a place where injured wild animals are kept safe. <b>ranger</b> = a person who looks after a park or wild animals. <b>donate</b> = give money or things to help. <b>adopt</b> = (here) pay money to help look after an animal. <b>mug</b> = a cup with a handle (you can buy one from the gift shop)."],
      between: "At the centre you can <b>donate</b> money, buy something from the gift shop or <b>adopt</b> an animal. The panda must stay at the centre to be safe.",
      check: { q: "At a wildlife rescue centre you can ______ money to help.", o: ["donate", "pollute", "boil", "freeze"], a: 0, why: "donate = give money to help." } },
    { c: "c2", title: "Future with will / won't",
      body: ["<b>will + verb</b> for promises, offers and quick decisions: I'll help you tidy your room. I won't do it again, I promise. When I grow up, I won't drive a car. I'll ride a bike.", "Negative: <b>will not = won't</b>. Question: <b>Will you ...?</b> Short answers: Yes, I will. / No, I won't.", "Time words for the future: tomorrow, tonight, next week, in the future."],
      between: "After will / won't the verb has <b>no -s, -ed or to</b>: He will help (not 'He will helps', not 'He will to help').",
      check: { q: "When I grow up, I ______ drive a car. I'll ride a bike.", o: ["won't", "didn't", "doesn't", "wasn't"], a: 0, why: "A promise about the future uses won't." } },
    { c: "c2", title: "may / might: possibility",
      body: ["<b>may / might + verb</b> = it is possible but we are not sure: We may visit our cousins later. We might go to the park tomorrow, but we don't know yet. I might donate money or buy a mug, but I'll ask my parents first.", "<b>will</b> = sure, <b>may / might</b> = not sure."],
      between: "Use may / might when the sentence includes 'but we don't know yet' or 'but I'm not sure'.",
      check: { q: "We ______ go to the park tomorrow, but we don't know yet.", o: ["might", "will", "must", "won't"], a: 0, why: "might = possible, not sure." } },
    { c: "c4", title: "Reading: At the wildlife rescue centre",
      body: ["Amal shows Fatima the <b>website</b> of the wildlife rescue centre. Amal and her parents <b>may visit it on Saturday</b>. Fatima <b>might</b> come, then she says: Really? Then I will come!", "The ranger says: <b>This is where we keep the animals safe.</b> The girls can <b>donate money</b>, buy something from the gift shop or <b>adopt an animal</b>. Amal says: <b>I'll adopt a panda!</b> Fatima might donate money or buy a mug, but she'll ask her parents first.", "Amal asks when she will take her panda home. The ranger says: <b>I'm afraid you can't. It must stay here to be safe</b>, but you can visit it whenever you like. Amal says: I might take this home with me then (a mug)."],
      between: "Amal takes home a <b>mug</b>, not the panda. Fatima <b>might</b> come (not sure), then decides she <b>will</b> come.",
      check: { q: "What does Amal take home?", o: ["a mug", "a panda", "a fish", "a net"], a: 0, why: "The panda must stay at the centre." } }
  ],
  summary: {
    sections: [
      { h: "Future forms", table: { head: ["Form", "Use", "Example"], rows: [["will / won't + verb", "promise, offer, sure future", "I'll help you. I won't do it again."], ["may / might + verb", "possible, not sure", "We might go to the park tomorrow."]] } },
      { h: "Key words", table: { head: ["Word", "Meaning"], rows: [["habitat", "natural home of animals"], ["endangered species", "animals that may disappear"], ["pollute", "make dirty"], ["donate", "give money to help"], ["adopt", "pay to help look after an animal"], ["ranger", "person who looks after wild animals"]] } }
    ],
    between: ["will = sure; may / might = not sure.", "Amal takes home a mug; the panda stays at the centre."]
  },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "When I grow up, I ______ the environment.", ["will protect", "protected", "am protecting", "protects"], 0, "will + verb for the future."),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "I ______ do it again, I promise.", ["won't", "didn't", "can't be", "am not"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "We ______ visit the centre on Saturday, but we aren't sure.", ["may", "will", "did", "must"], 0, "may = possible."),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "She ______ come with us. She hasn't decided yet.", ["might", "will", "doesn't", "has"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Will you help me? – Yes, I ______.", ["will", "do", "am", "might"], 0),
    E.fill("grammar", "c2", S, "Complete with won't or will.", "We ______ pollute the atmosphere. We'll keep the air clean.", ["won't", "will not"]),
    E.fill("grammar", "c2", S, "Correct the underlined word.", "He will <u>helps</u> the rangers.", ["help"]),
    E.wr("grammar", "c2", S, "Make a promise about the environment with will or won't.", "When I grow up, ...", "When I grow up, I will plant trees. / I won't pollute the rivers."),
    E.ch("vocab", "c1", S, "Choose the correct word.", "Many animals lose their ______ when people cut down forests.", ["habitats", "mugs", "filters", "tickets"], 0),
    E.ch("vocab", "c1", S, "Choose the correct word.", "You can ______ money to the wildlife rescue centre.", ["donate", "pollute", "freeze", "boil"], 0),
    E.ch("vocab", "c1", S, "Choose the correct word.", "A ______ looks after the animals in a park.", ["ranger", "mug", "habitat", "factory"], 0),
    E.fill("vocab", "c1", S, "Complete the sentence.", "Animals that may disappear are called ______ species.", ["endangered"]),
    E.fill("vocab", "c1", S, "Complete the sentence.", "Smoke from cars and factories can ______ the air.", ["pollute"]),
    E.ch("vocab", "c1", S, "Choose the correct word.", "The ______ is the layer of air round the Earth.", ["atmosphere", "rainforest", "ranger", "habitat"], 0)
  ]
};
