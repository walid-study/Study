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
      check: { q: "Bob's town had ______ in 2002.", o: ["no tall buildings", "many tall buildings", "two sports centres", "five supermarkets"], a: 0, why: "There weren't any tall buildings." } },
    { c: "c4", title: "The little book: 50 years ago and now (p. 73)",
      body: ["Page pairs (left = <b>50 years ago</b>, right = <b>now</b>): <b>There was one shopping centre → There are three shopping centres. There were two supermarkets → There are four supermarkets. There wasn't a sports centre → There is a sports centre. There wasn't a bridge → There are two bridges.</b>", "Sample paragraph: <b>There was one shopping centre in my town fifty years ago. There are three shopping centres now.</b>"],
      between: "Left pages = the past (was/were); right pages = today (is/are).",
      check: { q: "Fifty years ago, ______ two supermarkets in the town.", o: ["there were", "there was", "there are", "there is"], a: 0, why: "two supermarkets = plural, past." } },
    { c: "c5", title: "How to make a little book (p. 73)",
      body: ["Steps: use a few large pieces of coloured card, fold them in half, put them one inside the other and staple them together.", "Draw something on the cover and write the title: <b>My town</b>.", "Find pictures of your town 50 years ago (or ask older people and draw pictures) for the <b>left-hand pages</b>, and pictures of the town today for the <b>right-hand pages</b>. Write sentences about the pictures in pencil so you can correct mistakes.", "At the top of the left-hand pages write <b>'50 years ago'</b>; at the top of the right-hand pages write <b>'now'</b>, in large letters. When ready, write over the letters with markers or coloured pencils.", "Writing process: make <b>notes</b> → write the first <b>draft</b> → <b>revise</b> (structures and vocabulary) → <b>edit</b> (punctuation) and exchange it with a partner → write the <b>final draft</b>. Use a variety of grammatical structures and adjectives, and the correct tenses."],
      between: "Writing tip: always check spelling and punctuation with the help of a partner.",
      check: { q: "What do you write at the top of the right-hand pages?", o: ["now", "50 years ago", "My town", "The end"], a: 0, why: "Right-hand pages = now." } },
    { c: "c4", title: "Bob's little book: then (2002) and now (WB p. 75)",
      body: ["<b>2002 (then):</b> There were two schools. There was an amusement park. There was one supermarket. There wasn't a sports centre. There weren't any tall buildings.", "<b>Now:</b> There are six schools. There are two amusement parks. There are five supermarkets. There are two sports centres. There are many tall buildings.", "True/False practice: There are three schools in Bob's town (F: six). There was an amusement park in 2002 (T). There are two sports centres (T). There were many tall buildings in 2002 (F)."],
      between: "Use <b>there was / wasn't + singular</b> and <b>there were / weren't + plural</b> for 2002, and <b>there is / are</b> for now.",
      check: { q: "How many schools are there now in Bob's town?", o: ["Six", "Two", "Three", "Five"], a: 0, why: "There are six schools." } }
  ],
  summary: { sections: [{ h: "Writing frame", list: ["Past: There was / wasn't · There were / weren't.", "Now: There is / isn't · There are / aren't.", "Five sentences, capital letters and full stops."] }], between: ["Write about the past in the past tense only."] },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "There ______ one shopping centre in my town fifty years ago.", ["was", "were", "is", "are"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "There ______ three shopping centres now.", ["are", "were", "was", "wasn't"], 0),
    E.wr("writing", "c5", S, "Write about your town in the past using There was / wasn't and There were / weren't.", "", "Fifty years ago, there was one shopping centre in my town. There were two small supermarkets. There wasn't a sports centre. There weren't any bridges. There were no tall buildings.")
  ]
};
