// Lesson 6e: Reading Time - Safety first! (Student's Book pp. 74-75)
const S = "Practice from the textbook (pp. 74-75)";
module.exports = {
  title: "6e Reading Time: Safety first!", unit: "Module 6: What's it like?", pages: "Student's Book pp. 74-75",
  concepts: { c1: "Vocabulary: scuba diving equipment", c2: "Grammar", c3: "Language functions", c4: "Reading: Safety first!", c5: "Writing" },
  cards: [
    { c: "c1", title: "Scuba diving words",
      body: ["<b>equipment</b> = the things you need for a sport. <b>instructor</b> = the teacher of a sport (Mr Dyves).", "<b>wetsuit</b> = the special suit for diving. <b>mask</b> = it covers your eyes and nose under water. <b>bright</b> = with strong, light colour (a bright blue mask).", "<b>breathe</b> = take air in and out. The top two rules: <b>stay together</b> and <b>breathe normally</b>."],
      between: "'Tom chose a bright blue mask: This is bright enough for all the fish to see me!' (adjective + enough).",
      check: { q: "The top two rules of scuba diving are 'stay together' and ______.", o: ["breathe normally", "swim fast", "take photos", "touch the fish"], a: 0, why: "Stay together and breathe normally." } },
    { c: "c4", title: "Story: Safety first!",
      body: ["1) Tom sees a scuba diving centre and wants to try it. Fred says they need <b>equipment and lessons</b>.", "2) The next day the boys visit the centre. Mr Dyves, the instructor: 'All sports are safe, but you must use the right equipment and follow the <b>safety rules</b>.'", "3) A few weeks later they choose equipment: Fred a black and grey wetsuit; Tom a <b>bright blue</b> mask (the striped one was too big).", "4) At the beach they say the top two rules, then dive and see shells and different fish."],
      between: "Order of events: Tom is excited → the boys visit the centre → they have lessons → they get equipment → they tell the top two rules → they explore the sea with the instructor.",
      check: { q: "Why did Tom choose a bright blue mask?", o: ["The striped mask was too big.", "It was cheaper.", "Fred chose it.", "It was a wetsuit."], a: 0, why: "Tom wanted a striped mask, but it was too big." } },
    { c: "c4", title: "Story: events in the correct order",
      body: ["1) Tom is <b>excited</b> about trying a new sport (scuba diving).", "2) Fred and Tom <b>visit the scuba diving centre</b>.", "3) The boys have <b>lessons</b> with Mr Dyves.", "4) The boys get the <b>equipment</b> they need: Fred a black and grey wetsuit; Tom a bright blue mask.", "5) The boys tell Mr Dyves the <b>top two rules</b> of scuba diving (stay together and breathe normally).", "6) The boys <b>explore the sea</b> with their instructor: they see shells and different fish and learn about underwater life."],
      between: "Tom chooses the bright blue mask because the striped one was <b>too big</b>: 'This is bright enough for all the fish to see me!'",
      check: { q: "Which event happens last in the story?", o: ["The boys explore the sea with their instructor.", "Tom is excited about a new sport.", "The boys get the equipment.", "The boys have lessons."], a: 0, why: "At the end they dive into the sea with Mr Dyves." } },
    { c: "c1", title: "Characters and key sentences",
      body: ["<b>Tom</b>: excited, wants to start quickly ('I can't wait to begin!'). <b>Fred</b>: careful, asks 'Is it safe?'. <b>Mr Dyves</b>: the scuba diving <b>instructor</b>.", "Mr Dyves: 'All sports are safe, but you must use the <b>right equipment</b> and follow the <b>safety rules</b>!' and 'I am going to be by your side the whole time!'", "Fred says they can't just dive into the water: they need <b>equipment and lessons</b>.", "Reading Time question: What are the most important rules in scuba diving? → <b>Stay together and breathe normally.</b>"],
      between: "Safety first! Use the right equipment and follow the safety rules.",
      check: { q: "Who is Mr Dyves?", o: ["the scuba diving instructor", "Tom's father", "a fish seller", "Fred's brother"], a: 0, why: "Mr Dyves is the scuba diving instructor." } }
  ],
  summary: {
    sections: [
      { h: "Words", list: ["equipment · instructor · wetsuit · mask · bright · breathe."] },
      { h: "Story order", list: ["Excited → visit the centre → lessons → equipment → the two rules → dive."] }
    ],
    between: ["Rules: stay together and breathe normally. Follow the safety rules and use the right equipment."]
  },
  drills: E => [
    E.fill("vocab", "c1", S, "Complete the sentence.", "A ______ is a person who teaches you a sport.", ["instructor"]),
    E.fill("vocab", "c1", S, "Complete the sentence.", "You need a wetsuit and a mask to go ______ diving.", ["scuba"]),
    E.ch("vocab", "c1", S, "Choose the correct answer.", "A mask is for your ______.", ["eyes and nose", "feet", "hands", "ears"], 0),
    E.ch("reading", "c4", S, "Read and choose.", "Who is Mr Dyves?", ["the scuba diving instructor", "Tom's father", "a fish", "a shop assistant"], 0),
    E.ch("reading", "c4", S, "Read and choose.", "What did Fred choose?", ["a black and grey wetsuit", "a bright blue mask", "a striped mask", "a bike"], 0)
  ]
};
