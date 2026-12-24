// Lesson 8c: Our World and Let's Talk (Student's Book pp. 94-96)
const S = "Practice from the textbook (Module 8 Our World and Let's Talk, pp. 94-96)";
module.exports = {
  title: "8c Our World and Let's Talk: holiday plans", unit: "Module 8: In the future", pages: "Student's Book pp. 94-96",
  concepts: { c1: "Vocabulary: plants, horse riding, top, flat, pyjamas, rides, snacks, put on", c2: "Grammar: going to for plans (questions and answers)", c3: "Reading: Lee and Owen's chat", c4: "Language functions: planning activities" },
  cards: [
    { c: "c1", title: "Our World words",
      body: ["<b>plants</b> = living things that grow in the ground. <b>horse riding</b> = sitting on a horse and riding it. <b>top</b> = the highest part (the top of a mountain). <b>flat</b> = not curved, not high (Qatar is flat). In the past, people thought the Earth was flat.", "<b>Let's talk words:</b> <b>pyjamas</b> (clothes for bed), <b>rides</b> (fun machines at an amusement park), <b>snacks</b> (small food between meals), <b>put on</b> (to wear)."],
      between: "Put on your jacket when it's cold. Put on your pyjamas at bedtime.",
      check: { q: "I always wear ______ when I go to bed.", o: ["pyjamas", "snacks", "rides", "plants"], a: 0, why: "pyjamas = bed clothes." } },
    { c: "c3", title: "Lee and Owen's chat (pp. 94-95)",
      body: ["<b>Lee</b> is going to travel to South Africa next week because there is no school. His uncle lives there. They're going to visit national parks and see interesting animals and plants, go horse riding and whale watching, and visit Table Mountain in Cape Town (its top is flat).", "<b>Owen</b> isn't going to have a school break. He has to go to school next week, but his family and he are going to visit Washington DC at the weekend. They're going to visit the Smithsonian museums, learn about history and art, and visit the National Zoo (giant pandas and Asian elephants)."],
      between: "Lee: animals, mountain, uncle. Owen: museums, school, zoo. Both of them are going to see animals.",
      check: { q: "Who is going to go to school next week?", o: ["Owen", "Lee", "Lee and Owen", "Nobody"], a: 0, why: "Owen has to go to school next week." } },
    { c: "c2", title: "Questions about plans",
      body: ["<b>What are you going to do tomorrow?</b> I'm going to visit my cousins.", "<b>Is he / Are they going to have a school break next week?</b> Yes, he is. / Yes, they are. / No, he isn't.", "<b>Are you going to visit it?</b> Yes, we are. <b>What are you going to do on Sunday?</b> On Sunday, I'm going to go horse riding.", "Plan the week: Sunday, Monday, Tuesday, Wednesday, Thursday: climb to the top of a mountain, go to an amusement park, visit a wildlife park, go horse riding, go whale watching."],
      between: "Answer with the same verb: Are you going to ...? Yes, I am. / No, I'm not.",
      check: { q: "Is he going to have a school break? Yes, he ______.", o: ["is", "am", "are", "does"], a: 0, why: "Short answer: Yes, he is." } },
    { c: "c4", title: "Let's talk: go camping, go to the amusement park, go to bed",
      body: ["<b>go camping:</b> buy a tent, take a torch. <b>go to the amusement park:</b> choose a ride, buy tickets, buy snacks. <b>go to bed:</b> put on pyjamas, read a story, drink some milk. The camera (take a camera) goes with a trip.", "<b>Dialogue:</b> I'm going to buy tickets and snacks. — Are you going to go to the amusement park? — Yes, I am!"],
      between: "Say your plan, and your partner asks questions to find out what you are planning to do.",
      check: { q: "Which action goes with go camping?", o: ["buy a tent", "put on pyjamas", "choose a ride", "read a story"], a: 0, why: "You need a tent for camping." } }
  ],
  summary: { sections: [{ h: "Words", list: ["plants, horse riding, top, flat", "pyjamas, rides, snacks, put on"] }, { h: "Questions", list: ["What are you going to do on Sunday? I'm going to go horse riding.", "Are they going to have a school break? Yes, they are."] }], between: ["Lee: South Africa. Owen: Washington DC."] },
  drills: E => [
    E.ch("vocab", "c1", S, "Choose the correct word.", "Qatar doesn't have mountains. It is ______.", ["flat", "top", "plants", "rides"], 0),
    E.ch("vocab", "c1", S, "Choose the correct word.", "I love the new ______ in the amusement park.", ["rides", "pyjamas", "plants", "tops"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "______ you going to visit a mountain?", ["Are", "Is", "Am", "Do"], 0),
    E.ch("reading", "c3", S, "Choose the correct answer.", "Where does Lee's uncle live?", ["In Cape Town, South Africa", "In Washington DC", "In London", "In Doha"], 0),
    E.ch("reading", "c3", S, "Choose the correct answer.", "What is Owen going to visit in Washington DC?", ["The Smithsonian museums and the National Zoo", "Table Mountain", "A wildlife park in Africa", "A school"], 0)
  ]
};
