// Lesson 5a: Culture matters (Student's Book pp. 60-61)
const S = "Practice from the textbook (pp. 60-61)";
module.exports = {
  title: "5a Culture matters", unit: "Module 5: Get the message across", pages: "Student's Book pp. 60-61 + Grammar Reference p. 118",
  concepts: { c1: "Vocabulary: gestures", c2: "Expressions (out of this world…)", c3: "Reading: Culture matters", c4: "Grammar: so / neither / too / either", c5: "Language functions: agreeing" },
  cards: [
    { c: "c1", title: "Gestures (verbs)",
      body: ["We use our body to send messages without words. These are <b>gestures</b>.", "Past forms: kiss → kiss<b>ed</b>, wave → wav<b>ed</b>, hug → hug<b>ged</b>, nod → nod<b>ded</b>, shake hands → <b>shook</b> hands, point → point<b>ed</b>."],
      table: { head: ["Verb", "Meaning / example"], rows: [["kiss", "Mrs Robin <b>kissed</b> her baby on the cheek."], ["wave (at)", "Karim <b>waved</b> at Jameel from the car (moving your hand to say hello/goodbye)."], ["bow", "In Japan, people <b>bow</b> when the Emperor enters the room (bend the top of your body)."], ["hug", "The woman <b>hugged</b> her son before he left for school (put your arms around someone)."], ["shake hands", "The two men <b>shook hands</b> before the interview started."], ["smile", "'Come on, Mum, <b>smile</b>! I want to take your picture.'"], ["nod", "Harry <b>nodded</b> to show that he agreed (move your head up and down = yes)."], ["point (to/at)", "Steve <b>pointed</b> to a boy who was walking past (show with your finger)."]] },
      between: "Exam tip: <b>nod</b> = to show agreement (yes); <b>bow</b> = to show respect / to greet / to say thank you (in Japan); <b>wave</b> = say hello or goodbye from far away; <b>shake hands</b> = when you meet someone (e.g. before an interview).",
      check: { q: "Japanese people ______ to show respect.", o: ["bow", "nod", "wave", "hug"], a: 0, why: "In Japan people bow to greet someone and to say thank you." } },
    { c: "c2", title: "Conversational expressions",
      body: ["These highlighted expressions come from the comic strip <i>Culture matters</i>."],
      table: { head: ["Expression", "Meaning"], rows: [["out of this world", "amazing"], ["grab a bite", "to get something to eat"], ["a bit tricky", "a little difficult"], ["get the hang of it", "to learn how to do or use something"], ["get a move on", "to hurry"]] },
      between: "Other useful words from the text: <b>starving</b> = very hungry; <b>offend</b> someone = make them upset; <b>chopsticks</b>; <b>the bill</b> (in a restaurant); <b>make a fool of myself</b>; <b>identical</b> = exactly the same; <b>custom</b> = a tradition of a country.",
      check: { q: "\"Oh no! We're late!\" – \"Let's ______!\"", o: ["grab a bite", "get a move on", "get the hang of it", "be out of this world"], a: 1, why: "get a move on = hurry." } },
    { c: "c3", title: "Reading: Culture matters (comic strip)",
      body: ["Ian and Ryan are in <b>Tokyo</b> on holiday with their parents.", "Ryan is <b>starving</b>, so they go to a sushi restaurant.", "Ian forgot to <b>take off his shoes</b> – Ryan reminds him. They put on slippers.", "They have difficulty <b>eating with chopsticks</b>.", "They hurry because they are meeting Mum and Dad in ten minutes.", "In Japan people <b>bow</b> to greet someone and to say 'thank you'.", "Ryan gave Ian the <b>wrong shoes</b> (the waiter's shoes!), so Ian made a fool of himself."],
      between: "Ryan seems to know more about Japanese culture: he reminds Ian to take off his shoes and he knows when to bow. In Qatar, we give and receive things with the right hand.",
      check: { q: "What mistake did Ryan make?", o: ["He forgot to bow.", "He gave Ian the wrong shoes.", "He didn't take off his shoes.", "He ordered the wrong food."], a: 1, why: "Ryan gave Ian the wrong shoes." } },
    { c: "c4", title: "Agreeing with an affirmative sentence: so / too",
      body: ["<b>So + affirmative auxiliary + subject</b>: A: I like football. B: <b>So do I.</b>", "<b>Subject + affirmative auxiliary + too</b>: B: <b>I do too.</b>", "<b>So</b> comes at the beginning; <b>too</b> comes at the end."],
      table: { head: ["Statement", "So …", "… too"], rows: [["I like learning about new cultures. (main verb, Present)", "So do I.", "I do too."], ["Salwa collects coins.", "So does Layla.", "Layla does too."], ["Sandra has already seen this film.", "So have I.", "I have too."], ["Ahmed is doing his homework.", "So is Salem.", "Salem is too."], ["I went to Doha. (Past Simple)", "So did I.", "I did too."]] },
      between: "If the sentence has a <b>main verb only</b> (Present/Past Simple) we use <b>do / does / did</b>. If it has an <b>auxiliary</b> (am/is/are, have/has, can, will, must…) we <b>repeat the auxiliary</b>.",
      check: { q: "A: My little brother always hugs me. B: ______ mine.", o: ["So does", "So is", "Neither does", "So do"], a: 0, why: "hugs (Present Simple, he) → So does." } },
    { c: "c4", title: "Agreeing with a negative sentence: neither / either",
      body: ["<b>Neither + affirmative auxiliary + subject</b>: A: Paul can't swim. B: <b>Neither can I.</b>", "<b>Subject + negative auxiliary + either</b>: B: <b>I can't either.</b>", "<b>Neither</b> is at the beginning (with an affirmative auxiliary). <b>Either</b> is at the end (with a negative auxiliary)."],
      table: { head: ["Statement", "Neither …", "… either"], rows: [["I haven't eaten sushi before.", "Neither have I.", "I haven't either."], ["Majed won't go to the barbecue.", "Neither will I.", "I won't either."], ["I didn't know people in Japan bow.", "Neither did I.", "I didn't either."], ["Cathy doesn't like dogs.", "Neither do I.", "I don't either."]] },
      between: "Common mistakes: ❌ Neither <u>don't</u> I → ✔ Neither <b>do</b> I. ❌ I don't <u>too</u> → ✔ I don't <b>either</b>. ❌ Me either. To <b>disagree</b>: A: I can't play football very well. B: I <b>can</b>. / A: I've been to Madrid twice. B: I <b>haven't</b>.",
      check: { q: "A: Saeed's never been abroad. B: ______ I.", o: ["So have", "Neither have", "Neither has", "I haven't"], a: 1, why: "never = negative meaning; I → Neither have I." } },
    { c: "c5", title: "Language functions: expressing agreement / disagreement",
      body: ["Agree (affirmative): <b>So do I. / I do too. / Me too.</b>", "Agree (negative): <b>Neither do I. / I don't either.</b>", "Disagree: A: I love sushi. B: <b>I don't.</b> / A: I don't like tea. B: <b>I do.</b>"],
      between: "In language-function questions, read B's answer: if B agrees with a negative statement, choose <b>Neither …</b> or <b>… either</b>.",
      check: { q: "A: I don't eat with chopsticks. B: ______", o: ["So do I.", "I do too.", "Neither do I.", "I do that too."], a: 2, why: "Negative statement → Neither do I." } }
  ],
  summary: {
    sections: [
      { h: "Vocabulary: gestures", table: { head: ["Verb", "Meaning"], rows: [["kiss", "touch with your lips"], ["wave", "move your hand (hello/goodbye)"], ["bow", "bend your body (respect / greeting / thank you)"], ["hug", "put your arms around someone"], ["shake hands", "when you meet someone"], ["smile", "happy face"], ["nod", "move your head = yes / agreement"], ["point", "show with your finger"]] } },
      { h: "Expressions", table: { head: ["Expression", "Meaning"], rows: [["out of this world", "amazing"], ["grab a bite", "get something to eat"], ["a bit tricky", "a little difficult"], ["get the hang of it", "learn how to do something"], ["get a move on", "hurry"]] } },
      { h: "Grammar: so / neither / too / either", list: ["Agree with affirmative: <b>So + aux + subject</b> (So do I) / <b>subject + aux + too</b> (I do too).", "Agree with negative: <b>Neither + affirmative aux + subject</b> (Neither can I) / <b>subject + negative aux + either</b> (I can't either).", "Main verb only → do/does/did. Auxiliary/modal → repeat it (am, is, have, can, will…).", "Disagree: subject + opposite auxiliary (I can. / I haven't.)."] },
      { h: "Reading: Culture matters", list: ["Ian and Ryan on holiday in Tokyo; Ryan is starving; sushi restaurant.", "Take off your shoes and wear slippers; eating with chopsticks is a bit tricky.", "People in Japan bow to greet and to say thank you."] }
    ],
    between: ["so / neither → at the beginning; too / either → at the end.", "Neither + affirmative verb (Neither have I), never 'Neither haven't I'.", "nod = agree; bow = respect."]
  },
  drills: E => [
    E.ch("grammar", "c4", S, "Choose the correct answer.", "A: I like learning about new cultures. B: ______", ["So am I.", "So do I.", "Neither do I.", "I don't either."], 1, "like (Present Simple) → So do I."),
    E.ch("grammar", "c4", S, "Choose the correct answer.", "A: Sandra has already seen this film. B: ______", ["So did I.", "So do I.", "So have I.", "Neither have I."], 2, "has seen → So have I."),
    E.ch("grammar", "c4", S, "Choose the correct answer.", "A: Ahmed is doing his homework. B: ______", ["So is Salem.", "So does Salem.", "Salem does too.", "Neither is Salem."], 0, "is doing → So is Salem."),
    E.ch("grammar", "c4", S, "Choose the correct answer.", "A: Majed won't go to the barbecue. B: ______", ["Neither will I.", "So will I.", "I will either.", "Neither won't I."], 0, "won't → Neither will I."),
    E.ch("grammar", "c4", S, "Choose the correct answer.", "A: I can't play football very well. B: I ______. (I disagree.)", ["can't", "can", "do", "don't"], 1, "To disagree with a negative statement: subject + affirmative auxiliary."),
    E.ch("grammar", "c4", S, "Choose the correct answer.", "A: I've been to Madrid twice. B: I ______. (I disagree.)", ["have", "haven't", "do", "don't"], 1, "To disagree with an affirmative statement: subject + negative auxiliary."),
    E.ch("vocab", "c1", S, "Choose the correct answer.", "Harry ______ to show that he agreed with what I said.", ["nodded", "bowed", "hugged", "kissed"], 0, "nod = move your head to show agreement."),
    E.ch("vocab", "c1", S, "Choose the correct answer.", "Karim ______ at Jameel from the car, but Jameel didn't see him.", ["waved", "pointed", "shook", "bowed"], 0, "wave at someone."),
    E.ch("vocab", "c1", S, "Choose the correct answer.", "'There's my brother,' said Steve, and ______ to a boy who was walking past.", ["pointed", "nodded", "smiled", "hugged"], 0, "point to someone."),
    E.ch("vocab", "c1", S, "Choose the correct answer.", "The two men ______ hands before the interview started.", ["shook", "waved", "hugged", "pointed"], 0, "shake hands → shook hands."),
    E.ch("vocab", "c2", S, "Choose the correct meaning.", "\"Eating with chopsticks is a bit tricky.\" a bit tricky means:", ["amazing", "a little difficult", "to hurry", "very easy"], 1, "a bit tricky = a little difficult."),
    E.ch("vocab", "c2", S, "Choose the correct meaning.", "\"We'll get the hang of it.\" get the hang of it means:", ["to learn how to do or use something", "to get something to eat", "to hurry", "to forget something"], 0, "get the hang of it = learn how to do something."),
    E.ch("reading", "c3", S, "Read 'Culture matters' and choose the correct answer.", "Why are Ian and Ryan in Tokyo?", ["They are on holiday with their parents.", "They live there.", "They are working there.", "They are visiting a friend."], 0, "They are on holiday there with their parents."),
    E.ch("reading", "c3", S, "Read 'Culture matters' and choose the correct answer.", "Who forgot to do something at the restaurant?", ["Ryan", "Ian", "The waiter", "Mum"], 1, "Ian forgot to take off his shoes."),
    E.wr("reading", "c3", S, "Read 'Culture matters' and answer.", "Why are the boys in a hurry to leave?", "Because they're meeting their parents in ten minutes.")
  ]
};
