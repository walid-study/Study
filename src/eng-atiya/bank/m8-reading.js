// Unseen reading passages inside the Module 8 end-of-semester sheets (Mesaieed 5050 weeks 9, Andalus 5052/1010)
const M = "Mesaieed School: end-of-semester sheet 5050 (reading passage, week 9)", A = "Al-Andalus: Unit 8 test (sheets 5052 / 1010), reading passage";
const aliP = "Hello! My name is Ali. I go to Mesaieed School for Boys, and I am in year 4. I am very good at sports, but my favourite sport is football. Every day, I go to the club and practice for two hours. I also play for the school football team. I score many goals every match. I've got a gold medal and two silver medals. I like playing football because it is interesting and it's good for my health. My favourite football player is Messi. When I grow up, my parents want me to become a footballer.";
const omarP = "Hi Hassan, How are you? I live in a big house in Rayan with my family. My father is a teacher. He is 42 years old. My mother is a housewife. She works at home. I have a brother and a sister. My brother's name is Jassim. He is ten years old. My sister's name is Haya. She is seven years old. In summer, we always go to the beach. I like going to the beach because I can swim in the sea. My father catches fish. My mother cooks it. It is always delicious. We always have a nice holiday there. Your friend, Omar";
module.exports = { pri: 3, make: E => [
  { l: "ex", ...E.parts("reading", "c2", M, "Reading comprehension: read the passage and answer the questions.<br><i>" + aliP + "</i>", [
    { k: "choice", q: "1- What is the text MAINLY about?", o: ["Ali's family", "Ali's school day", "Ali's daily routine", "Ali's favourite sport"], a: 3, why: "The text is about football, his favourite sport." },
    { k: "choice", q: "2- Where does Ali practice football?", o: ["in the club", "in the street", "in the school yard", "in his house backyard"], a: 0, why: "'I go to the club and practice for two hours.'" },
    { k: "choice", q: "3- What does the underlined word 'parents' mean?", o: ["Uncle and aunt", "cousin and friend", "brother and sister", "father and mother"], a: 3, why: "parents = father and mother." },
    { k: "text", q: "4- Why does Ali like playing football?", model: "Because it is interesting and it's good for his health." },
    { k: "text", q: "5- What does Ali want to become when he grows up?", model: "He wants to become a footballer." }]) },
  { l: "ex", ...E.parts("reading", "c2", A, "Reading comprehension: read the passage and answer the questions.<br><i>" + omarP + "</i>", [
    { k: "choice", q: "1. What is the text MAINLY about?", o: ["school day", "football match", "visit to the zoo", "summer holiday"], a: 3, why: "They have a nice holiday at the beach." },
    { k: "choice", q: "2. How old is Omar's father?", o: ["forty", "forty-one", "forty-two", "forty-three"], a: 2, why: "'He is 42 years old.'" },
    { k: "choice", q: "3- How many sisters does Omar have?", o: ["one", "two", "three", "four"], a: 0, why: "Only Haya." },
    { k: "text", q: "4- Where does Omar's mother work?", model: "She works at home." },
    { k: "text", q: "5- Why does Omar like going to the beach?", model: "Because he can swim in the sea." }]) }
] };
