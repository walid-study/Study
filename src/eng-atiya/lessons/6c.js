// Lesson 6c: Let's talk (Student's Book p. 72, Workbook p. 74)
const S = "Practice from the textbook (p. 72)";
module.exports = {
  title: "6c Let's talk: the weather", unit: "Module 6: Places", pages: "Student's Book p. 72",
  concepts: { c1: "Vocabulary: weather words", c3: "Language functions: weather questions" },
  cards: [
    { c: "c1", title: "Weather words",
      body: ["<b>It was sunny.</b> · <b>It was cloudy.</b> · <b>It was windy.</b> · <b>It was raining.</b> · <b>It was snowing.</b>"],
      between: "Weather in the past uses <b>was</b>: It <b>was</b> windy yesterday.",
      check: { q: "We make a snowman when it ______.", o: ["is snowing", "is sunny", "is windy", "is hot"], a: 0, why: "snowing." } },
    { c: "c3", title: "Asking about the weather",
      body: ["<b>What was the weather like?</b> → It was cloudy.", "<b>How was it?</b> → It was great. (about an experience, not the weather)"],
      between: "'What was the weather like?' asks about the weather. 'How was the amusement park?' asks about how good it was.",
      check: { q: "What was the weather like in London? ______", o: ["It was raining.", "It was great.", "At the park.", "Yes, it was."], a: 0, why: "Weather answer." } },
    { c: "c1", title: "Weather words in more detail (p. 72)",
      body: ["Five weather sentences in the past: <b>It was cloudy.</b> · <b>It was raining.</b> · <b>It was sunny.</b> · <b>It was windy.</b> · <b>It was snowing.</b>", "Notice the difference: <b>It was sunny / cloudy / windy</b> (adjectives) but <b>It was raining / snowing</b> (verb + -ing).", "The map activity: look at a map of cities (<b>Grand Forks, New York City, Chicago, Sacramento, Washington, DC</b>) and match pictures 1-5 with the weather: <b>windy, raining, cloudy, snowing, sunny</b>."],
      between: "The same words are used in the Workbook (p. 74): look at the pictures and complete <b>It was ______.</b>",
      check: { q: "'It was ______.' Which word is NOT a correct ending?", o: ["rain", "windy", "sunny", "cloudy"], a: 0, why: "It was raining (not 'rain')." } },
    { c: "c3", title: "Pair work: weather questions (p. 72, activity 3)",
      body: ["Ask and answer with a partner: <b>What was the weather like in New York City?</b> → <b>It was cloudy.</b>", "Then: <b>What was the weather like in…?</b> (another city on the map).", "Workbook (p. 74): look at a map of Canada (<b>Victoria, Regina, Edmonton, Ottawa, Winnipeg</b>) and tick <b>Yes</b> or <b>No</b>: It was raining in Victoria. It was windy in Regina. It was snowing in Edmonton. It was cloudy in Ottawa. It was sunny in Winnipeg."],
      between: "Use the question 'What was the weather like…?' for weather, and 'How was it?' for opinions.",
      check: { q: "What was the weather like on Saturday? ______", o: ["It was windy.", "It was great.", "I was at the park.", "Yes, it was."], a: 0, why: "weather answer." } }
  ],
  summary: { sections: [{ h: "Words", list: ["sunny, cloudy, windy, raining, snowing."] }, { h: "Questions", list: ["What was the weather like? It was ...", "How was it? It was great."] }], between: ["Weather questions get weather answers."] },
  drills: E => [
    E.ch("lf", "c3", S, "Choose the correct answer.", "What was the weather like last Monday? ______", ["It was cloudy.", "It was great.", "At the park.", "Yes, it was."], 0),
    E.ch("lf", "c3", S, "Choose the correct answer.", "I went to the amusement park yesterday. How was it? ______", ["It was great.", "It was windy.", "It was snowing.", "At the park."], 0),
    E.fill("vocab", "c1", S, "Complete the sentence.", "It was ______, so we put on our coats and made a snowman.", ["snowing"]),
    E.fill("vocab", "c1", S, "Complete the sentence.", "I didn't take an umbrella and now I'm wet. It was ______.", ["raining"]),
    E.ch("lf", "c3", S, "Choose the correct answer.", "Was it sunny in Winnipeg? ______", ["Yes, it was.", "Yes, it is.", "Yes, I was.", "Yes, they were."], 0)
  ]
};
