// Priority 4: Al-Andalus School for Girls, mid of second semester 2025-2026 (Afedni 4676: Module 6 test with key, Module 7 test + answered copy)
const S = "Al-Andalus 2025-2026 (Module 6 and Module 7 tests)";
const L = (l, q) => Object.assign({ l }, q);
const FILL = "Fill in the gaps with the suitable words from the box.";
const CH = "Choose the correct answer.";
const DO = "Do as shown between brackets.";
module.exports = { pri: 4, make: E => [
  // Module 6 test
  L("6a", E.fill("vocab", "c1", S, FILL + "<br>(light – spotted – falcon – heavy – safety)", "I bought my sister a nice ______ skirt.", ["spotted"])),
  L("6e", E.fill("vocab", "c1", S, FILL + "<br>(light – spotted – falcon – heavy – safety)", "You should follow ______ rules to be safe.", ["safety"])),
  L("6b", E.fill("vocab", "c1", S, FILL + "<br>(light – spotted – falcon – heavy – safety)", "A ______ is a very fast bird.", ["falcon"])),
  L("6c", E.fill("vocab", "c1", S, FILL + "<br>(light – spotted – falcon – heavy – safety)", "I can't carry it. It's very ______.", ["heavy"])),
  L("7a", E.fill("vocab", "c1", S, FILL + "<br>(decide – scuba diving – team – falcon – expensive)", "Al Sadd is the best local football ______.", ["team"])),
  L("6b", E.fill("vocab", "c1", S, FILL + "<br>(decide – scuba diving – team – falcon – expensive)", "I can't ______ which shoes I should buy.", ["decide"])),
  L("6b", E.fill("vocab", "c1", S, FILL + "<br>(decide – scuba diving – team – falcon – expensive)", "The ______ is the fastest bird in the world.", ["falcon"])),
  L("6a", E.fill("vocab", "c1", S, FILL + "<br>(decide – scuba diving – team – falcon – expensive)", "Samia, let's go ______. I think it's going to be fun.", ["scuba diving"])),
  L("6a", E.fill("grammar", "c2", S, "Fill in the gaps with: too or enough.", "I didn't buy the blue dress because it was ______ expensive.", ["too"])),
  L("6a", E.fill("grammar", "c2", S, "Fill in the gaps with: too or enough.", "He wasn't strong ______ to carry the heavy box.", ["enough"])),
  L("6a", E.fill("grammar", "c2", S, "Fill in the gaps with: too or enough.", "We are ______ young to drive a car.", ["too"])),
  L("6a", E.fill("grammar", "c2", S, "Fill in the gaps with: too or enough.", "It isn't warm ______ to go swimming.", ["enough"])),
  L("6a", E.fill("grammar", "c2", S, "Complete. Use the correct form of the verbs in the box.<br>(eat – snowboard – wear – brush)", "My sister hates ______ spotted skirts.", ["wearing"])),
  L("6a", E.fill("grammar", "c2", S, "Complete. Use the correct form of the verbs in the box.<br>(eat – snowboard – wear – brush)", "______ fruit and vegetables is healthy.", ["Eating"])),
  L("6a", E.fill("grammar", "c2", S, "Complete. Use the correct form of the verbs in the box.<br>(eat – snowboard – wear – brush)", "Jake's favourite season is winter, because he is good at ______.", ["snowboarding"])),
  L("6a", E.ch("grammar", "c2", S, CH, "I can't stand ______ accidents.", ["watching", "watch", "watches", "watched"], 0)),
  L("6a", E.ch("grammar", "c2", S, CH, "My sister is bad at ______.", ["cook", "cooks", "cooked", "cooking"], 3)),
  L("6a", E.ch("grammar", "c2", S, CH, "Students love ______ on holidays.", ["go", "going", "goes", "went"], 1)),
  L("6b", E.ch("grammar", "c2", S, CH, "A dog is ______ than a mouse.", ["fast", "faster", "fastest", "most fast"], 1)),
  L("6b", E.ch("grammar", "c2", S, CH, "My father is taller ______ my mother.", ["as", "more", "than", "then"], 2)),
  L("6b", E.ch("grammar", "c2", S, CH, "The tiger is ______ than the cat.", ["big", "bigger", "biggest", "more big"], 1)),
  L("6b", E.fill("grammar", "c2", S, DO + " (correct the adjective)", "Fatma is <u>good</u> than her sister at English.", ["better"])),
  L("6a", E.fill("grammar", "c2", S, DO + " (correct the underlined verb)", "We are good at <u>read</u> English stories.", ["reading"])),
  L("6a", E.fill("grammar", "c2", S, DO + " (correct the word)", "This tea is <u>enough</u> hot to drink.", ["too"])),
  L("6a", E.fill("grammar", "c2", S, DO + " (correct the underlined verb)", "<u>Play</u> football is my favorite hobby.", ["Playing"])),
  L("6d", E.wr("writing", "c5", S, "Write a paragraph of seven sentences describing your city.<br>Where is your city? What is the weather like? What animals can you find?", "", "I live in Doha. Doha is the capital city of Qatar. It is on the coast of the Arabian Gulf. The weather is very hot in summer and warm in winter. In the desert near Doha you can find camels, oryx and falcons. There are many tall buildings and beautiful parks. I love my city.")),
  // Module 7 test
  L("7c", E.parts("lf", "c3", S, "Read and match.<br>1- Would you like to play football? 2- What is your favorite drink? 3- Which park do you prefer? 4- Would you go camping every summer?", [
    { k: "choice", q: "1- Would you like to play football?", o: ["tea", "city park", "I enjoy camping.", "Yes, I like football."], a: 3 },
    { k: "choice", q: "2- What is your favorite drink?", o: ["tea", "city park", "I enjoy camping.", "Yes, I like football."], a: 0 },
    { k: "choice", q: "3- Which park do you prefer?", o: ["tea", "city park", "I enjoy camping.", "Yes, I like football."], a: 1 },
    { k: "choice", q: "4- Would you go camping every summer?", o: ["tea", "city park", "I enjoy camping.", "Yes, I like football."], a: 2 }])),
  L("7a", E.fill("vocab", "c1", S, FILL + "<br>(team – winner – deep – scissors – invent)", "The ocean is very ______ for you to swim alone.", ["deep"])),
  L("7a", E.fill("vocab", "c1", S, FILL + "<br>(team – winner – deep – scissors – invent)", "We need ______ to cut some paper for our project.", ["scissors"])),
  L("7a", E.fill("vocab", "c1", S, FILL + "<br>(team – winner – deep – scissors – invent)", "Ali ran the fastest. He is the ______.", ["winner"])),
  L("7a", E.fill("vocab", "c1", S, FILL + "<br>(team – winner – deep – scissors – invent)", "I want to join the school basketball ______.", ["team"])),
  L("7b", E.fill("vocab", "c1", S, FILL + "<br>(castle – gift shop – jewellery – underground – souvenirs)", "We went to Souq Waqif by the ______ train.", ["underground"])),
  L("7b", E.fill("vocab", "c1", S, FILL + "<br>(castle – gift shop – jewellery – underground – souvenirs)", "Al Zubara is the oldest ______ in Qatar.", ["castle"])),
  L("7b", E.fill("vocab", "c1", S, FILL + "<br>(castle – gift shop – jewellery – underground – souvenirs)", "My mum has got a lot of ______ which is made of gold and diamond.", ["jewellery"])),
  L("7b", E.fill("vocab", "c1", S, FILL + "<br>(castle – gift shop – jewellery – underground – souvenirs)", "When I go on holiday, I always buy beautiful ______ for my family.", ["souvenirs"])),
  L("7b", E.fill("vocab", "c1", S, FILL + "<br>(castle – gift shop – jewellery – underground – souvenirs)", "Where is the nearest ______? I want to buy a present for my friend.", ["gift shop"])),
  L("7c", E.fill("vocab", "c1", S, FILL + "<br>(visitors – artwork – roof garden)", "My dad made a beautiful ______ over our new house.", ["roof garden"])),
  L("7c", E.fill("vocab", "c1", S, FILL + "<br>(visitors – artwork – roof garden)", "______ mustn't take photos in the museum.", ["Visitors"])),
  L("7c", E.fill("vocab", "c1", S, FILL + "<br>(visitors – artwork – roof garden)", "The art gallery has got many famous ______.", ["artwork"])),
  L("7a", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "Khaled is the player ______ scored two goals.", ["who", "which", "when", "where"], 0)),
  L("7b", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "Here's the coin ______ you found.", ["who", "which", "when", "where"], 1)),
  L("7a", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "A map is something ______ helps know the directions.", ["who", "which", "when", "where"], 1)),
  L("7b", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "Qatar National Museum is the place ______ you can see how people lived in Qatar.", ["who", "when", "which", "where"], 3)),
  L("7a", E.wr("grammar", "c2", S, DO + " (use 'who')", "Ms. Sara is my teacher. She teaches me in grade four.", "Ms. Sara is my teacher who teaches me in grade four.")),
  L("7b", E.fill("grammar", "c2", S, DO + " (correct)", "Qatar Mall is the place (<u>who</u>) you find all brands' shops there.", ["where"])),
  L("7d", E.wr("writing", "c5", S, "Write a paragraph of seven sentences about your favourite film.<br>What is the title of the film? When did it come out? Why do you like it?", "", "My favourite film is The Lion King. It came out in 2019. It is an animated adventure film. Simba is the hero, and he becomes a king. The film is full of action and the music is wonderful. Although it is quite long, the ending is amazing. I like it, so you should watch it."))
] };
