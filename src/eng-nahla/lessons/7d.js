// Lesson 7d: Project - writing a film review (Student's Book p. 85)
const S = "Practice from the textbook (p. 85)";
module.exports = {
  title: "7d Project: writing a film review", unit: "Module 7: Did you know?", pages: "Student's Book p. 85",
  concepts: { c1: "Vocabulary: adjectives for opinions", c2: "Grammar in a film review", c3: "Language functions", c4: "Reading: Kung Fu Panda 3 review", c5: "Writing: a film review" },
  cards: [
    { c: "c4", title: "Reading: Kung Fu Panda 3",
      body: ["Table: Title: Kung Fu Panda 3 · Year: 2016 · Type: animated, adventure · Main characters: Po, Li, Shifu, Tigress, Kai, Monkey · Directors: Alessandro Carloni and Jennifer Yuh · Opinion: fantastic, funny, full of action, amazing ending.", "The writer <b>enjoyed</b> the film: 'Kung Fu Panda is a fantastic film… It's a wonderful way to spend an evening, so you should watch it with your family and friends. Don't miss it!'", "Although the writer thought the film was <b>short</b>, the ending is amazing."],
      between: "Did the writer enjoy the film? Yes. Questions to plan: What's the title? When did it come out? What type of film is it? Who directed it? Who are the main characters? What's it about? Why do you like it? Why should people watch it?",
      check: { q: "Did the writer enjoy the film?", o: ["Yes, very much.", "No, it was boring.", "No, it was terrible.", "We don't know."], a: 0, why: "Kung Fu Panda is a fantastic film." } },
    { c: "c5", title: "Writing tips for a film review",
      body: ["1) Use <b>relative pronouns</b> (who / which / that): The actor who plays in the film is…", "2) Use <b>adjectives</b> (fantastic, popular, interesting, terrible, boring) to describe events.", "3) Use <b>although / however</b> to contrast: The film was very good, although it was quite long. The film was very good. However, it was quite long.", "4) Use <b>so</b> to show reason: It's a wonderful way to spend an evening, so you should watch it with your family."],
      between: "Seven sentences: title + year + type; the directors; the main characters; what happens; your opinion; the contrast (although); the recommendation (so you should watch it).",
      check: { q: "Which word shows contrast?", o: ["although", "so", "and", "because"], a: 0, why: "although / however show contrast." } },
    { c: "c5", title: "Model film review",
      body: ["<b>Finding Nemo (2003) is an animated adventure film. The main characters are Nemo, a little clownfish, and his father Marlin. Marlin travels across the ocean to find his lost son. It is a very funny film and the music is great. Although the film is quite long, the ending is wonderful. It is a fantastic way to spend an evening, so you should watch it with your family. Don't miss it!</b>"],
      between: "Check: title and year, type, characters, story, opinion, contrast, recommendation."
    },
    { c: "c4", title: "Kung Fu Panda 3: the story",
      body: ["Kung Fu Panda 3 (2016) is an <b>animated adventure</b> film, the third in the Kung Fu Panda series.", "<b>Directors</b>: Alessandro Carloni and Jennifer Yuh. <b>Main characters</b>: Po, Li, Shifu, Tigress, Kai and Monkey.", "In this film, <b>Po meets his father, Li</b>, for the first time after many years. However, a bad kung fu master, <b>Kai</b>, also appears. He tries to harm everyone.", "Po becomes a true master of <b>chi</b>, which is the energy in living things. Then he meets Kai to fight him and <b>save everyone</b>."],
      between: "The review answers questions: What's the title? When did it come out? What type of film is it? Who directed it? Who are the main characters? What's the film about? Why do you like it?",
      check: { q: "What is chi?", o: ["the energy in living things", "a bad kung fu master", "Po's father", "a kind of film"], a: 0, why: "Chi is the energy in living things." } },
    { c: "c2", title: "Grammar and words in a film review",
      body: ["Opinion adjectives: <b>fantastic, funny, full of action, amazing, wonderful, boring, terrible, popular, interesting</b>.", "<b>Although</b> the writer thought the film was short, the ending is amazing. <b>Although</b> = contrast (but).", "<b>so</b> shows the result: It's a wonderful way to spend an evening, <b>so</b> you should watch it.", "Relative pronouns: The actor <b>who</b> plays in the film is …; the film <b>which</b> came out in 2016 …"],
      between: "Use the present tense to describe the story ('Po meets his father') and the past for the year the film came out.",
      check: { q: "The film was very good, ______ it was quite long.", o: ["although", "so", "because", "when"], a: 0, why: "although shows contrast." } }
  ],
  summary: {
    sections: [
      { h: "Film review plan", list: ["Title, year, type of film · directors · main characters · what the film is about · your opinion · although/however · so you should watch it."] },
      { h: "Useful words", list: ["fantastic · funny · amazing · interesting · popular · boring · terrible · full of action."] }
    ],
    between: ["although + clause, however + sentence (contrast); so = reason/result."]
  },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "The film was very good, ______ it was quite long.", ["although", "so", "who", "because"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "It's a wonderful film, ______ you should watch it with your family.", ["so", "although", "however", "who"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "The actor ______ plays in the film is very funny.", ["who", "which", "where", "when"], 0),
    E.ch("reading", "c4", S, "Read and choose.", "Who directed Kung Fu Panda 3?", ["Alessandro Carloni and Jennifer Yuh", "Po and Li", "Kai and Monkey", "Shifu and Tigress"], 0),
    E.ch("reading", "c4", S, "Read and choose.", "What type of film is Kung Fu Panda 3?", ["animated and adventure", "a documentary", "a horror film", "a news film"], 0),
    E.ch("reading", "c4", S, "Read and choose.", "Which is NOT a main character in Kung Fu Panda 3?", ["Marlin", "Po", "Li", "Kai"], 0)
  ]
};
