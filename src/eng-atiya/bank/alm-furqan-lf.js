// Furqan "دعم وإثراء" 2022-23 and 2023-24 (almanahj 2323, 3963): Language Functions matching sets, keys by us (unv).
const S = "Al-Furqan: Mid of 2nd semester Test (1) 2022-23 / 2023-24 (almanahj 2323, 3963)";
const L = (l, q) => Object.assign({ l }, q);
const M1 = "Read and match.<br>1- Whose ball is this? 2- Where can you buy bread? 3- What was the weather like in London? 4- What is Jassim going to do next Friday?";
const M2 = "Read and match.<br>1- How was the toy shop? 2- What did Ali do last week? 3- What was the weather like in London? 4- Was Omar at the sports centre yesterday?";
const O1 = ["go to the airport", "hot and sunny", "at the bakery", "It is mine."];
const O2 = ["It was windy.", "It was great.", "No, he wasn't.", "He played tennis."];
module.exports = { pri: 3, make: E => [
  L("7a", E.parts("lf", "c3", S, M1, [
    { k: "choice", q: "1- Whose ball is this?", o: O1, a: 3 },
    { k: "choice", q: "2- Where can you buy bread?", o: O1, a: 2 },
    { k: "choice", q: "3- What was the weather like in London?", o: O1, a: 1 },
    { k: "choice", q: "4- What is Jassim going to do next Friday?", o: O1, a: 0 }])),
  L("6a", E.parts("lf", "c3", S, M2, [
    { k: "choice", q: "1- How was the toy shop?", o: O2, a: 1 },
    { k: "choice", q: "2- What did Ali do last week?", o: O2, a: 3 },
    { k: "choice", q: "3- What was the weather like in London?", o: O2, a: 0 },
    { k: "choice", q: "4- Was Omar at the sports centre yesterday?", o: O2, a: 2 }]))
] };
