// Module 8 (In the future): Student's Book pp. 91-102 + Workbook answer key (Afedni 498), pri 2
const SB = "Student's Book Module 8 (pp. 91-102)", WB = "Workbook answer key (Afedni 498): Module 8 activities";
const L = (l, q) => Object.assign({ l }, q);
const U = (n, q) => Object.assign(q, { unv: n });
const gt = (l, c, s, ins, q, a) => L(l, ({ type: "grammar", c, src: s, q: ins, items: [{ k: "text", q, model: a }] }));
module.exports = { pri: 2, make: E => [
  // ---- Student's Book (answers from the text of the book)
  L("8b", E.ch("reading", "c3", SB, "Read and answer (SB p. 92).", "What are the children going to do at the wildlife park?", ["Drive through the park and see the animals", "Swim with the whales", "Feed the animals", "Stay at home"], 0, "'We're going to drive through the park and see the animals.'")),
  L("8b", E.parts("reading", "c3", SB, "Read again and write T for True or F for False (SB p. 93).", [
    { k: "choice", q: "1. The children are going to feed the animals.", o: ["T", "F"], a: 1, why: "'We aren't going to feed the animals.'" },
    { k: "choice", q: "2. The elephant is throwing sand on the baby giraffe.", o: ["T", "F"], a: 1, why: "It is throwing sand on its own baby (the baby elephant)." },
    { k: "choice", q: "3. The sand is going to protect the baby elephant.", o: ["T", "F"], a: 0, why: "'The sand protects it from the sun.'" },
    { k: "choice", q: "4. The baby giraffe is going to eat leaves.", o: ["T", "F"], a: 0, why: "'It's just going to eat some leaves.'" },
    { k: "choice", q: "5. The baby giraffe has got a short tongue.", o: ["T", "F"], a: 1, why: "'Its tongue is long and blue!'" }])),
  L("8c", E.ch("reading", "c3", SB, "Read and answer (SB p. 94).", "Where are the boys going to travel to?", ["Lee is going to travel to South Africa; Owen is going to visit Washington DC", "Both are going to Cape Town", "Both are going to Washington DC", "Both are going to stay at home"], 0, "Lee: South Africa. Owen: Washington DC at the weekend.")),
  L("8c", E.parts("reading", "c3", SB, "Read again and tick (Lee / Owen / Lee and Owen) (SB p. 95).", [
    { k: "choice", q: "1. Who is going to visit a mountain?", o: ["Lee", "Owen", "Lee and Owen"], a: 0, why: "Lee is going to visit Table Mountain." },
    { k: "choice", q: "2. Who is going to visit museums?", o: ["Lee", "Owen", "Lee and Owen"], a: 1, why: "Owen: the Smithsonian museums." },
    { k: "choice", q: "3. Who is going to see animals?", o: ["Lee", "Owen", "Lee and Owen"], a: 2, why: "Lee: national parks and animals. Owen: the National Zoo." },
    { k: "choice", q: "4. Who is going to go to school next week?", o: ["Lee", "Owen", "Lee and Owen"], a: 1, why: "Owen has to go to school next week." },
    { k: "choice", q: "5. Who is going to see his uncle?", o: ["Lee", "Owen", "Lee and Owen"], a: 0, why: "Lee: 'My uncle lives there.'" }])),
  L("8e", E.ch("reading", "c3", SB, "Read and answer (SB p. 98).", "Where do the children live?", ["In Richmond, Virginia, USA", "In Richmond, London, UK", "In Doha, Qatar", "In Cape Town"], 0, "Stu says: 'We're in Richmond, Virginia, USA!'")),
  L("8e", E.parts("reading", "c3", SB, "Read again and write T for True or F for False (SB p. 99).", [
    { k: "choice", q: "1. The children are going to go on a school trip to a sports centre.", o: ["T", "F"], a: 0, why: "A new sports centre to try outdoor sports." },
    { k: "choice", q: "2. The children are carrying umbrellas because it's raining.", o: ["T", "F"], a: 1, why: "It isn't raining. It's sunny and warm." },
    { k: "choice", q: "3. The weather is good on the day of the school trip.", o: ["T", "F"], a: 0, why: "It's sunny and warm." },
    { k: "choice", q: "4. Danny doesn't want to carry his umbrella.", o: ["T", "F"], a: 0, why: "'I'm tired of carrying this umbrella.'" },
    { k: "choice", q: "5. Danny checked the weather forecast for Richmond, Virginia.", o: ["T", "F"], a: 1, why: "He checked Richmond in London, UK." }])),
  L("8e", E.wr("reading", "c3", SB, "Let's think (SB p. 99).", "Do you check the weather forecast? Does it help you? What is your favourite kind of weather?", "Personal answer, e.g. Yes, I do. It helps me choose my clothes. My favourite weather is sunny.")),
  L("8a", E.fill("vocab", "c1", SB, "Round-up: Look and write. (sand, cook, vet, tongues, pyjamas)", "My uncle is a ______. Look at his pots and pans.", ["cook"])),
  L("8b", E.fill("vocab", "c1", SB, "Round-up: Look and write. (sand, cook, vet, tongues, pyjamas)", "Whales have got very big ______.", ["tongues"])),
  L("8a", E.fill("vocab", "c1", SB, "Round-up: Look and write. (sand, cook, vet, tongues, pyjamas)", "Jim is a ______. He takes care of animals.", ["vet"])),
  L("8c", E.fill("vocab", "c1", SB, "Round-up: Look and write. (sand, cook, vet, tongues, pyjamas)", "It's late, Majed. Put on your ______ and go to bed.", ["pyjamas"])),
  L("8b", E.fill("vocab", "c1", SB, "Round-up: Look and write. (sand, cook, vet, tongues, pyjamas)", "My brother is playing in the ______.", ["sand"])),
  L("8c", E.U("the last two items depend on the picture", E.parts("vocab", "c4", SB, "Let's talk: Match the actions to the activities (go camping / go to the amusement park / go to bed) (SB p. 96).", [
    { k: "choice", q: "buy a tent", o: ["go camping", "go to the amusement park", "go to bed"], a: 0 },
    { k: "choice", q: "take a torch", o: ["go camping", "go to the amusement park", "go to bed"], a: 0 },
    { k: "choice", q: "choose a ride", o: ["go camping", "go to the amusement park", "go to bed"], a: 1 },
    { k: "choice", q: "buy tickets", o: ["go camping", "go to the amusement park", "go to bed"], a: 1 },
    { k: "choice", q: "put on pyjamas", o: ["go camping", "go to the amusement park", "go to bed"], a: 2 },
    { k: "choice", q: "read a story", o: ["go camping", "go to the amusement park", "go to bed"], a: 2 },
    { k: "choice", q: "drink some milk", o: ["go camping", "go to the amusement park", "go to bed"], a: 2 },
    { k: "choice", q: "take a camera", o: ["go camping", "go to the amusement park", "go to bed"], a: 0 },
    { k: "choice", q: "buy snacks", o: ["go camping", "go to the amusement park", "go to bed"], a: 1 }]))),
  // ---- Workbook answer key (498)
  ...[["We ___ going to make a chocolate cake.", "are"], ["Look! That cat ___ going to jump from the tree.", "is"], ["Amal ___ going to put carrots in the salad.", "is"], ["The children ___ going to visit the zoo on Saturday.", "are"], ["I ___ going to write a letter to my cousin, Amir.", "am"], ["Rashid and his sister ___ going to go to Hawaii this summer.", "are"]]
    .map(([q, a]) => L("8a", E.fill("grammar", "c2", WB, "Read and write am, is or are.", q, [a]))),
  ...[["Sally / be / vet", "Sally is going to be a vet."], ["Charlie / eat salad", "Charlie is going to eat salad."], ["the boys / fly / on / plane", "The boys are going to fly on a plane."], ["Layla and her mum / cook lunch", "Layla and her mum are going to cook lunch."]]
    .map(([q, a]) => L("8a", E.wr("grammar", "c2", WB, "Look and write. Use the Future to be + going to.", q, a))),
  L("8a", E.wr("grammar", "c2", WB, "Look and write: the negative and the positive.", "Majed (watch TV x / play football ✓)", "Majed isn't going to watch TV. He is going to play football.")),
  L("8a", E.wr("grammar", "c2", WB, "Look and write: the negative and the positive.", "Ali and Khaled (play a board game x / fly a kite ✓)", "Ali and Khaled aren't going to play a board game. They are going to fly a kite.")),
  L("8a", E.wr("grammar", "c2", WB, "Look and write: the negative and the positive.", "Judy and Lucy (cook lunch x / make a cake ✓)", "Judy and Lucy aren't going to cook lunch. They are going to make a cake.")),
  ...[["sand", "My brother found something in the ___ at the beach."], ["sun", "Sunglasses protect your eyes from the ___."], ["hurt", "Ouch! I ___ my hand."], ["tongue", "Why have giraffes got a blue ___?"], ["wildlife park", "I want to visit a ___ and see all the wild animals."]]
    .map(([a, q]) => L("8b", E.fill("vocab", "c1", WB, "Read and complete. (sand, hurt, wildlife park, tongue, sun)", q, [a]))),
  ...[["Jamal ___ going to come to the festival. He has to study for a science test.", "isn't"], ["The children ___ going to visit their grandparents this weekend. They are very excited!", "are"], ["Hassan is very tired. He ___ going to go to bed early.", "is"], ["I ___ going to become a pilot when I grow up! I love planes!", "am"], ["The children have got a lot of homework. They ___ going to play in the park.", "aren't"], ["I ___ going to have lunch because I'm not hungry.", "am not"]]
    .map(([q, a]) => L("8b", E.fill("grammar", "c2", WB, "Read and complete. (am, isn't, aren't, am not, is, are)", q, [a]))),
  ...[["Boshra likes ice cream.", "She's going to make an ice cream cake."], ["Joe needs new sneakers.", "He's going to go to the shopping centre."], ["Maha is hungry.", "She is going to make a sandwich."], ["Hassan and Ibraheem have a football game next week.", "They are going to train hard."], ["My dad and I have got a lot of empty cereal boxes.", "We are going to recycle them."]]
    .map(([q, a]) => L("8b", E.wr("grammar", "c2", WB, "Read and match. Write the sentence that fits.", q, a))),
  ...[["I like visiting my grandpa's farm because I always go ___.", "horse riding"], ["Who was the first person to climb to the ___ of Mount Everest?", "top"], ["My grandma puts new ___ in her garden every spring.", "plants"], ["In the past, people thought that the Earth was ___.", "flat"]]
    .map(([q, a]) => L("8c", E.fill("vocab", "c1", WB, "Look and match. Then read and complete. (flat, top, plants, horse riding)", q, [a]))),
  ...[["Hi, guys! I (1) ___ (ride) my bike in the park later.", "am going to ride"], ["What (2) ___ you ___ (do)? Would you like to come?", "are going to do"], ["My dad and I (3) ___ (wash) the car and then I (4) ___ (study) for a maths test.", "are going to wash; am going to study"], ["(5) ___ you ___ (do) anything this afternoon, Ali?", "Are ... going to do"], ["My cousin, Majed, and I (6) ___ (go) to the beach.", "are going to go"], ["We (7) ___ (not / swim), Karim. We (8) ___ (pick) up rubbish.", "aren't going to swim; are going to pick"]]
    .map(([q, a]) => L("8c", E.wr("grammar", "c2", WB, "Read and complete the dialogue (Karim, Hamad and Ali). Use the Future to be + going to.", q, a))),
  ...[["are / going to / watch / the football game / you / tonight / ?", "Are you going to watch the football game tonight?"], ["Saleh / going to / a pilot / be / is / ?", "Is Saleh going to be a pilot?"], ["next weekend / is / Fahad / go / going to / horse riding / .", "Fahad is going to go horse riding next weekend."], ["Ted and John / at the weekend / not / going to / play / are / volleyball / .", "Ted and John are not going to play volleyball at the weekend."]]
    .map(([q, a]) => L("8c", E.wr("grammar", "c2", WB, "Put the words in the correct order to make sentences or questions.", q, a))),
  ...[["r _ d _ s: 'Hey, look! There are some new ___ in the amusement park!'", "rides"], ["s _ a _ k s: 'My brother likes eating healthy ___ like carrots, but I like crisps and biscuits.'", "snacks"], ["'It's cold outside, Mark. ___ your jumper.'", "Put on"], ["p _ j _ m _ s: 'Children, it's time for bed! Please put on your ___!'", "pyjamas"]]
    .map(([q, a]) => L("8c", E.fill("vocab", "c1", WB, "Let's talk: Read and complete.", q, [a.toLowerCase()], a))),
  ...[["Scott / visit / grandparents / next week", "Scott is going to visit his grandparents next week."], ["Aziz / play tennis / the weekend", "Aziz is going to play tennis at the weekend."], ["Matt and Tony / watch / basketball game / Saturday afternoon", "Matt and Tony are going to watch a basketball game on Saturday afternoon."], ["Sahar / visit / wildlife park / next month", "Sahar is going to visit a wildlife park next month."], ["Yasmin and Lamya / bake / chocolate cake / tomorrow", "Yasmin and Lamya are going to bake a chocolate cake tomorrow."]]
    .map(([q, a]) => L("8c", E.wr("grammar", "c2", WB, "Look and write sentences with the Future to be + going to.", q, a))),
  ...[["thirsty / so / am / I", "I am so thirsty."], ["excited / Ali / very / are / and Majed", "Ali and Majed are very excited."], ["so / That / plane / is / fast", "That plane is so fast."], ["had / Noora / idea / good / very / a", "Noora had a very good idea."]]
    .map(([q, a]) => L("8d", E.wr("writing", "c2", WB, "Project: Write the words in order to make sentences (intensifiers very / so).", q, a))),
  ...[["Reema has got a cat. (cute)", "Reema has got a cute cat."], ["Khalil works in a building. (big)", "Khalil works in a big building."], ["There is a sofa in my bedroom. (small)", "There is a small sofa in my bedroom."], ["This is a pizza. (delicious)", "This is a delicious pizza."]]
    .map(([q, a]) => L("8d", E.wr("writing", "c3", WB, "Rewrite the sentences with the adjective in the correct place.", q, a))),
  ...[["(1) ___ (the date)", "Wednesday, 23 February"], ["(2) ___ (start of a diary entry)", "Dear Diary"], ["On Friday morning, my family and I are going to have dinner ... (3) ___, we are going to have dinner at an Italian restaurant.", "In the evening"], ["I (4) ___ spaghetti with chicken and lots of cheese.", "am going to have"], ["(5) ___, we aren't going to go out. We're going to stay at home.", "On Saturday"], ["(6) ___ !", "It's going to be a great weekend"]]
    .map(([q, a]) => L("8d", E.wr("writing", "c1", WB, "Read Carmen's diary entry and complete it with the phrases in the box.", q, a))),
  ...[["Look at the ___ ! It's going to be sunny at the weekend.", "weather forecast"], ["Ali is going to go on a ___ to Spain this summer.", "trip"], ["Can you help me ___ this box, father?", "move"], ["___ your hat, Tariq. You can't wear it in class.", "Take off"], ["I don't like my tea hot; I like it ___.", "warm"], ["Did you ___ your emails this morning, Majed?", "check"]]
    .map(([q, a]) => L("8e", E.fill("vocab", "c1", WB, "Story: Read and complete. (trip, weather forecast, take off, warm, check, move)", q, [a.toLowerCase()], a))),
  L("8e", E.parts("reading", "c3", WB, "Read the story again and match who says it.", [
    { k: "choice", q: "'What's the weather going to be like?'", o: ["Stu", "Danny", "Lou"], a: 0 },
    { k: "choice", q: "'I'm tired of carrying this umbrella.'", o: ["Stu", "Danny", "Lou"], a: 1 },
    { k: "choice", q: "'Oops! I'm sorry!'", o: ["Stu", "Danny", "Lou"], a: 1 },
    { k: "choice", q: "'I'm wearing two jackets. I can't move!'", o: ["Stu", "Danny", "Lou"], a: 2 },
    { k: "choice", q: "'Something is wrong with the weather forecast. Let's check it again.'", o: ["Stu", "Danny", "Lou"], a: 2 }])),
  ...[["liked", "l i k ed"], ["talked", "t a lk ed"], ["cooked", "c oo k ed"], ["wanted", "w a n t ed"]]
    .map(([a, q]) => L("8f", E.fill("vocab", "c1", WB, "Phonics: Read and say. Then write the words.", "Put the letters together: " + q, [a]))),
  ...[["listened", "/d/"], ["climbed", "/d/"], ["painted", "/ɪd/"], ["cooked", "/t/"]]
    .map(([w, a]) => L("8f", E.ch("vocab", "c1", WB, "Look, say and circle /d/, /t/ and /ɪd/.", "What is the ending sound of '" + w + "'?", ["/t/", "/d/", "/ɪd/"], ["/t/", "/d/", "/ɪd/"].indexOf(a), w + " ends with " + a + "."))),
  ...[["invented", "/ɪd/"], ["clapped", "/t/"], ["jumped", "/t/"], ["saved", "/d/"], ["cleaned", "/d/"], ["wrapped", "/t/"], ["visited", "/ɪd/"]]
    .map(([w, a]) => L("8f", E.ch("vocab", "c1", WB, "Say and tick the sound you hear.", "What is the ending sound of '" + w + "'?", ["/t/", "/d/", "/ɪd/"], ["/t/", "/d/", "/ɪd/"].indexOf(a), w + " ends with " + a + "."))),
] };
