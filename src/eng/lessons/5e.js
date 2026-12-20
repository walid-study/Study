// Lesson 5e: Suggestions and an email (Student's Book pp. 68-69)
const S = "Practice from the textbook (pp. 68-69)";
module.exports = {
  title: "5e Making suggestions (email)", unit: "Module 5: Get the message across", pages: "Student's Book pp. 68-69 + Workbook p. 74",
  concepts: { c1: "Language functions: asking for, making and responding to suggestions", c2: "Reading: advertisements (places in Qatar)", c3: "Writing: an email asking for and responding to suggestions", c4: "Reading practice" },
  cards: [
    { c: "c1", title: "Asking for suggestions",
      body: ["Where / When / What should we…?", "What do you think we should do?", "<b>What do you suggest?</b>", "Do you think we should…?", "What do you say? · What's your opinion on…? · Have you got any suggestions?"],
      between: "'What do you suggest?' expects an answer with a suggestion, e.g. 'We could watch a DVD.' (Round-up F).",
      check: { q: "A: What do you suggest? B: ______", o: ["We could watch a DVD.", "So do I.", "Yes, you can.", "I'm starving."], a: 0, why: "Answer with a suggestion: We could…" } },
    { c: "c1", title: "Making suggestions",
      body: ["<b>Let's</b> + base form: Let's go to Katara.", "<b>How about / What about</b> + verb-<b>ing</b>: How about visiting Aspire Zone?", "<b>We could</b> + base form: We could take a waterfront cruise.", "<b>I suggest we</b> + base form · <b>Why don't we</b> + base form: Why don't we look on the Internet?", "What do you think about + verb-ing…? · I think we should… · It would be great if we could…"],
      between: "Grammar trap: How about <b>travelling</b> (not travel) · Let's <b>go</b> (not going) · Why don't we <b>organise</b> (base form).",
      check: { q: "How about ______ to Dubai next weekend?", o: ["travelling", "travel", "travels", "travelled"], a: 0, why: "How about + verb-ing." } },
    { c: "c1", title: "Responding to suggestions",
      body: ["Agree: <b>Yes, let's do that! / That sounds great! / That's a great idea! / I would really like that. / Why not?</b>", "Disagree politely: <b>The only problem is that… / No, I don't think so. / I think I'd prefer to + base form… / I'm not sure that's a good idea. / Maybe another time.</b>"],
      between: "'That sounds great!' / 'Sounds like a great idea' are the usual correct responses to 'How about…?' in language-function questions.",
      check: { q: "A: How about going to Katara next weekend? B: ______", o: ["That sounds great.", "Neither do I.", "It is a bit tricky.", "May I help you?"], a: 0, why: "Respond to a suggestion." } },
    { c: "c2", title: "Reading/Listening texts: advertisements",
      body: ["<b>Baladna Farm</b>: guided tour, experience life on a farm, farm animals, taste high-quality products. Open weekdays 8 a.m.–8 p.m.; reduced ticket prices for children.", "<b>Waterfront Cruises</b>: a traditional Arabian dhow, a fantastic view of Doha, walking tour of the Doha Corniche. Groups must book in advance.", "<b>Aspire Zone</b>: walk or jog around the tracks, green spaces, the international stadium where sports tournaments take place, the shopping centre."],
      between: "Advertisements are found in newspapers, on the Internet or at tourist information offices. Their purpose: to <b>inform and advertise</b>.",
      check: { q: "What is the purpose of advertisements?", o: ["to inform and advertise", "to complain", "to tell a story", "to give orders"], a: 0, why: "They inform people and advertise places." } },
    { c: "c3", title: "Writing: an email with suggestions (Nusrat → Omar)",
      body: ["Nusrat writes to Omar because they are organising a <b>day trip for some visitors from abroad</b> (students from the UK).", "Paragraph 1: greeting + reason for writing.", "Paragraph 2: <b>responds</b> to Omar's suggestions (kitesurfing might be dangerous; the dhow tour is a good idea and cheap; flying over Purple Island is too expensive).", "Paragraph 3: <b>makes</b> suggestions (What about driving there? Why don't we organise a night camping in the desert?).", "Paragraph 4: <b>asks</b> for suggestions (What do you suggest?) + Keep in touch, Nusrat."],
      between: "Exam writing (6 marks): 'An email asking for or responding to suggestions'. Use: Dear…, / Thanks for your email/suggestions… / That's a great idea… / The only problem is… / Why don't we…? / How about…? / What do you suggest? / Write back soon, + name.",
      check: { q: "In which paragraph does Nusrat ask for suggestions?", o: ["1", "2", "3", "4"], a: 3, why: "Paragraph 4: What do you suggest?" } }
  ],
  summary: {
    sections: [
      { h: "Suggestions", table: { head: ["Asking", "Making", "Responding"], rows: [["What do you suggest?", "Let's + base form", "That sounds great!"], ["What should we do?", "How/What about + -ing", "That's a great idea!"], ["Do you think we should…?", "We could / Why don't we + base form", "The only problem is that…"], ["What do you say?", "I suggest we + base form", "No, I don't think so. / I'd prefer to…"]] } },
      { h: "Writing an email with suggestions", list: ["Dear + name, / Hi + name,", "Thanks for your email / suggestions…", "Respond to suggestions, make new suggestions, ask for suggestions.", "Write back soon / Keep in touch, + your name."] },
      { h: "Places (advertisements)", list: ["Baladna Farm · Waterfront Cruises (dhow, Doha Corniche) · Aspire Zone (tracks, stadium, shopping centre)."] }
    ],
    between: ["How about + verb-ing; Let's / Why don't we / We could + base form.", "Paragraph plan: respond → suggest → ask."]
  },
  drills: E => [
    E.ch("lf", "c1", S, "Choose the correct response.", "A: Why don't we go to the beach? B: ______", ["That's a great idea!", "So do I.", "Neither am I.", "Yes, you may."], 0),
    E.ch("lf", "c1", S, "Choose the correct response.", "A: What do you think we should do this weekend? B: ______", ["Let's visit the museum.", "I'm starving.", "The line is busy.", "Neither can I."], 0),
    E.ch("lf", "c1", S, "Choose the correct answer.", "Let's ______ a picnic in the park.", ["have", "having", "to have", "had"], 0, "Let's + base form."),
    E.ch("lf", "c1", S, "Choose the correct answer.", "What about ______ a cake for Mum?", ["making", "make", "to make", "made"], 0, "What about + -ing."),
    E.ch("lf", "c1", S, "Choose the correct answer.", "Why don't we ______ a trip to the desert?", ["organise", "organising", "organised", "to organise"], 0, "Why don't we + base form."),
    E.ch("writing", "c3", S, "Read Nusrat's email and choose the correct answer.", "Why doesn't Nusrat like the helicopter idea?", ["It's going to be too expensive.", "It's dangerous.", "It's boring.", "It's too far."], 0),
    E.ch("writing", "c3", S, "Read Nusrat's email and choose the correct answer.", "Why might some people not want to go kitesurfing?", ["It could be dangerous.", "It's too cheap.", "It's too far.", "They are tired."], 0)
  ]
};
