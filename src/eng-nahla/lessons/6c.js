// Lesson 6c: Let's talk - comparing things (Student's Book p. 72)
const S = "Practice from the textbook (p. 72)";
module.exports = {
  title: "6c Let's talk: comparing smartphones", unit: "Module 6: What's it like?", pages: "Student's Book p. 72 + Grammar Reference p. 132",
  concepts: { c1: "Vocabulary: measurements (heavy, light, weight, length, width...)", c2: "Grammar: (not) as + adjective + as", c3: "Language functions: comparing and choosing", c4: "Reading", c5: "Writing" },
  cards: [
    { c: "c1", title: "Words for measurements",
      body: ["<b>heavy</b> (has a lot of weight) ≠ <b>light</b> (has little weight).", "<b>weight</b> = how heavy something is, in <b>grams (g)</b>. <b>length</b> = how long, <b>width</b> = how wide, in <b>centimetres (cm)</b>.", "Example (smartphone): Weight 128 g · Length 13 cm · Width 6 cm."],
      between: "Units: gram (g) = weight; centimetre (cm) = length and width.",
      check: { q: "We measure the weight of a phone in ______.", o: ["grams", "centimetres", "litres", "degrees"], a: 0, why: "weight → gram (g)." } },
    { c: "c2", title: "(not) as + adjective + as",
      body: ["<b>as + adjective + as</b> = equal: My smartphone is <b>as modern as</b> my brother's.", "<b>not as + adjective + as</b> = less: Mina's laptop <b>isn't as heavy as</b> Linda's.", "Use the base adjective: as tall as (✗ as taller as), as big as (✗ as bigger as)."],
      between: "Exam trap: 'Sami is as <u>smarter</u> as Ahmad' is wrong → as <b>smart</b> as. 'The bus is as <u>bigger</u> as a van' → as <b>big</b> as.",
      check: { q: "Ali is as ______ as Adel at reading.", o: ["good", "better", "the best", "best"], a: 0, why: "as + adjective + as (base form)." } },
    { c: "c3", title: "Choosing and comparing",
      body: ["Compare things with the adjectives: heavy, light, cheap, expensive, big, small, modern, old.", "<b>Which is the fastest animal in the world? → The cheetah.</b> · <b>Who is the youngest in your family? → My brother.</b>", "To decide: 'The MyTOUCH is cheaper than the SMART TALK, but it isn't as light.'"],
      between: "'Which … -est?' needs a superlative; 'Who is the youngest?' is answered with a person (my brother).",
      check: { q: "A: Who is the youngest one in your family? B: ______", o: ["My brother.", "The cheetah.", "It is windy enough.", "70 QR."], a: 0, why: "Who → a person." } }
  ],
  summary: {
    sections: [
      { h: "Measurements", list: ["heavy ≠ light · weight (g) · length (cm) · width (cm)."] },
      { h: "Equal and not equal", table: { head: ["Structure", "Example"], rows: [["as + adjective + as", "My phone is as modern as yours."], ["not as + adjective + as", "It isn't as heavy as mine."]] } }
    ],
    between: ["Use the plain adjective after 'as' (as big as, not as bigger as)."]
  },
  drills: E => [
    E.ch("grammar", "c2", S, "Choose the correct answer.", "My bag is ______ heavy as yours. (they have the same weight)", ["as", "more", "than", "most"], 0, "as + adjective + as."),
    E.ch("grammar", "c2", S, "Choose the correct answer.", "Mina's laptop isn't as ______ as Linda's.", ["heavy", "heavier", "the heaviest", "more heavy"], 0, "not as + base adjective + as."),
    E.fill("grammar", "c2", S, "Correct the underlined word.", "Sami is as <u>smarter</u> as Ahmad.", ["smart"]),
    E.fill("grammar", "c2", S, "Correct the underlined word.", "The bus is as <u>bigger</u> as a van.", ["big"]),
    E.fill("grammar", "c2", S, "Use as ... as.", "My smartphone is (modern) ______ my brother's.", ["as modern as"]),
    E.ch("vocab", "c1", S, "Choose the correct answer.", "The opposite of heavy is ______.", ["light", "wide", "long", "tall"], 0),
    E.ch("lf", "c3", S, "Choose the correct response.", "A: Which is the fastest animal in the world? B: ______", ["The cheetah.", "My brother.", "70 QR.", "In July."], 0),
    E.ch("lf", "c3", S, "Choose the correct response.", "A: Let's go sailing on Saturday! B: ______", ["We can't. It isn't windy enough.", "A poet.", "From nine to six o'clock.", "My brother."], 0)
  ]
};
