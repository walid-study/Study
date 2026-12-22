// Lesson 6d: Project - Writing about a country (Student's Book p. 73)
const S = "Practice from the textbook (p. 73)";
module.exports = {
  title: "6d Project: writing about a country", unit: "Module 6: What's it like?", pages: "Student's Book p. 73",
  concepts: { c1: "Vocabulary for describing a country", c2: "Grammar in writing", c3: "Language functions", c4: "Reading: My country profile (Australia)", c5: "Writing: a paragraph about your country" },
  cards: [
    { c: "c4", title: "Reading: My country profile (Australia)",
      body: ["Paragraph 1: general information (one of the largest countries; a continent; warm in the north, cooler in the south; capital Canberra; people speak English).", "Paragraph 2: geographical features (Great Barrier Reef = biggest coral reef; highest mountain = Mount Kosciuszko, 2,228 m; Uluru = largest standing rock; Great Victoria Desert = biggest desert).", "Paragraph 3: wildlife (kangaroos, koalas, wombats, dingoes, lizards, insects; many poisonous animals)."],
      between: "The tallest mountain in Australia: Mount Kosciuszko. The writer uses superlatives (the biggest, the highest, the largest) to describe the country.",
      check: { q: "Which is the tallest mountain in Australia?", o: ["Mount Kosciuszko", "Uluru", "Canberra", "The Great Victoria"], a: 0, why: "The highest mountain is Mount Kosciuszko." } },
    { c: "c5", title: "How to write about your country",
      body: ["Write 7 sentences in 3 paragraphs: <b>1) general information</b> (where it is, size, weather, capital, language), <b>2) geographical features</b> (highest mountain / largest lake / longest river, desert, sea), <b>3) wildlife</b> (animals and plants).", "Helping questions: Where are you from? How big is your country? What animals and plants can you see there?", "Use: <b>is / are / has got / there is / there are</b>, adjectives (hot, small, beautiful), comparatives and superlatives (bigger than, the biggest)."],
      between: "Writing tips: expand your ideas (don't only list names), make notes first, write a draft, revise, edit punctuation. Use <b>commas</b> to separate items in a list and <b>and</b> before the last item.",
      check: { q: "Which paragraph tells about animals and plants?", o: ["the third paragraph", "the first paragraph", "the second paragraph", "the title"], a: 0, why: "Paragraph 3 = wildlife." } },
    { c: "c5", title: "Model paragraph: Qatar",
      body: ["<b>I am from Qatar. Qatar is a small country in the Middle East. The capital city is Doha, and the people speak Arabic. The weather is hot in summer and warm in winter. There are no rivers or mountains, but there are beautiful deserts and beaches. You can see camels, oryx and falcons in Qatar. I love my country because it is safe and beautiful.</b>"],
      between: "Check: 7 sentences, capital letter at the start, full stop at the end, a variety of adjectives."
    },
    { c: "c5", title: "The writing process and punctuation tip",
      body: ["Before you write: <b>make notes</b> of the information you want to include. Then write your <b>first draft</b>.", "Then <b>revise</b> your writing (structures and vocabulary). After that <b>edit</b> it (punctuation) and <b>exchange it with a partner</b> to get suggestions. Finally, write your <b>final draft</b>.", "Use a variety of grammatical structures and adjectives, and make sure you use the tenses correctly.", "<b>Tip!</b> Use <b>commas (,)</b> to separate items in a list, and use the conjunction <b>and</b> before the final item: There are kangaroos, koalas, wombats and dingoes."],
      table: { head: ["Step", "What to do"], rows: [["1", "Make notes"], ["2", "First draft"], ["3", "Revise (structures and vocabulary)"], ["4", "Edit (punctuation) and exchange with a partner"], ["5", "Final draft"]] },
      between: "Don't just list names: expand on the information by answering questions (What's the highest mountain? How high is it? Where is it?).",
      check: { q: "Which punctuation separates items in a list?", o: ["commas", "question marks", "exclamation marks", "quotation marks"], a: 0, why: "Use commas to separate items in a list, and 'and' before the final item." } },
    { c: "c4", title: "Australia: key facts",
      body: ["Australia is one of the <b>largest countries</b> on earth and also a <b>continent</b>. The capital is <b>Canberra</b> and people speak <b>English</b>.", "Weather: usually <b>warm in the north</b> but <b>cooler in the south</b>.", "Features: mountains, beaches, forests and deserts. The <b>Great Barrier Reef</b> is the biggest coral reef in the world. The highest mountain is <b>Mount Kosciuszko</b> (2,228 m). <b>Ayers Rock (Uluru)</b> is the largest standing rock in the world. More than half of the country is desert; the <b>Great Victoria Desert</b> is the biggest desert in Australia.", "Wildlife: kangaroos, koalas, wombats, dingoes and many kinds of lizards and insects. Many of the most poisonous animals in the world live in Australia."],
      between: "The tallest mountain in Australia is Mount Kosciuszko. Superlatives (the biggest, the highest, the largest) are used a lot in a country description.",
      check: { q: "Which is the tallest mountain in Australia?", o: ["Mount Kosciuszko", "Uluru", "Canberra", "The Great Barrier Reef"], a: 0, why: "The highest mountain is Mount Kosciuszko (2,228 m)." } }
  ],
  summary: {
    sections: [
      { h: "Country profile plan", list: ["Paragraph 1: general information (location, size, weather, capital, language).", "Paragraph 2: geographical features (mountains, deserts, seas, rivers).", "Paragraph 3: wildlife (animals and plants)."] },
      { h: "Useful words", list: ["the largest · the highest · the longest · the biggest · beautiful · warm · hot · cooler."] }
    ],
    between: ["Write 7 sentences, use commas in lists and 'and' before the last item."]
  },
  drills: E => [
    E.ch("reading", "c4", S, "Read and choose.", "Which paragraph of the country profile tells about the animals?", ["Paragraph 3", "Paragraph 1", "Paragraph 2", "The title"], 0),
    E.ch("reading", "c4", S, "Read and choose.", "What is the capital of Australia?", ["Canberra", "Sydney", "Uluru", "Melbourne"], 0),
    E.ch("reading", "c4", S, "Read and choose.", "What is the biggest coral reef in the world?", ["The Great Barrier Reef", "Ayers Rock", "Mount Kosciuszko", "The Great Victoria Desert"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Mount Kosciuszko is ______ mountain in Australia.", ["the highest", "higher", "high", "more high"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Qatar is ______ than Saudi Arabia.", ["smaller", "small", "smallest", "more small"], 0),
    E.fill("reading", "c4", S, "Complete.", "When we write a list, we put ______ before the last item.", ["and"])
  ]
};
