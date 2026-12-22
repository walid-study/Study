// Priority 1: Al-Furqan (Atiya's school) enrichment and support worksheets, Mid of Second Semester 2025-2026 (Afedni 2022, answered copy used for the key)
const S = "Al-Furqan 2025-2026 (midterm enrichment worksheets)";
const L = (l, q) => Object.assign({ l }, q);
const M = "Read and match.";
const RC = "Read the passage and answer the questions.";
const FILL = "Fill in the gaps with the suitable words from the box.";
const CH = "Read and choose the correct answer.";
module.exports = { pri: 1, make: E => [
  // ---- Language functions (match)
  L("6a", E.parts("lf", "c3", S, M + "<br>1- What did you do at the zoo? 2- Where was Fatima last week? 3- What was the weather like in London? 4- How was the amusement park yesterday?", [
    { k: "choice", q: "1- What did you do at the zoo?", o: ["It was noisy.", "It was raining.", "I fed the giraffe.", "at the post office"], a: 2 },
    { k: "choice", q: "2- Where was Fatima last week?", o: ["It was noisy.", "It was raining.", "I fed the giraffe.", "at the post office"], a: 3 },
    { k: "choice", q: "3- What was the weather like in London?", o: ["It was noisy.", "It was raining.", "I fed the giraffe.", "at the post office"], a: 1 },
    { k: "choice", q: "4- How was the amusement park yesterday?", o: ["It was noisy.", "It was raining.", "I fed the giraffe.", "at the post office"], a: 0 }])),
  L("6a", E.parts("lf", "c3", S, M + "<br>1- What did Ali do at the airport? 2- Where were the boys last Friday? 3- Was Omar at the bakery yesterday? 4- What was the weather like in New York?", [
    { k: "choice", q: "1- What did Ali do at the airport?", o: ["at the park", "Yes, he was.", "It was snowing.", "He saw a plane."], a: 3 },
    { k: "choice", q: "2- Where were the boys last Friday?", o: ["at the park", "Yes, he was.", "It was snowing.", "He saw a plane."], a: 0 },
    { k: "choice", q: "3- Was Omar at the bakery yesterday?", o: ["at the park", "Yes, he was.", "It was snowing.", "He saw a plane."], a: 1 },
    { k: "choice", q: "4- What was the weather like in New York?", o: ["at the park", "Yes, he was.", "It was snowing.", "He saw a plane."], a: 2 }])),
  L("7a", E.parts("lf", "c3", S, M + "<br>1- Whose pencil is this? 2- Whose books are these? 3- How can we help the town? 4- Is there anything on the table?", [
    { k: "choice", q: "1- Whose pencil is this?", o: ["It is hers.", "Yes, there is.", "They are Nora's.", "keep the streets clean"], a: 0 },
    { k: "choice", q: "2- Whose books are these?", o: ["It is hers.", "Yes, there is.", "They are Nora's.", "keep the streets clean"], a: 2 },
    { k: "choice", q: "3- How can we help the town?", o: ["It is hers.", "Yes, there is.", "They are Nora's.", "keep the streets clean"], a: 3 },
    { k: "choice", q: "4- Is there anything on the table?", o: ["It is hers.", "Yes, there is.", "They are Nora's.", "keep the streets clean"], a: 1 }])),
  // ---- Reading (unseen)
  L("ex", E.parts("reading", "c2", S, RC + "<br>Dolphins are animals that live in water. They can stay under water for a long time. Some dolphins live in the sea and some live in the rivers. They like warm water. Sometimes dolphins swim near the ships. They jump out of the water again and again. They can swim very fast, up to 55 kilometers an hour. There are small and big dolphins. Some dolphins are two or three metres long. People like dolphins because they are not dangerous animals. They are very intelligent, and they love playing. Dolphins have smiling faces. Dolphins are friends of people.", [
    { k: "choice", q: "1- What is the text MAINLY about?", o: ["job", "food", "sport", "animal"], a: 3 },
    { k: "choice", q: "2- How fast can a dolphin swim?", o: ["43 kilometers an hour", "55 kilometers an hour", "62 kilometers an hour", "77 kilometers an hour"], a: 1 },
    { k: "text", q: "3- How long are some dolphins?", model: "Two or three metres long." },
    { k: "text", q: "4- Why do people like dolphins?", model: "Because they are not dangerous animals." }])),
  L("ex", E.parts("reading", "c2", S, RC + "<br>My favourite athlete is Mohamed Salah. He is one of the most famous football players in the world. He is from Egypt. He is thirty-four years old. He is very good at running and scoring goals. He scores a lot of goals. He scored two goals with the Egyptian team in the World Cup. He plays for Liverpool in England. He is the top scorer in his team. Salah was the best football player in Africa in 2017 and 2018. Salah has two daughters. We love Mohamed Salah because he is Muslim and helps poor people.", [
    { k: "choice", q: "1- What is the text MAINLY about?", o: ["pilot", "player", "doctor", "scientist"], a: 1 },
    { k: "choice", q: "2- How old is Mohamed Salah?", o: ["30", "32", "34", "36"], a: 2 },
    { k: "text", q: "3- When was Salah the best player in Africa?", model: "In 2017 and 2018." },
    { k: "text", q: "4- Why do we love Mohamed Salah?", model: "Because he is Muslim and helps poor people." }])),
  // ---- Vocabulary
  L("6a", E.fill("vocab", "c1", S, FILL + "<br>(bridge – sunny – post office)", "You can send and receive letters at the ______.", ["post office"])),
  L("6b", E.fill("vocab", "c1", S, FILL + "<br>(bridge – sunny – post office)", "We have to go over the ______ to cross the river.", ["bridge"])),
  L("6c", E.fill("vocab", "c1", S, FILL + "<br>(bridge – sunny – post office)", "What was the weather like? It was ______ and hot.", ["sunny"])),
  L("6c", E.fill("vocab", "c1", S, FILL + "<br>(bakery – ocean – windy)", "It is cold and ______ in winter.", ["windy"])),
  L("6a", E.fill("vocab", "c1", S, FILL + "<br>(bakery – ocean – windy)", "You can buy bread and cakes at the ______.", ["bakery"])),
  L("6a", E.fill("vocab", "c1", S, FILL + "<br>(bakery – ocean – windy)", "We can see dolphins and sharks in the ______.", ["ocean"])),
  L("7a", E.fill("vocab", "c1", S, FILL + "<br>(plastic – share – bags)", "You should ______ your toys with your brother.", ["share"])),
  L("7a", E.fill("vocab", "c1", S, FILL + "<br>(plastic – share – bags)", "They are carrying a lot of shopping ______.", ["bags"])),
  L("7b", E.fill("vocab", "c1", S, FILL + "<br>(plastic – share – bags)", "There is a ______ bottle of water on the table.", ["plastic"])),
  L("7b", E.fill("vocab", "c1", S, FILL + "<br>(care – protect – traffic)", "Sunglasses ______ your eyes in the sun.", ["protect"])),
  L("7a", E.fill("vocab", "c1", S, FILL + "<br>(care – protect – traffic)", "We must stop when the ______ light is red.", ["traffic"])),
  L("7a", E.fill("vocab", "c1", S, FILL + "<br>(care – protect – traffic)", "Mothers always ______ about their children.", ["care"])),
  // ---- Phonics
  L("6f", E.ch("vocab", "c2", S, "Choose the correct word.", "Which word has the same middle sound as 'morning'?", ["short", "stone", "ocean", "mango"], 0, "morning, short, stork: the /ɔː/ sound.")),
  L("7e", E.ch("vocab", "c2", S, "Choose the correct word.", "Which word has the same middle sound as 'hair'?", ["hire", "here", "chair", "shirt"], 2, "hair, chair, pear, bear, where, there: the /eə/ sound.")),
  // ---- Grammar
  L("6a", E.ch("grammar", "c2", S, CH, "They ______ at the restaurant last Thursday.", ["is", "are", "was", "were"], 3)),
  L("6a", E.ch("grammar", "c2", S, CH, "Mrs. Aisha ______ at the library yesterday.", ["is", "are", "was", "were"], 2)),
  L("6a", E.ch("grammar", "c2", S, CH, "______ Nasser at the zoo last week?", ["Is", "Are", "Was", "Were"], 2)),
  L("6a", E.ch("grammar", "c2", S, CH, "______ the boys at the sports centre yesterday?", ["Is", "Are", "Was", "Were"], 3)),
  L("6b", E.ch("grammar", "c2", S, CH, "There ______ a bank in my town fifty years ago.", ["isn't", "aren't", "wasn't", "weren't"], 2)),
  L("6b", E.ch("grammar", "c2", S, CH, "There ______ any malls in my town in the past.", ["isn't", "aren't", "wasn't", "weren't"], 3)),
  L("6a", E.wr("grammar", "c2", S, "Do as shown between brackets (make negative).", "Ahmed was at the museum last Monday.", "Ahmed wasn't at the museum last Monday.")),
  L("6a", E.wr("grammar", "c2", S, "Do as shown between brackets (make negative).", "Saleh and Jassim were at the beach yesterday.", "Saleh and Jassim weren't at the beach yesterday.")),
  L("7a", E.ch("grammar", "c2", S, CH, "This is Hassan's ball. It is ______.", ["his", "hers", "ours", "theirs"], 0)),
  L("7a", E.ch("grammar", "c2", S, CH, "Can you help the girls do ______ homework?", ["my", "our", "her", "their"], 3)),
  L("7a", E.ch("grammar", "c2", S, CH, "Was Ahmed at school today? I didn't meet ______.", ["it", "her", "him", "them"], 2)),
  L("7a", E.ch("grammar", "c2", S, CH, "I can't carry this box. Can you help ______?", ["me", "her", "him", "them"], 0)),
  L("7b", E.ch("grammar", "c2", S, CH, "I can't see ______ in the street.", ["no one", "anyone", "someone", "everyone"], 1, "negative sentence → anyone.")),
  L("7b", E.ch("grammar", "c2", S, CH, "There is ______ under the bed. It is green.", ["nothing", "anything", "something", "everything"], 2)),
  L("7a", E.fill("grammar", "c2", S, "Do as shown between brackets (correct the underlined word).", "Give this book to Mona. It is <u>his</u>.", ["hers"])),
  L("7b", E.fill("grammar", "c2", S, "Do as shown between brackets (correct the underlined word).", "We don't have <u>everything</u> to eat.", ["anything"])),
  // ---- Writing
  L("6d", E.wr("writing", "c5", S, "Write a paragraph of five sentences about your city in the past.<br>Helping questions: How was your city like? How many shops were there? Were there any sports centres?", "", "Fifty years ago my city was small. There was one shopping centre. There were two small supermarkets. There wasn't a sports centre. There weren't many bridges, but there was a beautiful old market.")),
  L("7d", E.wr("writing", "c5", S, "Write a paragraph of five sentences about how to make a bookmark.<br>Helping questions: What do you need to make it? What do you do first? What do you do at the end?", "", "You need an empty cereal box, scissors, a pencil, a ruler, glue and a ribbon. First, draw two rectangles on the box. Next, cut them out and glue them together. Then, make a hole at the top with a hole punch. Finally, put a ribbon through the hole and tie it."))
] };
