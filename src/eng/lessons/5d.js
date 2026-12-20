// Lesson 5d: Telephone calls and voicemail (Student's Book pp. 66-67)
const S = "Practice from the textbook (pp. 66-67)";
module.exports = {
  title: "5d On the phone", unit: "Module 5: Get the message across", pages: "Student's Book pp. 66-67 + Grammar Reference p. 119",
  concepts: { c1: "Vocabulary: telephone calls", c2: "Reading: Voicemail Service", c3: "Grammar: can / could / may / will / would (requests, offers, permission)", c4: "Grammar: could / may / might (possibility)", c5: "Language functions: on the phone" },
  cards: [
    { c: "c1", title: "Telephone words",
      body: ["<b>ring</b> someone = call someone · <b>give someone a call</b>", "the line is <b>busy</b> = someone else is talking on that phone", "the battery is <b>dead</b> = it has no power (it needs to be charged/recharged)", "a weak <b>signal</b> = poor mobile network", "<b>answer</b> / <b>pick up</b> the phone ≠ <b>hang up</b> (end the call)", "<b>dial</b> a number · <b>get through</b> to someone (manage to talk to them)", "<b>voicemail</b>: a recorded message when someone doesn't answer · <b>set up</b> = make ready to use · <b>unheard</b> messages"],
      between: "Exam favourites: 'I called him twice but the line was <b>busy</b>.' / 'The phone battery is <b>dead</b>; it needs to be recharged.' / 'I didn't <b>answer</b> because I was busy.'",
      check: { q: "Ali called Hamad twice but the line was ______.", o: ["busy", "dead", "signal", "answer"], a: 0, why: "The line is busy = someone is using the phone." } },
    { c: "c2", title: "Reading: Voicemail Service",
      body: ["After you've <b>set up</b> your voicemail, it can save up to <b>30 messages</b>, each up to <b>3 minutes</b>.", "You get a notification and can <b>listen to your voicemail</b>.", "It saves <b>unheard messages for 5 days</b>, then deletes them.", "It sends calls to voicemail when: your phone is off or you don't have a connection, you don't answer, or <b>the line is busy</b>.", "To check: call your voicemail (Phone app → Dial pad → press and hold 1) <b>OR</b> select the voicemail notification."],
      between: "True/False: a message can't be longer than 3 minutes (T); there is more than one way to check messages (so 'the only way is dialing a number' is F); messages are kept 5 days, not 30 (F); people CAN leave a message when you are talking on the phone (busy line) (F).",
      check: { q: "How long does the service save unheard messages?", o: ["5 days", "30 days", "3 minutes", "forever"], a: 0, why: "Unheard messages are saved for 5 days." } },
    { c: "c3", title: "can / could / may / will / would",
      body: ["<b>Permission</b>: Can I…? / Could I…? / May I…? — give or refuse: Yes, you <b>can/may</b>. No, you <b>can't/may not</b>.", "<b>Offer help</b>: Can I help you? / May I help you? / How can I help you?", "<b>Requests / favours</b>: Can/Could/Will/<b>Would</b> you help me with my homework?", "<b>Could</b> and <b>would</b> are <b>more polite</b>."],
      table: { head: ["Function", "Example"], rows: [["ask for permission", "Can/May I pay in cash? – Yes, you can."], ["offer help", "How can I help you? / May I help you with your project?"], ["polite request", "Would you open the window, please? / Could I borrow your book?"]] },
      between: "After these modals use the <b>base form</b>: Could you pass the salt? (not passed/passing). May I visit…? (not visiting).",
      check: { q: "I left my science book in the library. ______ I borrow yours?", o: ["Could", "Would", "Must", "Should"], a: 0, why: "Asking for permission/request with I → Could I…?" } },
    { c: "c4", title: "could / may / might – possibility",
      body: ["We use <b>could, may, might</b> to express <b>possibility</b> in the present or future: We could/may/might go to the Summer Festival next weekend.", "<b>might</b> = slight possibility.", "<b>may not / might not</b> = lack of possibility: Henry may not / might not be able to join us."],
      between: "Rewrite: 'Perhaps Ali will get the full mark.' → Ali <b>might</b> get the full mark. 'There is a possibility that…' / 'is likely to…' → may / might + base form. Not sure → <b>may/might</b> (not must).",
      check: { q: "Ahmed is absent today. He ______ be ill.", o: ["may", "has", "did", "have"], a: 0, why: "Possibility → may + base form." } },
    { c: "c5", title: "On the phone (language functions)",
      body: ["Answering: Hello? / How can I help you?", "Asking: May I speak to…? / Could I leave a message?", "Polite request: Would you please tell her that…?", "Problems: The line is busy. / My battery is dead. / I have a weak signal. / I might have the wrong number."],
      between: "In the listening, a man calls to <b>arrange an interview</b> with Mrs Cranston; he leaves a message because she isn't answering her phone.",
      check: { q: "A: Hello, can I speak to Mr Ali? B: I'm sorry, he isn't here. A: ______", o: ["Could I leave a message?", "So do I.", "It's out of this world.", "You mustn't call."], a: 0, why: "Asking to leave a message." } }
  ],
  summary: {
    sections: [
      { h: "Telephone vocabulary", list: ["ring / call / give someone a call · answer / pick up ≠ hang up · dial a number", "the line is busy · the battery is dead · a weak signal · voicemail · set up"] },
      { h: "can / could / may / will / would", table: { head: ["Use", "Modals"], rows: [["ask for permission", "Can / Could / May I…?"], ["give/refuse permission", "Yes, you can/may. No, you can't/may not."], ["offer help", "Can / Could / May I help you?"], ["requests (polite)", "Can / Could / Will / Would you…?"]] } },
      { h: "could / may / might", list: ["possibility (present/future) + base form.", "might = slight possibility; may not / might not = lack of possibility."] },
      { h: "Reading: Voicemail Service", list: ["up to 30 messages, max 3 minutes each; unheard messages saved for 5 days.", "calls go to voicemail when phone is off / no connection, you don't answer, or the line is busy."] }
    ],
    between: ["Could / Would = more polite.", "Modal + base form (Could you pass…? / May I visit…?).", "Perhaps / possibly → may or might."]
  },
  drills: E => [
    E.ch("vocab", "c1", S, "Choose the correct answer.", "I couldn't call you because my phone battery was ______.", ["dead", "busy", "signal", "answer"], 0),
    E.ch("vocab", "c1", S, "Choose the correct answer.", "I can't make a call here. There's no ______.", ["signal", "line", "battery", "voicemail"], 0),
    E.ch("vocab", "c1", S, "Choose the correct answer.", "Who was on the phone? – I don't know. They ______.", ["hung up", "picked up", "set up", "answered"], 0),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "______ you help me with my homework, please?", ["Would", "May", "Must", "Should"], 0, "Polite request → Would you…?"),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "A: May I go to the shopping centre? B: No, you ______.", ["may not", "mustn't to", "won't", "wouldn't"], 0),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "Could you ______ the salt, please?", ["pass", "passed", "passing", "passes"], 0, "Modal + base form."),
    E.ch("grammar", "c4", S, "Choose the correct answer.", "Take an umbrella. It ______ rain later.", ["might", "must", "can't", "would"], 0, "possibility"),
    E.ch("grammar", "c4", S, "Choose the correct answer.", "Henry ______ be able to join us. He isn't sure.", ["might not", "mustn't", "doesn't have to", "needn't"], 0, "lack of possibility"),
    E.wr("grammar", "c4", S, "Rewrite using the word in brackets.", "Perhaps we will go to the Summer Festival next weekend. (might)", "We might go to the Summer Festival next weekend."),
    E.ch("reading", "c2", S, "Read 'Voicemail Service' and choose the correct answer.", "How many messages can your voicemail save?", ["30", "5", "3", "10"], 0)
  ]
};
