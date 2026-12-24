// Module 8 questions from the end-of-semester sheets (the midterm sheets have none for Module 8):
// Mesaieed 5050 (weeks 8-10), Andalus 5052/1010 (Unit 8 test) and 4506
const M = "Mesaieed School: end-of-semester sheet 5050 (Module 8)", A = "Al-Andalus: Unit 8 test (sheets 5052 / 1010)", O = "End-of-semester sheet 4506 (Module 8 items)";
const L = (l, q) => Object.assign({ l }, q), P = (p, q) => Object.assign(q, { pri: p });
const ch = (t, c, s, ins, q, o, a, w) => E => E.ch(t, c, s, ins, q, o, a, w);
module.exports = { pri: 3, make: E => [
  // Mesaieed 5050
  ...[["Ahmad is a ______. He travels a lot.", "pilot"], ["Be careful! The soup in the ______ is hot.", "pot"], ["My cat is sick. Let's go to the ______.", "vet"], ["We need a ______ to fry an egg.", "pan"], ["The ______ works in the school.", "teacher"]]
    .map(([q, a]) => L("8a", E.fill("vocab", "c1", M, "Use the words to complete the sentences. (vet, pan, pot, pilot, teacher, cook)", q, [a]))),
  ...[["The children play happily in the ______.", "sand"], ["I saw elephants and lions in the ______ park.", "wildlife"], ["The ______ gives us light and heat.", "sun"], ["I ______ my knee. I need to go to the hospital.", "hurt"], ["We use our ______ to taste foods.", "tongues"]]
    .map(([q, a]) => L("8b", E.fill("vocab", "c1", M, "Use the words to complete the sentences. (wildlife, sand, tongues, sun, hurt)", q, [a]))),
  L("8a", E.ch("grammar", "c2", M, "Circle the correct options.", "I am going to ______ TV.", ["watch", "watches", "watched", "watching"], 0, "going to + base verb.")),
  L("8a", E.ch("grammar", "c2", M, "Circle the correct options.", "He is going to be a teacher ______.", ["now", "yesterday", "in the past", "in the future"], 3, "going to talks about the future.")),
  L("8a", E.ch("grammar", "c2", M, "Circle the correct options.", "They ______ going to start the game.", ["is", "am", "are", "was"], 2, "They are going to.")),
  L("8a", E.wr("grammar", "c2", M, "Do as shown between the brackets. (Correct the mistake.)", "Majed (are) going to be vet.", "Majed is going to be a vet.")),
  L("8a", E.wr("grammar", "c2", M, "Do as shown between the brackets. (Correct the mistake.)", "We (am) going to be doctors.", "We are going to be doctors.")),
  ...[["I always go horse ______ with my father.", "riding"], ["I have got a ______ tyre.", "flat"], ["Ahmad waters his ______ every day.", "plants"], ["I am going to climb to the ______ of the mountain.", "top"]]
    .map(([q, a]) => L("8c", E.fill("vocab", "c1", M, "Use the words to complete the sentences. (plants, riding, top, flat)", q, [a]))),
  ...[["It is cold outside. ______ your jacket.", "Put on"], ["I always wear ______ when I go to bed.", "pyjamas"], ["Nuts and dry fruits are healthy ______.", "snacks"], ["I love the new ______ in the amusement park.", "rides"]]
    .map(([q, a]) => L("8c", E.fill("vocab", "c1", M, "Use the words to complete the sentences. (pyjamas, rides, snacks, put on)", q, [a.toLowerCase()], a))),
  L("8f", E.ch("vocab", "c1", M, "Phonics: Circle the correct options.", "Which word has the same final ending sound as the word 'smelled'?", ["walked", "painted", "listened", "invented"], 2, "smelled and listened both end in /d/.")),
  L("8f", E.ch("vocab", "c1", M, "Phonics: Circle the correct options.", "Which word has the same final ending sound as the word 'watched'?", ["walked", "painted", "listened", "wrapped"], 0, "watched and walked end in /t/ (wrapped also ends in /t/).")),
  L("8f", E.ch("vocab", "c1", M, "Phonics: Circle the correct options.", "Which word has the same final ending sound as the word 'invented'?", ["walked", "painted", "listened", "wrapped"], 1, "invented and painted end in /ɪd/.")),
  L("8f", E.ch("vocab", "c1", M, "Phonics: Circle the correct options.", "Which word does not belong?", ["rolled", "saved", "cleaned", "painted"], 3, "rolled, saved and cleaned end in /d/; painted ends in /ɪd/.")),
  L("8f", E.ch("vocab", "c1", M, "Phonics: Circle the correct options.", "Which word does not belong?", ["talked", "played", "clapped", "watched"], 1, "talked, clapped and watched end in /t/; played ends in /d/.")),
  // Andalus 5052 / 1010
  L("8b", E.wr("lf", "c3", A, "Read and match.", "Are you going to visit the wildlife park?", "No, I am not.")),
  L("8a", E.wr("lf", "c3", A, "Read and match.", "What are you going to be in the future?", "a teacher")),
  L("8b", E.wr("lf", "c3", A, "Read and match.", "Is Majed going to buy a new car?", "Yes, he is.")),
  L("8c", E.wr("lf", "c3", A, "Read and match.", "Where are you going to go next week?", "to the library")),
  ...[["We can ride a ______ on the farm.", "horse", "8c"], ["We ______ to a new house last month.", "moved", "8e"], ["I always wear ______ when I go to bed.", "pyjamas", "8c"], ["Yesterday, we went on a school ______.", "trip", "8e"], ["I visited the ______ park with my family.", "wildlife", "8b"], ["Qatar doesn't have mountains. It is ______.", "flat", "8c"]]
    .map(([q, a, l]) => L(l, E.fill("vocab", "c1", A, "Fill in the gaps with the suitable word from the box. (pyjamas, trip, horse, wildlife, flat, moved)", q, [a]))),
  ...[["I fell off the bike and ______ my leg.", "hurt", "8b"], ["I like eating ______ between meals.", "snacks", "8c"], ["I checked the weather ______. It's hot.", "forecast", "8e"], ["We cook meat and rice in a big ______.", "pot", "8a"], ["Majed is going to be a ______. He likes planes.", "pilot", "8a"], ["The boys are at the beach. They are playing on the ______.", "sand", "8b"]]
    .map(([q, a, l]) => L(l, E.fill("vocab", "c1", A, "Fill in the gaps with the suitable word from the box. (sand, pilot, pot, hurt, forecast, snacks)", q, [a]))),
  L("8f", E.ch("vocab", "c1", A, "Phonics: Which word has the same last sound as 'walked'?", "Which word has the same last sound as 'walked'?", ["painted", "watched", "listened"], 1, "walked and watched end in /t/.")),
  L("8a", E.ch("grammar", "c2", A, "Read and choose the correct answer.", "She ______ a picture tomorrow.", ["paint", "paints", "is going to paint", "are going to paint"], 2, "She is going to paint.")),
  L("8a", E.ch("grammar", "c2", A, "Read and choose the correct answer.", "We ______ tennis next Thursday.", ["play", "plays", "is going to play", "are going to play"], 3, "We are going to play.")),
  L("8a", E.ch("grammar", "c2", A, "Read and choose the correct answer.", "Ali and Jassim ______ going to visit the park next weekend.", ["is", "are", "was", "were"], 1, "Ali and Jassim are going to.")),
  L("8a", E.ch("grammar", "c2", A, "Read and choose the correct answer.", "Nora ______ lunch tomorrow.", ["cook", "cooked", "is going to cook", "are going to cook"], 2, "Nora is going to cook.")),
  L("8a", E.wr("grammar", "c2", A, "Do as shown between brackets. (Correct the underlined verb)", "I (are) going to buy a new toy tomorrow.", "I am going to buy a new toy tomorrow.")),
  L("8a", E.wr("grammar", "c2", A, "Do as shown between brackets. (Correct the underlined verb)", "We (is) going to watch a match tonight.", "We are going to watch a match tonight.")),
  // 4506
  L("8c", E.wr("lf", "c3", O, "Read and match.", "Where are you going to go tomorrow?", "Qatar Mall.")),
  L("8a", E.wr("lf", "c3", O, "Read and match.", "What is your mum going to cook?", "meat and rice.")),
  L("8a", E.ch("grammar", "c2", O, "Read and choose the correct answer.", "He is going to ______ a short story.", ["read", "reads", "reading", "reader"], 0, "going to + base verb.")),
  L("8a", E.ch("grammar", "c2", O, "Read and choose the correct answer.", "Heba ______ going to cook her lunch?", ["am", "is", "are", "were"], 1, "Heba is going to.")),
  L("8a", E.ch("grammar", "c2", O, "Read and choose the correct answer.", "We ______ going to play in the park.", ["am", "is", "are", "were"], 2, "We are going to.")),
  L("8e", E.fill("vocab", "c1", O, "Fill in the gaps with suitable words from the box. (help, sun, funny, medicine, care, trip)", "Fatma is going to go on a ______ to Egypt this summer.", ["trip"])),
].map(q => P(q.pri || 3, q)) };
