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
      check: { q: "Why did Tom choose a bright blue mask?", o: ["The striped mask was too big.", "It was cheaper.", "Fred chose it.", "It was a wetsuit."], a: 0, why: "Tom wanted a striped mask, but it was too big." } }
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
