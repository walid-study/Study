// Priority 3: Mesaieed English Department (Afedni 4636, remedial and enrichment exercises, Grade 6, mid of 2nd term; answered copy used for the key)
// Skipped (Module 8 words, outside the midterm scope): protect / habitats / pollute / present / decorate fill-in set
const S = "Mesaieed 2025-2026 (remedial exercises, Afedni 4636)";
const L = (l, q) => Object.assign({ l }, q);
const BOX = "Complete the sentences with suitable words from the box.";
const RC = "Read the passage and answer the questions.";
const CH = "Choose the correct answer.";
const DO = "Do as shown between brackets.";
module.exports = { pri: 3, make: E => [
  L("ex", E.parts("reading", "c2", S, RC + "<br>Pearl diving has a long history in the Gulf countries. Some say it is thousands of years old as a business, and the Arabs were always good at it. It was a very difficult job, and not many people could do it. The boats used to sail early in the morning, taking the divers out to sea where the pearls were. When the boats stopped, the divers got ready to dive. They used to dive more than 40 meters and sometimes it was dangerous for the men. A man on the boat was always there to help the divers come up and again but, even so, diving for pearls was a very difficult business. The divers used to stay underwater for more than 4 minutes every time they went down, and most of them used to dive more than 10 times in a day.", [
    { k: "choice", q: "1 What is the text MAINLY about?", o: ["A school day", "pearl diving", "daily routine", "summer holiday"], a: 1 },
    { k: "choice", q: "2 How many meters underwater did the divers go?", o: ["more than 10 meters", "more than 20 meters", "more than 30 meters", "more than 40 meters"], a: 3 },
    { k: "choice", q: "3 Who helped the divers?", o: ["A man", "baby", "children", "mother"], a: 0 },
    { k: "choice", q: "4 How long did the diver stay under the water?", o: ["3 minutes", "4 minutes", "5 minutes", "9 minutes"], a: 1 },
    { k: "choice", q: "5 How many times a day did they dive?", o: ["10", "11", "12", "13"], a: 0 }])),
  L("ex", E.parts("reading", "c2", S, RC + "<br>Teachers teach children to read, write, do math, science and much more. They use books, copies, videos, computers, and more tools. Teachers get together to plan class lessons and projects. They select material and activities to be used in classrooms. Teachers give tests to students to know how much they have learned. They grade tests and students' projects after school. Teachers work at schools, colleges, and universities.", [
    { k: "choice", q: "1. What is the text MAINLY about?", o: ["Lesson plans", "Teachers' duties", "Tests and grades", "Tools for teaching"], a: 1 },
    { k: "choice", q: "2. What does the underlined word 'select' in the paragraph mean?", o: ["practice", "choose", "write", "cross"], a: 1 },
    { k: "text", q: "3. Why do teachers give tests to their students?", model: "To know how much they have learned." },
    { k: "text", q: "4. Where do teachers work?", model: "At schools, colleges and universities." }])),
  // vocabulary
  L("ex", E.fill("vocab", "c3", S, BOX + "<br>(rubbish – factory – author – painter – space)", "Leonardo da Vinci was the ______ who painted the Mona Lisa.", ["painter"])),
  L("7c", E.fill("vocab", "c1", S, BOX + "<br>(rubbish – factory – author – painter – space)", "A/An ______ is someone who writes books.", ["author"])),
  L("ex", E.fill("vocab", "c3", S, BOX + "<br>(warm – grow – popular – fry – inventor)", "Winter is ______ in Qatar, but summer is hot.", ["warm"])),
  L("7a", E.fill("vocab", "c1", S, BOX + "<br>(warm – grow – popular – fry – inventor)", "John Logie Baird was the ______ who made the first TV.", ["inventor"])),
  L("ex", E.fill("vocab", "c3", S, BOX + "<br>(warm – grow – popular – fry – inventor)", "These plants ______ very quickly.", ["grow"])),
  L("ex", E.fill("vocab", "c3", S, BOX + "<br>(warm – grow – popular – fry – inventor)", "Crisps are a ______ snack all over the world!", ["popular"])),
  L("ex", E.fill("vocab", "c3", S, BOX + "<br>(information – dentist – journalist – greenhouse – amount)", "It is usually very cold in the ______.", ["greenhouse"])),
  L("ex", E.fill("vocab", "c3", S, BOX + "<br>(information – dentist – journalist – greenhouse – amount)", "A ______ is someone who fixes teeth.", ["dentist"])),
  L("ex", E.fill("vocab", "c3", S, BOX + "<br>(information – dentist – journalist – greenhouse – amount)", "A ______ works on TV.", ["journalist"])),
  L("6a", E.fill("vocab", "c1", S, "Fill in the gaps with the suitable words from the box.<br>(heavy – warm – falcon – bright – breathe)", "Jane doesn't like winter because it isn't ______ outside.", ["warm"])),
  L("6e", E.fill("vocab", "c1", S, "Fill in the gaps with the suitable words from the box.<br>(heavy – warm – falcon – bright – breathe)", "Fish can't ______ out of water.", ["breathe"])),
  L("6b", E.fill("vocab", "c1", S, "Fill in the gaps with the suitable words from the box.<br>(heavy – warm – falcon – bright – breathe)", "The ______ is the national bird of Qatar.", ["falcon"])),
  L("6c", E.fill("vocab", "c1", S, "Fill in the gaps with the suitable words from the box.<br>(heavy – warm – falcon – bright – breathe)", "Can you help me carry my backpack? It's too ______ for me.", ["heavy"])),
  L("6e", E.fill("vocab", "c1", S, "Fill in the gaps with the suitable words from the box.<br>(heavy – warm – falcon – bright – breathe)", "You should wear ______ clothes when you ride your bike at night.", ["bright"])),
  // grammar -ing
  L("6a", E.ch("grammar", "c2", S, CH, "Ahmed hates ______ TV.", ["watch", "watches", "watched", "watching"], 3)),
  L("6a", E.ch("grammar", "c2", S, CH, "I am good at ______.", ["cook", "cooks", "cooked", "cooking"], 3)),
  L("6a", E.ch("grammar", "c2", S, CH, "______ a lot of water is good for you.", ["Drink", "Drinks", "Drank", "Drinking"], 3)),
  L("6a", E.ch("grammar", "c2", S, CH, "Hamad goes ______ every day.", ["fish", "fishes", "fishing", "is fishing"], 2)),
  L("6a", E.ch("grammar", "c2", S, CH, "______ tennis is my favourite free-time activity.", ["play", "plays", "played", "playing"], 3)),
  L("6b", E.ch("grammar", "c2", S, CH, "The cheetah is ______ than the lion.", ["fast", "faster", "fastest", "as fast"], 1)),
  L("6b", E.ch("grammar", "c2", S, CH, "Waterskiing is ______ than trekking.", ["dangerous", "more dangerous", "most dangerous", "the most dangerous"], 1)),
  // who / which / where
  L("7a", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "An elephant is an animal ______ is very big.", ["who", "what", "where", "which"], 3)),
  L("7a", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "Yuri Gagarin was the first astronaut ______ travelled to space.", ["who", "what", "which", "where"], 0)),
  L("7b", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "A school is a place ______ teachers work.", ["who", "what", "which", "where"], 3)),
  L("7a", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "Lettuce is a vegetable ______ we use to make salad.", ["who", "that", "what", "where"], 1)),
  L("7a", E.ch("grammar", "c2", S, "Read and choose the correct answer.", "Mr. Ahmad is a teacher ______ teaches us science.", ["who", "what", "which", "where"], 0)),
  L("7a", E.fill("grammar", "c2", S, DO + " (correct the underlined word)", "Milk is something <u>where</u> we use to make ice cream.", ["which"])),
  L("7a", E.fill("grammar", "c2", S, DO + " (correct the underlined word)", "A cheetah is an animal <u>who</u> can run really fast.", ["which"])),
  L("7b", E.fill("grammar", "c2", S, DO + " (correct the underlined word)", "That is the restaurant <u>which</u> we ate last night.", ["where"])),
  L("7a", E.wr("grammar", "c2", S, DO + " (Use: which)", "The Volga is the river. It is the longest in Europe.", "The Volga is the river which is the longest in Europe.")),
  L("7a", E.fill("grammar", "c2", S, DO + " (correct the underlined word)", "An astronaut is someone <u>where</u> travels to space.", ["who"])),
  L("7a", E.wr("grammar", "c2", S, DO + " (Use: who)", "That's the boy. He won the first prize.", "That's the boy who won the first prize.")),
  L("6a", E.fill("grammar", "c2", S, DO + " (correct the underlined word)", "I can't buy this T-shirt. It's <u>enough</u> expensive.", ["too"])),
  L("6c", E.fill("grammar", "c2", S, DO + " (use as ... as)", "My smartphone is (modern) ______ my brother's.", ["as modern as"])),
  L("7a", E.fill("grammar", "c2", S, DO + " (correct the underlined word)", "Edison was the man <u>which</u> invented the light bulb.", ["who"])),
  L("7a", E.fill("grammar", "c2", S, DO + " (correct the underlined preposition)", "I always brush my teeth <u>at</u> the morning.", ["in"])),
  L("7a", E.fill("grammar", "c2", S, DO + " (correct the underlined preposition)", "The bank is open <u>of</u> Mondays from 8:00 to 1:00 o'clock.", ["on"])),
  L("6a", E.fill("grammar", "c2", S, DO + " (correct the verb)", "(Play) football is my favourite sport.", ["playing"])),
  L("6a", E.wr("grammar", "c2", S, DO + " (Use: enough)", "Hamad can't reach that shelf. He isn't tall.", "Hamad isn't tall enough to reach that shelf.")),
  L("6a", E.wr("grammar", "c2", S, DO + " (Use: too)", "I can't drink this juice. It's sour.", "This juice is too sour to drink.")),
  // language functions (match)
  L("6c", E.parts("lf", "c3", S, "Match.<br>1- Do you like summer? 2- Let's go sailing on Saturday! 3- Which is the fastest animal in the world? 4- Who is the youngest one in your family?", [
    { k: "choice", q: "1- Do you like summer?", o: ["It is windy enough.", "Not really. I hate being hot!", "My brother", "The cheetah."], a: 1 },
    { k: "choice", q: "2- Let's go sailing on Saturday!", o: ["It is windy enough.", "Not really. I hate being hot!", "My brother", "The cheetah."], a: 0 },
    { k: "choice", q: "3- Which is the fastest animal in the world?", o: ["It is windy enough.", "Not really. I hate being hot!", "My brother", "The cheetah."], a: 3 },
    { k: "choice", q: "4- Who is the youngest one in your family?", o: ["It is windy enough.", "Not really. I hate being hot!", "My brother", "The cheetah."], a: 2 }])),
  L("ex", E.parts("lf", "c1", S, "Match.<br>1- What time is the shop open on Fridays? 2- When do you have your holiday? 3- How much is the ticket? 4- It is a person who writes poems.", [
    { k: "choice", q: "1- What time is the shop open on Fridays?", o: ["70 QR", "From nine to six o'clock.", "a poet", "In July."], a: 1 },
    { k: "choice", q: "2- When do you have your holiday?", o: ["70 QR", "From nine to six o'clock.", "a poet", "In July."], a: 3 },
    { k: "choice", q: "3- How much is the ticket?", o: ["70 QR", "From nine to six o'clock.", "a poet", "In July."], a: 0 },
    { k: "choice", q: "4- It is a person who writes poems.", o: ["70 QR", "From nine to six o'clock.", "a poet", "In July."], a: 2 }])),
  L("7d", E.wr("writing", "c5", S, "Writing prompt: Write a film review about a film you like.<br>Helping questions: What's the title of the film? What type of film is it? Who are the main characters? What is the film about and why did you like it?", "", "Mr Bean's Holiday (2007) is an animated adventure and comedy film. The main characters are Mr Bean, Teddy, an old woman and Irma. The film is about a funny man who does not speak, but he does funny actions. The directors are Richard and Ryan. Although the film is long, it is interesting and funny, so you should watch it.")),
  L("6d", E.wr("writing", "c5", S, "Writing prompt: Write a paragraph of seven sentences about your country.<br>Helping questions: Where is your country? What is your country like? What is your country famous for?", "", "Qatar is a beautiful country and Doha is its capital. Qatar is an Islamic country. Arabic is the official language. It is very hot in summer and warm in winter. In Qatar you can see camels, sand and oryx. There are no rivers or mountains here. I love Qatar."))
] };
