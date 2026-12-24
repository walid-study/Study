// Module 8 (Go green!): Student's Book (priority 2), summary + test 1073 (Mr Ahmed Rajab, priority 5), remedial papers 5035 (priority 5).
// Added 24 Dec 2026 after the 2026-27 plan put Module 8 before the midterm. Scope provisional until the new specs are released.
const S = "Student's Book", R = "Module 8 summary and test (Rajab, 1073)", P = "Remedial & Enrichment papers, Module 8 (5035)";
const L = (l, q) => Object.assign({ l }, q);
const TF = ["True", "False"];
module.exports = { pri: 2, make: E => [
  // ---- Student's Book
  L("8a", E.parts("reading", "c4", S + " p. 93", "Read again and complete.", [
    { k: "term", q: "1. Amal is looking at the ______ of the wildlife rescue centre.", acc: ["website", "web site"] },
    { k: "term", q: "2. Amal might go to the centre with her ______.", acc: ["parents", "mother and father"] },
    { k: "term", q: "3. The girls can learn about ______ and how they can help them.", acc: ["endangered species"] },
    { k: "term", q: "4. The girls can ______ money, buy something or adopt an animal.", acc: ["donate"] },
    { k: "term", q: "5. Amal wants to take the ______ home.", acc: ["panda"] }])),
  L("8a", E.ch("reading", "c4", S + " p. 92", "Read and answer.", "What does Amal take home?", ["a mug", "a panda", "a ranger", "a net"], 0, "The panda must stay at the centre, so she takes a mug.")),
  L("8a", E.parts("reading", "c4", S + " p. 93", "Listen and circle the correct answers (transcript facts).", [
    { k: "choice", q: "1. The children found a fish / turtle on the beach.", o: ["fish", "turtle"], a: 1 },
    { k: "choice", q: "2. The children thought it was dangerous / hurt.", o: ["dangerous", "hurt"], a: 1 },
    { k: "choice", q: "3. The children called / visited Oakridge Wildlife Rescue Centre.", o: ["called", "visited"], a: 0 },
    { k: "choice", q: "4. The ranger from the wildlife centre cut / didn't cut the net.", o: ["cut", "didn't cut"], a: 0 }]), ),
  L("8a", E.ch("vocab", "c1", S + " p. 91", "Read and complete the song with the words in the box.", "When we ______, we'll find ways to be green.", ["grow up", "pollute", "protect", "habitats"], 0)),
  L("8a", E.ch("vocab", "c1", S + " p. 91", "Read and complete the song with the words in the box.", "We won't pollute the ______. We'll keep the air clean.", ["atmosphere", "rainforests", "habitats", "pollution"], 0)),
  L("8a", E.ch("vocab", "c1", S + " p. 91", "Read and complete the song with the words in the box.", "We won't destroy the ______ that they need to survive.", ["habitats", "pollution", "atmosphere", "rainforests"], 0)),
  L("8a", E.ch("vocab", "c1", S + " p. 91", "Read and complete the song with the words in the box.", "We will save the ______ by not cutting down trees.", ["rainforests", "habitats", "pollution", "atmosphere"], 0)),
  L("8b", E.ch("reading", "c4", S + " p. 94", "Read and tick the best title for the article.", "Best title:", ["Save the environment!", "Help kids!", "Stop factories!", "Help the animals!"], 0)),
  L("8b", E.parts("reading", "c4", S + " p. 95", "Read again and write the names of the children. Who says...", [
    { k: "choice", q: "1. smoke in the air is bad for people's health?", o: ["Derek Broody", "Jay Styler", "Carl Peters"], a: 0 },
    { k: "choice", q: "2. we can work with others to protect the environment?", o: ["Derek Broody", "Jay Styler", "Carl Peters"], a: 1 },
    { k: "choice", q: "3. factories should use filters?", o: ["Derek Broody", "Jay Styler", "Carl Peters"], a: 0 },
    { k: "choice", q: "4. something about planting trees?", o: ["Derek Broody", "Jay Styler", "Carl Peters"], a: 1 },
    { k: "choice", q: "5. we will have a better future if we save something?", o: ["Derek Broody", "Jay Styler", "Carl Peters"], a: 2 }])),
  L("8b", E.wr("reading", "c4", S + " p. 95", "Listen and complete (Earth Hour): Earth Hour started in Sydney, Australia in ______. It takes place from ______ to ______.", "Earth Hour", "2007; from 8:30 to 9:30 pm (people turn off the lights they don't need).", ) ),
  L("8c", E.parts("lf", "c3", S + " p. 96", "Listen and circle A or B.", [
    { k: "choice", q: "1. If you heat water at the top of Mount Everest, it starts to boil at ...", o: ["100 °C", "71 °C"], a: 1 },
    { k: "choice", q: "2. Water that freezes at -2 °C ...", o: ["is not salty", "is very salty"], a: 1 },
    { k: "choice", q: "3. We waste about ___ litres of water when we brush our teeth with the tap on.", o: ["eight", "eighteen"], a: 0 },
    { k: "choice", q: "4. Lana says we can use ___ to water plants.", o: ["rainwater", "salt water"], a: 0 }])),
  L("8d", E.ch("reading", "c4", S + " p. 97", "Below is a leaflet a student made about World Environment Day. Read and answer.", "Why should we protect endangered species?", ["So they won't become extinct.", "So there will be more traffic.", "So we will waste water.", "So we will pollute the sea."], 0)),
  L("8e", E.parts("reading", "c4", S + " p. 99", "Read again and complete.", [
    { k: "term", q: "1. Upcycling is a way to make ______ from old things.", acc: ["new things", "new"] },
    { k: "term", q: "3. If you decorate old bottles, you can give them to people as ______.", acc: ["presents", "gifts"] },
    { k: "term", q: "4. You can use cans to grow ______ on your balcony.", acc: ["small plants", "plants"] },
    { k: "term", q: "5. Plastic is a(n) ______ material.", acc: ["strong"] }])),
  // ---- Rajab test (1073)
  L("8a", E.ch("vocab", "c1", R, "Circle the correct answer.", "When I grow up, I will try to ______ the environment.", ["protect", "pollute"], 0)),
  L("8a", E.ch("vocab", "c1", R, "Circle the correct answer.", "Many people decide to ______ money to help wildlife rescue centres.", ["donate", "adopt"], 0, "donate money; adopt an animal.")),
  L("8b", E.ch("vocab", "c1", R, "Circle the correct answer.", "When you leave the room, remember to ______ the lights.", ["turn off", "throw away"], 0)),
  L("8c", E.ch("vocab", "c1", R, "Circle the correct answer.", "When you brush your teeth, do not leave the tap on and ______ water.", ["waste", "boil"], 0)),
  L("8e", E.ch("vocab", "c1", R, "Circle the correct answer.", "You can use old cans to make ______.", ["bird feeders", "furniture"], 0)),
  L("8a", E.parts("grammar", "c2", R, "Complete. Use the Present Simple, the Future will or may/might.", [
    { k: "term", q: "1. If she (go) on holiday this summer, she (go) to Italy. (second verb)", acc: ["will go"] },
    { k: "term", q: "2. I (hang out) with my friends later, but I'm not sure.", acc: ["might hang out", "may hang out"] },
    { k: "term", q: "3. When I grow up, I (not / pollute) the environment.", acc: ["won't pollute", "will not pollute"] },
    { k: "term", q: "4. You (be) late for school if you (not / get up) early. (first verb)", acc: ["will be"] },
    { k: "term", q: "5. We (visit) our grandparents, but we don't know yet.", acc: ["might visit", "may visit"] },
    { k: "term", q: "6. He (not / pass) the exam if he (not / study) harder. (first verb)", acc: ["won't pass", "will not pass"] },
    { k: "term", q: "7. If you (heat) ice, it (melt). (second verb)", acc: ["melts"] },
    { k: "term", q: "8. We (go) to the food festival tomorrow, but we don't know yet.", acc: ["might go", "may go"] }])),
  L("8a", E.parts("reading", "c4", R, "Read and answer the questions (Kate Harris: When I grow up I want to help animals).", [
    { k: "text", q: "1. What is a vet?", model: "A doctor for animals." },
    { k: "text", q: "2. What will Kate teach other children to do?", model: "She will teach children how to protect endangered species and their habitats." },
    { k: "text", q: "3. Why will Kate adopt animals without a home?", model: "So they will be safe and healthy." },
    { k: "text", q: "4. What will Kate do if she becomes a scientist?", model: "She will invent special filters for factories, so factories won't pollute the atmosphere." },
    { k: "text", q: "5. What will Kate's organisation teach people?", model: "Simple ways to protect the environment (pick up rubbish, plant trees)." }])),
  L("8b", E.parts("grammar", "c2", R, "Complete the sentences with your own ideas.", [
    { k: "text", q: "1. If we leave the tap on, ...", model: "we will waste a lot of water." },
    { k: "text", q: "2. If we don't pollute rivers, ...", model: "the fish won't die. / we will have clean water." },
    { k: "text", q: "3. If we recycle, ...", model: "we will protect the environment / have less rubbish." },
    { k: "text", q: "4. If we donate money to wildlife rescue centres, ...", model: "they will help more animals." },
    { k: "text", q: "5. If we don't use cars, ...", model: "we won't pollute the atmosphere." }])),
  // ---- Remedial & Enrichment papers 5035
  L("8a", E.ch("vocab", "c1", P, "Complete the sentences with words in the box (traffic, feathers, scales, turn, strong, empty).", "You should ______ off the lights before you go to bed.", ["turn", "empty", "strong", "scales"], 0)),
  L("8b", E.ch("vocab", "c1", P, "Complete the sentences with words in the box.", "If people use bikes, there will be less ______.", ["traffic", "feathers", "scales", "strong"], 0)),
  L("8e", E.ch("vocab", "c1", P, "Complete the sentences with words in the box.", "This box is ______. There is nothing in it.", ["empty", "strong", "feathers", "traffic"], 0)),
  L("8e", E.ch("vocab", "c1", P, "Complete the sentences with words in the box.", "Plastic is a very ______ material.", ["strong", "empty", "scales", "turn"], 0)),
  L("8a", E.ch("vocab", "c1", P, "Complete the sentences with words in the box.", "Parrots have colourful ______.", ["feathers", "scales", "traffic", "turn"], 0)),
  L("8a", E.parts("lf", "c3", P, "Match A and B.", [
    { k: "choice", q: "1. What will you do to help the environment?", o: ["I'll plant some trees.", "Using things again", "I have a headache.", "That would be nice.", "I'll go to the beach."], a: 0 },
    { k: "choice", q: "2. What will you do if it is sunny?", o: ["I'll plant some trees.", "Using things again", "I have a headache.", "That would be nice.", "I'll go to the beach."], a: 4 },
    { k: "choice", q: "3. What is upcycling?", o: ["I'll plant some trees.", "Using things again", "I have a headache.", "That would be nice.", "I'll go to the beach."], a: 1 },
    { k: "choice", q: "4. What is the matter?", o: ["I'll plant some trees.", "Using things again", "I have a headache.", "That would be nice.", "I'll go to the beach."], a: 2 },
    { k: "choice", q: "5. Would you like to go to the park?", o: ["I'll plant some trees.", "Using things again", "I have a headache.", "That would be nice.", "I'll go to the beach."], a: 3 }])),
  L("8b", E.ch("grammar", "c2", P, "Read and choose the correct answer.", "If it rains, I ______ at home.", ["will stay", "stay", "stayed", "am staying"], 0)),
  L("8a", E.ch("grammar", "c2", P, "Read and choose the correct answer.", "We ______ go to the park tomorrow, but we don't know yet.", ["might", "must", "will", "won't"], 0)),
  L("8a", E.ch("grammar", "c2", P, "Read and choose the correct answer.", "When I grow up, I ______ the environment.", ["will save", "save", "saved", "have saved"], 0)),
  L("8b", E.ch("grammar", "c2", P, "Read and choose the correct answer.", "If Sara ______ me to the party, I will come.", ["invites", "invite", "invited", "inviting"], 0)),
  L("8b", E.fill("grammar", "c2", P, "Do as shown between brackets (correct).", "If it is sunny, I (go) ______ to the beach.", ["will go", "'ll go"])),
  L("8b", E.fill("grammar", "c2", P, "Do as shown between brackets (correct).", "If Hady (train) ______ hard, he will win the race.", ["trains"])),
  L("8a", E.wr("grammar", "c2", P, "Do as shown between brackets (use: may).", "Perhaps we will visit you later.", "We may visit you later.")),
  L("8a", E.fill("grammar", "c2", P, "Do as shown between brackets (correct).", "When I grow up, I (not drive) ______ a car.", ["won't drive", "will not drive"])),
  L("8d", E.wr("writing", "c5", P, "Write 7 sentences about how to save the environment. Helping words: recycle, plant trees, waste water, endangered species, ride bikes.", "Seven sentences", "If we recycle, we will have less rubbish. If we plant trees, there will be more oxygen. If we don't waste water, there will be more water for everyone. If we protect endangered species, they won't become extinct. If we ride bikes, we won't pollute the air. If we turn off the lights, we will save energy. If we pick up rubbish, the environment will be clean."))
].filter(q => q.l) };
