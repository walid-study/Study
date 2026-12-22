// Lesson 6d: Project, my town then and now (Student's Book p. 73, Workbook p. 75)
const S = "Practice from the textbook (p. 73)";
module.exports = {
  title: "6d Project: my town then and now", unit: "Module 6: Places", pages: "Student's Book p. 73 + Workbook p. 75",
  concepts: { c2: "Grammar: there was / there were", c4: "Reading: little book", c5: "Writing: town in the past and now" },
  cards: [
    { c: "c5", title: "Writing: my town in the past",
      body: ["<b>Past:</b> There <b>was</b> one shopping centre. There <b>were</b> two supermarkets. There <b>wasn't</b> a sports centre. There <b>weren't</b> any bridges.", "<b>Now:</b> There <b>are</b> three shopping centres. There <b>is</b> a sports centre. There <b>are</b> two bridges.", "Write 5 sentences. Check spelling and punctuation: capital letter at the start, full stop at the end."],
      between: "Use 'then' sentences (was / were) and 'now' sentences (is / are) in the same paragraph.",
      check: { q: "Fifty years ago there ______ a sports centre in my town.", o: ["wasn't", "weren't", "isn't", "aren't"], a: 0, why: "one thing, past, negative = wasn't." } },
    { c: "c4", title: "Bob's little book (Workbook p. 75)",
      body: ["Then (2002): one amusement park, one supermarket, no sports centre, no tall buildings. Now: six schools, two amusement parks, five supermarkets, two sports centres, many tall buildings."],
      between: "A little book has 'THEN' on the left and 'NOW' on the right.",
      check: { q: "Bob's town had ______ in 2002.", o: ["no tall buildings", "many tall buildings", "two sports centres", "five supermarkets"], a: 0, why: "There weren't any tall buildings." } }
  ],
  summary: { sections: [{ h: "Writing frame", list: ["Past: There was / wasn't · There were / weren't.", "Now: There is / isn't · There are / aren't.", "Five sentences, capital letters and full stops."] }], between: ["Write about the past in the past tense only."] },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "There ______ one shopping centre in my town fifty years ago.", ["was", "were", "is", "are"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "There ______ three shopping centres now.", ["are", "were", "was", "wasn't"], 0),
    E.wr("writing", "c5", S, "Write about your town in the past using There was / wasn't and There were / weren't.", "", "Fifty years ago, there was one shopping centre in my town. There were two small supermarkets. There wasn't a sports centre. There weren't any bridges. There were no tall buildings.")
  ]
};
