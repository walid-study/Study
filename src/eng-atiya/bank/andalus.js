// Priority 4: Al-Andalus Private School for Girls (Afedni 4662: M6 enrichment sheets + M7 test, answered copies used for keys)
const S6 = "Al-Andalus 2025-2026 (Module 6 worksheets, Afedni 4662)";
const S7 = "Al-Andalus 2025-2026 (Module 7 test, Afedni 4662)";
const L = (l, q) => Object.assign({ l }, q);
const CH = "Choose the correct answer.";
const F = "Fill in the gaps with suitable words from the box.";
module.exports = { pri: 4, make: E => [
  L("6a", E.ch("grammar", "c2", S6, CH, "Yesterday, it ______ windy.", ["was", "were", "are", "aren't"], 0)),
  L("6a", E.ch("grammar", "c2", S6, CH, "There ______ only one park in the town.", ["was", "were", "is", "are"], 0)),
  L("6a", E.ch("grammar", "c2", S6, CH, "Now, there ______ a big mall in my city.", ["is", "was", "are", "isn't"], 0)),
  L("6a", E.ch("grammar", "c2", S6, CH, "Ten years ago, there ______ five bridges.", ["were", "are", "is", "wasn't"], 0)),
  L("6a", E.parts("grammar", "c2", S6, "Read and write: was / were / wasn't / weren't<br>Last Saturday Hessa and Fatema ___1___ at home. They ___2___ at the amusement park with their parents. It ___3___ raining. It was a sunny and beautiful day and the girls ___4___ very happy. There ___5___ many people at the amusement park, so Hessa and Fatema went on all the rides many times. They took a ride in a hot-air balloon too. It ___6___ a great day.", [
    { k: "term", q: "1", acc: ["weren't"] }, { k: "term", q: "2", acc: ["were"] }, { k: "term", q: "3", acc: ["wasn't"] },
    { k: "term", q: "4", acc: ["were"] }, { k: "term", q: "5", acc: ["weren't"] }, { k: "term", q: "6", acc: ["was"] }])),
  L("6a", E.ch("grammar", "c2", S6, CH, "They ______ at the restaurant last Thursday.", ["is", "are", "was", "were"], 3)),
  L("6a", E.ch("grammar", "c2", S6, CH, "Mrs. Aisha ______ at the post office yesterday.", ["is", "are", "was", "were"], 2)),
  L("6a", E.ch("grammar", "c2", S6, CH, "______ Sara at the restaurant yesterday?", ["Was", "Were", "Isn't", "Weren't"], 0)),
  L("6a", E.ch("grammar", "c2", S6, CH, "Ali and Hamad ______ at school last week.", ["is", "are", "was", "were"], 3)),
  L("7a", E.ch("grammar", "c2", S6, CH, "Did you meet Haya? I can't find ______.", ["us", "her", "him", "them"], 1)),
  L("7b", E.ch("grammar", "c2", S6, CH, "There isn't ______ in the car.", ["no one", "anyone", "someone", "everyone"], 1)),
  L("7b", E.ch("grammar", "c2", S6, CH, "There is ______ on the table. What is it?", ["nothing", "anything", "something", "everything"], 2)),
  L("6a", E.fill("grammar", "c2", S6, "Do as shown between brackets (correct the verb).", "Saleh (<u>be</u>) at the zoo last Friday.", ["was"])),
  L("6a", E.fill("grammar", "c2", S6, "Do as shown between brackets (correct the verb).", "Hamad (<u>is</u>) at school last Sunday.", ["was"])),
  L("6a", E.fill("grammar", "c2", S6, "Do as shown between brackets (correct the verb).", "Ali and Omar (<u>are</u>) at the park last week.", ["were"])),
  L("6a", E.fill("grammar", "c2", S6, "Do as shown between brackets (correct the verb).", "I (<u>am</u>) at the sports center yesterday.", ["was"])),
  L("7a", E.fill("grammar", "c2", S6, "Do as shown between brackets (correct the word).", "This is Nora's bag. Give it to (<u>him</u>).", ["her"])),
  L("6a", E.fill("vocab", "c1", S6, F + "<br>(bakery – cloudy – letter – sky – tired – sports center)", "Look, there is a hot-air balloon in the ______.", ["sky"])),
  L("6a", E.fill("vocab", "c1", S6, F + "<br>(bakery – cloudy – letter – sky – tired – sports center)", "I go to the post office to send a ______.", ["letter"])),
  L("6a", E.fill("vocab", "c1", S6, F + "<br>(bakery – cloudy – letter – sky – tired – sports center)", "She was very ______ after cleaning all the house.", ["tired"])),
  L("6c", E.fill("vocab", "c1", S6, F + "<br>(bakery – cloudy – letter – sky – tired – sports center)", "I wanted to go to a picnic, but it was ______ and cold.", ["cloudy"])),
  L("6a", E.fill("vocab", "c1", S6, F + "<br>(bakery – cloudy – letter – sky – tired – sports center)", "I went to the ______, the bread there was fresh and tasty.", ["bakery"])),
  L("6a", E.fill("vocab", "c1", S6, F + "<br>(bakery – cloudy – letter – sky – tired – sports center)", "My brother and I went to the new ______ to play volleyball.", ["sports center"])),
  L("7b", E.fill("vocab", "c1", S6, F + "<br>(sunny / plastic / sand / light / help)", "I found something in the ______ when I was at the beach.", ["sand"])),
  L("7b", E.fill("vocab", "c1", S6, F + "<br>(sunny / plastic / sand / light / help)", "There are a lot of ______ bottles in the kitchen.", ["plastic"])),
  L("7a", E.fill("vocab", "c1", S6, F + "<br>(sunny / plastic / sand / light / help)", "Can you ______ me carry these bags, please?", ["help"])),
  L("6a", E.fill("vocab", "c1", S6, F + "<br>(sunny / plastic / sand / light / help)", "Can you turn on the ______, please? It is dark here.", ["light"])),
  L("6c", E.fill("vocab", "c1", S6, F + "<br>(sunny / plastic / sand / light / help)", "What was the weather like? It was ______ and hot.", ["sunny"])),
  L("6b", E.parts("reading", "c4", S6, "Read the passage and answer the questions.<br>In the past, Qatar was a small country with small houses. People travelled by camels and boats. Many people worked as fishermen and pearl divers. Life was not easy, and there were few schools and hospitals. Today, Qatar is a modern country with tall buildings, roads, and cars. People use technology, go to beautiful schools, and visit big malls. Life in Qatar is safer, faster, and more comfortable now.", [
    { k: "choice", q: "1. What is the MAIN idea of the text?", o: ["how to travel in Qatar", "life in Qatar in the past and now", "jobs in Qatar today", "buildings in Qatar"], a: 1 },
    { k: "choice", q: "2. What did people use to travel in the past?", o: ["cars and buses", "trains", "camels and boats", "airplanes"], a: 2 },
    { k: "choice", q: "3. What kind of houses did people live in before?", o: ["tall buildings", "small houses", "big apartments", "villas"], a: 1 },
    { k: "text", q: "4. Why is life in Qatar better today?", model: "Because it is safer, faster and more comfortable." }])),
  L("6d", E.wr("writing", "c5", S6, "Write a paragraph of five sentences about your town 10 years ago. Helping questions: How was it? Were there many buildings? Was there any bridge? How many malls were there at that time?", "", "Ten years ago, my town was small and quiet. There were not many buildings, and most of them were low. There was only one bridge over the road. There were two malls, and they were not very big. People liked the town because it was calm and clean.")),
  // ---- Module 7 test
  L("7a", E.parts("lf", "c3", S7, "Read and match.<br>1- What's under the desk? 2- How was your school? 3- What did you do at the park? 4- Whose car is this?", [
    { k: "choice", q: "1- What's under the desk?", o: ["It was great.", "There is nothing.", "It's my car.", "I played many games."], a: 1 },
    { k: "choice", q: "2- How was your school?", o: ["It was great.", "There is nothing.", "It's my car.", "I played many games."], a: 0 },
    { k: "choice", q: "3- What did you do at the park?", o: ["It was great.", "There is nothing.", "It's my car.", "I played many games."], a: 3 },
    { k: "choice", q: "4- Whose car is this?", o: ["It was great.", "There is nothing.", "It's my car.", "I played many games."], a: 2 }])),
  L("7a", E.parts("lf", "c3", S7, "Read and match.<br>1- Whose book is this? 2- How was the weather? 3- What did he do yesterday? 4- The bell is ringing!", [
    { k: "choice", q: "1- Whose book is this?", o: ["It was sunny.", "It's hers.", "There is someone at the door.", "He watched TV."], a: 1 },
    { k: "choice", q: "2- How was the weather?", o: ["It was sunny.", "It's hers.", "There is someone at the door.", "He watched TV."], a: 0 },
    { k: "choice", q: "3- What did he do yesterday?", o: ["It was sunny.", "It's hers.", "There is someone at the door.", "He watched TV."], a: 3 },
    { k: "choice", q: "4- The bell is ringing!", o: ["It was sunny.", "It's hers.", "There is someone at the door.", "He watched TV."], a: 2 }])),
  L("7a", E.fill("vocab", "c1", S7, F + "<br>(cross – letter – share – plastic – tired – help)", "Hamad doesn't want to ______ his toys with his brother.", ["share"])),
  L("7a", E.fill("vocab", "c1", S7, F + "<br>(cross – letter – share – plastic – tired – help)", "I wrote a ______ to my sister in Doha.", ["letter"])),
  L("7a", E.fill("vocab", "c1", S7, F + "<br>(cross – letter – share – plastic – tired – help)", "You should be careful when you ______ the street.", ["cross"])),
  L("7b", E.fill("vocab", "c1", S7, F + "<br>(cross – letter – share – plastic – tired – help)", "There are many ______ cans to recycle.", ["plastic"])),
  L("7a", E.fill("vocab", "c1", S7, F + "<br>(cross – letter – share – plastic – tired – help)", "Can you ______ me, please? These bags are very heavy.", ["help"])),
  L("6a", E.fill("vocab", "c1", S7, F + "<br>(cross – letter – share – plastic – tired – help)", "Ahmad was very ______ because he went on a long trip.", ["tired"])),
  L("7e", E.ch("vocab", "c2", S7, "Choose the correct word.", "Which word has the same sound as 'school'?", ["cool", "cold", "son", "beach"], 0)),
  L("7e", E.ch("vocab", "c2", S7, "Choose the correct word.", "Which word has the same sound as the word 'smelled'?", ["building", "under", "picture", "listened"], 3)),
  L("7b", E.ch("grammar", "c2", S7, CH, "Look! There is ______ under that car. Is it a cat?", ["no one", "anyone", "something", "everything"], 2)),
  L("7b", E.ch("grammar", "c2", S7, CH, "Is there ______ in my bag?", ["no one", "anything", "something", "everything"], 1)),
  L("7b", E.ch("grammar", "c2", S7, CH, "I have ______ we need to make the cake.", ["no one", "anything", "something", "everything"], 3, "Answer D (everything) from the Andalus key; the key has no mark on the printed sheet, chosen by meaning.")),
  L("7a", E.ch("grammar", "c2", S7, CH, "This present is for you. It is ______.", ["his", "hers", "theirs", "yours"], 3)),
  L("7a", E.ch("grammar", "c2", S7, CH, "They are our books. They are ______.", ["it", "his", "ours", "him"], 2)),
  L("6a", E.ch("grammar", "c2", S7, CH, "I ______ at the bakery yesterday.", ["is", "are", "was", "were"], 2)),
  L("6a", E.fill("grammar", "c2", S7, "Correct the underlined verb.", "Mona and Hamda (<u>is</u>) at school yesterday.", ["were"])),
  L("6a", E.fill("grammar", "c2", S7, "Correct the underlined verb.", "Fatema (<u>is</u>) at the amusement park last week.", ["was"])),
  L("7d", E.wr("writing", "c5", S7, "Write a paragraph of five sentences about the instructions of how to make a bookmark using (first – then – next – finally). Helping questions: What is the first step? What is the second step? What is the third step? What is the final step?", "", "First, take a piece of card and cut it into a long rectangle. Then, decorate it with colourful pens and stickers. Next, use a hole punch to make a hole at the top. Finally, tie a piece of ribbon through the hole. Now my bookmark is ready."))
] };
