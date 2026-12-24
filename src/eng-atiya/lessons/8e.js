// Lesson 8e: Story: A False Alarm (Student's Book pp. 98-99)
const S = "Practice from the textbook (Module 8 Story, pp. 98-99)";
module.exports = {
  title: "8e Story: A False Alarm", unit: "Module 8: In the future", pages: "Student's Book pp. 98-99",
  concepts: { c1: "Vocabulary: trip, weather forecast, warm, take off, move, check", c2: "Grammar: going to for predictions", c3: "Reading: A False Alarm" },
  cards: [
    { c: "c1", title: "Story words",
      body: ["<b>trip</b> = a journey to a place. <b>weather forecast</b> = what the weather is going to be like. <b>warm</b> = a bit hot. <b>take off</b> = remove (clothes). <b>move</b> = change place. <b>check</b> = look to be sure.", "<b>Examples:</b> Look at the weather forecast! Ali is going to go on a trip to Spain. Take off your hat in class."],
      between: "The children check the weather forecast on the Internet before the trip.",
      check: { q: "______ your hat, Tariq. You can't wear it in class.", o: ["Take off", "Put on", "Check", "Move"], a: 0, why: "take off = remove." } },
    { c: "c3", title: "A False Alarm (pp. 98-99)",
      body: ["<b>1.</b> Stu, Danny and Lou are going to go on a school trip tomorrow, to try some outdoor sports at a new sports centre. <b>2.</b> Stu: 'What's the weather going to be like?' Lou: 'Let's check the weather forecast on the Internet.' Danny: 'It's going to be cold and windy tomorrow. It's going to rain too.'", "<b>3.</b> The next day they wear jackets, scarves and gloves, and carry umbrellas ... but it isn't raining. It's sunny and warm. <b>4.</b> They're playing golf. Danny: 'I'm tired of carrying this umbrella.' Lou: 'I'm wearing two jackets. I can't move!' Stu: 'Let's take our jackets off.'", "<b>5.</b> At home Lou says: 'Something is wrong with the weather forecast. Let's check it again.' Stu: 'Oh, Danny! You checked the weather for Richmond in London, UK. It's cold and windy there. We're in Richmond, Virginia, USA!' Danny: 'Oops! I'm sorry!'"],
      between: "The mistake: Danny checked the weather for the wrong Richmond (London, UK, not Virginia, USA).",
      check: { q: "Why was the weather forecast wrong?", o: ["Danny checked Richmond in London, not in Virginia", "It was raining", "The Internet was broken", "Stu lied"], a: 0, why: "He checked the wrong city." } },
    { c: "c2", title: "Predictions with going to",
      body: ["We also use <b>going to</b> for things we think are going to happen: <b>It's going to be cold and windy. It's going to rain.</b>", "<b>What's the weather going to be like?</b> It's going to be sunny."],
      between: "Let's think: Do you check the weather forecast? Does it help you? What is your favourite kind of weather?",
      check: { q: "What's the weather ______ to be like tomorrow?", o: ["going", "go", "goes", "gone"], a: 0, why: "going to be like." } }
  ],
  summary: { sections: [{ h: "Story", list: ["Stu, Danny and Lou: a school trip to a sports centre", "Wrong forecast: Richmond in London, UK, not Virginia, USA"] }, { h: "Words", list: ["trip, weather forecast, warm, take off, move, check"] }], between: ["It's going to rain / be windy: predictions."] },
  drills: E => [
    E.ch("vocab", "c1", S, "Choose the correct word.", "Look at the ______! It's going to be sunny at the weekend.", ["weather forecast", "trip", "move", "sand"], 0),
    E.ch("reading", "c3", S, "Choose the correct answer.", "Where are the children going on their school trip?", ["To a new sports centre", "To a museum", "To the zoo", "To the beach"], 0),
    E.ch("reading", "c3", S, "Choose the correct answer.", "What are the children wearing at the sports centre?", ["Jackets, scarves and gloves", "T-shirts", "Pyjamas", "Swimsuits"], 0),
    E.ch("vocab", "c1", S, "Choose the correct word.", "I don't like my tea hot; I like it ______.", ["warm", "check", "move", "trip"], 0)
  ]
};
