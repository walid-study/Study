// Lesson 6e: Offering help and describing an event (Student's Book pp. 80-81)
const S = "Practice from the textbook (pp. 80-81)";
module.exports = {
  title: "6e Helping out and events", unit: "Module 6: Making a difference", pages: "Student's Book pp. 80-81 + Workbook p. 89",
  concepts: { c1: "Language Functions: offering and asking for help", c2: "Reading and vocabulary: events (Red Nose Day)", c3: "Writing: a description of an event" },
  cards: [
    { c: "c1", title: "Offering and asking for help",
      table: { head: ["Offering help", "Asking for help"], rows: [["Would you like some help?", "Can you help me?"], ["Do you need any help? / Need any help?", "Can I ask you something?"], ["What can I do for you?", "I'm not sure how to…"], ["Can I give you a hand with that?", "I need some help here, please."], ["Let me help/show you.", "I can't manage on my own. Can you give me a hand?"], ["I'll help you / give you a hand.", "Can I ask for a favour?"], ["Why don't I…? / Do you want me to…? / Would you like me to…?", "Could you help me for a second?"], ["Can I do something? / What do you need?", "Give me a hand with this, will you?"], ["All you have to do is…", "Would you mind helping me out?"]] },
      between: "<b>give someone a hand</b> is used mostly for help with something <b>physical</b>: Can I give you a hand with that bag? <b>'Would you mind helping me out?'</b> → answer <b>'Of course not.'</b> (= I don't mind, I'll help). 'This box is too heavy!' → 'Can I give you a hand?' / 'May I help you?'. 'Need any help?' → 'Yes, I don't think I can manage on my own.' 'Hey, why the long face?' = Why do you look sad?",
      check: { q: "A: Would you mind helping me out? B: ______", o: ["Of course not. You can always count on me.", "Yes, I mind.", "No, that's all.", "Take your time."], a: 0, why: "'Would you mind…?' → 'Of course not' means you are happy to help." } },
    { c: "c2", title: "Events: Red Nose Day in the UK",
      body: ["<b>Words:</b> walkathon / bikeathon / readathon (walk / bike / read + marathon: people do these to <b>raise money</b> for charity) · <b>fundraiser</b> (an event to raise money) · <b>bazaar</b> (a market to raise money) · <b>bake sale</b> · <b>a variety of</b> · <b>race</b> · <b>tell a joke</b> · <b>colourful</b> · <b>prefer</b> · <b>advise</b>.",
        "<b>Red Nose Day:</b> The first Red Nose Day was in <b>1988</b> in the <b>UK</b>. It was organised by a charity to raise money for <b>healthcare and education</b> in the UK and abroad. Now this fundraiser is held <b>every two years in the spring</b> and it lasts <b>a day</b>.",
        "People go to school or work wearing a <b>red plastic nose</b>. You can ask people to <b>donate</b> money if you <b>tell jokes or do funny things</b>. There are lots of activities (one year people raced in <b>supermarket trolleys</b> in a 'fun run' in London), so look out for <b>events near you</b>. In the evening there is a <b>special programme on TV</b>, comedians do shows, and famous people do silly things.",
        "Red Nose Day is great fun for people of all ages, but the best thing about it is that it is <b>for a good cause</b>."],
      between: "Fact file: Started in: UK, 1988 · How often: every two years, in spring · Lasts for: a day · Wear: a red plastic nose · Do: tell jokes or do funny things and ask people to donate money · Look out for: events near you · Watch: a special programme on TV.",
      check: { q: "How often is Red Nose Day held?", o: ["every two years", "every year", "every month", "every four years"], a: 0, why: "This fundraiser is held every two years in the spring." } },
    { c: "c3", title: "Writing: a description of an event",
      body: ["<b>Introduction:</b> general information: name · when, where, how and why it started · when and where it takes place · how long it lasts for · who takes part in it.", "<b>Main part:</b> what happens, what people do, eat, wear, watch, etc.", "<b>Conclusion:</b> your opinion of the event or a general comment."],
      table: { head: ["Sentence (walkathon)", "Paragraph"], rows: [["Every summer, my city holds a walkathon to raise money for charity. It always takes place on the first Saturday in June.", "Introduction"], ["The walkathon is a popular event, but not everyone wants to take part. Many people prefer to watch.", "Main part"], ["On the big day, people put colourful balloons in the streets around their homes.", "Main part"], ["Everyone in the city has a great time… Best of all, we raise more and more money every year!", "Conclusion"]] },
      between: "Use the Present Simple for events that happen every year (It takes place…, People wear…) and the Passive (It is held / It is celebrated). Useful phrases: takes place on…, lasts for…, is held every…, raise money for…, for a good cause, In my opinion…, Best of all…",
      check: { q: "Where do you give your opinion of the event?", o: ["in the conclusion", "in the introduction", "in the main part", "in the title"], a: 0, why: "Conclusion: your opinion or a general comment." } }
  ],
  summary: {
    sections: [
      { h: "Offering help", list: ["Would you like some help? · Do you need any help? · Need any help? · Can I give you a hand with that? · Let me help you. · Do you want me to…? · What can I do for you?"] },
      { h: "Asking for help", list: ["Can you help me? · Can I ask for a favour? · I can't manage on my own. Can you give me a hand? · Could you help me for a second? · Would you mind helping me out? (→ Of course not.)"] },
      { h: "Red Nose Day", list: ["UK, 1988; every two years in spring; lasts a day; red plastic nose; tell jokes, ask for donations; special TV programme; for a good cause."] },
      { h: "Description of an event: plan", list: ["Introduction: name, when/where/how/why it started, when/where it takes place, how long, who.", "Main part: what happens, what people do/eat/wear/watch.", "Conclusion: your opinion / general comment."] }
    ],
    between: ["give someone a hand → physical help.", "fundraiser / bazaar / bake sale / walkathon = events to raise money."]
  },
  drills: E => [
    E.ch("lf", "c1", S, "Choose the correct response.", "A: I can't carry these bags. B: ______", ["Let me give you a hand.", "What do you recommend?", "No, that's all.", "Take your time."], 0),
    E.ch("lf", "c1", S, "Choose the correct response.", "A: Need any help? B: ______", ["Yes, I don't think I can manage on my own.", "Of course not.", "I'd like a salad, please.", "Neither do I."], 0),
    E.ch("lf", "c1", S, "Which phrase is used to ASK for help?", "Choose the phrase.", ["Can I ask for a favour?", "Can I give you a hand?", "Do you need any help?", "Let me help you."], 0),
    E.ch("lf", "c1", S, "Which phrase is used to OFFER help?", "Choose the phrase.", ["Do you want me to help?", "Could you help me for a second?", "I'm not sure how to do this.", "Give me a hand with this, will you?"], 0),
    E.ch("vocab", "c2", S, "Choose the correct answer.", "Our school is holding a ______ to raise money for the hospital.", ["fundraiser", "napkin", "location", "recipe"], 0),
    E.ch("reading", "c2", S, "Read the text about Red Nose Day and choose the correct answer.", "Why was the first Red Nose Day organised?", ["to raise money for healthcare and education", "to celebrate spring", "to sell red noses", "to make a TV programme"], 0),
    E.ch("reading", "c2", S, "Read the text about Red Nose Day and choose the correct answer.", "What do people wear on Red Nose Day?", ["a red plastic nose", "a red T-shirt", "a funny hat", "red shoes"], 0),
    E.ch("writing", "c3", S, "Choose the correct answer.", "Where do you write when and where the event takes place?", ["in the introduction", "in the main part", "in the conclusion", "at the end"], 0)
  ]
};
