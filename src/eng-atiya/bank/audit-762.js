// Coverage audit: Afedni 762 test series, tests 2-4 (Jaber Ibn Hayyan, Module 6 worksheets / Top Skills workbook pages)
const T2 = "Mid of second semester test series (Afedni 762), test 2";
const T3 = "Mid of second semester test series (Afedni 762), test 3 (Top Skills, Workbook pp. 141-142)";
const T4 = "Mid of second semester test series (Afedni 762), test 4 (worksheet: Our world)";
const L = (l, q) => Object.assign({ l }, q);
const BOX = "(roofs – strange – designs – architect – spiral – minaret)";
const F = "Read and complete with a word from the box.<br>" + BOX;
const W6 = "(bridge – mountains – walls – famous – river)";
module.exports = { pri: 5, make: E => [
  L("6b", E.fill("vocab", "c1", T2, F, "A famous ______ designed the museum in our town.", ["architect"])),
  L("6b", E.fill("vocab", "c1", T2, F, "My brother always paints houses with red ______.", ["roofs"])),
  L("6b", E.fill("vocab", "c1", T2, F, "Mary is wearing a ______ hat.", ["strange"])),
  L("6b", E.fill("vocab", "c1", T2, F, "There is a tall ______ in this mosque.", ["minaret"])),
  L("6b", E.fill("vocab", "c1", T2, F, "My cousin ______ clothes.", ["designs"])),
  L("6b", E.fill("vocab", "c1", T2, F, "Look at this shell. It has a ______ shape.", ["spiral"])),
  L("6a", E.parts("reading", "c4", T2, "Read and answer the questions.<br>Yesterday my friend Tom and I went to the new shopping centre. It's very big. There were a lot of people there. We walked around the shops and looked at many things. Tom wanted to buy a new comic book, but the book shop closed early that day. Later, we had lunch. We had some cheese pizza. After that, we had some ice cream. It was great! We were very tired when we got home, but it was a great day.", [
    { k: "text", q: "1 Where were the boys yesterday?", model: "They were at the new shopping centre." },
    { k: "text", q: "2 Were there a lot of people there?", model: "Yes, there were." },
    { k: "text", q: "3 What did Tom buy?", model: "He didn't buy a comic book because the book shop closed early. (The answer written in the answered copy is \"He bought a blue T-shirt\", which is not in the text.)"  },
    { k: "text", q: "4 What did the boys do after they had lunch?", model: "They had some ice cream." }])),
  L("6a", E.fill("vocab", "c1", T3, "Look and read. Choose the correct word and write it on the line.<br>(gloves – helmet – bat – architect – racket – letters – painter – bridge)", "This person makes beautiful paintings.", ["painter"])),
  L("6a", E.fill("vocab", "c1", T3, "Look and read. Choose the correct word and write it on the line.<br>(gloves – helmet – bat – architect – racket – letters – painter – bridge)", "People wear this on their head when they go cycling.", ["helmet"])),
  L("6a", E.fill("vocab", "c1", T3, "Look and read. Choose the correct word and write it on the line.<br>(gloves – helmet – bat – architect – racket – letters – painter – bridge)", "You use this to hit the ball in table tennis.", ["bat"])),
  L("6a", E.fill("vocab", "c1", T3, "Look and read. Choose the correct word and write it on the line.<br>(gloves – helmet – bat – architect – racket – letters – painter – bridge)", "People and cars go over this to cross a river.", ["bridge"])),
  L("6a", E.fill("vocab", "c1", T3, "Look and read. Choose the correct word and write it on the line.<br>(gloves – helmet – bat – architect – racket – letters – painter – bridge)", "People write and send these to other people.", ["letters"])),
  L("ex", E.parts("lf", "c1", T3, "Read the text and choose the best answer.", [
    { k: "choice", q: "Iris: How often do you read comic books?  Mario:", o: ["Yes, I do.", "Twice a week.", "Yes. In the morning."], a: 1 },
    { k: "choice", q: "Iris: Which is your favourite comic book?  Mario:", o: ["I don't like them.", "It's nice.", "Toby and Spot."], a: 2 },
    { k: "choice", q: "Iris: Is that a comic book with a boy and his cat?  Mario:", o: ["Yes, that's right.", "No, it's not.", "Yes, I am."], a: 0 },
    { k: "choice", q: "Iris: Can I read it after you?  Mario:", o: ["I'm sorry. I forgot.", "I don't know.", "Of course."], a: 2 }])),
  L("6b", E.fill("vocab", "c1", T4, "Fill in the gaps with the suitable words from the box.<br>" + W6, "The Nile is the longest ______ in the world.", ["river"])),
  L("6b", E.fill("vocab", "c1", T4, "Fill in the gaps with the suitable words from the box.<br>" + W6, "A room has four ______.", ["walls"])),
  L("6b", E.fill("vocab", "c1", T4, "Fill in the gaps with the suitable words from the box.<br>" + W6, "Ronaldo is a ______ football player.", ["famous"])),
  L("6b", E.fill("vocab", "c1", T4, "Fill in the gaps with the suitable words from the box.<br>" + W6, "I like hiking on the ______.", ["mountains"])),
  L("6b", E.fill("vocab", "c1", T4, "Fill in the gaps with the suitable words from the box.<br>" + W6, "There is a ______ across the river.", ["bridge"]))
] };
