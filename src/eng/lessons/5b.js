// Lesson 5b: Messages that made history (Student's Book pp. 62-63)
const S = "Practice from the textbook (pp. 62-63)";
module.exports = {
  title: "5b Messages that made history", unit: "Module 5: Get the message across", pages: "Student's Book pp. 62-63 + Grammar Reference p. 118",
  concepts: { c1: "Vocabulary: nouns ending in -ion, -ation, -ment", c2: "Vocabulary: communication words", c3: "Reading: Messages that made history", c4: "Grammar: the article 'the'" },
  cards: [
    { c: "c3", title: "Reading: Messages that made history",
      body: ["<b>A – Keep it short:</b> before email, people sent <b>telegrams</b>. Every word cost money, so messages were short. Victor Hugo sent his publisher just <b>'?'</b> (How is my new book selling?). The answer was <b>'!'</b> (It's selling very well).", "<b>B – Hello from Earth:</b> in 2009 Australian scientists asked for short messages (max. 160 letters) and sent them to the planet <b>Gliese 581d</b>, a 'super earth' 20.3 light years away.", "<b>C – Internet firsts:</b> the first email (by <b>Ray Tomlinson</b>, sent to himself) was probably just a collection of letters. The first Skype sentence meant 'Hello, can you hear me?'. The first tweet: 'just setting up my twttr'."],
      between: "Why was Victor Hugo's message short? Because he didn't want to spend a lot of money (every word cost money). Why did the scientists send messages to Gliese 581d? Because it is similar to Earth, so there may be life there.",
      check: { q: "Why did Victor Hugo send such a short message?", o: ["He didn't like writing.", "He didn't want to spend a lot of money.", "He was angry.", "He had no time."], a: 1, why: "Every word of a telegram cost money." } },
    { c: "c1", title: "Forming nouns: -ion, -ation, -ment",
      body: ["We form some nouns by adding a suffix to a verb. Notice the spelling changes:", "discuss → discuss<b>ion</b> · prepare → prepar<b>ation</b> · argue → argu<b>ment</b>"],
      table: { head: ["Verb", "Noun"], rows: [["invent", "invention"], ["invite", "invitation"], ["organise", "organisation"], ["advertise", "advertisement"], ["create", "creation"], ["celebrate", "celebration"], ["improve", "improvement"], ["imagine", "imagination"], ["collect", "collection"], ["inform", "information"], ["achieve", "achievement"], ["communicate", "communication"], ["locate", "location"]] },
      between: "Exam tip: after <b>a / an / the / his / some / a large</b> we need a <b>noun</b> (an invitation, a large collection); after <b>to / can / let's / wants to</b> we need a <b>verb</b> (to improve, let's discuss). Stress: in nouns ending in -ion/-ation the stress is on the syllable <b>before</b> the suffix: inforMAtion, invenTION.",
      check: { q: "Mohammed sent me an ______ to his exhibition.", o: ["invite", "invitation", "invited", "inviting"], a: 1, why: "After 'an' we need a noun: invitation." } },
    { c: "c4", title: "The article 'the' – when we USE it",
      body: ["For somebody or something <b>specific or already mentioned</b>: Saleh sent me an email. <b>The email</b> was about our trip.", "For things that are <b>unique</b>: <b>the moon</b>, <b>the</b> Pyramids, <b>the</b> world.", "With <b>superlatives</b>: <b>the shortest</b> message, <b>the largest</b> ocean.", "Before names of <b>seas, rivers, oceans, deserts</b>: the Indian Ocean, the Thames.", "Before <b>groups of islands, mountain ranges</b>, countries in the plural: the Alps, the Andes, the Netherlands.", "Before <b>nationalities</b> (the Chinese), <b>families</b> (the Simpsons), <b>cardinal points</b> (the south of London)."],
      between: "Also: in <b>the</b> morning / <b>the</b> evening; play <b>the</b> piano.",
      check: { q: "______ Pacific Ocean is the largest ocean in the world.", o: ["The", "- (no article)"], a: 0, why: "Oceans take 'the'." } },
    { c: "c4", title: "The article 'the' – when we DON'T use it",
      body: ["Names of <b>people, streets, islands, mountains, cities, countries, continents</b>: Majed, Qatar, Africa, Everest.", "<b>Days and months</b>: on Monday, in May, in August.", "<b>Plural or uncountable nouns in general</b>: Scientists believe… / I love reading books. / food and water.", "<b>Abstract nouns</b>: love, hope. <b>Languages, sports, colours, games</b>: I like Chinese. I play tennis.", "<b>Squares, parks, lakes</b>: Lake Titicaca.", "<b>school, hospital, work, home, bed, university</b> when used for their purpose: went to hospital, after work.", "<b>Meals</b>: breakfast, lunch, dinner."],
      between: "Compare: I want to learn <b>Chinese</b> (no 'the') but <b>the Chinese</b> language (followed by 'language'). People say… (people in general → no 'the').",
      check: { q: "Kids! Go and wash your hands because ______ dinner is ready.", o: ["the", "- (no article)"], a: 1, why: "No article before meals." } },
    { c: "c2", title: "Communication words",
      body: ["<b>telegram</b>, <b>text message</b>, <b>email</b>, <b>tweet</b>, <b>abroad</b> (in another country), <b>publisher</b>, <b>reply</b>, <b>achievement</b>, <b>disappointing</b> (not as good as you hoped), <b>native language</b>, <b>communicate</b>, <b>interview</b>."],
      between: "Round-up: Jassim's nervous about his <b>interview</b> tomorrow (to get a job). We work hard to <b>achieve</b> our goal.",
      check: { q: "The first Skype call was disappointing because…", o: ["it was not interesting", "it was in Estonia", "it was too long", "nobody answered"], a: 0, why: "It just said 'Hello, can you hear me?' – not interesting." } }
  ],
  summary: {
    sections: [
      { h: "Reading: Messages that made history", list: ["Victor Hugo: '?' – '!' (telegrams cost money per word).", "Australian scientists (2009): messages to planet Gliese 581d.", "First email: Ray Tomlinson, sent to himself, probably just letters. First Skype sentence and first tweet were disappointing."] },
      { h: "Nouns from verbs", table: { head: ["Verb", "Noun"], rows: [["invent / invite / organise", "invention / invitation / organisation"], ["advertise / create / celebrate", "advertisement / creation / celebration"], ["improve / imagine / discuss", "improvement / imagination / discussion"], ["prepare / argue / achieve", "preparation / argument / achievement"], ["collect / inform", "collection / information"]] } },
      { h: "The article 'the'", list: ["Use: specific/already mentioned, unique things, superlatives, oceans/seas/rivers/deserts, mountain ranges/groups of islands, nationalities, families, cardinal points.", "Don't use: people, streets, cities, countries, continents, single mountains, lakes, days/months, plural/uncountable nouns in general, languages, sports, meals, school/hospital/work used for their purpose."] }
    ],
    between: ["Noun after a/an/the/his/some; verb after to/can/let's.", "the + superlative (the shortest).", "Lake Titicaca (no the) but the Andes (mountain range)."]
  },
  drills: E => [
    E.ch("vocab", "c1", S, "Choose the correct answer.", "The ______ of the telephone changed the way people communicate.", ["invent", "invention", "invented", "inventing"], 1),
    E.ch("vocab", "c1", S, "Choose the correct answer.", "We are going to ______ a party for Mum's birthday.", ["organise", "organisation", "organising", "organised"], 0),
    E.ch("vocab", "c1", S, "Choose the correct answer.", "There was a big ______ in the street for Qatar National Day.", ["celebrate", "celebration", "celebrated", "celebrating"], 1),
    E.ch("vocab", "c1", S, "Choose the correct answer.", "I saw an ______ for a new phone on TV.", ["advertise", "advertisement", "advertised", "advertising"], 1),
    E.ch("grammar", "c4", S, "Choose the correct answer.", "______ moon goes round the Earth.", ["The", "A", "An", "- (no article)"], 0, "Unique things take 'the'."),
    E.ch("grammar", "c4", S, "Choose the correct answer.", "We usually go to the beach on ______ Friday.", ["the", "- (no article)"], 1, "No article before days."),
    E.ch("grammar", "c4", S, "Choose the correct answer.", "______ Doha is the capital of Qatar.", ["The", "- (no article)"], 1, "No article before cities."),
    E.ch("grammar", "c4", S, "Choose the correct answer.", "Mount Everest is ______ highest mountain in the world.", ["the", "a", "- (no article)", "an"], 0, "Superlative → the."),
    E.ch("grammar", "c4", S, "Choose the correct answer.", "______ Nile is the longest river in Africa.", ["The", "- (no article)"], 0, "Rivers take 'the'."),
    E.ch("grammar", "c4", S, "Choose the correct answer.", "I play ______ football every evening.", ["the", "- (no article)"], 1, "No article before sports."),
    E.ch("reading", "c3", S, "Read 'Messages that made history' and choose the correct answer.", "How far away is Gliese 581d?", ["20.3 light years", "160 light years", "5 light years", "2009 light years"], 0),
    E.ch("reading", "c3", S, "Read 'Messages that made history' and choose the correct answer.", "Who wrote the first email?", ["Victor Hugo", "Ray Tomlinson", "an Estonian developer", "Twitter's founder"], 1)
  ]
};
