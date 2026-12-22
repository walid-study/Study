// Coverage audit: Afedni 5033 / 5034 (Remedial and Enrichment papers 2021-22, Grade 6, Modules 6 and 7) - items missing from the first build
const S = "Remedial and Enrichment papers (Afedni 5033 and 5034)";
const L = (l, q) => Object.assign({ l }, q);
const CH = "Choose the correct answer.", DO = "Do as shown between brackets.";
module.exports = { pri: 5, make: E => [
  L("6b", E.ch("grammar", "c2", S, CH, "The elephant is ______ than the sheep.", ["big", "bigger", "biggest"], 1, "Comparative: bigger than.")),
  L("6b", E.ch("grammar", "c2", S, CH, "Plane is ______ of all means of transport.", ["faster", "slower", "fastest"], 2, "Superlative with 'of all': fastest.")),
  L("6b", E.ch("grammar", "c2", S, CH, "Sally is ______ than Mona in tennis. She needs some lessons.", ["bad", "worse", "worst"], 1, "Comparative of bad: worse.")),
  L("6a", E.ch("grammar", "c2", S, CH, "Sara is not tall ______ to reach the shelf.", ["too", "much", "enough", "than"], 2, "not + adjective + enough.")),
  L("6b", E.fill("grammar", "c2", S, DO + " (correct)", "Cheetah is the <u>faster</u> animal.", ["fastest"])),
  L("6c", E.fill("grammar", "c2", S, DO + " (correct)", "Cheetah is as <u>faster</u> as tiger.", ["fast"])),
  L("6b", E.fill("grammar", "c2", S, DO + " (correct)", "Salim is <u>thin</u> than Omar.", ["thinner"])),
  L("7a", E.ch("grammar", "c2", S, CH, "An instructor is someone ______ teaches me to swim.", ["which", "who", "where", "whose"], 1, "who for people.")),
  L("7b", E.ch("grammar", "c2", S, CH, "A library is a place ______ you can borrow books.", ["who", "which", "where", "whose"], 2, "where for places.")),
  L("7a", E.ch("grammar", "c2", S, CH, "An umbrella is something ______ you use when it's raining.", ["which", "who", "whose", "where"], 0, "which for things.")),
  L("7a", E.ch("grammar", "c2", S, CH, "Leonardo Da Vinci is the painter ______ painted Monalisa.", ["who", "where", "which", "what"], 0, "who for people.")),
  L("7b", E.ch("grammar", "c2", S, CH, "A hospital is a place ______ doctors work.", ["which", "who", "whose", "where"], 3, "where for places.")),
  L("7a", E.fill("grammar", "c2", S, DO + " (correct)", "The dentist is the person <u>where</u> fixes my teeth.", ["who"])),
  L("7b", E.parts("reading", "c4", S, "Read the passage and answer the questions.<br><b>Museums</b><br><b>The Louvre Museum</b><br>The Louvre Museum in Paris is one of the world's most famous ones. It has over one million works of art. It became a national museum in 1793. Before that it was a <u>palace</u> for the king of France. In this museum you can see collections of paintings, pottery and jewellery from around the world. The most famous painting is the Mona Lisa. There are four cafes and a restaurant where visitors can relax. It's opened every day (except Tuesdays).<br><b>American Art Museum</b><br>The American Art Museum has a huge collection of paintings and works of art by American artists. In the same building is the National Portrait Gallery. Here you can see paintings of famous Americans. You can also find art instructors who help you to see portraits of all the American presidents and learn about them.", [
    { k: "choice", q: "1 What is the text mainly about?", o: ["museums", "famous artists", "collections of art", "trips for students"], a: 0 },
    { k: "choice", q: "2 What does the underlined word \"palace\" mean?", o: ["castle", "station", "underground", "organization"], a: 0 },
    { k: "choice", q: "3 How many cafes are there in the Louvre Museum?", o: ["1", "2", "3", "4"], a: 3 },
    { k: "text", q: "4 What do the visitors learn in the American Art Museum?", model: "They learn about American presidents." }])),
  L("7d", E.wr("writing", "c5", S, "Write a paragraph of six sentences about a film review.<br>What is the title of the film? What are the characters in the film? Why should we watch this film?", "", "My favourite film is Kung Fu Panda. It is an animated film. The main character is Po, a funny and brave panda. He wants to become a kung fu master. The film is exciting and has a good message about believing in yourself. You should watch this film because it is funny and interesting.")),
  L("ex", E.parts("reading", "c2", S, "Read and answer.<br>Hello! My name is Ali and I'm 14 years old. I live in a big house in Doha with my mum, my dad, my brother and my two sisters. I've got black curly hair and big brown eyes. I like playing computer games and watching television in my free time. I go to school in the morning.<br>My favourite subjects are English and art. In the afternoon, I usually do my homework. I also like sports, so I play football after I finish my homework. I always play with my friends in the club.<br>My <u>parents</u> are teachers. They always help me to study my lessons and do my homework. On Friday afternoons, we usually go shopping and visit our grandparents who live in Al-Khor. I love my family very much because they make me feel happy and safe.", [
    { k: "choice", q: "1- What is the text mainly about?", o: ["Ali's family", "Ali's school", "Ali's trip", "Ali's education"], a: 0 }])),
] };
