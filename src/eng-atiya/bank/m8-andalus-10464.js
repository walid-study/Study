// Module 8: Andalus 2025-26 Unit 8 test with key (almanahj 10464). Items not already in m8-sheets.
const S = "Al-Andalus: Unit 8 test 2025-26 (almanahj 10464)";
const L = (l, q) => Object.assign({ l }, q);
const M1 = "Read and match.<br>1- What is the matter? 2- Which animal has got many legs? 3- Are you going to visit the wildlife park? 4- What are you going to be in the future? 5- What is the fastest animal in the world?";
const M2 = "Read and match.<br>1- I have got a toothache. 2- I'm tired, what should I do? 3- Who is the tallest person in your family? 4- Is Majed going to buy a new car? 5- Where are you going next week?";
module.exports = { pri: 3, make: E => [
  L("8b", E.parts("lf", "c3", S, M1, [
    { k: "choice", q: "1- What is the matter?", o: ["a spider", "a cheetah", "a teacher", "No, I am not.", "I've got an earache."], a: 4 },
    { k: "choice", q: "2- Which animal has got many legs?", o: ["a spider", "a cheetah", "a teacher", "No, I am not.", "I've got an earache."], a: 0 },
    { k: "choice", q: "3- Are you going to visit the wildlife park?", o: ["a spider", "a cheetah", "a teacher", "No, I am not.", "I've got an earache."], a: 3 },
    { k: "choice", q: "4- What are you going to be in the future?", o: ["a spider", "a cheetah", "a teacher", "No, I am not.", "I've got an earache."], a: 2 },
    { k: "choice", q: "5- What is the fastest animal in the world?", o: ["a spider", "a cheetah", "a teacher", "No, I am not.", "I've got an earache."], a: 1 }])),
  L("8c", E.parts("lf", "c3", S, M2, [
    { k: "choice", q: "1- I have got a toothache.", o: ["my father", "Yes, he is.", "to the library", "go to the dentist", "You should sleep."], a: 3 },
    { k: "choice", q: "2- I'm tired, what should I do?", o: ["my father", "Yes, he is.", "to the library", "go to the dentist", "You should sleep."], a: 4 },
    { k: "choice", q: "3- Who is the tallest person in your family?", o: ["my father", "Yes, he is.", "to the library", "go to the dentist", "You should sleep."], a: 0 },
    { k: "choice", q: "4- Is Majed going to buy a new car?", o: ["my father", "Yes, he is.", "to the library", "go to the dentist", "You should sleep."], a: 1 },
    { k: "choice", q: "5- Where are you going next week?", o: ["my father", "Yes, he is.", "to the library", "go to the dentist", "You should sleep."], a: 2 }])),
  L("8f", E.ch("phonics", "c1", S, "Which word has the same middle sound as 'head'?", "tea / peas / meat / bread", ["tea", "peas", "meat", "bread"], 3, "'head' and 'bread' have the short /e/ sound.")),
  L("8f", E.ch("phonics", "c1", S, "Which word has the same middle sound as 'look'?", "old / sofa / book", ["old", "sofa", "book"], 2, "'look' and 'book' have the /ʊ/ sound.")),
] };
