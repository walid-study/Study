// Almanahj 10131 (Umm Al-Qura end-of-semester enrichment worksheets 2025-26, Reading/Writing/Grammar, solved): vocabulary, if / may / will items, two reading texts. Present perfect items (Have you ever..., yet) belong to later modules and are left out.
const S = "Enrichment worksheets, Reading / Writing, Grade 6 (Almanahj 10131)";
const L = (l, q) => Object.assign({ l }, q);
const FILL = "Fill in the gap with a suitable word.";
const CH = "Read and choose the correct answer.";
module.exports = { pri: 4, make: E => [
  L("7a", E.fill("vocab", "c1", S, FILL + "<br>(dangerous – telescope – mug – factory – decorate)", "Don't play with a knife. It is ______.", ["dangerous"])),
  L("7a", E.fill("vocab", "c1", S, FILL + "<br>(dangerous – telescope – mug – factory – decorate)", "My brother has a ______. He likes watching stars and planets every day.", ["telescope"])),
  L("7a", E.fill("vocab", "c1", S, FILL + "<br>(dangerous – telescope – mug – factory – decorate)", "I bought a beautiful ______ for drinking tea.", ["mug"])),
  L("7a", E.fill("vocab", "c1", S, FILL + "<br>(dangerous – telescope – mug – factory – decorate)", "My dad works in a ______ that makes cars.", ["factory"])),
  L("7b", E.fill("vocab", "c1", S, FILL + "<br>(peel – fiber – decorate – tyre – pattern)", "Let's ______ the room with flowers. Mum likes flowers!", ["decorate"])),
  L("7b", E.fill("vocab", "c1", S, FILL + "<br>(peel – fiber – decorate – tyre – pattern)", "You have to ______ the orange before you eat it.", ["peel"])),
  L("7b", E.fill("vocab", "c1", S, FILL + "<br>(peel – fiber – decorate – tyre – pattern)", "We had to stop at the side of the road because the car got a flat ______.", ["tyre"])),
  L("7b", E.fill("vocab", "c1", S, FILL + "<br>(peel – fiber – decorate – tyre – pattern)", "I really like the ______ on your jumper.", ["pattern"])),
  L("7b", E.fill("vocab", "c1", S, FILL + "<br>(peel – fiber – decorate – tyre – pattern)", "Silk is a ______ that people use to make shirts, scarves and other clothing.", ["fiber", "fibre"])),
  L("7a", E.ch("vocab", "c1", S, "Choose the correct word.", "My friend has lost much weight, now he is tall and ______.", ["fat", "slim", "short", "chubby"], 1, "slim = thin in a nice way.")),
  L("7b", E.ch("vocab", "c1", S, "Choose the correct word.", "I used my old ______ trousers to make a cloth shopping bag.", ["pattern", "linen", "decorate", "fibre"], 1, "linen is a kind of cloth.")),
  L("8c", E.ch("vocab", "c2", S, "Choose the correct word.", "When you ______ water, it boils.", ["heat", "form", "create", "protect"], 0, "Heating water makes it boil.")),
  L("8b", E.ch("vocab", "c2", S, "Choose the correct word.", "If we plant more trees, there will be more ______.", ["waste", "oxygen", "rubbish", "pollution"], 1, "Trees give oxygen.")),
  L("8a", E.ch("grammar", "c2", S, CH, "We may ______ to the aquarium later.", ["walk", "walks", "walked", "walking"], 0, "may + base verb.")),
  L("8b", E.ch("grammar", "c2", S, CH, "If we ______ London, we will see Big Ben.", ["visit", "visits", "visited", "visiting"], 0, "If + present simple, will + verb.")),
  L("8b", E.ch("grammar", "c2", S, CH, "You will ______ healthier if you exercise more.", ["is", "be", "are", "were"], 1, "will + base verb.")),
  L("8b", E.ch("grammar", "c2", S, CH, "If we ______ hard, we will pass the exams.", ["study", "studies", "studied", "studying"], 0, "If + present simple.")),
  L("8a", E.fill("grammar", "c2", S, "Correct the form of the verb.", "I'll (helping) ______ you water the flowers.", ["help"])),
  L("8b", E.fill("grammar", "c2", S, "Correct the verb in brackets.", "If it is sunny, I (go) ______ to the beach.", ["will go", "'ll go"])),
  L("8a", E.fill("grammar", "c2", S, "Correct the form of the verb.", "I'll (calling) ______ you if I arrive early.", ["call"])),
  L("8a", E.fill("grammar", "c2", S, "Correct the underlined word.", "We may <u>watching</u> TV in the evening.", ["watch"])),
  L("8a", E.fill("grammar", "c2", S, "Correct the underlined word.", "We may <u>sleeps</u> early in the evening.", ["sleep"])),
  L("ex", E.parts("reading", "c2", S, "Read the text and answer the questions.<br><b>Watches</b><br>(1) Watches are small devices that people wear on their wrists to keep track of time. They come in many styles, from simple designs to fancy, high-tech smartwatches. Some watches are made with leather straps, while others have metal or plastic ones. Watches not only tell the time but can also be used for various other functions like setting alarms, counting steps, and tracking heart rates, especially in smartwatches.<br>(2) Watches have been found in different shapes, and their designs have developed over time. The first watches were made in the 16th century and were worn as chains or small clocks. Today, watches have become a way to <u>express</u> personal style. Some people collect rare or old watches as a hobby. Watches remain a popular accessory all over the world.", [
    { k: "choice", q: "1- What is the MAIN idea of the text?", o: ["describing hobbies", "describing smartwatches", "information about straps", "information about watches"], a: 3 },
    { k: "choice", q: "2- What does the underlined word \"express\" mean?", o: ["talk", "grow", "show", "write"], a: 2 },
    { k: "text", q: "3- What type of watches can track heart rates?", model: "smartwatches" },
    { k: "text", q: "4- When were the first watches made?", model: "in the 16th century" },
    { k: "text", q: "5- Why do some people collect old or rare watches?", model: "as a hobby" }])),
  L("ex", E.parts("reading", "c2", S, "Read the text and answer the questions.<br><b>Spiders</b><br>Spiders are very strange creatures. They have got eight legs and 48 knees! There are two main kinds of spiders. They are running spiders and jumping spiders. Most spiders can't see very well, but all running and good eyesight. In fact, scientists think that jumping spiders can see better than we can! There are lots of different types of running spiders, and they are all very fast.<br>Like all spiders, running spiders make silk. However, they don't use it to <u>create</u> webs or catch prey. Running spiders don't need webs. They are very good hunters. Jumping spiders are very good at jumping. Like running spiders, jumping spiders sleep in little 'tents' which they also make from silk. They like sunny weather, so they hunt during the day.<br>Jumping spiders don't create webs, because they jump on their prey to catch it. They plan their jumps very carefully; during the jump, the spider spins a piece of silk starting from the place it jumps from. This is like a 'rope', and it keeps the spider safe from falling and helps it climb back up to its home again.", [
    { k: "choice", q: "1- What is the text MAINLY about?", o: ["spiders", "small webs", "sunny weather", "strange creatures"], a: 0 },
    { k: "choice", q: "2- What does the underlined word (create) mean?", o: ["eat", "buy", "send", "make"], a: 3 },
    { k: "text", q: "3- How many knees have spiders got?", model: "48 knees" },
    { k: "text", q: "4- Why don't jumping spiders create webs to hunt?", model: "Because they jump on their prey to catch it." }]))
] };
