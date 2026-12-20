// Exam practice: unseen reading passages and general questions from the worksheets (not tied to one lesson)
const S = "Exam practice";
module.exports = {
  title: "Exam practice: unseen reading and general questions", unit: "Exam practice (Modules 5 & 6)", pages: "School worksheets and past papers",
  concepts: { c1: "Language Functions: everyday responses", c2: "Reading: unseen passages", c3: "Vocabulary: general words from the worksheets", c4: "Grammar: general practice" },
  cards: [
    { c: "c2", title: "How to answer an unseen reading passage",
      body: ["In the exam, the reading text is <b>new</b> (a web page, a leaflet or an article). The questions follow the same pattern every time:",
        "1. <b>What is the text MAINLY about?</b> → choose the answer that covers the <b>whole</b> text, not one paragraph. Read the title and the first sentence of each paragraph.",
        "2. <b>What does the underlined word mean?</b> → read the whole sentence (and the one before/after) and try each option in its place.",
        "3. <b>What does 'it / they / who' refer to?</b> → look at the noun just <b>before</b> the word.",
        "4. <b>According to paragraph (2)…</b> → go to that paragraph only, find the key word from the question, and copy the answer in a short, complete way.",
        "5. <b>True / False / Not Mentioned</b> → if the text says something different → F; if the text doesn't say it at all → NM."],
      between: "Scan first: read the questions, then look for the key words (names, numbers, dates) in the text. Answers to 'According to paragraph…' questions are always in that paragraph.",
      check: { q: "\"What is the text MAINLY about?\" The best answer:", o: ["covers the whole text", "is a detail from paragraph 1", "is the longest option", "is in the last sentence only"], a: 0, why: "The main idea covers the whole text." } },
    { c: "c1", title: "Everyday responses (from the worksheets)",
      table: { head: ["When someone says…", "You answer…"], rows: [["Do you know why the teacher hasn't arrived yet?", "Beats me. (= I don't know)"], ["My car broke down. / I failed my test.", "Sorry to hear that."], ["I passed my exam! / I won the race!", "Congratulations!"], ["I'm sad today.", "Cheer up!"], ["(meeting a friend after a long time)", "Long time no see!"], ["I'm visiting the new museum at the weekend.", "I hope you enjoy it there."], ["I'm really nervous about the exam tomorrow.", "Don't worry. You'll do well."], ["I can't find my school bag anywhere.", "Did you check your bedroom?"]] },
      between: "Read the WHOLE dialogue: the right answer must fit what A says <b>and</b> what comes after the blank.",
      check: { q: "A: My phone fell and broke. B: ______", o: ["Sorry to hear that.", "Congratulations!", "Long time no see.", "It's out of this world."], a: 0, why: "Bad news → Sorry to hear that." } }
  ],
  summary: {
    sections: [
      { h: "Unseen reading: question types", list: ["Main idea (MAINLY about) · word meaning · reference (it/they/who) · According to paragraph (n)… · True / False / Not Mentioned."] },
      { h: "Everyday responses", list: ["Beats me = I don't know · Sorry to hear that · Congratulations! · Cheer up! · Long time no see · I hope you enjoy it · Don't worry."] }
    ],
    between: ["Not Mentioned = the text doesn't say it.", "Always check the words after the blank in a dialogue."]
  },
  drills: E => []
};
