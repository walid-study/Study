// Lesson 6e: Story, The Time Capsule (Student's Book pp. 74-75, Workbook p. 76)
const S = "Practice from the textbook (pp. 74-75)";
module.exports = {
  title: "6e Story: The Time Capsule", unit: "Module 6: Places", pages: "Student's Book pp. 74-75 + Workbook p. 76",
  concepts: { c1: "Vocabulary: story words", c4: "Reading: The Time Capsule" },
  cards: [
    { c: "c4", title: "The Time Capsule",
      body: ["It was 16 November and it was raining. John, Max and Oliver were at school. Mr Taylor said: 'Twenty years ago the students in this classroom made a time capsule. It's time to open it!' The capsule was in the <b>library</b>.", "In it there were <b>letters, drawings, comic books and toys</b> and a <b>photo</b>. In the photo, students were in the <b>school playground</b> and there was a small <b>tree</b> behind them. 'That tree is big now!' said Max.", "Mr Taylor said: 'How about making a time capsule too?' Oliver: 'We can make a <b>video</b> for children to see in twenty years!'"],
      between: "John says time capsules are interesting: we can learn about life in the past.",
      check: { q: "Where did the children find the time capsule?", o: ["In the library", "In the playground", "In the classroom", "At the park"], a: 0, why: "In the library." } },
    { c: "c1", title: "Story words",
      body: ["<b>letter</b> · <b>drawing</b> · <b>video</b> · <b>school playground</b> · <b>excited</b> (very happy about something)."],
      between: "excited = very happy about something that will happen or is happening.",
      check: { q: "'The children were very excited' means they were ______.", o: ["very happy", "tired", "sad", "bored"], a: 0, why: "excited = very happy." } },
    { c: "c4", title: "Story in order: five scenes (pp. 74-75)",
      body: ["<b>1.</b> It was 16 November and it was raining. John, Max and Oliver were at school. Mr Taylor: 'Twenty years ago, on 16 November, the students in this classroom made a time capsule. It's time to open it!'", "<b>2.</b> John: 'Time capsules are interesting. We can learn about life in the past.' Mr Taylor: 'That's right. The time capsule is in the library. Let's go!' They were all very excited.", "<b>3.</b> In the library, the children found the time capsule and opened it. 'Wow!' There were <b>letters, drawings, comic books and toys</b> in it. There was a <b>photo</b> too.", "<b>4.</b> In the photo, some students were in the <b>school playground</b>. There was a <b>small tree</b> behind them. Max: 'That tree is big now!'", "<b>5.</b> Mr Taylor: 'How about making a time capsule too?' Oliver: 'We can make a video for children to see in twenty years!' The children were very happy."],
      between: "Story clues: the story is in the past (was, were, found, opened, said). 'Twenty years ago' tells us the capsule is twenty years old.",
      check: { q: "What was behind the students in the old photo?", o: ["A small tree", "A big tree", "A library", "A video"], a: 0, why: "There was a small tree behind them." } },
    { c: "c4", title: "True or False and 'Let's think' (p. 75)",
      body: ["1. It was snowing on 16 November. → <b>False</b> (it was raining).", "2. The children found the time capsule in the library. → <b>True</b>.", "3. There were many photos in the time capsule. → <b>False</b> (there was one photo).", "4. In the photo, there was a big tree in the school playground. → <b>False</b> (a small tree).", "5. The children want to make a time capsule too. → <b>True</b>.", "<b>Let's think:</b> Would you like to make a time capsule? What would you put in it? Why are time capsules interesting?"],
      between: "Many exam questions change one detail (big/small, snowing/raining, many/one), so read the story again carefully.",
      check: { q: "How many photos were in the time capsule?", o: ["One", "Two", "Many", "None"], a: 0, why: "There was a photo too." } },
    { c: "c1", title: "Story words and Workbook (p. 76)",
      body: ["Crossword clues: a picture you make with pencil, pen or coloured pencils = <b>drawing</b>; you use a camera to make this = <b>video</b>; you send this at the post office = <b>letter</b>; very happy about something = <b>excited</b>; at school, children can play at the school ______ = <b>playground</b>.", "Matching: Mr Taylor tells his class about the time capsule; John says they can learn about the past; Max says the tree is big now; Oliver says they can make a video; Mr Taylor's class finds letters, drawings, comic books and toys.", "Completion: On 16 November it <b>was</b> raining. They found a <b>time capsule</b> in the library. There were <b>letters</b>, drawings, comic books and toys in it. The students were in the <b>school playground</b>. There was a small <b>tree</b> behind them. They decided to put a <b>video</b> in their time capsule."],
      between: "Time capsule = a box with things from today, kept to be opened in the future. 'Photo' and 'drawing' are different: a photo is taken with a camera.",
      check: { q: "'You send this at the post office.' It is a ______.", o: ["letter", "video", "drawing", "tree"], a: 0, why: "letter." } }
  ],
  summary: { sections: [{ h: "Story facts", list: ["16 November, raining, school.", "Capsule in the library: letters, drawings, comic books, toys, a photo.", "Photo: playground and a small tree (big now).", "They decide to make a video capsule."] }], between: ["Time capsules help us learn about the past."] },
  drills: E => [
    E.ch("reading", "c4", S, "Choose the correct answer.", "How was the weather on 16 November?", ["It was raining.", "It was sunny.", "It was snowing.", "It was windy."], 0),
    E.ch("reading", "c4", S, "Choose the correct answer.", "What did Mr Taylor's class decide to put in their time capsule?", ["A video", "A letter to a friend", "A tree", "A toy shop"], 0),
    E.ch("reading", "c4", S, "Choose the correct answer.", "In the photo, behind the students there was a small ______.", ["tree", "bridge", "river", "wall"], 0),
    E.fill("vocab", "c1", S, "Complete the clue.", "You send this at the post office: a ______.", ["letter"]),
    E.fill("vocab", "c1", S, "Complete the clue.", "A picture you make with a pencil or coloured pencils is a ______.", ["drawing"]),
    E.ch("reading", "c4", S, "Read the story again. True or False?", "It was snowing on 16 November.", ["True", "False"], 1, "It was raining."),
    E.ch("reading", "c4", S, "Read the story again. True or False?", "The children found the time capsule in the library.", ["True", "False"], 0, "Yes, in the library."),
    E.ch("reading", "c4", S, "Read the story again. True or False?", "There were many photos in the time capsule.", ["True", "False"], 1, "There was one photo."),
    E.ch("reading", "c4", S, "Read the story again. True or False?", "In the photo, there was a big tree in the school playground.", ["True", "False"], 1, "There was a small tree behind the students."),
    E.ch("reading", "c4", S, "Read the story again. True or False?", "The children want to make a time capsule too.", ["True", "False"], 0, "Yes, with a video."),
    E.ch("reading", "c4", S, "Choose the correct answer.", "Who tells the class about the time capsule?", ["Mr Taylor", "John", "Max", "Oliver"], 0, "Mr Taylor tells his class."),
    E.ch("reading", "c4", S, "Choose the correct answer.", "Who says the tree is big now?", ["Max", "John", "Oliver", "Mr Taylor"], 0, "Max says it."),
    E.ch("reading", "c4", S, "Choose the correct answer.", "Who says they can make a video?", ["Oliver", "Max", "John", "Mr Taylor"], 0, "Oliver says it.")
  ]
};
