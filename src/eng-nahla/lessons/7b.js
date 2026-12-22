// Lesson 7b: Our world - Exploring London (Student's Book pp. 82-83)
const S = "Practice from the textbook (pp. 82-83)";
module.exports = {
  title: "7b Our world: exploring London", unit: "Module 7: Did you know?", pages: "Student's Book pp. 82-83 + Grammar Reference p. 133",
  concepts: { c1: "Vocabulary: underground, castle, gift shop, jewellery, souvenirs, station", c2: "Grammar: relative clauses with where, which, that", c3: "Language functions", c4: "Reading: Exploring London", c5: "Writing" },
  cards: [
    { c: "c1", title: "Words: places in a city",
      body: ["<b>underground</b> = the train that runs under the city (the Tube). <b>station</b> = where trains stop. <b>castle</b> = a big old stone building. <b>gift shop</b> = a shop that sells presents. <b>jewellery</b> = rings, necklaces, bracelets. <b>souvenirs</b> = things you buy to remember a trip."],
      between: "In the exam: 'My father takes the <b>underground</b> to get to work' · 'We can buy <b>souvenirs</b> at the gift shop' · 'My mum has a lot of <b>jewellery</b> made of gold'.",
      check: { q: "We can buy ______ at the gift shop.", o: ["souvenirs", "scissors", "fog", "statues"], a: 0, why: "souvenirs = things to remember a trip." } },
    { c: "c4", title: "Reading: Exploring London",
      body: ["<b>Camden Market</b>: a place where you can go for a walk and do some shopping (clothes, furniture, souvenirs at cheap prices). Take the underground (Northern line) to Camden Town station.", "<b>The National Gallery</b>: a gallery with beautiful exhibitions in Trafalgar Square; you can see paintings by Leonardo da Vinci, Van Gogh and Monet. It is near Leicester Square station (Northern or Piccadilly line).", "<b>The Tower of London</b>: a castle where you can learn about the history of London; exhibitions with jewellery and coins; a gift shop with souvenirs. It is near Tower Hill station (District or Circle line)."],
      between: "Where is the National Gallery? In Trafalgar Square, near Leicester Square station. To get to the Tower of London take the District or Circle line.",
      check: { q: "Where can you learn about the history of London?", o: ["The Tower of London", "Camden Market", "Trafalgar Square", "Leicester Square"], a: 0, why: "It's a castle where you can learn about the history of London." } },
    { c: "c2", title: "Relative clauses with where",
      body: ["<b>where</b> is used for places: A gallery is a place <b>where</b> you can see many paintings. That's the restaurant <b>where</b> we had lunch yesterday.", "<b>who</b> = people · <b>which</b> = things / animals · <b>where</b> = places · <b>that</b> can replace who or which."],
      between: "'That is the restaurant <u>which</u> we ate' is wrong → the restaurant <b>where</b> we ate last night.",
      check: { q: "An art gallery is a place ______ you can see artwork.", o: ["where", "who", "which", "when"], a: 0, why: "where for a place." } },
    { c: "c4", title: "London places: who/where answers",
      body: ["<b>Camden Market (CM)</b>: a place where you can find <b>cheap clothes and furniture</b> and souvenirs; take the underground (Northern line) and get off at Camden Town.", "<b>National Gallery (NG)</b>: a place where you can <b>see paintings</b> (Leonardo da Vinci, Van Gogh, Monet). It is in <b>Trafalgar Square</b>, where you can <b>relax and take beautiful photos</b>. The closest station is <b>Leicester Square</b>.", "<b>Tower of London (TL)</b>: a castle where you can <b>learn about the past</b> (history of London), see jewellery and coins, and visit the <b>gift shop</b>. Take the <b>District or Circle line</b> to Tower Hill station."],
      table: { head: ["Statement", "Place"], rows: [["a place where you can see paintings", "National Gallery"], ["a place where you can learn more about the past", "Tower of London"], ["closest station: Leicester Square", "National Gallery"], ["a place for cheap clothes and furniture", "Camden Market"], ["take the Circle line", "Tower of London"]] },
      between: "Each place is described with <b>where</b>: a place where you can …",
      check: { q: "Which place is a castle where you can learn about history?", o: ["The Tower of London", "The National Gallery", "Camden Market", "Trafalgar Square"], a: 0, why: "The Tower of London is a castle about London's history." } },
    { c: "c2", title: "Relative clauses: more examples (LOOK! p. 133)",
      body: ["<b>A gallery is a place where you can see many paintings.</b>", "<b>That's the restaurant where we had lunch yesterday.</b>", "Camden Market is a place <b>where</b> you can go for a walk and do some shopping. The Tower of London is a castle <b>where</b> you can learn about the history of London.", "who → people; which → things and animals; <b>where → places</b>; that → people or things."],
      between: "After 'where' we usually put a subject + verb: a place where <b>you can see</b> paintings.",
      check: { q: "A market is a place ______ you can buy things.", o: ["where", "who", "which", "whose"], a: 0, why: "where for places." } }
  ],
  summary: {
    sections: [
      { h: "Relative words", table: { head: ["Word", "For", "Example"], rows: [["who", "a person", "Khaled is the player who scored two goals."], ["which / that", "a thing or an animal", "A map is something which helps know directions."], ["where", "a place", "A gallery is a place where you can see paintings."]] } },
      { h: "London places", list: ["Camden Market: shopping. National Gallery: paintings. Tower of London: a castle with the history of London, jewellery and a gift shop."] }
    ],
    between: ["Look at the noun before the blank: person → who; thing → which; place → where."]
  },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Qatar National Museum is the place ______ you can see how people lived in Qatar.", ["where", "who", "which", "when"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Here's the coin ______ you found.", ["which", "who", "where", "when"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Khaled is the player ______ scored two goals.", ["who", "which", "when", "where"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "A camel is an animal ______ lives in the desert.", ["which", "who", "when", "where"], 0),
    E.fill("grammar", "c2", S, "Correct the word in brackets.", "Qatar Mall is the place (who) you find all brands' shops there.", ["where"]),
    E.wr("grammar", "c2", S, "Join using which.", "I bought a jacket. It is made of leather.", "I bought a jacket which is made of leather."),
    E.fill("vocab", "c1", S, "Complete the sentence.", "We went to Souq Waqif by the ______ train.", ["underground"]),
    E.fill("vocab", "c1", S, "Complete the sentence.", "Al Zubara is the oldest ______ in Qatar.", ["castle"]),
    E.fill("vocab", "c1", S, "Complete the sentence.", "Where is the nearest ______? I want to buy a present for my friend.", ["gift shop"])
  ]
};
