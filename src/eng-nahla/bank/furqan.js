// Priority 1: Al-Furqan (Nahla's school) enrichment and support worksheets, Mid of Second Semester 2025-2026 (Afedni 1076, answered copy used for the key)
const S = "Al-Furqan 2025-2026 (midterm enrichment worksheets)";
const L = (l, q) => Object.assign({ l }, q);
const BOX = "Fill in the gaps with suitable words from the box.";
const RC = "Read the passage and answer the questions.";
const M = "Read and match.";
module.exports = { pri: 1, make: E => [
  // ---- Language Functions (read and match)
  L("7c", E.parts("lf", "c3", S, M + "<br>1- Who can write books? 2- Do you like waterskiing? 3- Where can I see paintings? 4- What does an architect do?", [
    { k: "choice", q: "1- Who can write books?", o: ["an author", "at the museum", "He designs houses.", "Not really, I can't swim."], a: 0 },
    { k: "choice", q: "2- Do you like waterskiing?", o: ["an author", "at the museum", "He designs houses.", "Not really, I can't swim."], a: 3 },
    { k: "choice", q: "3- Where can I see paintings?", o: ["an author", "at the museum", "He designs houses.", "Not really, I can't swim."], a: 1 },
    { k: "choice", q: "4- What does an architect do?", o: ["an author", "at the museum", "He designs houses.", "Not really, I can't swim."], a: 2 }])),
  L("7c", E.parts("lf", "c3", S, M + "<br>1- What is a dinosaur? 2- Do you enjoy hiking? 3- Let's go scuba diving! 4- What does a sculptor do?", [
    { k: "choice", q: "1- What is a dinosaur?", o: ["makes statues", "an extinct animal", "Not really. It's boring.", "We can't. It's dangerous."], a: 1 },
    { k: "choice", q: "2- Do you enjoy hiking?", o: ["makes statues", "an extinct animal", "Not really. It's boring.", "We can't. It's dangerous."], a: 2 },
    { k: "choice", q: "3- Let's go scuba diving!", o: ["makes statues", "an extinct animal", "Not really. It's boring.", "We can't. It's dangerous."], a: 3 },
    { k: "choice", q: "4- What does a sculptor do?", o: ["makes statues", "an extinct animal", "Not really. It's boring.", "We can't. It's dangerous."], a: 0 }])),
  // ---- Reading comprehension (unseen passages)
  L("ex", E.parts("reading", "c2", S, RC + "<br>Al-Aqsa Mosque, also known as the Farthest Mosque, is located in the ancient city of Jerusalem. It is considered the third holiest mosque in the world after Al-Haram and Al-Nabawi mosque. The history of Al-Aqsa makes it an important Muslim site.<br>It is believed that Prophet Muhammad (PBUH) travelled from the Great Mosque to Al-Aqsa Mosque in the Night Journey. Muslims prayed towards Al-Aqsa Mosque before The Great Mosque. This is the reason why this mosque has a special place in the hearts of Muslims. The masjid was first built in the time of Prophet Ibrahim in Jerusalem which is the capital of Palestine. The Jewish took Jerusalem by force.<br>Muslims all over the world are looking forward to the day when this mosque is free. It belongs to the Muslims, and it will remain.", [
    { k: "choice", q: "1- What is the text MAINLY about?", o: ["the first mosque for Muslims", "the second mosque for Muslims", "the third mosque for Muslims", "the fourth mosque for Muslims"], a: 2 },
    { k: "choice", q: "2- What does the underlined word 'ancient' mean?", o: ["big", "old", "new", "small"], a: 1 },
    { k: "text", q: "3- What is the capital of Palestine?", model: "Jerusalem." },
    { k: "text", q: "4- How did the Jewish take Jerusalem?", model: "The Jewish took Jerusalem by force." }])),
  L("ex", E.parts("reading", "c2", S, RC + "<br>The black rhino is one of the most famous endangered species. The homeland of the black rhino is South Africa. There are now over 6000 black rhinos on Earth. Five years ago, there were 2500 of them.<br>Black rhinos are found in shelters called conservations. A group of special vets and rangers take care of them. They protect the black rhino from hunters. People hunt black rhinos for their horns, which are very expensive. That's why they prevent hunting the black rhino. Fires also destroyed their habitats and made life more difficult for them.<br>In shelters, they provide the black rhino with food, water and medicine. However, these shelters are in need for people who can donate money or help them for free. We should all work together to save these kinds of animals.", [
    { k: "choice", q: "1- What's the text MAINLY about?", o: ["desert life", "forest fires", "South Africa", "endangered species"], a: 3 },
    { k: "choice", q: "2- What does the underlined word 'prevent' mean?", o: ["help", "stop", "allow", "cheer"], a: 1 },
    { k: "text", q: "3- How do shelters help black rhino?", model: "They provide the black rhino with food, water and medicine." },
    { k: "text", q: "4- What destroys the habitats of black rhino?", model: "Fires destroy the habitats of the black rhino." }])),
  // ---- Vocabulary: fill in the gaps (box 1: trekking - instructor - weight - striped)
  L("6c", E.fill("vocab", "c1", S, BOX + "<br>(trekking – instructor – weight – striped)", "The ______ of this mobile phone is 150 grams.", ["weight"])),
  L("6a", E.fill("vocab", "c1", S, BOX + "<br>(trekking – instructor – weight – striped)", "Jack is the boy who is wearing a ______ T-shirt.", ["striped"])),
  L("6e", E.fill("vocab", "c1", S, BOX + "<br>(trekking – instructor – weight – striped)", "When you go diving, you must listen to the ______.", ["instructor"])),
  L("6a", E.fill("vocab", "c1", S, BOX + "<br>(trekking – instructor – weight – striped)", "I like walking in nature, so I go ______ twice a month.", ["trekking"])),
  // box 2: come out - seat - scuba - falcon
  L("6b", E.fill("vocab", "c1", S, BOX + "<br>(come out – seat – scuba – falcon)", "A ______ is a bird that can fly so fast.", ["falcon"])),
  L("6b", E.fill("vocab", "c1", S, BOX + "<br>(come out – seat – scuba – falcon)", "His new book is going to ______ next December.", ["come out"])),
  L("6e", E.fill("vocab", "c1", S, BOX + "<br>(come out – seat – scuba – falcon)", "You need a wetsuit and oxygen to go ______ diving.", ["scuba"])),
  L("6a", E.fill("vocab", "c1", S, BOX + "<br>(come out – seat – scuba – falcon)", "I always like to book a window ______ on the plane.", ["seat"])),
  // box 3: underground - architect - tornado - deep
  L("7a", E.fill("vocab", "c1", S, BOX + "<br>(underground – architect – tornado – deep)", "The Red Sea is so ______.", ["deep"])),
  L("7a", E.fill("vocab", "c1", S, BOX + "<br>(underground – architect – tornado – deep)", "The ______ destroyed the whole city.", ["tornado"])),
  L("7b", E.fill("vocab", "c1", S, BOX + "<br>(underground – architect – tornado – deep)", "My father takes the ______ to get to work.", ["underground"])),
  L("7c", E.fill("vocab", "c1", S, BOX + "<br>(underground – architect – tornado – deep)", "An ______ is a person who designs buildings.", ["architect"])),
  // box 4: statues - fog - scissors - souvenirs
  L("7a", E.fill("vocab", "c1", S, BOX + "<br>(statues – fog – scissors – souvenirs)", "We use ______ to cut paper.", ["scissors"])),
  L("7b", E.fill("vocab", "c1", S, BOX + "<br>(statues – fog – scissors – souvenirs)", "We can buy ______ at the gift shop.", ["souvenirs"])),
  L("7c", E.fill("vocab", "c1", S, BOX + "<br>(statues – fog – scissors – souvenirs)", "A sculptor is someone who makes ______.", ["statues"])),
  L("7a", E.fill("vocab", "c1", S, BOX + "<br>(statues – fog – scissors – souvenirs)", "We couldn't see the road because of the ______.", ["fog"])),
  // ---- Grammar
  L("6a", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "We like ______ beach volleyball.", ["play", "plays", "played", "playing"], 3, "like + verb-ing.")),
  L("6a", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "Sara is bad at ______ animals.", ["drew", "draw", "draws", "drawing"], 3, "preposition (at) + verb-ing.")),
  L("6a", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "He isn't fast ______ to win the race.", ["so", "too", "very", "enough"], 3, "not + adjective + enough (to).")),
  L("6b", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "Omar is the ______ boy in class.", ["tall", "taller", "tall as", "tallest"], 3, "the + superlative (-est).")),
  L("6a", E.fill("grammar", "c2", S, "Do as shown between brackets (correct the underlined verb).", "My mother likes <u>eat</u> healthy food.", ["eating"])),
  L("6b", E.fill("grammar", "c2", S, "Do as shown between brackets (correct the underlined word).", "The dolphin is <u>slow</u> than the shark.", ["slower"])),
  L("7a", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "School starts ______ seven o'clock.", ["in", "at", "on", "for"], 1, "at + time.")),
  L("7a", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "Graham Bell is a scientist ______ invented the telephone.", ["who", "when", "which", "where"], 0, "who + person.")),
  L("7b", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "A camel is an animal ______ lives in the desert.", ["who", "when", "which", "where"], 2, "which + thing / animal.")),
  L("7b", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "An art gallery is a place ______ you can see artwork.", ["who", "when", "which", "where"], 3, "where + place.")),
  L("7a", E.wr("grammar", "c2", S, "Do as shown between brackets (join using: who).", "He is an astronaut. He works in space.", "He is an astronaut who works in space.")),
  L("7b", E.wr("grammar", "c2", S, "Do as shown between brackets (join using: which).", "I bought a jacket. It is made of leather.", "I bought a jacket which is made of leather.")),
  // ---- Writing
  L("6d", E.wr("writing", "c5", S, "Write a paragraph of seven sentences about your country.<br>Helping questions: Where are you from? How big is your country? What animals and plants can you see there?", "", "I am from Qatar. Qatar is a small country in the Middle East. It is smaller than Saudi Arabia, but it is very modern. The capital city is Doha. You can see animals like the Arabian oryx, camels and falcons in Qatar. There are plants like palm trees and desert flowers. I love my country because it is safe and beautiful.")),
  L("7d", E.wr("writing", "c5", S, "Write a paragraph of seven sentences about a film review.<br>Helping questions: What kind of film is this? Who are the main characters? How do you find this film?", "", "My favourite film is Finding Nemo. It is an animated adventure film. The main characters are Nemo, a little clownfish, and his father Marlin. Marlin looks for his lost son across the ocean. The film is funny and exciting, and the music is great. The animation is beautiful. I think everyone should watch it, so I give it five stars."))
] };
