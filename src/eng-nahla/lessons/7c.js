// Lesson 7c: Let's talk - jobs and what they do (Student's Book p. 84)
const S = "Practice from the textbook (p. 84)";
module.exports = {
  title: "7c Let's talk: jobs and creative people", unit: "Module 7: Did you know?", pages: "Student's Book p. 84",
  concepts: { c1: "Vocabulary: designer, architect, author, sculptor, poet, statue", c2: "Grammar", c3: "Language functions: questions and answers", c4: "Reading", c5: "Writing" },
  cards: [
    { c: "c1", title: "Creative jobs",
      body: ["<b>designer</b> designs nice clothes (design = plan how something looks). <b>architect</b> designs modern buildings and houses. <b>author</b> writes books. <b>poet</b> writes poems. <b>sculptor</b> creates <b>statues</b> and works with different materials.", "Book matching: designer → design nice clothes / use different materials; sculptor → create statues; architect → design modern buildings / be good at maths; author → be creative / know a lot of words; poet → write poems."],
      between: "Words in the exam: 'An architect is a person who designs buildings' · 'A sculptor is someone who makes statues' · 'Shakespeare is a famous author'.",
      check: { q: "A person who designs buildings is an ______.", o: ["architect", "author", "poet", "sculptor"], a: 0, why: "architect = designs buildings." } },
    { c: "c3", title: "Questions and answers",
      body: ["<b>Who can write books?</b> → an author. <b>Who fixes your teeth?</b> → a dentist. <b>Who designs nice clothes?</b> → a designer.", "<b>What does an architect do?</b> → He designs houses. <b>What does a sculptor do?</b> → He makes statues.", "<b>Where can I see paintings?</b> → At the museum / an art gallery. <b>What can we do in a gift shop?</b> → We can buy souvenirs.", "<b>Do you like waterskiing?</b> → Not really, I can't swim. <b>Do you enjoy hiking?</b> → Not really. It's boring. <b>Let's go scuba diving!</b> → We can't. It's dangerous."],
      between: "Match the question word: Who → a person; Where → a place; What does … do? → an action.",
      check: { q: "A: What does a sculptor do? B: ______", o: ["He makes statues.", "He writes poems.", "He designs clothes.", "He writes books."], a: 0, why: "A sculptor makes statues." } },
    { c: "c1", title: "Jobs and skills: full matching",
      body: ["<b>designer</b> → design nice clothes / use different materials.", "<b>sculptor</b> → create statues / work with different materials.", "<b>architect</b> → design modern buildings / be good at maths.", "<b>author</b> → be creative / know a lot of words.", "<b>poet</b> → write poems / work on his own.", "More words: <b>design</b> (to plan how something looks), <b>statue</b> (a figure made of stone or metal)."],
      table: { head: ["Job", "What he does / needs"], rows: [["designer", "designs nice clothes; uses different materials"], ["sculptor", "creates statues; works with different materials"], ["architect", "designs modern buildings; good at maths"], ["author", "creative; knows a lot of words"], ["poet", "writes poems; works on his own"]] },
      between: "A sculptor makes <b>statues</b>; an architect designs <b>buildings</b>; an author writes <b>books</b>; a poet writes <b>poems</b>.",
      check: { q: "Who designs modern buildings?", o: ["an architect", "a sculptor", "a poet", "an author"], a: 0, why: "An architect designs modern buildings and needs to be good at maths." } }
  ],
  summary: {
    sections: [
      { h: "Jobs", table: { head: ["Job", "What he/she does"], rows: [["designer", "designs clothes"], ["architect", "designs buildings"], ["author", "writes books"], ["poet", "writes poems"], ["sculptor", "makes statues"]] } }
    ],
    between: ["Who invented the telephone? Graham Bell · Who fixes teeth? a dentist."]
  },
  drills: E => [
    E.ch("lf", "c3", S, "Choose the correct response.", "A: Who writes poems? B: ______", ["a poet", "an architect", "a sculptor", "a designer"], 0),
    E.ch("lf", "c3", S, "Choose the correct response.", "A: Who invented the telephone? B: ______", ["Graham Bell", "a designer", "It's very exciting.", "We can buy souvenirs."], 0),
    E.ch("lf", "c3", S, "Choose the correct response.", "A: Why should people watch this film? B: ______", ["It's very exciting.", "Graham Bell", "a designer", "at the museum"], 0),
    E.ch("lf", "c3", S, "Choose the correct response.", "A: Who fixes your teeth? B: ______", ["a dentist", "an author", "a poet", "a sculptor"], 0),
    E.fill("vocab", "c1", S, "Complete the sentence.", "A ______ is a person who writes poems.", ["poet"]),
    E.fill("vocab", "c1", S, "Complete the sentence.", "A ______ is someone who creates statues.", ["sculptor"]),
    E.fill("vocab", "c1", S, "Complete the sentence.", "Shakespeare is a famous ______. He wrote many books.", ["author"])
  ]
};
