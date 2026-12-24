// Lesson 8c: Let's talk (Student's Book p. 96)
const S = "Practice from the textbook (p. 96)";
module.exports = {
  title: "8c Let's talk: facts about water (when / if)", unit: "Module 8: Go green!", pages: "Student's Book p. 96 + Grammar Reference p. 134",
  concepts: { c1: "Vocabulary: water and the tap", c2: "Grammar: when / if + present simple (facts)", c3: "Language functions: talking about facts", c4: "Reading", c5: "Writing" },
  cards: [
    { c: "c1", title: "Words: water",
      body: ["<b>boil</b> = water becomes very hot and bubbles (100 °C). <b>freeze</b> = water becomes ice (0 °C). <b>heat</b> = make hot. <b>ice</b> = frozen water. <b>tap</b> = the thing you turn to get water."],
      between: "Water boils at <b>100 °C</b> (at the top of Mount Everest it boils at 71 °C). Sea water freezes at about −2 °C.",
      check: { q: "Water ______ at 100 °C.", o: ["boils", "freezes", "waters", "melts ice"], a: 0, why: "boil = becomes very hot and bubbles." } },
    { c: "c2", title: "When / if with facts (zero conditional)",
      body: ["<b>When / If + present simple, present simple</b> = something that is always true: If you heat ice, it melts. When you recycle, you help the environment. If you leave the tap on, you waste a lot of water.", "Compare: <b>fact</b> (present simple + present simple) and <b>possible future</b> (present simple + will)."],
      between: "In facts we say 'it melts' (no will): If you heat ice, it melts.",
      check: { q: "If you heat ice, it ______.", o: ["melts", "will melting", "melted", "would melts"], a: 0, why: "A general fact: present simple." } },
    { c: "c3", title: "Facts about water (listening answers)",
      body: ["If you heat water at the top of Mount Everest, it starts to boil at <b>71 °C</b>.", "Water that freezes at −2 °C <b>is very salty</b> (sea water).", "We waste about <b>eight</b> litres of water when we brush our teeth with the tap on.", "Lana says we can use <b>rainwater</b> to water plants."],
      between: "Prompts for speaking: leave the tap on → waste water; heat ice → melt; not water plants → die; rain → ground gets wet; pollute lakes and rivers → fish die.",
      check: { q: "What can we use to water plants (Lana)?", o: ["rainwater", "salt water", "hot water", "ice"], a: 0, why: "Lana says rainwater." } }
  ],
  summary: {
    sections: [{ h: "Facts with when / if", table: { head: ["Sentence", "Meaning"], rows: [["If you heat ice, it melts.", "always true"], ["When you recycle, you help the environment.", "always true"], ["If you leave the tap on, you waste water.", "always true"]] } }],
    between: ["Water boils at 100 °C and freezes at 0 °C.", "Facts: present simple + present simple."]
  },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "If you heat ice, it ______.", ["melts", "will melting", "melted", "melt to"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "When you leave the tap on, you ______ a lot of water.", ["waste", "wasted", "will wasting", "to waste"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "If you don't water plants, they ______.", ["die", "will dying", "died", "to die"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "When it rains, the ground ______ wet.", ["gets", "got", "will getting", "getting"], 0),
    E.fill("grammar", "c2", S, "Put the verb in the correct form.", "If you pollute lakes and rivers, fish (die) ______.", ["die"]),
    E.wr("grammar", "c2", S, "Write a sentence about a fact.", "heat / water / 100 °C / boil", "When you heat water to 100 °C, it boils."),
    E.ch("vocab", "c1", S, "Choose the correct word.", "Water ______ at 100 °C.", ["boils", "freezes", "melts", "dies"], 0),
    E.ch("vocab", "c1", S, "Choose the correct word.", "When water ______, it becomes ice.", ["freezes", "boils", "heats", "pollutes"], 0),
    E.fill("vocab", "c1", S, "Complete the sentence.", "Don't leave the ______ on when you brush your teeth.", ["tap"]),
    E.ch("lf", "c3", S, "Choose the best answer.", "What happens if we pollute lakes and rivers?", ["The fish die.", "The ice boils.", "The tap freezes.", "The water gets heat."], 0)
  ]
};
