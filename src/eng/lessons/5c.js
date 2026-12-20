// Lesson 5c: Notices and notes (Student's Book pp. 64-65)
const S = "Practice from the textbook (pp. 64-65)";
module.exports = {
  title: "5c Notices and notes", unit: "Module 5: Get the message across", pages: "Student's Book pp. 64-65 + Grammar Reference p. 119",
  concepts: { c1: "Vocabulary: abbreviations", c2: "Reading: signs and notices", c3: "Grammar: must / have to / need (to)", c4: "Reading: a notice and an email", c5: "Writing: a note", c6: "Vocabulary from the notices and the email" },
  cards: [
    { c: "c1", title: "Abbreviations",
      body: ["We use abbreviations in notes, notices and messages to save time and space."],
      table: { head: ["Abbreviation", "Meaning"], rows: [["St.", "Street"], ["Rd", "Road"], ["min", "minute"], ["hr", "hour"], ["tel", "telephone"], ["e.g.", "for example"], ["Dr", "Doctor"], ["Feb", "February"], ["Mon", "Monday"], ["asap", "as soon as possible"], ["pls", "please"], ["thx", "thanks"], ["Mr / Ms", "a man / a woman"]] },
      between: "Months and days use the <b>first three letters</b>: JAN, FEB, MAR, APR, MAY, JUN, JUL, AUG, SEP, OCT, NOV, DEC · MON, TUE, WED, THURS, FRI, SAT, SUN. Chat abbreviations (5 opener): YOLO = you only live once, IDK = I don't know, BRB = be right back, RU = are you, LOL = laughing out loud.",
      check: { q: "What does 'asap' stand for?", o: ["as soon as possible", "always say a prayer", "at school after play", "ask someone a question"], a: 0, why: "asap = as soon as possible." } },
    { c: "c2", title: "Reading: notices at school",
      body: ["a. <b>Chemistry lab</b> classes cancelled today. Report to room 118.", "b. Pls return your <b>paintbrushes</b> to the pot before you leave the classroom. (art room)", "c. New school play! Tickets sold in school hall, Mon–Fri, 4–5 p.m.", "d. MUSEUM TRIP: meet at 6.30 at school entrance on Station Rd. Don't be late!", "e. No mobile phone use in the <b>library</b>! (Ms Kilby, librarian)", "f. Students who have taken textbooks home should inform Mr Danes.", "g. SCHOOL CANTEEN: starting 1 Nov fresh fruit juices will also be available!", "h. Do not leave computers on after the lesson ends. (computer room)"],
      between: "Exclamation marks show <b>excitement</b> (c, g) or add <b>force</b> to a statement (d, e). Notices give information about times, places, names, events and rules.",
      check: { q: "Which notice tells you that you can buy something new in the future?", o: ["a", "e", "g", "h"], a: 2, why: "g: starting 1 Nov fresh fruit juices will be available." } },
    { c: "c3", title: "must / have to / need to",
      body: ["<b>must / have to</b> + base form = <b>obligation</b> (present/future): I must / have to finish the project by Friday.", "<b>need to</b> = <b>necessity</b>: I need to speak to you now.", "<b>mustn't</b> = <b>prohibition</b> (it's not allowed): You mustn't use your phone during class.", "<b>don't have to / don't need to / needn't</b> = <b>lack of obligation/necessity</b> (it's not necessary): We don't have to take the bus. Dad will drive us."],
      table: { head: ["Meaning", "Form"], rows: [["obligation", "must / have to"], ["necessity", "need to"], ["prohibition", "mustn't"], ["no obligation", "don't have to / don't need to / needn't"], ["past obligation", "had to"], ["future obligation", "will have to"]] },
      between: "<b>mustn't ≠ don't have to</b>! mustn't = forbidden; don't have to = not necessary. Use <b>had to</b> for the past (must has no past form) and <b>will have to</b> for the future. <b>needn't</b> + base form (no 'to'): She needn't buy me a present. He <b>has to</b> / <b>doesn't have to</b> (he/she/it).",
      check: { q: "You ______ be late for school.", o: ["mustn't", "don't have to", "needn't", "had to"], a: 0, why: "Being late is not allowed → prohibition → mustn't." } },
    { c: "c4", title: "Reading: Photography lessons (notice + email)",
      body: ["Classes every <b>Tuesday and Thursday</b>, 4.30–5.30 p.m., in <b>room 23</b> and the <b>computer lab</b> (editing photos).", "You don't need to bring your own camera, but there is a <b>£2 charge</b> for every lesson. Talk to <b>Mr Fraser</b> to sign up.", "Callum emails Jasper to <b>suggest</b> they take the lessons together. They can meet at <b>quarter past four</b> (4.15). They can only go once a week because they can't miss football practice on Tuesdays."],
      between: "'You don't need to bring your own camera' = it's not necessary (lack of necessity).",
      check: { q: "How much does every lesson cost?", o: ["£2", "£4", "£23", "It's free"], a: 0, why: "There is a £2 charge for every lesson." } },
    { c: "c5", title: "Writing: a note",
      body: ["A note is short: we use <b>abbreviations</b> and leave out words (I, am, the…).", "Example: <i>Amal, Gone shopping with Noora. Back in 1 hr. Need anything? Call me. Maryam</i> = I'm going shopping with Noora. I'll be back in an hour. If you need anything, call me."],
      between: "A note has: the name of the person (Mum,), the message (what, where, when), and your name at the end.",
      check: { q: "In a note, 'Back in 1 hr' means…", o: ["I'll be back in an hour.", "Come back at 1 o'clock.", "I've been back for an hour.", "Go back one hour."], a: 0, why: "hr = hour." } }
  ],
  summary: {
    sections: [
      { h: "Abbreviations", list: ["St. = Street · Rd = Road · min = minute · hr = hour · tel = telephone · Dr = Doctor", "e.g. = for example · asap = as soon as possible · pls = please · thx = thanks", "Months/days: first three letters (FEB, MON…)."] },
      { h: "must / have to / need (to)", table: { head: ["Meaning", "Form"], rows: [["obligation", "must / have to"], ["necessity", "need to"], ["prohibition", "mustn't"], ["lack of obligation", "don't have to / don't need to / needn't"], ["past / future obligation", "had to / will have to"]] } },
      { h: "Reading", list: ["Notices: chemistry lab, art room, school hall, museum trip, library, canteen, computer room.", "Photography lessons: Tue & Thu 4.30–5.30, room 23 + computer lab, £2 a lesson, Mr Fraser."] }
    ],
    between: ["mustn't = not allowed; don't have to = not necessary.", "must → had to (past) → will have to (future).", "needn't + base form without 'to'."]
  },
  drills: E => [
    E.ch("grammar", "c3", S, "Choose the correct answer.", "Drivers ______ stop at a red light.", ["must", "mustn't", "don't have to", "needn't"], 0, "obligation"),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "You ______ speak during the lesson.", ["mustn't", "don't have to", "needn't", "have to"], 0, "prohibition"),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "Tomorrow is Friday. We ______ get up early.", ["don't have to", "mustn't", "must", "have to"], 0, "lack of obligation"),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "My dad ______ work till late yesterday.", ["had to", "must", "has to", "have to"], 0, "past obligation → had to"),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "My dad ______ work this Saturday.", ["will have to", "had to", "must to", "musts"], 0, "future obligation → will have to"),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "She ______ buy me a present.", ["needn't", "needn't to", "doesn't need", "don't need to"], 0, "needn't + base form"),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "______ he have to wear a uniform?", ["Does", "Do", "Is", "Has"], 0),
    E.ch("vocab", "c1", S, "Choose the correct answer.", "'Dr Clark is not free on Mon.' Mon means:", ["Monday", "month", "money", "morning"], 0),
    E.ch("vocab", "c1", S, "Choose the correct answer.", "'Meet at school entrance on Station Rd.' Rd means:", ["Road", "Red", "Ready", "Ride"], 0),
    E.ch("reading", "c2", S, "Read the notices and choose the correct answer.", "Where would you find the notice 'No mobile phone use in the library!'?", ["in the library", "in the canteen", "in the art room", "in the chemistry lab"], 0)
  ]
};
