// Lesson 6b: Charity begins at home (Student's Book pp. 74-75)
const S = "Practice from the textbook (pp. 74-75)";
module.exports = {
  title: "6b Helping people in need", unit: "Module 6: Making a difference", pages: "Student's Book pp. 74-75 + Grammar Reference p. 120",
  concepts: { c1: "Reading: a dialogue (Zahra and Talia)", c2: "Vocabulary: phrasal verbs and charity words", c3: "Grammar: should / shouldn't", c4: "Language Functions: asking for and giving advice" },
  cards: [
    { c: "c1", title: "Reading: Zahra and Talia",
      body: ["Zahra and Talia heard on the news about a <b>fire</b> that <b>destroyed</b> a whole town. Most people managed to <b>get away</b> before the fire reached them, so they are safe, but now they have <b>nowhere to live</b>.",
        "On the radio, a <b>charity</b> was asking for food, clothes and other <b>donations</b>.",
        "Talia has a lot of money <b>saved up</b>. She was saving it for a <b>tablet</b>.",
        "Zahra: 'Maybe you <b>should</b> think about spending it on something more important. These people are <b>in real need</b> and we <b>shouldn't let them down</b>. You can buy a tablet another time.'",
        "Talia agrees. Zahra: 'I knew I could <b>count on</b> you.' Talia will <b>head back</b> home to check how much money she's got. They will go and <b>make the donation</b> that afternoon. Talia feels good about doing something <b>for a good cause</b>."],
      between: "Why was the charity asking for donations? Because people <b>lost their homes</b>. What does Talia decide? To <b>give her money to charity</b>. 'Charity begins at home' = it's more important to help the people close to us (family and friends) first.",
      check: { q: "Why was Talia saving up money?", o: ["to buy a tablet", "to give it to charity", "to buy clothes", "to go on holiday"], a: 0, why: "She was saving the money for a tablet." } },
    { c: "c2", title: "Phrasal verbs and charity words",
      table: { head: ["Word / phrase", "Meaning"], rows: [["get away", "leave a place quickly / escape"], ["head back", "return to a place"], ["count on (sb)", "rely on someone in a difficult situation"], ["let (sb) down", "disappoint someone"], ["rely on", "trust / depend on"], ["destroy", "damage something completely"], ["charity", "an organisation that helps people in need"], ["donation / donate", "money or things you give to help / to give"], ["raise money", "collect money for a good cause"], ["in need", "without enough money, food, a home…"], ["for a good cause", "to help other people"], ["save up", "keep money to buy something later"], ["be in trouble", "have a problem"], ["deal with", "take action to solve a problem"], ["helpless", "not able to do anything to help yourself"], ["solution", "a way to solve a problem"]] },
      between: "Prepositions: rely <b>on</b>, count <b>on</b>, let sb <b>down</b>, in <b>need</b>, <b>in</b> trouble, deal <b>with</b>, head <b>back</b>, get <b>away</b>.",
      check: { q: "My friend promised to help me but she ______ me down.", o: ["let", "got", "headed", "counted"], a: 0, why: "let someone down = disappoint them." } },
    { c: "c3", title: "should / shouldn't",
      body: ["We use <b>should / shouldn't</b> to <b>ask for and give advice</b>, to <b>express an opinion</b> and to <b>make a suggestion</b>.", "Affirmative: subject + <b>should</b> + base form → We should help!", "Negative: subject + <b>should not (shouldn't)</b> + base form → We shouldn't let them down.", "Question: <b>Should</b> + subject + base form? → Should we go and make the donation this afternoon? Short answers: Yes, we should. / No, we shouldn't."],
      table: { head: ["Use", "Example"], rows: [["advice", "A: What should I do? B: You shouldn't go out tonight."], ["opinion", "I think you should eat more vegetables."], ["suggestion", "We should spend more time studying."]] },
      between: "should + <b>base form</b> (no 'to', no -s, no -ed): He should <b>go</b> (not goes / went / to go). Same form for all persons.",
      check: { q: "Eddie's mobile phone is very old. He ______ a new one.", o: ["should buy", "should buys", "should to buy", "shoulds buy"], a: 0, why: "should + base form." } },
    { c: "c4", title: "Asking for and giving advice",
      table: { head: ["Asking for advice", "Giving advice"], rows: [["I've got a problem and I'd like your advice.", "I hope the following advice will help you."], ["I hope you can help me with a problem.", "I think I have found a solution to your problem."], ["I need your advice because I'm in trouble.", "I (don't) think you should…"], ["What should I do?", "Perhaps you can/could…"], ["I feel helpless and don't know what to do.", "One thing you can do is…"], ["How should I deal with the situation?", "How/What about…?"], ["Let me know what you think as soon as possible. I'm counting on you.", "I hope everything goes well. / There's no need to panic."]] },
      between: "When someone says they have a problem or asks 'What should I do?', the best answer usually has <b>should / could / can</b>: 'You should tell her the truth.' 'You can buy her another one.'",
      check: { q: "A: I need your advice because I'm in trouble. B: ______", o: ["There's no need to panic!", "Listen to this!", "How are things?", "Let's grab a bite."], a: 0, why: "Giving advice / calming someone: There's no need to panic." } }
  ],
  summary: {
    sections: [
      { h: "Phrasal verbs", table: { head: ["Phrase", "Meaning"], rows: [["get away", "leave quickly / escape"], ["head back", "return"], ["count on / rely on", "trust, depend on"], ["let sb down", "disappoint"]] } },
      { h: "Charity words", list: ["charity · donation / donate · raise money · in need · for a good cause · save up · destroy · in trouble · deal with · solution · helpless"] },
      { h: "should", list: ["should / shouldn't + base form: advice, opinion, suggestion.", "Question: Should + subject + base form? → Should we go now?"] },
      { h: "Asking for / giving advice", list: ["Asking: I've got a problem… / What should I do? / How should I deal with the situation? / I'm counting on you.", "Giving: I think you should… / Perhaps you could… / One thing you can do is… / How about…? / There's no need to panic."] },
      { h: "Reading", list: ["A fire destroyed a town; people got away but have nowhere to live; a charity asked for donations.", "Talia was saving for a tablet but decides to give her money to charity."] }
    ],
    between: ["should never takes 'to': should go, not should to go.", "let sb down = disappoint; count on = rely on."]
  },
  drills: E => [
    E.ch("grammar", "c3", S, "Choose the correct answer.", "You look tired. You ______ go to bed early.", ["should", "shouldn't", "should to", "shoulds"], 0),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "You ______ eat so much chocolate. It's bad for your teeth.", ["shouldn't", "should", "don't should", "not should"], 0),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "______ I tell my mum the truth?", ["Should", "Do", "Am", "Does"], 0),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "She should ______ harder for her exams.", ["study", "studies", "studied", "to study"], 0),
    E.ch("vocab", "c2", S, "Choose the correct answer.", "Most people managed to ______ before the fire reached them.", ["get away", "head back", "let down", "count on"], 0),
    E.ch("vocab", "c2", S, "Choose the correct answer.", "It's late. Let's ______ home.", ["head back", "get away", "let down", "give away"], 0),
    E.ch("vocab", "c2", S, "Choose the correct answer.", "The charity is asking for food, clothes and other ______.", ["donations", "solutions", "situations", "chores"], 0),
    E.ch("lf", "c4", S, "Choose the correct response.", "A: I feel helpless and don't know what to do. B: ______", ["I think I have found a solution to your problem.", "Let's get a move on.", "Neither do I.", "It's out of this world."], 0),
    E.ch("lf", "c4", S, "Which phrase is used to ASK for advice?", "Choose the phrase.", ["How should I deal with the situation?", "Perhaps you could…", "One thing you can do is…", "I hope everything goes well."], 0),
    E.ch("reading", "c1", S, "Read the dialogue and choose the correct answer.", "What will the girls do later that day?", ["make the donation", "buy a tablet", "watch the news", "visit the town"], 0)
  ]
};
