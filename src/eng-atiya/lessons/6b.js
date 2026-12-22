// Lesson 6b: Our world (Student's Book pp. 70-71, Workbook pp. 72-73)
const S = "Practice from the textbook (pp. 70-71)";
module.exports = {
  title: "6b Our world: timeless cities", unit: "Module 6: Places", pages: "Student's Book pp. 70-71 + Look! p. 127",
  concepts: { c1: "Vocabulary: mountain, wall, river, bridge, famous", c2: "Grammar: there was / there were", c4: "Reading: Timeless Cities" },
  cards: [
    { c: "c1", title: "Words (p. 70)",
      body: ["<b>mountain</b> · <b>wall</b> · <b>famous</b> (many people know it) · <b>river</b> · <b>bridge</b> (we cross the river on it)."],
      between: "famous + place/person: a famous bridge, a famous footballer.",
      check: { q: "People walk on a ______ to cross the river.", o: ["bridge", "wall", "mountain", "sky"], a: 0, why: "bridge." } },
    { c: "c4", title: "Timeless Cities: Xi'an and London",
      body: ["<b>Xi'an</b> is a city near the Wei River and the Qin Mountains in China. It had many houses, markets and beautiful gardens. There were big <b>walls</b> around the city. Tourists visit the famous Terra Cotta Army.", "<b>London</b> was Londinium. The <b>Romans</b> built it in 43 CE near the River Thames. It had walls around it. There weren't many bridges over the river then. Today there are many bridges, like Tower Bridge and Waterloo Bridge."],
      between: "Both cities had walls in the past. Only Xi'an had gardens. London has many bridges now.",
      check: { q: "Who built London in 43 CE?", o: ["The Romans", "Tourists", "The Chinese", "Qin Shi Huang"], a: 0, why: "The Romans built it." } },
    { c: "c2", title: "There was / there were (Look! p. 127)",
      body: ["<b>There was</b> + one thing: There was a wall around the city. <b>There wasn't</b> a bridge.", "<b>There were</b> + many things: There were markets. <b>There weren't</b> any buses.", "Now: <b>There is / There are</b> many buses now."],
      between: "Past: was/were. Present: is/are. Do not mix them in 'then and now' sentences.",
      check: { q: "In old times there ______ many bridges over the river.", o: ["weren't", "wasn't", "isn't", "aren't"], a: 0, why: "plural + past + negative = weren't." } },
    { c: "c4", title: "Reading check: who is it about? (p. 71)",
      body: ["Task: tick <b>Xi'an</b>, <b>London/Londinium</b> or both.", "1. <b>The Romans lived there</b> → London (Londinium). 2. <b>There were gardens in this city</b> → Xi'an. 3. <b>There are many bridges in this city</b> → London (today there are many bridges over the River Thames). 4. <b>There were walls around this city</b> → both Xi'an and London.", "Extra facts: Xi'an was <b>one of the four great cities of ancient China</b>; today tourists visit it to see the famous <b>Terra Cotta Army of Qin Shi Huang</b>. London's old name was <b>Londinium</b>, built by the Romans in <b>43 CE</b>; famous bridges today: <b>Tower Bridge</b> and <b>Waterloo Bridge</b>."],
      between: "The title 'Timeless Cities' means cities that are very old but still famous. Both texts compare the past (was/were) with today (there are).",
      check: { q: "Which city had beautiful gardens in the past?", o: ["Xi'an", "London", "Both cities", "Neither"], a: 0, why: "Only the Xi'an text mentions gardens." } },
    { c: "c2", title: "Was / were with negatives (Look! p. 127)",
      body: ["<b>Majed wasn't at the sports centre yesterday. He was at home.</b>", "<b>They weren't at the park last Saturday. They were at the shopping centre.</b>", "Writing task (WB p. 73): <b>The children weren't at school yesterday. They were at the playground.</b> Use the pattern: <b>subject + wasn't/weren't + place. They/He/She + was/were + other place.</b>"],
      between: "Negative first, then the true sentence: He wasn't at X. He was at Y.",
      check: { q: "Bill and Fred ______ at the sports centre. They were at the amusement park.", o: ["weren't", "wasn't", "isn't", "aren't"], a: 0, why: "two people, past, negative = weren't." } },
    { c: "c2", title: "Spot the differences: then and now (p. 71, activity 5)",
      body: ["Words: <b>bank · carriage · bus · shopping centre · restaurant · river · post office · bridge</b>.", "Then (the past): <b>There weren't any buses. There were carriages.</b>", "Now (today): <b>There are many buses now.</b>", "Workbook (p. 72-73): answer with <b>Yes, there was / were</b> or <b>No, there wasn't / weren't</b>: Were there any bridges? Was there a shopping centre? Were there any cars? Was there a river? Was there a wall around the city?"],
      between: "<b>Was there + a/an + singular?</b> <b>Were there any + plural?</b> Short answers: Yes, there was. / No, there weren't.",
      check: { q: "______ there any buses in old London? No, there weren't.", o: ["Were", "Was", "Is", "Are"], a: 0, why: "buses = plural → Were there any…?" } }
  ],
  summary: { sections: [{ h: "Words", list: ["mountain, wall, river, bridge, famous."] }, { h: "Grammar", table: { head: ["Time", "One", "Many"], rows: [["Past", "There was / wasn't", "There were / weren't"], ["Now", "There is / isn't", "There are / aren't"]] } }], between: ["Xi'an: walls, gardens, markets. London: Romans, River Thames, bridges today."] },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "There ______ any buses in old London.", ["weren't", "wasn't", "isn't", "aren't"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "There ______ a wall around the city.", ["was", "were", "are", "weren't"], 0),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Ahmed ______ at the museum last Sunday.", ["wasn't", "weren't", "aren't", "isn't"], 0),
    E.fill("vocab", "c1", S, "Complete with a word from the lesson.", "A long ______ goes through my city.", ["river"]),
    E.fill("vocab", "c1", S, "Complete with a word from the lesson.", "There are big ______ around the old city.", ["walls"]),
    E.ch("reading", "c4", S, "Read the text about London and choose.", "In old times, London was near the ______.", ["River Thames", "Wei River", "Qin Mountains", "ocean"], 0)
  ]
};
