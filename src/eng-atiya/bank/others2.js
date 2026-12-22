// Priority 5: Afedni 4727 (2023-24 enrichment sheets, answered), 61 (Mr. Ahmed Rajab, tests 6 and 7: only the text-answerable items), 762 test 1 (Module 6 worksheet)
const Z = "Afedni 4727 (enrichment sheets, answered copy)";
const R = "Mr. Ahmed Rajab summary and tests (Afedni 61)";
const T = "Mid of second semester test series (Afedni 762)";
const L = (l, q) => Object.assign({ l }, q);
const CH = "Choose the correct answer.";
const F = "Fill in the gaps with suitable words from the box.";
module.exports = { pri: 5, make: E => [
  L("6a", E.fill("vocab", "c1", Z, F + "<br>(oceans – park – tired – famous – cloudy – letter – bakery)", "My grandfather has a ______. He bakes fresh bread every day.", ["bakery"])),
  L("6a", E.fill("vocab", "c1", Z, F + "<br>(oceans – park – tired – famous – cloudy – letter – bakery)", "I wrote a ______ to my brother in Doha.", ["letter"])),
  L("6c", E.fill("vocab", "c1", Z, F + "<br>(oceans – park – tired – famous – cloudy – letter – bakery)", "I wanted to go on a picnic yesterday but it was ______ and cold.", ["cloudy"])),
  L("6a", E.fill("vocab", "c1", Z, F + "<br>(oceans – park – tired – famous – cloudy – letter – bakery)", "I was very ______ after the long trip.", ["tired"])),
  L("7a", E.fill("vocab", "c1", Z, F + "<br>(oceans – park – tired – famous – cloudy – letter – bakery)", "There are five ______ in the world.", ["oceans"])),
  L("6a", E.fill("vocab", "c1", Z, F + "<br>(oceans – park – tired – famous – cloudy – letter – bakery)", "Yesterday I went to the ______ and I played there.", ["park"])),
  L("6b", E.fill("vocab", "c1", Z, F + "<br>(oceans – park – tired – famous – cloudy – letter – bakery)", "Akram Afif is a ______ football player.", ["famous"])),
  L("7b", E.fill("vocab", "c1", Z, F + "<br>(help – protect – plastic – cloth)", "We can ______ the Earth by recycling.", ["protect"])),
  L("7b", E.fill("vocab", "c1", Z, F + "<br>(help – protect – plastic – cloth)", "We have to recycle the ______ bottles.", ["plastic"])),
  L("7b", E.fill("vocab", "c1", Z, F + "<br>(help – protect – plastic – cloth)", "My mum uses our old clothes to make ______ shopping bags.", ["cloth"])),
  L("7a", E.fill("vocab", "c1", Z, F + "<br>(help – protect – plastic – cloth)", "______ me please! I can't swim.", ["Help", "help"])),
  L("7b", E.ch("grammar", "c2", Z, CH, "Look! There is ______ under that car. Is it a cat?", ["nothing", "something", "everything", "anyone"], 1)),
  L("7b", E.ch("grammar", "c2", Z, CH, "The trip is cancelled, ______ is sad now.", ["No one", "Everyone", "Someone", "Nothing"], 1)),
  L("7b", E.ch("grammar", "c2", Z, CH, "I am hungry! Let's have ______ to eat.", ["someone", "something", "anyone", "everyone"], 1)),
  L("6a", E.ch("grammar", "c2", Z, CH, "I ______ at the bakery yesterday.", ["is", "was", "are", "were"], 1)),
  L("6a", E.ch("grammar", "c2", Z, CH, "We ______ at the amusement park last week.", ["is", "was", "are", "were"], 3)),
  L("6a", E.ch("grammar", "c2", Z, CH, "Nasser ______ at the airport yesterday.", ["is", "was", "are", "were"], 1)),
  L("7a", E.ch("grammar", "c2", Z, CH, "Look at Khaled, look at ______.", ["it", "her", "him", "them"], 2)),
  L("7a", E.ch("grammar", "c2", Z, CH, "Listen to Adel. Listen to ______.", ["it", "her", "him", "them"], 2)),
  L("7a", E.fill("grammar", "c2", Z, "Use a possessive pronoun.", "This is my laptop. It's ______.", ["mine"])),
  L("7a", E.fill("grammar", "c2", Z, "Use a possessive pronoun.", "This is our car. It is ______.", ["ours"])),
  L("6f", E.ch("vocab", "c2", Z, "Choose the word that doesn't belong.", "Which word doesn't belong?", ["morning", "short", "stork", "mango"], 3)),
  L("7a", E.parts("lf", "c3", Z, "Read and match.", [
    { k: "choice", q: "1- Whose bag is this?", o: ["It was cloudy.", "No, the class is empty.", "It's ours.", "No, he was at the mall."], a: 2 },
    { k: "choice", q: "2- How was the weather?", o: ["It was cloudy.", "No, the class is empty.", "It's ours.", "No, he was at the mall."], a: 0 },
    { k: "choice", q: "3- Was Ahmed at the post office?", o: ["It was cloudy.", "No, the class is empty.", "It's ours.", "No, he was at the mall."], a: 3 },
    { k: "choice", q: "4- Is there anyone in the class?", o: ["It was cloudy.", "No, the class is empty.", "It's ours.", "No, he was at the mall."], a: 1 }])),
  L("7d", E.parts("reading", "c4", Z, "Read the passage and answer the questions.<br>How to make a yummy chocolate cake. You need: 3 eggs, 2 cups of flour, 1 teaspoon of baking powder, 1/2 cup of sugar, 1/2 cup of fresh chocolate milk, 2 table spoons cocoa powder. Steps: First, wash your hands with water and soap properly. Second, crack the eggs in a large bowl. Next, mix all the ingredients together. Then, put the mixture in the pan. After that, bake the cake for 45 minutes. Finally, eat your cake and enjoy!", [
    { k: "choice", q: "1. What is the text MAINLY about?", o: ["ingredients of chocolate cake", "places that sell chocolate cake", "facts about chocolate cake", "instructions of making chocolate cake"], a: 3 },
    { k: "choice", q: "2. What is the second step in the recipe?", o: ["wash hands", "mix the ingredients", "crack the eggs", "bake the cake"], a: 2 },
    { k: "text", q: "3. How many eggs are there in the recipe?", model: "There are 3 eggs." },
    { k: "text", q: "4. What kind of milk is needed to make the chocolate cake?", model: "Chocolate milk." }])),
  L("6d", E.wr("writing", "c5", Z, "Write a paragraph of five sentences about your town now. Where do you live? What are the places in your town? What places aren't there in your town?", "", "I live in a small modern town. There is a big park and a sports centre. There are two bakeries and a post office. There are many tall buildings and a famous bridge. There isn't an airport in my town.")),
  // ---- 61 (Mr. Ahmed Rajab)
  L("6a", E.parts("grammar", "c2", R, "Read and write was / were or wasn't / weren't.<br>1. ___1___ Rashid and Khaled at the post office this morning? 2. Jill and Jim were at the amusement park yesterday. They ___2___ at the airport. 3. Tariq was at the sports centre last Saturday. He ___3___ at the park. 4. The hot-air balloon was amazing! We ___4___ very excited to ride on it. 5. I went to bed at nine o'clock last night because I ___5___ very tired after the football game.", [
    { k: "term", q: "1", acc: ["Were"] }, { k: "term", q: "2", acc: ["weren't"] }, { k: "term", q: "3", acc: ["wasn't"] }, { k: "term", q: "4", acc: ["were"] }, { k: "term", q: "5", acc: ["was"] }])),
  L("6a", E.parts("lf", "c3", R, "Read and match.", [
    { k: "choice", q: "1. Was Ali at the bakery this morning?", o: ["Yes, it was.", "Yes, she was.", "No, they weren't.", "No, I wasn't.", "No, he wasn't."], a: 4 },
    { k: "choice", q: "2. Were the walls in the classroom red?", o: ["Yes, it was.", "Yes, she was.", "No, they weren't.", "No, I wasn't.", "No, he wasn't."], a: 2 },
    { k: "choice", q: "3. Were you at the airport last night?", o: ["Yes, it was.", "Yes, she was.", "No, they weren't.", "No, I wasn't.", "No, he wasn't."], a: 3 },
    { k: "choice", q: "4. Was it snowing at the weekend?", o: ["Yes, it was.", "Yes, she was.", "No, they weren't.", "No, I wasn't.", "No, he wasn't."], a: 0 },
    { k: "choice", q: "5. Was Hasna in the school playground?", o: ["Yes, it was.", "Yes, she was.", "No, they weren't.", "No, I wasn't.", "No, he wasn't."], a: 1 }])),
  L("6d", E.parts("reading", "c4", R, "Read and match 1-4 with a-d.<br>This is my city, Doha. It is a beautiful city by the sea. You can see a lot of tall buildings and parks there. In the past, Doha was smaller, with quiet streets, small markets and many fishing boats. The fishing boats are still there now, but the streets aren't quiet any more. They are full of cars and there are a lot of hotels and shopping centres. There are many interesting museums in the city too!", [
    { k: "choice", q: "1. There are many ...", o: ["shopping centres in the past.", "quiet in the past.", "tall buildings in Doha now.", "full of cars now."], a: 2 },
    { k: "choice", q: "2. The streets in Doha are ...", o: ["shopping centres in the past.", "quiet in the past.", "tall buildings in Doha now.", "full of cars now."], a: 3 },
    { k: "choice", q: "3. The streets in Doha were ...", o: ["shopping centres in the past.", "quiet in the past.", "tall buildings in Doha now.", "full of cars now."], a: 1 },
    { k: "choice", q: "4. There weren't many ...", o: ["shopping centres in the past.", "quiet in the past.", "tall buildings in Doha now.", "full of cars now."], a: 0 }])),
  L("6d", E.wr("writing", "c5", R, "Write about your town/city in the past and now. Use There is / isn't / are / aren't and There was / wasn't / were / weren't.", "", "In the past, my town was small. There was one bakery and there weren't any tall buildings. There wasn't a sports centre. Now my town is bigger. There are many tall buildings and there is a big sports centre. There aren't any small fishing boats now.")),
  L("6f", E.ch("vocab", "c2", R, "Choose the word that doesn't belong.", "Which word doesn't belong?", ["stork", "short", "ocean", "morning"], 2, "ocean has the long o /əʊ/; the others have /ɔː/.")),
  L("6f", E.ch("vocab", "c2", R, "Choose the word that doesn't belong.", "Which word doesn't belong?", ["mango", "stone", "morning", "ocean"], 2, "morning has /ɔː/; the others have the long o /əʊ/.")),
  L("6f", E.ch("vocab", "c2", R, "Choose the word that doesn't belong.", "Which word doesn't belong?", ["ocean", "morning", "stork", "short"], 0)),
  L("7a", E.fill("grammar", "c2", R, "Read and write: me – them – it – her – him.", "Jane is carrying a big shopping bag. Look at ______.", ["her"])),
  L("7a", E.fill("grammar", "c2", R, "Read and write: me – them – it – her – him.", "I'm going to the exhibition. Come with ______!", ["me"])),
  L("7a", E.fill("grammar", "c2", R, "Read and write: me – them – it – her – him.", "Rashid can't carry the box. Can you help ______?", ["him"])),
  L("7a", E.fill("grammar", "c2", R, "Read and write: me – them – it – her – him.", "Where's my torch? I can't find ______.", ["it"])),
  L("7a", E.fill("grammar", "c2", R, "Read and write: me – them – it – her – him.", "The children are hungry. I can make something to eat for ______.", ["them"])),
  L("7a", E.ch("grammar", "c2", R, "Read and circle.", "The new bikes are ______.", ["ours", "our"], 0)),
  L("7a", E.ch("grammar", "c2", R, "Read and circle.", "This is ______ kite.", ["your", "yours"], 0)),
  L("7a", E.ch("grammar", "c2", R, "Read and circle.", "Whose helmet is this? It isn't ______.", ["mine", "my"], 0)),
  L("7a", E.ch("grammar", "c2", R, "Read and circle.", "Afaf has got a cat. ______ cat is white.", ["Hers", "Her"], 1)),
  L("7a", E.ch("grammar", "c2", R, "Read and circle.", "The children love reading. These comic books are ______.", ["their", "theirs"], 1)),
  L("7c", E.parts("reading", "c4", R, "Read and match the paragraphs 1-4 with the titles A-D.<br>HELP OLD PEOPLE. 1 Anyone can help an old person. You just need some free time. 2 You can visit them at home, or you can go out for a walk together. You can also play board games or just sit and talk to each other. 3 A lot of old people love books, but they can't see very well. You can read a book to them! 4 Some old people can't leave their homes. You can help with the shopping or with the chores.", [
    { k: "choice", q: "Paragraph 1", o: ["Read a book", "Help with chores", "How you can help", "Who can help"], a: 3 },
    { k: "choice", q: "Paragraph 2", o: ["Read a book", "Help with chores", "How you can help", "Who can help"], a: 2 },
    { k: "choice", q: "Paragraph 3", o: ["Read a book", "Help with chores", "How you can help", "Who can help"], a: 0 },
    { k: "choice", q: "Paragraph 4", o: ["Read a book", "Help with chores", "How you can help", "Who can help"], a: 1 }])),
  L("7b", E.wr("writing", "c5", R, "Write three sentences about what you can do to help the Earth.", "", "I can recycle plastic bottles and cans. I can use cloth shopping bags. I can turn off the light when I leave a room.")),
  // ---- 762 test 1 (Module 6 worksheet)
  L("6a", E.fill("vocab", "c1", T, F + "<br>(amusement park – raccoons – ocean – hot-air balloons – park)", "Every day we go to the ______ and we play football.", ["park"])),
  L("6a", E.fill("vocab", "c1", T, F + "<br>(amusement park – raccoons – ocean – hot-air balloons – park)", "______ sleep on the trees.", ["Raccoons", "raccoons"])),
  L("6a", E.fill("vocab", "c1", T, F + "<br>(amusement park – raccoons – ocean – hot-air balloons – park)", "People fly in the sky in ______.", ["hot-air balloons"])),
  L("6a", E.fill("vocab", "c1", T, F + "<br>(amusement park – raccoons – ocean – hot-air balloons – park)", "Many kinds of fish live in the ______.", ["ocean"])),
  L("6a", E.fill("vocab", "c1", T, F + "<br>(amusement park – raccoons – ocean – hot-air balloons – park)", "I go on many rides in the ______.", ["amusement park"]))
] };
