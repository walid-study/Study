// Priority 5: other schools / enrichment worksheets: Afedni 380 (answered copy), 4726 (Al-Wukair M6, answers by meaning/rules), 4725 (Omar Bin Al-Khattab M7, no key: derived from the book rules)
const A = "Afedni 380 (Mid of 2nd Semester enrichment exercises 2025-2026)";
const W = "Al-Wukair Model School for Boys 2025-2026 (Afedni 4726)";
const O = "Omar Bin Al-Khattab Model School (Module 7 enrichment booklet, Afedni 4725)";
const L = (l, q) => Object.assign({ l }, q);
const CH = "Read and choose the correct answer.";
const F = "Fill in the gaps with the suitable words from the box.";
const RC = "Read the passage and answer the questions.";
module.exports = { pri: 5, make: E => [
  // ---- 380 language functions
  L("6a", E.parts("lf", "c3", A, "Read and match.<br>1- Where do you live? 2- What time do you get up? 3- Where were they yesterday? 4- Was Ahmed at the airport yesterday?", [
    { k: "choice", q: "1- Where do you live?", o: ["four o'clock", "They were at the zoo.", "Yes, he was.", "I live in Qatar."], a: 3 },
    { k: "choice", q: "2- What time do you get up?", o: ["four o'clock", "They were at the zoo.", "Yes, he was.", "I live in Qatar."], a: 0 },
    { k: "choice", q: "3- Where were they yesterday?", o: ["four o'clock", "They were at the zoo.", "Yes, he was.", "I live in Qatar."], a: 1 },
    { k: "choice", q: "4- Was Ahmed at the airport yesterday?", o: ["four o'clock", "They were at the zoo.", "Yes, he was.", "I live in Qatar."], a: 2 }])),
  L("6a", E.parts("lf", "c3", A, "Read and match.<br>1- Whose cat is this? 2- What was the weather like? 3- Where were you yesterday? 4- Was Sarah at the park last week?", [
    { k: "choice", q: "1- Whose cat is this?", o: ["It was sunny.", "at the park", "Yes, she was.", "It's mine."], a: 3 },
    { k: "choice", q: "2- What was the weather like?", o: ["It was sunny.", "at the park", "Yes, she was.", "It's mine."], a: 0 },
    { k: "choice", q: "3- Where were you yesterday?", o: ["It was sunny.", "at the park", "Yes, she was.", "It's mine."], a: 1 },
    { k: "choice", q: "4- Was Sarah at the park last week?", o: ["It was sunny.", "at the park", "Yes, she was.", "It's mine."], a: 2 }])),
  // ---- 380 reading
  L("ex", E.parts("reading", "c2", A, RC + "<br>Hello, I'm Ali. Last Friday was a special day. I went to the City Zoo with my mum and dad. It was an amazing zoo. We saw animals from all over the world. In the afternoon we had lunch there. My dad and I ate cheeseburger and chips, but my mum had a salad. After lunch we saw the dolphin show. I went to the gift shop to buy a dolphin toy for my sister. She was pleased to get the new toy.", [
    { k: "choice", q: "1- What is the text mainly about?", o: ["School game", "School trip", "Special day", "School party"], a: 2 },
    { k: "choice", q: "2- What does the underlined word 'pleased' mean?", o: ["happy", "active", "lazy", "sad"], a: 0 },
    { k: "text", q: "3- Who did Ali go with?", model: "He went with his mum and dad." },
    { k: "text", q: "4- What did Ali and his dad have for lunch?", model: "Cheeseburger and chips." },
    { k: "text", q: "5- What did Ali buy for his sister?", model: "A dolphin toy." }])),
  // ---- 380 vocabulary
  L("6c", E.fill("vocab", "c1", A, F + "<br>(ocean – tired – windy)", "It is cold and ______ in winter.", ["windy"])),
  L("6a", E.fill("vocab", "c1", A, F + "<br>(ocean – tired – windy)", "Mum was ______. She cleaned the house.", ["tired"])),
  L("6a", E.fill("vocab", "c1", A, F + "<br>(ocean – tired – windy)", "We can see dolphins and sharks in the ______.", ["ocean"])),
  L("6a", E.fill("vocab", "c1", A, F + "<br>(famous – raining – bakery)", "I want to buy a cake. Let's go to the ______.", ["bakery"])),
  L("6c", E.fill("vocab", "c1", A, F + "<br>(famous – raining – bakery)", "It is ______ today. We can't go outside.", ["raining"])),
  L("6b", E.fill("vocab", "c1", A, F + "<br>(famous – raining – bakery)", "Akram Afif is a ______ Qatari footballer.", ["famous"])),
  L("7a", E.fill("vocab", "c1", A, F + "<br>(plastic – bags – help)", "You have to ______ your brother.", ["help"])),
  L("7b", E.fill("vocab", "c1", A, F + "<br>(plastic – bags – help)", "She is carrying a lot of shopping ______.", ["bags"])),
  L("7b", E.fill("vocab", "c1", A, F + "<br>(plastic – bags – help)", "There is a ______ bottle of water on the table.", ["plastic"])),
  L("7a", E.fill("vocab", "c1", A, F + "<br>(cross – traffic – care)", "All mothers ______ about their kids.", ["care"])),
  L("7a", E.fill("vocab", "c1", A, F + "<br>(cross – traffic – care)", "We must stop when the ______ light is red.", ["traffic"])),
  L("7a", E.fill("vocab", "c1", A, F + "<br>(cross – traffic – care)", "The traffic light must be green to ______ the street.", ["cross"])),
  // ---- 380 phonics
  L("6f", E.ch("vocab", "c2", A, "Choose the correct word.", "Which word has the same ending sound as in 'hair'?", ["this", "chair", "stork", "short"], 1)),
  L("6f", E.ch("vocab", "c2", A, "Choose the correct word.", "Which word has the same middle sound as in 'short'?", ["stork", "orange", "ocean", "mango"], 0)),
  L("6f", E.ch("vocab", "c2", A, "Choose the correct word.", "Which word doesn't belong?", ["look", "pear", "book", "cook"], 1)),
  L("6f", E.ch("vocab", "c2", A, "Choose the correct word.", "Which word has the same sound as 'mango'?", ["stork", "short", "stone", "morning"], 2)),
  // ---- 380 grammar
  L("6a", E.ch("grammar", "c2", A, CH, "We ______ at the sports centre yesterday.", ["is", "am", "are", "were"], 3)),
  L("6a", E.ch("grammar", "c2", A, CH, "Salem ______ at the park last week.", ["is", "am", "was", "were"], 2)),
  L("6a", E.fill("grammar", "c2", A, "Correct the underlined verb.", "Fatima (<u>is</u>) at the shopping centre yesterday.", ["was"])),
  L("6a", E.fill("grammar", "c2", A, "Correct the underlined verb.", "We (<u>was</u>) at the park last week.", ["were"])),
  L("7a", E.ch("grammar", "c2", A, CH, "This is your ball. It's ______.", ["his", "hers", "ours", "yours"], 3)),
  L("7a", E.ch("grammar", "c2", A, CH, "I can't see Sarah. Can you see ______?", ["me", "you", "him", "her"], 3)),
  L("7a", E.ch("grammar", "c2", A, CH, "Saleh and Nasser are hungry. Give ______ this pizza.", ["it", "me", "her", "them"], 3)),
  L("7a", E.fill("grammar", "c2", A, "Complete with the correct object pronoun.", "I can't ride a bike. Help ______!", ["me"])),
  L("7b", E.ch("grammar", "c2", A, CH, "I'm hungry. I will get ______ to eat from the kitchen.", ["nothing", "anything", "something", "everything"], 2)),
  L("7b", E.ch("grammar", "c2", A, CH, "There isn't ______ in the fridge. Let's go to the supermarket.", ["no one", "anyone", "something", "anything"], 3)),
  L("7b", E.ch("grammar", "c2", A, CH, "It was a great day, ______ was happy.", ["nothing", "anything", "everyone", "everything"], 2)),
  L("7b", E.ch("grammar", "c2", A, CH, "Listen, there is ______ waiting outside the house.", ["nothing", "someone", "something", "everything"], 1)),
  L("6d", E.wr("writing", "c5", A, "Write a paragraph of five sentences about your city. Helping questions: How is your city? How many shops are there? Are there any bridges now?", "", "My city is big and modern. There are many shops and two big malls. There are a lot of tall buildings and wide roads. There are three bridges over the main roads. I love my city because it is clean and safe.")),
  L("7d", E.wr("writing", "c5", A, "Write a paragraph of five sentences about how to make a pencil holder. Use the sequence words (first – then – next – finally).", "", "First, take an empty can and clean it. Then, cover it with coloured paper using glue. Next, decorate it with stickers and pictures. Finally, put your pens and pencils in it. Now my pencil holder is ready.")),
  // ---- 4726 Al-Wukair (Module 6)
  L("6a", E.fill("vocab", "c1", W, F + "<br>(ocean – raccoon – amusement park – sports centre – sky)", "There was a big ______ near my city. It had many rides.", ["amusement park"])),
  L("6a", E.fill("vocab", "c1", W, F + "<br>(ocean – raccoon – amusement park – sports centre – sky)", "The ______ was big and blue.", ["ocean"])),
  L("6a", E.fill("vocab", "c1", W, F + "<br>(ocean – raccoon – amusement park – sports centre – sky)", "There was a ______ for football and tennis in my city.", ["sports centre"])),
  L("6a", E.fill("vocab", "c1", W, F + "<br>(ocean – raccoon – amusement park – sports centre – sky)", "The ______ was full of stars last night.", ["sky"])),
  L("6a", E.fill("vocab", "c1", W, F + "<br>(ocean – raccoon – amusement park – sports centre – sky)", "I saw a ______ near the farm.", ["raccoon"])),
  L("6a", E.ch("grammar", "c2", W, CH, "Ali ______ at the beach last Friday.", ["is", "are", "was", "were"], 2)),
  L("6a", E.ch("grammar", "c2", W, CH, "Salem and Hamad ______ at the museum last Sunday.", ["is", "are", "was", "were"], 3)),
  L("6a", E.fill("grammar", "c2", W, "Correct the underlined verb.", "I (<u>were</u>) at the park yesterday.", ["was"])),
  L("6a", E.ch("grammar", "c2", W, CH, "______ Ahmed at the library last week?", ["Is", "Are", "Was", "Were"], 2)),
  L("6a", E.fill("grammar", "c2", W, "Correct the underlined verb.", "(<u>Was</u>) they at the cinema last Friday?", ["Were"])),
  L("6b", E.fill("vocab", "c1", W, F + "<br>(mountain – river – bridge – famous)", "People walked on the ______ to cross the water.", ["bridge"])),
  L("6b", E.fill("vocab", "c1", W, F + "<br>(mountain – river – bridge – famous)", "There was a big ______ near my city.", ["mountain"])),
  L("6b", E.fill("vocab", "c1", W, F + "<br>(mountain – river – bridge – famous)", "A long ______ went through my city.", ["river"])),
  L("6b", E.fill("vocab", "c1", W, F + "<br>(mountain – river – bridge – famous)", "There was a ______ bakery in my town.", ["famous"])),
  L("6b", E.ch("grammar", "c2", W, CH, "Ahmed ______ at the museum last Sunday.", ["isn't", "aren't", "wasn't", "weren't"], 2)),
  L("6b", E.fill("grammar", "c2", W, "Correct the underlined word.", "You (<u>wasn't</u>) at the market yesterday.", ["weren't"])),
  L("6c", E.ch("lf", "c3", W, CH, "It was ______. Let's make a snowman.", ["windy", "sunny", "cloudy", "snowing"], 3)),
  L("6f", E.ch("vocab", "c2", W, "Choose the correct word.", "Which word has the same sound as the word 'stork'?", ["fork", "mango", "ocean", "octopus"], 0)),
  L("6f", E.ch("vocab", "c2", W, "Choose the correct word.", "Which word has the same sound as the word 'ocean'?", ["short", "stork", "stone", "octopus"], 2, "ocean has the long o /əʊ/ like stone.")),
  L("6d", E.parts("writing", "c5", W, "Controlled writing. Choose one word from each box to complete the text about your city in the past.", [
    { k: "text", q: "My city in the past was different. There was a ______ (shopping centre / bakery / park).", model: "Any word from the box, for example: park." },
    { k: "text", q: "There wasn't any ______ (sports centre / cinema / zoo).", model: "Any other word from the box, for example: cinema." },
    { k: "text", q: "There were two ______ (supermarkets / schools / bridges). There weren't any ______ (airports / hospitals / museums).", model: "For example: bridges; airports." }])),
  // ---- 4725 Omar Bin Al-Khattab (Module 7, no key: answers from the book's rules)
  L("7a", E.parts("lf", "c3", O, "Match.", [
    { k: "choice", q: "1. Is there anyone in the car?", o: ["It's mine.", "No, there isn't.", "everyone", "is that him?"], a: 1 },
    { k: "choice", q: "2. Whose book is this?", o: ["It's mine.", "No, there isn't.", "everyone", "is that him?"], a: 0 },
    { k: "choice", q: "3. Ali is wearing a hat,", o: ["It's mine.", "No, there isn't.", "everyone", "is that him?"], a: 3 },
    { k: "choice", q: "4. Who did you invite to the party?", o: ["It's mine.", "No, there isn't.", "everyone", "is that him?"], a: 2 }])),
  L("7a", E.parts("lf", "c3", O, "Match.", [
    { k: "choice", q: "5. Whose cat is this?", o: ["is that her?", "No, there isn't.", "It's his.", "nothing"], a: 2 },
    { k: "choice", q: "6. Salwa is wearing a jacket,", o: ["is that her?", "No, there isn't.", "It's his.", "nothing"], a: 0 },
    { k: "choice", q: "7. Is there anything under the bed?", o: ["is that her?", "No, there isn't.", "It's his.", "nothing"], a: 1 },
    { k: "choice", q: "8. What do you have in the fridge?", o: ["is that her?", "No, there isn't.", "It's his.", "nothing"], a: 3 }])),
  L("7d", E.parts("reading", "c4", O, RC + "<br>Today my mum and I are making some yummy cookies. First, put all the things together in a big bowl. Then, I mix all the things in the bowl with a spoon. Next, put the cookies on a pan. Finally, mother puts the cookies in the oven. I enjoy eating warm cookies. They are delicious.", [
    { k: "choice", q: "1. What is the text MAINLY about?", o: ["pan", "bowl", "cookies", "mom"], a: 2 },
    { k: "choice", q: "2. What is the meaning of the underlined word 'delicious'?", o: ["feels good", "smells good", "tastes good", "looks good"], a: 2 },
    { k: "text", q: "3. Where does the mother put the cookies?", model: "In the oven." },
    { k: "text", q: "4. What is the first thing to do while making cookies?", model: "Put all the things together in a big bowl." }])),
  L("7d", E.parts("reading", "c4", O, RC + "<br>The teacher told us that recycling is very important. It helps the earth. My friends and I decided to recycle everything. Recycling helps us to save money too. We can make many things instead of buying them. From old cans, my friend Ali made a coin saver, but I made a new pencil holder. First, I cleaned the empty can well. Then, I used glue and sparkling gift papers to cover it well. Next, I decorated it with pictures for my favourite cartoon characters. Finally, I put my pens in it. It's very nice and useful. I decided to make another pencil holder for my brother.", [
    { k: "choice", q: "1. What is the text MAINLY about?", o: ["cooking", "recycling", "collecting coins", "having a picnic"], a: 1 },
    { k: "choice", q: "2. What does he do first?", o: ["used glue", "put his pens", "cleaned the can", "decorate the can"], a: 2 },
    { k: "text", q: "3. What did his friend Ali make?", model: "A coin saver." },
    { k: "text", q: "4. What did the boy decide to make?", model: "Another pencil holder for his brother." }])),
  L("7a", E.fill("vocab", "c1", O, F + "<br>(care – oceans – light – share – plastic)", "______ things are dangerous for animals in the ocean.", ["plastic"])),
  L("7a", E.fill("vocab", "c1", O, F + "<br>(care – oceans – light – share – plastic)", "You must turn off the ______ when you sleep.", ["light"])),
  L("7a", E.fill("vocab", "c1", O, F + "<br>(care – oceans – light – share – plastic)", "We must ______ about old people.", ["care"])),
  L("7a", E.fill("vocab", "c1", O, F + "<br>(care – oceans – light – share – plastic)", "There are five ______ in the world.", ["oceans"])),
  L("7a", E.fill("vocab", "c1", O, F + "<br>(care – oceans – light – share – plastic)", "Ali and Sami ______ their toys with their friends.", ["share"])),
  L("7b", E.ch("grammar", "c2", O, CH, "Listen! ______ is calling you.", ["anyone", "someone", "anything", "something"], 1)),
  L("7b", E.ch("grammar", "c2", O, CH, "There is ______ to eat in the fridge.", ["anyone", "someone", "anything", "nothing"], 3, "Answer by meaning (the sheet has no key).")),
  L("7b", E.ch("grammar", "c2", O, CH, "I want to invite ______ to the party.", ["anything", "nothing", "everyone", "everything"], 2)),
  L("7a", E.fill("grammar", "c2", O, "Correct the underlined word.", "My dad bought a car. (<u>Him</u>) car is red.", ["his", "His"])),
  L("7a", E.fill("grammar", "c2", O, "Correct the underlined word.", "This is my cake, it is (<u>me</u>).", ["mine"])),
  L("7a", E.fill("grammar", "c2", O, "Correct the underlined word.", "This is Amal's doll, it's (<u>his</u>).", ["hers"])),
  L("7a", E.fill("grammar", "c2", O, "Correct the underlined word.", "We have a big house. The house is (<u>theirs</u>).", ["ours"])),
  L("7d", E.wr("writing", "c5", O, "Write a paragraph of five sentences about how to make a coin saver. Helping questions: What do you need? What do you do first? What do you do finally?", "", "You need an empty can, glue, paper and stickers. First, clean the empty can well. Then, cover it with coloured paper using glue. Next, cut a small hole in the lid for the coins. Finally, decorate it with stickers and put it in your room."))
].map(q => q.src === O ? Object.assign(q, { unv: "The Omar Bin Al-Khattab sheet (4725) has no answer key; the answer was derived from the book rules. Ask the teacher." }) : q) };
