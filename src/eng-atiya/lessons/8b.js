// Lesson 8b: Top Stars: At the wildlife park (Student's Book pp. 92-93)
const S = "Practice from the textbook (Module 8 Top Stars, pp. 92-93)";
module.exports = {
  title: "8b Top Stars: at the wildlife park", unit: "Module 8: In the future", pages: "Student's Book pp. 92-93",
  concepts: { c1: "Vocabulary: sand, wildlife park, hurt, tongue, sun", c2: "Grammar: going to (positive, negative, questions)", c3: "Reading: At the wildlife park" },
  cards: [
    { c: "c1", title: "Top Stars words",
      body: ["<b>wildlife park</b> = a big park where wild animals live. <b>sand</b> = tiny pieces of rock on a beach or in a desert. <b>sun</b> = the star that gives us light and heat. <b>hurt</b> = cause pain or an injury. <b>tongue</b> = the part in your mouth that tastes food.", "<b>Examples:</b> We use our tongues to taste foods. Sunglasses protect your eyes from the sun. Ouch! I hurt my hand."],
      between: "The giraffe's tongue is long and blue. The elephant throws sand on its baby to protect it from the sun.",
      check: { q: "We use our ______ to taste foods.", o: ["tongues", "hands", "eyes", "ears"], a: 0, why: "tongue = tastes food." } },
    { c: "c3", title: "At the wildlife park (p. 92)",
      body: ["<b>Where are the children?</b> They are at a wildlife park. <b>What are they going to do?</b> They're going to drive through the park and see the animals.", "<b>1.</b> Omar says: 'How about feeding them?' The guide says: 'We aren't going to feed the animals.'", "<b>2.</b> The elephant throws sand on its baby to protect it from the sun. The baby giraffe is over 1.82 m tall and has a long blue tongue.", "<b>3.</b> The giraffe comes near the car. Omar says, 'Help!' but it isn't going to hurt him. It's just going to eat some leaves.", "<b>4.</b> Jameel says: 'I can throw some sand on you, Omar.' Omar: 'That isn't going to help me!'"],
      between: "The children are at a wildlife park and the animals are amazing, but it is very hot.",
      check: { q: "Why is the elephant throwing sand on its baby?", o: ["The sand protects it from the sun", "It wants to play", "It is hungry", "It wants to hurt it"], a: 0, why: "'The sand protects it from the sun.'" } },
    { c: "c2", title: "Going to: negative and questions",
      body: ["<b>Negative:</b> We <b>aren't going to feed</b> the animals. It <b>isn't going to hurt</b> you. They aren't going to visit a wildlife park next week.", "<b>Question:</b> Are you going to visit a wildlife park? Yes, I am. / No, I'm not.", "<b>True or False game (p. 93):</b> You aren't going to visit a wildlife park next week. — False! I'm going to visit a wildlife park next week."],
      between: "Guess your partner's answers with 'You are going to...' / 'You aren't going to...'. Then check: True or False.",
      check: { q: "It ______ going to hurt you. It's just going to eat leaves.", o: ["isn't", "aren't", "am not", "don't"], a: 0, why: "It isn't going to." } }
  ],
  summary: { sections: [{ h: "Words", list: ["wildlife park, sand, sun, hurt, tongue"] }, { h: "Rules", list: ["+ We're going to drive through the park.", "- We aren't going to feed the animals.", "? Are you going to visit a wildlife park?"] }], between: ["It isn't going to hurt you: it is going to eat some leaves."] },
  drills: E => [
    E.ch("vocab", "c1", S, "Choose the correct word.", "The ______ gives us light and heat.", ["sun", "sand", "tongue", "park"], 0),
    E.ch("vocab", "c1", S, "Choose the correct word.", "Ouch! I ______ my hand.", ["hurt", "sand", "tongue", "sun"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "The children ______ going to feed the animals.", ["aren't", "isn't", "am not", "don't"], 0),
    E.ch("reading", "c3", S, "Choose the correct answer.", "What colour is the giraffe's tongue?", ["blue", "red", "pink", "green"], 0),
    E.ch("vocab", "c1", S, "Choose the correct word.", "A wildlife park is a park for ______.", ["wild animals", "cars", "toys", "books"], 0)
  ]
};
