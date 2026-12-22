// Priority 2: the textbook (Top Stars 6b Student's Book, Modules 6 and 7). Answers from the texts (the workbook key is partial).
const S = "Student's Book";
const L = (l, q) => Object.assign({ l }, q);
const TF = ["True", "False"];
module.exports = { pri: 2, make: E => [
  L("6a", E.parts("reading", "c4", S + " p. 68-69", "Read the dialogue 'At a bike shop' and answer. Why doesn't Khaled want to try his new bike?", [
    { k: "choice", q: "Why doesn't Khaled want to try his new bike?", o: ["He doesn't know how to ride a bike.", "He doesn't like the colour.", "It is too expensive.", "It is too big."], a: 0 }])),
  L("6a", E.parts("reading", "c4", S + " p. 69", "Read again and write the names. Who ...?", [
    { k: "choice", q: "1. doesn't like spots?", o: ["Khaled", "Mrs Layla", "Saleh", "the shop assistant"], a: 0 },
    { k: "choice", q: "2. sees the bike with the stripes first?", o: ["Khaled", "Mrs Layla", "Saleh", "the shop assistant"], a: 1 },
    { k: "choice", q: "3. says the bike is not very expensive?", o: ["Khaled", "Mrs Layla", "Saleh", "the shop assistant"], a: 3 },
    { k: "choice", q: "4. thinks Khaled's bike is amazing?", o: ["Khaled", "Mrs Layla", "Saleh", "the shop assistant"], a: 2 },
    { k: "choice", q: "5. thinks he's too old to learn new things?", o: ["Khaled", "Mrs Layla", "Saleh", "the shop assistant"], a: 0 }])),
  L("6a", E.ch("grammar", "c2", S + " p. 69 (Look!)", "Choose the correct answer.", "I can't buy this T-shirt. It's ______ expensive.", ["too", "enough", "very enough", "so"], 0)),
  L("6a", E.ch("grammar", "c2", S + " p. 69 (Look!)", "Choose the correct answer.", "This T-shirt isn't cheap ______ to buy.", ["enough", "too", "very", "so"], 0)),
  L("6b", E.ch("reading", "c3", S + " p. 70", "Read and answer.", "Which is the most poisonous ant in the world?", ["the bullet ant", "the bull ant", "the peregrine falcon", "the Petronas ant"], 0)),
  L("6b", E.parts("reading", "c3", S + " p. 71", "Read again and write T for True or F for False.", [
    { k: "choice", q: "1. The first Guinness Book of World Records came out in 1951.", o: TF, a: 1 },
    { k: "choice", q: "2. Records aren't the same every year.", o: TF, a: 0 },
    { k: "choice", q: "3. Bao Xishun was the tallest man in the world in 2009.", o: TF, a: 1 },
    { k: "choice", q: "4. Sultan Kösen is shorter than Bao Xishun.", o: TF, a: 1 },
    { k: "choice", q: "5. The bull ant is more dangerous than the bullet ant.", o: TF, a: 1 },
    { k: "choice", q: "6. The Petronas Towers are the same height.", o: TF, a: 0 }])),
  L("6b", E.ch("grammar", "c2", S + " p. 71 (Look!)", "Choose the correct answer.", "Snakes are ______ than lizards.", ["more dangerous", "dangerous", "the most dangerous", "dangerouser"], 0)),
  L("6b", E.ch("grammar", "c2", S + " p. 71 (Look!)", "Choose the correct answer.", "The giraffe is ______ animal in the world.", ["the tallest", "taller", "tall", "the most tall"], 0)),
  L("6c", E.ch("grammar", "c2", S + " p. 72 (Look!)", "Choose the correct answer.", "Mina's laptop isn't ______ heavy as Linda's.", ["as", "so as", "more", "than"], 0)),
  L("6d", E.parts("reading", "c4", S + " p. 73", "Read the country profile of Australia and answer.", [
    { k: "choice", q: "Which is the tallest mountain in Australia?", o: ["Mount Kosciuszko", "Uluru", "The Great Victoria Desert", "Canberra"], a: 0 },
    { k: "choice", q: "What is the capital of Australia?", o: ["Canberra", "Sydney", "Melbourne", "Perth"], a: 0 },
    { k: "choice", q: "What is the biggest coral reef in the world?", o: ["The Great Barrier Reef", "Uluru", "The Petronas Reef", "Mount Kosciuszko"], a: 0 },
    { k: "text", q: "What is paragraph 3 about?", model: "It is about the wildlife: the animals that live only in Australia, such as kangaroos, koalas, wombats and dingoes." }])),
  L("6e", E.parts("reading", "c4", S + " p. 75", "Read again and put the sentences in the correct order. Which is the FIRST event?", [
    { k: "choice", q: "Which happened first?", o: ["Tom was excited about trying a new sport.", "The boys got the equipment they needed.", "The boys explored the sea with their instructor.", "The boys told Mr Dyves the top two rules."], a: 0 },
    { k: "choice", q: "Which happened after the boys visited the scuba diving centre?", o: ["The boys had lessons with Mr Dyves.", "The boys told Mr Dyves the top two rules.", "The boys explored the sea.", "Tom was excited about a new sport."], a: 0 },
    { k: "choice", q: "Which happened last?", o: ["The boys explored the sea with their instructor.", "The boys got the equipment.", "The boys had lessons.", "The boys visited the centre."], a: 0 }])),
  L("6e", E.ch("reading", "c4", S + " p. 74-75", "Read and answer.", "What are the two most important rules in scuba diving?", ["Stay together and breathe normally.", "Swim fast and take photos.", "Touch the fish and dive deep.", "Dive alone and rest."], 0)),
  L("7a", E.parts("reading", "c4", S + " p. 81", "Read again and circle.", [
    { k: "choice", q: "1. Lake Baikal is the largest / deepest lake in the world.", o: ["largest", "deepest"], a: 1 },
    { k: "choice", q: "2. Lake Baikal is in the USA / Russia.", o: ["USA", "Russia"], a: 1 },
    { k: "choice", q: "3. Alexander Graham Bell / Alexander Fleming is the man who invented the telephone.", o: ["Alexander Graham Bell", "Alexander Fleming"], a: 0 },
    { k: "choice", q: "4. Alya thinks Leonardo da Vinci / the ancient Romans invented scissors.", o: ["Leonardo da Vinci", "the ancient Romans"], a: 1 },
    { k: "choice", q: "5. Team A / Team B wins the game.", o: ["Team A", "Team B"], a: 0 }])),
  L("7a", E.parts("lf", "c3", S + " p. 81", "Match and then say in pairs.", [
    { k: "choice", q: "1. the astronaut who first walked on the moon", o: ["Neil Armstrong", "William Shakespeare", "Leonardo da Vinci", "the Wright Brothers", "Stegosaurus"], a: 0 },
    { k: "choice", q: "2. the men who first flew a plane", o: ["Neil Armstrong", "William Shakespeare", "Leonardo da Vinci", "the Wright Brothers", "Stegosaurus"], a: 3 },
    { k: "choice", q: "3. a dinosaur which ate plants", o: ["Neil Armstrong", "William Shakespeare", "Leonardo da Vinci", "the Wright Brothers", "Stegosaurus"], a: 4 },
    { k: "choice", q: "4. the artist who painted the Mona Lisa", o: ["Neil Armstrong", "William Shakespeare", "Leonardo da Vinci", "the Wright Brothers", "Stegosaurus"], a: 2 },
    { k: "choice", q: "5. the writer who wrote Romeo and Juliet", o: ["Neil Armstrong", "William Shakespeare", "Leonardo da Vinci", "the Wright Brothers", "Stegosaurus"], a: 1 }])),
  L("7a", E.ch("reading", "c4", S + " p. 79", "Read and answer.", "How do tornadoes form?", ["Cold air from the north meets warm air from the south in the clouds during a thunderstorm.", "The ground becomes colder at night.", "Trees stop making chlorophyll.", "The sun comes out in the morning."], 0)),
  L("7a", E.ch("reading", "c4", S + " p. 79", "Read and answer.", "Why do leaves change colour in autumn and winter?", ["There isn't much sunlight, so the tree stops making chlorophyll.", "The wind blows hard.", "The ground is too warm.", "Tornadoes spin them."], 0)),
  L("7b", E.parts("reading", "c4", S + " p. 83", "Read again and write CM for Camden Market, NG for the National Gallery or TL for the Tower of London.", [
    { k: "choice", q: "1. It's a place where you can see paintings.", o: ["CM", "NG", "TL"], a: 1 },
    { k: "choice", q: "2. It's a place where you can learn more about the past.", o: ["CM", "NG", "TL"], a: 2 },
    { k: "choice", q: "3. The closest station to this place is Leicester Square.", o: ["CM", "NG", "TL"], a: 1 },
    { k: "choice", q: "4. It's a place where you can find cheap clothes and furniture.", o: ["CM", "NG", "TL"], a: 0 },
    { k: "choice", q: "5. It's near a place where you can relax and take beautiful photos.", o: ["CM", "NG", "TL"], a: 1 },
    { k: "choice", q: "6. You should take the Circle line to get to this place.", o: ["CM", "NG", "TL"], a: 2 }])),
  L("7b", E.ch("reading", "c4", S + " p. 82", "Read and answer.", "Where is the National Gallery?", ["in Trafalgar Square", "in Camden Town", "at Tower Hill", "in Paris"], 0)),
  L("7b", E.ch("grammar", "c2", S + " p. 83 (Look!)", "Choose the correct answer.", "A gallery is a place ______ you can see many paintings.", ["where", "who", "which", "that"], 0)),
  L("7c", E.parts("lf", "c3", S + " p. 84", "Read and match the information to the occupations.", [
    { k: "choice", q: "1. designer", o: ["be creative / know a lot of words", "design nice clothes / use different materials", "write poems / work on his own", "design modern buildings / be good at maths", "create statues / work with different materials"], a: 1 },
    { k: "choice", q: "2. sculptor", o: ["be creative / know a lot of words", "design nice clothes / use different materials", "write poems / work on his own", "design modern buildings / be good at maths", "create statues / work with different materials"], a: 4 },
    { k: "choice", q: "3. architect", o: ["be creative / know a lot of words", "design nice clothes / use different materials", "write poems / work on his own", "design modern buildings / be good at maths", "create statues / work with different materials"], a: 3 },
    { k: "choice", q: "4. author", o: ["be creative / know a lot of words", "design nice clothes / use different materials", "write poems / work on his own", "design modern buildings / be good at maths", "create statues / work with different materials"], a: 0 },
    { k: "choice", q: "5. poet", o: ["be creative / know a lot of words", "design nice clothes / use different materials", "write poems / work on his own", "design modern buildings / be good at maths", "create statues / work with different materials"], a: 2 }])),
  L("7d", E.ch("reading", "c4", S + " p. 85", "Read the film review and answer.", "Did the writer enjoy the film Kung Fu Panda 3?", ["Yes, he/she thought it was fantastic.", "No, it was boring.", "No, it was terrible.", "The review doesn't say."], 0)),
  L("7d", E.ch("reading", "c4", S + " p. 85", "Read the film review and answer.", "What did the writer think was short?", ["the film", "the ending", "the evening", "the review"], 0, "Although I thought the film was short, the ending is amazing.")),
  L("7d", E.ch("writing", "c5", S + " p. 85 (Writing tip)", "Choose the correct answer.", "Which word do we use to show reason in a film review?", ["so", "although", "however", "who"], 0)),
  L("7e", E.ch("vocab", "c2", S + " p. 88", "Choose the word with the long o sound (oa / ow).", "Which word has the same sound as 'coach'?", ["elbow", "cat", "wind", "cup"], 0))
] };
