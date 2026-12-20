// Lesson 6c: SeaHelp (Student's Book pp. 76-77)
const S = "Practice from the textbook (pp. 76-77)";
module.exports = {
  title: "6c SeaHelp", unit: "Module 6: Making a difference", pages: "Student's Book pp. 76-77 + Grammar Reference p. 120",
  concepts: { c1: "Reading: a web page (SeaHelp)", c2: "Vocabulary: the environment and helping", c3: "Grammar: Zero Conditional" },
  cards: [
    { c: "c1", title: "Reading: the SeaHelp web page",
      body: ["<b>How it all began:</b> SeaHelp was started by a <b>group of friends</b> who were training to become divers. They were shocked by the <b>amount</b> of rubbish they saw on their dives, so they decided to <b>reduce</b> water <b>pollution</b>, which <b>harms</b> wildlife as well as humans. They each <b>made a promise</b> to bring back at least one piece of rubbish from every dive.",
        "<b>What we do:</b> The team travels around the country, cleaning up beaches and organising dives to remove rubbish from the sea. They look for <b>experienced</b> divers (<b>apply here</b>), or you can just <b>turn up</b> to help at one of their <b>various</b> beach clean-ups. Enter your <b>location</b> (city and address) to find the next clean-up.",
        "<b>What happens to the rubbish?</b> It is put into two groups: <b>recyclable</b> and <b>non-recyclable</b>. Most recyclable rubbish goes to local recycling centres; some is used to make their <b>recycled jewellery</b> (visit our shop).",
        "<b>The future:</b> They are <b>raising money</b> for their first <b>clean-up boat</b> (donate here). With the boat, divers can go into <b>deeper waters</b> and organise more clean-ups. They hope their work will <b>encourage</b> people and the government to support them.",
        "Links on the page: <b>apply here</b> (join the team) · <b>Meet our scuba divers here</b> (see who works there) · <b>Contact us</b> (send an email) · <b>visit our shop</b> (buy something)."],
      between: "True/False/Not Mentioned (book key): 1. SeaHelp was started by a diving centre → <b>F</b> (a group of friends). 2. You don't have to apply to take part in a beach clean-up → <b>T</b> (just turn up). 3. They only collect recyclable rubbish → <b>F</b>. 4. They have already raised enough money for the boat → <b>F</b> (they are still raising money). 5. They want to start deep-water clean-ups this summer → <b>T</b>. 6. Most rubbish in deep water is from ships → <b>NM</b>.",
      check: { q: "Who started SeaHelp?", o: ["a group of friends", "a scuba diving centre", "the government", "a recycling centre"], a: 0, why: "SeaHelp was started by a group of friends." } },
    { c: "c2", title: "Environment and helping words",
      table: { head: ["Word", "Meaning"], rows: [["reduce", "make smaller or less"], ["harm", "hurt or damage"], ["turn up", "arrive at a place"], ["location", "a place or position"], ["donate", "give money or things to help"], ["pollution", "dirty air, water or land"], ["solution", "a way to solve a problem"], ["amount", "how much of something"], ["make a promise", "say you will certainly do something"], ["chance", "an opportunity"], ["encourage", "give someone support to do something"], ["apply", "ask officially to join or get something"], ["contact", "communicate with (call, email)"], ["various", "many different"], ["experienced", "having a lot of skill from practice"], ["take measures", "take action to solve a problem"], ["recycle", "use again"], ["traffic / public transport", "cars on the road / buses, metro…"]] },
      between: "make a promise (not do a promise); take measures; turn <b>up</b> = arrive; pollution (problem) ≠ solution (answer).",
      check: { q: "Factory smoke ______ the environment.", o: ["harms", "donates", "reduces", "turns up"], a: 0, why: "harm = damage." } },
    { c: "c3", title: "Zero Conditional",
      body: ["We use the Zero Conditional to talk about <b>general truths / facts</b>.", "<b>If / When + Present Simple, Present Simple</b>", "If we recycle, we reduce the natural resources we use.", "When water freezes, it turns to ice.", "<b>if</b> can be replaced by <b>when</b> without changing the meaning."],
      table: { head: ["If-clause", "Main clause"], rows: [["If you heat ice,", "it melts."], ["If you mix red and blue,", "you get purple."], ["When babies are hungry,", "they cry."], ["If I don't have breakfast,", "I'm hungry all day."]] },
      between: "Both verbs are Present Simple: don't use <b>will</b> or the past. Remember the -s with he/she/it: it melt<b>s</b>, he get<b>s</b>. The if-clause can come second (no comma): Coffee changes colour if you put milk in it.",
      check: { q: "If you heat water to 100°C, it ______.", o: ["boils", "will boil", "boiled", "boil"], a: 0, why: "General fact → Present Simple: it boils." } }
  ],
  summary: {
    sections: [
      { h: "Vocabulary", table: { head: ["Word", "Meaning"], rows: [["reduce", "make less"], ["harm", "damage"], ["turn up", "arrive"], ["location", "place"], ["donate", "give money to help"], ["pollution / solution", "problem / answer"], ["make a promise · chance · encourage · apply · contact · various · experienced · take measures", ""]] } },
      { h: "Zero Conditional", list: ["If / When + Present Simple, Present Simple → general truths.", "If we recycle, we reduce the natural resources we use."] },
      { h: "Reading: SeaHelp", list: ["Started by a group of friends training as divers; promise: one piece of rubbish from every dive.", "Beach clean-ups: just turn up; experienced divers apply.", "Rubbish: recyclable / non-recyclable; recycled jewellery.", "Raising money for a clean-up boat → deeper waters, more clean-ups."] }
    ],
    between: ["No 'will' in the Zero Conditional.", "T/F/NM: if the text doesn't say it → Not Mentioned."]
  },
  drills: E => [
    E.ch("grammar", "c3", S, "Choose the correct answer.", "If you mix blue and yellow, you ______ green.", ["get", "will get", "got", "getting"], 0),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "Plants die if they ______ enough water.", ["don't get", "won't get", "didn't get", "doesn't get"], 0),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "When it ______, the streets get wet.", ["rains", "rain", "will rain", "rained"], 0),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "If you freeze water, it ______ ice.", ["turns into", "turned into", "will turned", "turning into"], 0),
    E.ch("vocab", "c2", S, "Choose the correct answer.", "We need to ______ the amount of plastic we use.", ["reduce", "harm", "donate", "apply"], 0),
    E.ch("vocab", "c2", S, "Choose the correct answer.", "Enter your ______ to find the nearest clean-up.", ["location", "pollution", "solution", "promise"], 0),
    E.ch("vocab", "c2", S, "Choose the correct answer.", "You don't need to apply. Just ______ and help!", ["turn up", "get away", "let down", "head back"], 0),
    E.ch("reading", "c1", S, "Read the web page and choose the correct answer.", "Where do you click if you want to buy something?", ["visit our shop", "apply here", "Contact us", "donate here"], 0),
    E.ch("reading", "c1", S, "Read the web page and choose the correct answer.", "What is SeaHelp raising money for?", ["a clean-up boat", "a diving centre", "a shop", "a recycling centre"], 0)
  ]
};
