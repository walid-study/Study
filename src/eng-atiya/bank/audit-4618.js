// Coverage audit: Afedni 4618 (Mesaieed remedial, Grade 4, week 7 reading "Doha Corniche") - passage missing from the first build
const S = "Mesaieed 2025-2026 (remedial exercises, Afedni 4618)";
const L = (l, q) => Object.assign({ l }, q);
module.exports = { pri: 3, make: E => [
  L("ex", E.parts("reading", "c2", S, "Read the passage and answer the questions.<br>The Doha Corniche runs several kilometers along Doha Bay. The Corniche starts near the Museum of Islamic Art. You will see plenty of beautiful parks with tall trees and green grass. People like to ride their bikes, run or walk and have family picnics there. On the way along you will see famous places in Doha: the Sheraton Hotel, the National Theatre and the Doha Tower. You can get on a <u>dhow</u>. It is a traditional boat of the Gulf. In the evenings, the Corniche comes alive with people. They love to go there to meet their friends and enjoy a cup of coffee or tea together.", [
    { k: "choice", q: "1 What is the text MAINLY about?", o: ["the café in Doha", "the beach in Doha", "the Corniche in Doha", "the swimming club in Doha"], a: 2 },
    { k: "choice", q: "2 What does the underlined word \"a dhow\" mean?", o: ["car", "bus", "boat", "plane"], a: 2 },
    { k: "text", q: "3 What can people do at the Doha Corniche?", model: "They can ride their bikes, run or walk and have family picnics there." },
    { k: "text", q: "4 What buildings can you see there?", model: "The Sheraton Hotel, the National Theatre and the Doha Tower." }]))
] };
