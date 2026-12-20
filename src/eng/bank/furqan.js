// Priority 1: Al-Furqan (Faisal's school) — enrichment worksheets, Mid of Second Semester 2025-2026 (Afedni 1368)
// Answers written from the textbook rules (the worksheet has no answer key). "X" = general exam practice (not linked to a lesson)
const S = "Al-Furqan 2025-2026 (midterm enrichment worksheets)";
const L = (l, q) => Object.assign({ l }, q);
const RC = "Read and choose the correct response.";
const CH = "Choose the correct answer.";
module.exports = { pri: 1, make: E => [
  // ---- Language Functions
  L("5a", E.ch("lf", "c5", S, RC, "Ali: I like playing tennis at weekends. Omar: ______", ["So am I.", "So do I.", "Me either.", "Neither do I."], 1, "like (Present Simple) → So do I.")),
  L("6d", E.ch("lf", "c2", S, RC, "Waiter: Are you ready to order, sir? Customer: ______", ["It's a great idea.", "I am sorry to hear that.", "I totally disagree with you.", "I'd like a chicken sandwich, please."], 3)),
  L("5a", E.ch("lf", "c2", S, RC, "A: What do you think about my new car? B: ______", ["Let's grab a bite.", "It's a bit tricky.", "It's out of this world.", "I went to Aspire Zone."], 2, "out of this world = amazing.")),
  L("5a", E.ch("lf", "c2", S, RC, "A: Oh no! We are going to be late. Our flight is in 20 minutes. B: ______", ["Let's get a move on!", "It's a bit tricky.", "Let's grab a bite.", "It's out of this world."], 0, "get a move on = hurry.")),
  L("5a", E.ch("lf", "c2", S, RC, "A: I am starving. I haven't eaten anything since yesterday. B: ______", ["Let's grab a bite.", "It's a bit tricky.", "Let's get the hang of it.", "Long time no see."], 0, "grab a bite = get something to eat.")),
  L("5a", E.ch("lf", "c2", S, RC, "A: Driving cars isn't very easy. B: ______", ["You'll get the hang of it.", "Let's grab a bite.", "It's out of this world.", "Let's get a move on."], 0, "get the hang of it = learn how to do it.")),
  L("ex", E.ch("lf", "c1", S, RC, "A: I'm really nervous about the English exam tomorrow. B: ______", ["I finished my homework.", "The weather is very hot.", "I bought a new phone.", "Don't worry. You'll do great."], 3)),
  L("ex", E.ch("lf", "c1", S, RC, "A: I can't find my school bag anywhere. B: ______", ["Congratulations!", "Did you check your bedroom?", "That's delicious.", "See you tomorrow."], 1)),
  L("6b", E.ch("lf", "c4", S, RC, "A: I'm so tired after football practice. B: ______", ["Check it somewhere.", "I love watching movies.", "That's my favourite colour.", "You should take some rest."], 3, "Giving advice: You should…")),
  // ---- Reading (unseen)
  L("ex", E.parts("reading", "c2", S, "Read the passage and answer the questions.<br><b>A Hidden Treasure in Al Wakrah</b><br>(1) Al Wakrah was once a small but busy coastal town in Qatar. In the past, it was well known for fishing, pearl diving, and trade. Many merchants from different countries visited the town because of its active harbour and strong international trade connections. The town gradually became wealthy as ships arrived carrying goods from India, East Africa, and other parts of the Gulf region. Even today, the old buildings and narrow streets remind visitors of its important history.<br>(2) One afternoon, a young student named Saad was walking near the old market area with his father. As he stepped near a broken wall, he noticed something glowing under the sand. The object was shining brightly in the sunlight. Curious and excited, Saad carefully removed the sand with his hands. Soon, he discovered a small wooden chest buried beneath the surface.<br>(3) Inside the chest lay a silver bracelet and an old compass made of brass. The items looked ancient but well preserved. Saad immediately informed the local authorities, who contacted historians and archaeologists. After careful examination, experts confirmed that the objects dated back to the 18th century. They explained that such items were commonly used by traders and sailors during long sea journeys.<br>(4) The discovery proved that Al Wakrah was once an important center for trade and sea travel in the Gulf region. It also showed that the town had strong connections with other countries and cultures. The story of Saad's discovery quickly spread across the community and inspired many young people to learn more about Qatar's heritage. Inspired by his experience, Saad decided that he wants to study archaeology at university one day so that he can help preserve his country's history.", [
    { k: "choice", q: "1. What is the text mainly about?", o: ["A fishing festival in Qatar", "A historical discovery in Al Wakrah", "A school trip to the beach", "A trade agreement with India"], a: 1 },
    { k: "choice", q: "2. According to paragraph (2), what is the closest meaning of the word \"glowing\"?", o: ["shining", "breaking", "falling", "hiding"], a: 0 },
    { k: "text", q: "3. Why did Al Wakrah gradually become wealthy?", model: "Because ships arrived carrying goods from India, East Africa and other parts of the Gulf region (it had an active harbour and strong trade connections)." },
    { k: "text", q: "4. What two items were found inside the wooden chest?", model: "A silver bracelet and an old compass made of brass." },
    { k: "text", q: "5. What did the discovery prove about Al Wakrah's past?", model: "It proved that Al Wakrah was once an important center for trade and sea travel in the Gulf region." },
    { k: "text", q: "6. According to paragraph (4), what does Saad want to study at university one day?", model: "Archaeology." }])),
  L("ex", E.parts("reading", "c2", S, "Read the passage and answer the questions.<br><b>The Importance of Reading Books</b><br>(1) Reading books is one of the most valuable habits a person can develop. Books provide knowledge, improve vocabulary, and strengthen thinking skills. Many successful people say that reading regularly helped them achieve their goals. Whether it is fiction or non-fiction, reading allows people to explore new ideas and different cultures.<br>(2) In addition to improving language skills, reading also enhances concentration. When people read a book, they focus on the story or information for a long period of time. This habit trains the brain to stay attentive. As a result, students who read often usually perform better in school.<br>(3) Reading also encourages creativity and imagination. When readers picture characters and events in their minds, they create their own images and interpretations. This process stimulates the brain and develops creative thinking. Furthermore, reading can reduce stress and provide relaxation after a busy day.<br>(4) Although technology has changed the way people access information, books remain an essential source of learning. Many experts believe that reading printed books helps readers understand and remember information more effectively. For this reason, developing a daily reading habit is highly recommended for people of all ages.", [
    { k: "choice", q: "1. What is the text mainly about?", o: ["The history of printing", "The benefits of reading books", "Modern technology", "School exams"], a: 1 },
    { k: "choice", q: "2. According to paragraph (3), what is the closest meaning of the word \"stimulates\"?", o: ["weakens", "controls", "activates", "ignores"], a: 2 },
    { k: "text", q: "3. According to paragraph (1), how does reading help people achieve their goals?", model: "Books provide knowledge, improve vocabulary and strengthen thinking skills." },
    { k: "text", q: "4. According to paragraph (2), why do students who read often perform better in school?", model: "Because reading enhances concentration; it trains the brain to stay attentive." },
    { k: "text", q: "5. According to paragraph (4), why do some experts prefer printed books?", model: "Because reading printed books helps readers understand and remember information more effectively." },
    { k: "text", q: "6. According to paragraph (3), how can reading help reduce stress?", model: "It provides relaxation after a busy day." }])),
  // ---- Vocabulary (multiple choice)
  L("6c", E.ch("vocab", "c2", S, CH, "Hamad changed his house's ______. It's far from here now.", ["celebration", "organisation", "advertisement", "location"], 3, "location = a place or position.")),
  L("5b", E.ch("vocab", "c1", S, CH, "Abdullah sent me a/an ______ to his birthday party.", ["celebration", "invitation", "investment", "advertisement"], 1)),
  L("5a", E.ch("vocab", "c1", S, CH, "I always ______ hands when I meet someone.", ["bow", "nod", "wave", "shake"], 3)),
  L("5b", E.ch("vocab", "c1", S, CH, "Hassan is very friendly, he ______ me to his birthday party.", ["invited", "celebrated", "invented", "advertised"], 0)),
  L("5d", E.ch("vocab", "c1", S, CH, "The phone battery is ______; it needs to be recharged now.", ["busy", "signal", "dead", "answer"], 2)),
  L("5d", E.ch("vocab", "c1", S, CH, "Ahmed tried to call me more than once, but I didn't ______ because I was busy.", ["dead", "answer", "signal", "voicemail"], 1)),
  L("6b", E.ch("vocab", "c2", S, CH, "There are many ______ in Qatar that help people in need.", ["donate", "donations", "charities", "government"], 2)),
  L("5d", E.ch("vocab", "c1", S, CH, "Ali called Hamad twice but the line was ______.", ["busy", "dead", "signal", "answer"], 0)),
  L("ex", E.ch("vocab", "c1", S, CH, "The film wasn't very ______; few people went to see it.", ["dull", "short", "boring", "successful"], 3)),
  L("6b", E.ch("vocab", "c2", S, CH, "Charities collect donations to help people ______ need.", ["in", "on", "at", "from"], 0, "people in need")),
  L("6b", E.ch("vocab", "c2", S, CH, "We should ______ money to build new houses for poor people.", ["raise", "practice", "complete", "measure"], 0, "raise money")),
  L("6a", E.ch("vocab", "c2", S, CH, "Students shouldn't ______ their time playing too many video games.", ["save", "pass", "waste", "take"], 2, "waste time = not use your time wisely")),
  L("5d", E.ch("vocab", "c1", S, CH, "The teacher chose me to ______ the first question.", ["nod", "bow", "busy", "answer"], 3)),
  // ---- Vocabulary (complete from the box)
  L("5b", E.fill("vocab", "c1", S, "Complete with a word from the box: donations – busy – time – answer – collection", "Our library has a large ______ of books about Qatar history.", ["collection"])),
  L("6b", E.fill("vocab", "c2", S, "Complete with a word from the box: donations – busy – time – answer – collection", "The charity collects ______ for people in need.", ["donations"])),
  L("6a", E.fill("vocab", "c2", S, "Complete with a word from the box: donations – busy – time – answer – collection", "He took his ______ before answering the question.", ["time"])),
  L("5d", E.fill("vocab", "c1", S, "Complete with a word from the box: donations – busy – time – answer – collection", "I couldn't call Ahmed because the line was ______.", ["busy"])),
  L("5a", E.fill("vocab", "c2", S, "Complete with a word from the box: neighborhood – solution – starving – canteen – advertisement", "I am starving. Why don't we grab a bite from the school ______?", ["canteen"])),
  L("ex", E.fill("vocab", "c1", S, "Complete with a word from the box: neighborhood – solution – starving – canteen – advertisement", "There is a beautiful park in my ______ where we play football.", ["neighborhood", "neighbourhood"], "neighborhood")),
  L("6c", E.fill("vocab", "c2", S, "Complete with a word from the box: neighborhood – solution – starving – canteen – advertisement", "That was the hardest puzzle. I couldn't find its ______.", ["solution"])),
  L("5a", E.fill("vocab", "c2", S, "Complete with a word from the box: neighborhood – solution – starving – canteen – advertisement", "It was dinner time, and Aisha was ______.", ["starving"])),
  ...[["At the airport, I ______ at my uncle goodbye.", "waved"], ["After hours of begging, my father gave me an agreement ______.", "nod"], ["My grandma ______ me whenever she meets me.", "hugs"], ["Japanese people ______ to show respect.", "bow"], ["The teachers ______ and started chatting about the school.", "shook hands"]].map(([q, a]) =>
    L("5a", E.fill("vocab", "c1", S, "Complete with a word from the box: waved – hugs – bow – nod – shook hands", q, [a]))),
  ...[["You need to leave a message on my ______.", ["voice mail", "voicemail"]], ["______ is to put (a machine) in readiness.", ["set up"]], ["Their cries for help were ______.", ["unheard"]], ["The student raised his hand to ______ the question.", ["answer"]]].map(([q, a]) =>
    L("5d", E.fill("vocab", "c1", S, "Complete with a word from the box: answer – set up – unheard – voice mail", q, a))),
  // ---- Grammar: so / too / neither / either
  L("5a", E.ch("grammar", "c4", S, "Choose the appropriate NEITHER / EITHER structure.", "Cathy doesn't like dogs.", ["I don't either.", "Neither am I!", "I am not either!", "And I am neither!"], 0)),
  L("5a", E.ch("grammar", "c4", S, "Choose the appropriate NEITHER / EITHER structure.", "I don't go to work every day.", ["Neither do I.", "Do I either.", "Neither am I.", "I am not either."], 0)),
  L("5a", E.ch("grammar", "c4", S, "Choose the appropriate NEITHER / EITHER structure.", "Paul can't type well.", ["I will either.", "Neither could I.", "I could either.", "I can't either."], 3)),
  L("5a", E.ch("grammar", "c4", S, "Choose the appropriate NEITHER / EITHER structure.", "I don't need to go to work.", ["I don't work either.", "Neither need I.", "I wasn't either.", "I don't either."], 3, "need to = main verb → do.")),
  L("5a", E.ch("grammar", "c4", S, "Choose the appropriate NEITHER / EITHER structure.", "He doesn't need to study.", ["I don't need either.", "Neither do I.", "I should either.", "Neither need I."], 1, "need to = main verb → Neither do I.")),
  L("5a", E.ch("grammar", "c4", S, "Choose the appropriate NEITHER / EITHER structure.", "She doesn't wish to stop smoking.", ["I wasn't either.", "Neither am I.", "Neither wish I.", "Neither do I."], 3)),
  L("5a", E.ch("grammar", "c4", S, "Choose the appropriate NEITHER / EITHER structure.", "Vanessa couldn't go.", ["I wouldn't either.", "I shouldn't either.", "I could either.", "Neither could I."], 3)),
  L("5a", E.ch("grammar", "c4", S, "Choose the appropriate NEITHER / EITHER structure.", "Mary shouldn't do her homework now.", ["I am not either.", "I shouldn't either.", "Shouldn't I either.", "Neither do I."], 1)),
  L("5a", E.parts("grammar", "c4", S, "Read the quotes and give the suitable response.", [
    { k: "term", q: "Jenny: I can't play the piano. — Mary (neither): ______", acc: ["neither can i"], show: "Neither can I." },
    { k: "term", q: "Suzan (either): ______", acc: ["i can't either", "i cannot either"], show: "I can't either." }])),
  L("5a", E.parts("grammar", "c4", S, "Read the quotes and give the suitable response.", [
    { k: "term", q: "Kim: She hasn't brought her laptop. — Nora (neither): ______", acc: ["neither have i", "neither has"], show: "Neither have I." },
    { k: "term", q: "Sherry (either): ______", acc: ["i haven't either", "i have not either", "hasn't either"], show: "I haven't either." }])),
  L("5a", E.parts("grammar", "c4", S, "Read the quotes and give the suitable response.", [
    { k: "term", q: "Salma: Lucy will come early tomorrow. — Sarah (so): ______", acc: ["so will i"], show: "So will I." },
    { k: "term", q: "Emily (too): ______", acc: ["i will too"], show: "I will too." }])),
  L("5a", E.parts("grammar", "c4", S, "Read the quotes and give the suitable response.", [
    { k: "term", q: "Jimmy: John went to the lecture yesterday. — Jack (so): ______", acc: ["so did i"], show: "So did I." },
    { k: "term", q: "Tony (too): ______", acc: ["i did too"], show: "I did too." }])),
  L("5a", E.parts("grammar", "c4", S, "Read the quotes and give the suitable response.", [
    { k: "term", q: "William: I'm studying Spanish these days. — Paul (so): ______", acc: ["so am i"], show: "So am I." },
    { k: "term", q: "Jim (too): ______", acc: ["i am too", "i'm too"], show: "I am too." }])),
  // ---- Grammar: passive voice
  ...[["We keep food in the fridge.", "Food is kept in the fridge."], ["They cancelled the flight because of storms.", "The flight was cancelled because of storms."], ["Omar opened the window.", "The window was opened by Omar."], ["The manager changed the date of the meeting.", "The date of the meeting was changed by the manager."], ["People speak English in many countries.", "English is spoken in many countries."], ["Sara cleans the house every morning.", "The house is cleaned by Sara every morning."], ["The mechanic fixed my car yesterday.", "My car was fixed by the mechanic yesterday."]].map(([q, a]) =>
    L("6a", E.wr("grammar", "c3", S, "Change the sentence into the passive voice.", q, a))),
  L("6a", E.ch("grammar", "c3", S, CH, "Bread ______ from flour.", ["makes", "is making", "is made"], 2)),
  L("6a", E.ch("grammar", "c3", S, CH, "All the windows ______ last week.", ["was paint", "were painted", "are painted"], 1)),
  L("6a", E.ch("grammar", "c3", S, CH, "That car ______ in Japan in 1990.", ["are made", "were made", "was made"], 2)),
  // ---- Grammar: modal verbs
  L("5c", E.ch("grammar", "c3", S, "Circle the correct answer.", "It's obligatory to take a tie. You ______ wear one.", ["must", "have", "don't have to", "mustn't"], 0)),
  L("5c", E.ch("grammar", "c3", S, "Circle the correct answer.", "Tomorrow's a holiday. We ______ get up early.", ["must", "don't have to", "have to", "mustn't"], 1)),
  L("5c", E.ch("grammar", "c3", S, "Circle the correct answer.", "If you go sailing, you ______ wear a life jacket. The sea is very dangerous.", ["needn't", "must", "don't have to", "mustn't"], 1)),
  L("5c", E.ch("grammar", "c3", S, "Circle the correct answer.", "We ______ cheat if we have an exam.", ["must", "mustn't", "have to", "don't have to"], 1)),
  L("5c", E.wr("grammar", "c3", S, "Rewrite using the words between brackets.", "It's not necessary to go to school on Saturdays. (don't have to) You ……", "You don't have to go to school on Saturdays.")),
  L("5c", E.wr("grammar", "c3", S, "Rewrite using the words between brackets.", "It's obligatory for all drivers to have a driving license. (must) All drivers ……", "All drivers must have a driving license.")),
  L("5c", E.wr("grammar", "c3", S, "Rewrite using the words between brackets.", "It's compulsory for Peter to learn Spanish. (must) Peter ……", "Peter must learn Spanish.")),
  L("5c", E.wr("grammar", "c3", S, "Rewrite using the words between brackets.", "Passengers aren't allowed to smoke in this compartment. (mustn't) Passengers ……", "Passengers mustn't smoke in this compartment.")),
  // ---- Grammar: zero conditional
  L("6c", E.ch("grammar", "c3", S, CH, "If you ______ water, it boils.", ["heat", "heats", "heating", "will heat"], 0)),
  L("6c", E.ch("grammar", "c3", S, CH, "If you don't water plants, they ______.", ["died", "dies", "die", "will die"], 2)),
  L("6c", E.ch("grammar", "c3", S, CH, "If you put water in the fridge, it ______.", ["freeze", "freezes", "freezing", "will freeze"], 1)),
  ...[["If you freeze water, it (turn) into ice.", "If you freeze water, it turns into ice."], ["When you (heat) water, it boils.", "When you heat water, it boils."], ["If you mix red with yellow, you (get) orange.", "If you mix red with yellow, you get orange."], ["If babies are hungry, they (cried).", "If babies are hungry, they cry."]].map(([q, a]) =>
    L("6c", E.wr("grammar", "c3", S, "Correct the verb between brackets.", q, a))),
  // ---- Grammar: should
  L("6b", E.ch("grammar", "c3", S, CH, "You should ______ hard for the exam.", ["study", "studies", "studied", "studying"], 0)),
  L("6b", E.wr("grammar", "c3", S, "Correct the verb between brackets.", "You should (cleaned) your room.", "You should clean your room.")),
  L("6b", E.wr("grammar", "c3", S, "Give advice.", "Ahmed has got a headache.", "He should take some medicine / He should rest. (He shouldn't play video games.)")),
  L("6b", E.wr("grammar", "c3", S, "Give advice.", "Sara wants to lose weight.", "She should do exercise / go to the gym. She shouldn't eat junk food.")),
  L("6b", E.wr("grammar", "c3", S, "Give advice.", "Ali has an exam tomorrow.", "He should study hard and go to bed early.")),
  L("6b", E.wr("grammar", "c3", S, "Correct the verb between brackets.", "They should (sleeping) early; their flight is at 6 a.m.", "They should sleep early; their flight is at 6 a.m.")),
  // ---- Mixed exercise
  L("5d", E.ch("grammar", "c4", S, CH, "Ahmed is absent today. He ______ be ill.", ["may", "has", "have", "did"], 0)),
  L("5c", E.ch("grammar", "c3", S, CH, "You ______ enter the cinema without a ticket.", ["can", "must", "need", "can't"], 3, "It's not allowed.")),
  L("5d", E.ch("grammar", "c3", S, CH, "Could you ______ me with my homework, please?", ["help", "helps", "helped", "helping"], 0)),
  L("5a", E.ch("grammar", "c4", S, CH, "Ahmed: I can swim very well. Ali: ______", ["So can't I.", "I can too.", "Neither can I.", "I can't either."], 1)),
  L("5e", E.ch("lf", "c1", S, CH, "How about ______ to Dubai next weekend?", ["travel", "travels", "travelled", "travelling"], 3, "How about + -ing.")),
  L("6a", E.ch("grammar", "c3", S, CH, "Pizza ______ by Ali yesterday.", ["eats", "is eaten", "ate", "was eaten"], 3)),
  L("6a", E.ch("grammar", "c3", S, CH, "Basketball ______ every day by Ahmed.", ["plays", "is played", "played", "was played"], 1)),
  L("6a", E.ch("grammar", "c3", S, CH, "Two goals ______ by Mohamed Salah yesterday.", ["score", "scored", "was scored", "were scored"], 3)),
  L("ex", E.ch("grammar", "c3", S, CH, "Ahmed ______ a paragraph about his country last year.", ["wrote", "written", "writes", "writing"], 0)),
  L("ex", E.ch("grammar", "c3", S, CH, "When did you ______ your job?", ["leave", "leaves", "leaving", "left"], 0)),
  L("5d", E.ch("grammar", "c3", S, CH, "May I ______ my friend Ali tonight?", ["visiting", "visited", "visit", "visits"], 2)),
  L("5c", E.ch("grammar", "c3", S, CH, "You ______ smoke at a petrol station.", ["needn't", "mustn't", "has to", "have to"], 1)),
  L("6b", E.ch("grammar", "c3", S, CH, "Hassan looks very good; he ______ see a doctor.", ["should", "shouldn't", "doesn't have to", "don't have to"], 1)),
  L("5d", E.ch("grammar", "c4", S, CH, "Ali ______ travel to London this summer; he isn't sure.", ["may", "must", "should", "need to"], 0)),
  L("5d", E.ch("grammar", "c3", S, CH, "Could you ______ the salt, please?", ["pass", "passed", "passing", "passes"], 0)),
  L("5d", E.ch("grammar", "c3", S, CH, "______ I borrow your car, please?", ["May", "Would", "Should", "Must"], 0)),
  L("6a", E.ch("grammar", "c3", S, CH, "The house ______ by Sarah yesterday.", ["clean", "cleaned", "was cleaned", "were cleaned"], 2)),
  L("5d", E.ch("grammar", "c3", S, CH, "This question is very difficult. Can you ______ it?", ["answer", "answers", "answered", "answering"], 0)),
  L("5c", E.ch("grammar", "c3", S, CH, "Tomorrow is a vacation; you ______ get up early.", ["must", "could", "don't have to", "doesn't have"], 2)),
  L("5c", E.wr("grammar", "c3", S, "Do as shown between brackets.", "It is not allowed to sleep late during exams. (Use: mustn't)", "You mustn't sleep late during exams.")),
  L("5c", E.wr("grammar", "c3", S, "Do as shown between brackets.", "It's important to wear a helmet when you ride a bike. (Use: must)", "You must wear a helmet when you ride a bike.")),
  L("6a", E.wr("grammar", "c3", S, "Correct the mistake.", "The car is fix by the mechanic yesterday.", "The car was fixed by the mechanic yesterday.")),
  L("6a", E.wr("grammar", "c3", S, "Correct the mistake.", "The goal is score by Mohamed Salah last Sunday.", "The goal was scored by Mohamed Salah last Sunday.")),
  L("5d", E.wr("grammar", "c4", S, "Do as shown between brackets.", "Perhaps Ali will get the full mark. (Use: might)", "Ali might get the full mark.")),
  L("5d", E.wr("grammar", "c4", S, "Do as shown between brackets.", "There is a possibility that Ali will sleep early tonight. (Use: may)", "Ali may sleep early tonight.")),
  L("5d", E.wr("grammar", "c4", S, "Do as shown between brackets.", "Jassim is likely to go camping at the weekend. (Use: might)", "Jassim might go camping at the weekend.")),
  // ---- Writing
  L("5e", E.wr("writing", "c3", S, "Write on the following topic. Helping phrases: Dear … / What about … / What do you suggest … / Thanks for your suggestions …", "Imagine that you have been asked to help organise an end-term day trip for the students at your school. Write an email to the classroom leader in which you ask for, make and respond to suggestions about places where students at your school could go.", "Dear Hamad,\nThanks for your suggestions about the end-of-term day trip. I think visiting the Museum of Islamic Art is a great idea. The only problem is that we went there last year.\nWhat about going on a desert safari? We could also go sandboarding. Why don't we take a dhow cruise in the evening?\nWhat do you suggest? Write back soon,\nAli")),
  L("6e", E.wr("writing", "c3", S, "Write on the following topic (three paragraphs). Helping phrases: time and place of the event / who can attend / what people do / your opinion and feelings.", "People in Qatar celebrate many events like Qatar National Day, Sports Day and the food festival. Write three paragraphs about Qatar Sports Day.", "Qatar Sports Day is a national holiday in Qatar. It takes place on the second Tuesday of February every year. Everyone can take part in it: children, adults and families.\nOn this day, people do lots of sports activities. They run and walk along the Corniche, play football and basketball, and ride bikes in Katara and Aspire Park. Many people have breakfast in the open air with their families and friends.\nI really enjoy Qatar Sports Day because it encourages people to live a healthy life. It is a great day and I look forward to it every year."))
] };
