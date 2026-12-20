// Lesson 6a: Pay it Forward (Student's Book pp. 72-73)
const S = "Practice from the textbook (pp. 72-73)";
module.exports = {
  title: "6a Pay it Forward", unit: "Module 6: Making a difference", pages: "Student's Book pp. 72-73 + Grammar Reference pp. 119-120",
  concepts: { c1: "Reading: a leaflet and a post (Pay it Forward Day)", c2: "Vocabulary: expressions with time", c3: "Grammar: Passive Voice (Present Simple – Past Simple)", c4: "Vocabulary: kindness and community words" },
  cards: [
    { c: "c1", title: "Reading: Pay it Forward Day",
      body: ["<b>pay someone back</b> = return money or a favour to the same person. <b>pay it forward</b> = do something kind for <b>another</b> person instead.",
        "<b>The leaflet (Green Hill School):</b> This Friday is Pay it Forward Day. Each student is asked to do <b>three</b> kind things for other people. With <b>800</b> students, that's <b>2,400</b> acts of kindness in one day!",
        "How does it work? Do something nice for another person without expecting anything in return. Then give them a <b>Pay it Forward card</b>, which asks them to do something nice for somebody else. The cards are <b>designed by Year 10 art students</b>. You can <b>print</b> them from the school website.",
        "What can you do? Write cards to cheer people up (students, <b>patients</b> in hospitals, neighbours) · buy someone a snack · join the <b>Homework Help Club</b> (school hall, after school) · be friendly to someone · help with <b>chores</b> at home · <b>make time</b> to visit your grandparents. <b>Waste no time!</b>",
        "<b>The post (Mildred, Year 10):</b> She discovered Pay it Forward Day when she was <b>caught</b> in heavy rain without a raincoat and a <b>complete stranger</b> gave her an <b>umbrella</b> and a card. She was so <b>touched</b> that ever since then she carries an extra umbrella <b>at all times</b>. She is very good at <b>history</b>, so on Friday she will be in the school hall (helping with history homework). She has printed lots of cards to <b>give away</b>."],
      between: "Reading tip: combine information from <b>both</b> texts. 800 students × 3 acts = 2,400. Mildred will be 'in the school hall when classes finish' = the Homework Help Club → she will help students with their <b>history</b> homework. She got her cards from the <b>school website</b> (the leaflet says you can print them there).",
      check: { q: "How many acts of kindness will Green Hill School reach if every student does three?", o: ["800", "2,400", "3", "1,000"], a: 1, why: "800 students × 3 = 2,400 acts of kindness." } },
    { c: "c2", title: "Expressions with time",
      table: { head: ["Expression", "Meaning", "Example"], rows: [["pass the time", "do something to keep busy while waiting", "I watched videos to pass the time at the airport."], ["waste (your) time", "not use your time wisely", "Stop wasting your time playing video games!"], ["make time (to)", "find the time to do something", "He's going to try and make time to come."], ["from time to time", "sometimes", "We visit them from time to time."], ["give someone a hard time", "make things difficult/unpleasant for someone", "My mum gives me a hard time when I don't finish my homework."], ["have (some) time to kill", "have nothing to do", "We have some time to kill before we go to the gym."], ["take your time", "don't hurry", "You don't have to finish this today, so take your time."], ["at all times", "always", "Wear your helmet at all times."]] },
      between: "<b>Take</b> your time (not <i>Kill</i> your time). <b>Kill</b> time = have time to kill. from time <b>to</b> time (prepositions!).",
      check: { q: "\"We visit them from time to time\" means:", o: ["always", "sometimes", "never", "quickly"], a: 1, why: "from time to time = sometimes." } },
    { c: "c3", title: "Passive Voice (Present Simple – Past Simple)",
      body: ["We use the Passive Voice to focus on the <b>action</b>, not on who does it.", "<b>Active:</b> Subject + Main Verb + Object → They organise events at my school every year.", "<b>Passive:</b> Subject + <b>be</b> + <b>past participle</b> (+ by…) → Events <b>are organised</b> at my school every year.", "Present Simple Passive: <b>am / is / are + V3</b> (negative: isn't / aren't + V3; question: Is/Are + subject + V3?)", "Past Simple Passive: <b>was / were + V3</b> (negative: wasn't / weren't + V3; question: Was/Were + subject + V3?)", "Catherine Ryan Hyde <b>wrote</b> the novel. → The novel <b>was written</b> by Catherine Ryan Hyde."],
      table: { head: ["Active", "Passive"], rows: [["He cleans the room.", "The room is cleaned."], ["They clean the rooms.", "The rooms are cleaned."], ["He doesn't clean the room.", "The room isn't cleaned."], ["He cleaned the room yesterday.", "The room was cleaned yesterday."], ["They didn't clean the rooms.", "The rooms weren't cleaned."]] },
      between: "The person who does the action is the <b>agent</b> (by + agent). We usually leave it out when the action is more important, when we don't know who did it, or when it is obvious: My files were deleted. BMW cars are made in Germany. Time words help: every / usually / always → am/is/are; yesterday / last / ago / in 2020 → was/were. Be careful: if the subject DOES the action, use the active (The teacher <b>encouraged</b> us; Van Gogh <b>painted</b> 900 paintings).",
      check: { q: "Pay it Forward Day ______ in the autumn but in the spring.", o: ["isn't celebrated", "doesn't celebrate", "isn't celebrating", "didn't celebrated"], a: 0, why: "The day doesn't celebrate; people celebrate it → passive: isn't celebrated." } },
    { c: "c4", title: "Kindness and community words",
      table: { head: ["Word", "Meaning"], rows: [["act of kindness", "something kind you do for someone"], ["in return", "as payment or thanks"], ["cheer someone up", "make someone happier"], ["patient", "a person who is ill in hospital"], ["chores", "jobs you do at home (washing up, cleaning…)"], ["be caught in the rain", "be outside when it suddenly rains"], ["a complete stranger", "a person you don't know at all"], ["be touched (by)", "feel emotional because someone was kind"], ["ever since (then)", "from that time until now"], ["be familiar with", "know about something"], ["benefit", "help / be good for"], ["community", "the people who live in an area"], ["give away", "give something to people for free"], ["design / print", "plan how something looks / make copies with a printer"], ["celebrate", "do something special for an important day"]] },
      between: "familiar <b>with</b>; touched <b>by</b>; in <b>need</b> = people who need help.",
      check: { q: "I decided to ______ away the shoes that I don't wear any more.", o: ["give", "pay", "get", "run"], a: 0, why: "give away = give for free." } }
  ],
  summary: {
    sections: [
      { h: "Expressions with time", table: { head: ["Expression", "Meaning"], rows: [["pass the time", "keep busy while waiting"], ["waste time", "not use time wisely"], ["make time", "find the time"], ["from time to time", "sometimes"], ["give sb a hard time", "make things difficult for sb"], ["have time to kill", "have nothing to do"], ["take your time", "don't hurry"], ["at all times", "always"]] } },
      { h: "Passive Voice", list: ["Present Simple Passive: am / is / are + V3 → Events are organised every year.", "Past Simple Passive: was / were + V3 → The novel was written by Catherine Ryan Hyde.", "Negative: isn't / aren't / wasn't / weren't + V3. Question: Is / Was + subject + V3?", "Agent: by + person (often omitted)."] },
      { h: "Reading: Pay it Forward Day", list: ["3 acts × 800 students = 2,400 acts of kindness in one day.", "Cards designed by Year 10 art students; print them from the school website.", "Mildred got an umbrella and a card from a complete stranger; now she carries an extra umbrella at all times; she will help with history homework in the school hall."] }
    ],
    between: ["Take your time ≠ kill time.", "Use the active when the subject does the action (The teacher encouraged us).", "every year → is/are + V3; last year → was/were + V3."]
  },
  drills: E => [
    E.ch("grammar", "c3", S, "Choose the correct answer.", "Football ______ all over the world.", ["is played", "plays", "was play", "are played"], 0),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "The Pyramids ______ thousands of years ago.", ["were built", "are built", "built", "was built"], 0),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "These cards ______ by students every year.", ["are designed", "is designed", "design", "were design"], 0),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "______ the windows cleaned yesterday?", ["Were", "Was", "Are", "Did"], 0),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "The letter ______ by Vicky.", ["was written", "was wrote", "is write", "wrote"], 0),
    E.ch("grammar", "c3", S, "Choose the correct answer.", "Rice ______ in China.", ["is grown", "grows by", "are grown", "was grow"], 0),
    E.ch("vocab", "c2", S, "Choose the correct answer.", "Don't ______ your time watching TV all day.", ["waste", "take", "make", "pass"], 0),
    E.ch("vocab", "c2", S, "Choose the correct answer.", "I'm very busy, but I'll ______ time to help you.", ["make", "kill", "waste", "pass"], 0),
    E.ch("vocab", "c2", S, "Choose the correct answer.", "Wear your seatbelt ______.", ["at all times", "from time to time", "to pass the time", "in time"], 0),
    E.ch("vocab", "c4", S, "Choose the correct answer.", "Can you help me with the ______? I need to wash the dishes and clean my room.", ["chores", "patients", "strangers", "cards"], 0),
    E.ch("reading", "c1", S, "Read the leaflet and the post and choose the correct answer.", "Who designs the Pay it Forward cards?", ["Year 10 art students", "Mildred", "the teachers", "a complete stranger"], 0),
    E.ch("reading", "c1", S, "Read the leaflet and the post and choose the correct answer.", "What did the stranger give Mildred?", ["an umbrella and a card", "a raincoat", "a snack", "some money"], 0)
  ]
};
