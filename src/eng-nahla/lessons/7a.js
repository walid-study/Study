// Lesson 7a: Quiz and Top Stars (Student's Book pp. 79-81)
const S = "Practice from the textbook (pp. 79-81)";
module.exports = {
  title: "7a Quiz and Top Stars: weather, time and inventors", unit: "Module 7: Did you know?", pages: "Student's Book pp. 79-81 + Grammar Reference p. 133",
  concepts: { c1: "Vocabulary: natural phenomena and Top Stars words", c2: "Grammar: prepositions of time, who / that / which", c3: "Language functions", c4: "Reading: the quiz", c5: "Writing" },
  cards: [
    { c: "c1", title: "Natural phenomena (Quiz, p. 79)",
      body: ["<b>tornado</b> (a very strong spinning wind) · <b>thunderstorm</b> · <b>cloud</b> · <b>wind</b> · <b>fog</b> (a thick cloud near the ground) · <b>ground</b> · <b>spin</b> (turn round and round) · <b>air</b> · <b>thick</b> · <b>reach</b> (arrive at) · <b>form</b> (be made / start to exist).", "How do tornadoes form? They usually form in the clouds during a thunderstorm. Cold air from the north meets warm air from the south, the air starts to spin and it reaches the ground. Fog is like a cloud that forms near the ground, usually in winter during the night. Leaves change colour in autumn because there is not much sunlight, so the tree stops making chlorophyll."],
      between: "Fog usually forms at night/in the morning in winter; tornadoes form 4 p.m.-9 p.m. in spring and summer (Quiz activity 3).",
      check: { q: "A tornado usually forms in the clouds during a ______.", o: ["thunderstorm", "fog", "holiday", "castle"], a: 0, why: "They usually form during a thunderstorm." } },
    { c: "c1", title: "Top Stars words: team, deep, winner, scissors, invent",
      body: ["<b>team</b> = a group playing together. <b>winner</b> = the person or team that wins. <b>deep</b> = going far down (Lake Baikal is the deepest lake). <b>scissors</b> = we use them to cut paper. <b>invent</b> = to make something for the first time.", "The Quiz: Lake Baikal (Russia) is the deepest lake; Alexander Graham Bell invented the telephone; the ancient Romans invented scissors; Team A is the winner."],
      between: "<b>scissors</b> is always plural (a pair of scissors). Inventors: Graham Bell → telephone; Thomas Edison → electric light bulb.",
      check: { q: "Who invented the telephone?", o: ["Alexander Graham Bell", "Alexander Fleming", "Leonardo da Vinci", "Thomas Edison"], a: 0, why: "Bell is the man who invented the telephone." } },
    { c: "c2", title: "Prepositions of time",
      body: ["<b>in</b> + months, years, seasons, centuries, parts of the day: in July, in 2025, in summer, in the morning.", "<b>on</b> + days and dates: on Monday, on 5 December, on Mondays.", "<b>at</b> + exact times and night / the weekend: at six o'clock, at night.", "<b>during</b> = within a period: during summer. <b>from … to …</b> = start and end: from nine to six. <b>after</b> = later than: after eight o'clock."],
      between: "Exam traps: <b>in the morning</b> (not 'at the morning'); <b>on Mondays</b> (not 'of Mondays').",
      check: { q: "My birthday is ______ July.", o: ["in", "on", "at", "during"], a: 0, why: "in + month." } },
    { c: "c2", title: "Relative clauses: who / that / which",
      body: ["<b>who / that</b> for people: Thomas Edison was the man <b>who/that</b> invented the electric light bulb.", "<b>which / that</b> for things and animals: Scissors are something <b>which/that</b> we use to cut paper. A camel is an animal which lives in the desert.", "Join two sentences: He is an astronaut. He works in space. → He is an astronaut <b>who</b> works in space."],
      between: "Wrong forms in tests: 'the man <u>which</u> invented' → who; 'an animal <u>who</u>' → which; 'something <u>where</u>' → which.",
      check: { q: "Graham Bell is a scientist ______ invented the telephone.", o: ["who", "which", "where", "when"], a: 0, why: "who for a person." } }
  ],
  summary: {
    sections: [
      { h: "Prepositions of time", table: { head: ["Preposition", "Use", "Example"], rows: [["in", "months, years, seasons, parts of the day", "in July / in the morning"], ["on", "days and dates", "on Monday"], ["at", "exact time, night, weekend", "at six o'clock"], ["during", "within a period", "during summer"], ["from … to …", "start and end", "from nine to six"], ["after", "later than", "after eight"]] } },
      { h: "Relative pronouns", table: { head: ["Word", "Used for", "Example"], rows: [["who / that", "people", "the man who invented the phone"], ["which / that", "things, animals", "scissors, which we use to cut"]] } }
    ],
    between: ["Edison: light bulb · Bell: telephone · Romans: scissors.", "Fog = thick cloud near the ground."]
  },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "We usually sleep ______ 10 o'clock.", ["at", "in", "on", "during"], 0, "at + exact time."),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "The meeting is ______ Monday.", ["on", "in", "at", "from"], 0, "on + day."),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "The class runs ______ 8:00 ______ 9:30.", ["from / to", "in / at", "on / in", "during / at"], 0, "from … to …"),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "The leaves become yellow ______ autumn.", ["in", "on", "at", "after"], 0, "in + season."),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Yuri Gagarin was the first astronaut ______ travelled to space.", ["who", "which", "where", "what"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Scissors are something ______ we use to cut paper.", ["which", "who", "where", "when"], 0),
    E.fill("grammar", "c2", S, "Correct the underlined word.", "Edison was the man <u>which</u> invented the light bulb.", ["who"]),
    E.fill("grammar", "c2", S, "Correct the underlined preposition.", "I always brush my teeth <u>at</u> the morning.", ["in"]),
    E.wr("grammar", "c2", S, "Join using who.", "That's the boy. He won the first prize.", "That's the boy who won the first prize."),
    E.fill("vocab", "c1", S, "Complete the sentence.", "The Red Sea is so ______ that we cannot see the bottom.", ["deep"]),
    E.fill("vocab", "c1", S, "Complete the sentence.", "We couldn't see the road because of the ______.", ["fog"])
  ]
};
