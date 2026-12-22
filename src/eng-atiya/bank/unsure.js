// أسئلة مستبعدة سابقًا لأن إجابتها غير مؤكدة (كل الخيارات تشترك في نفس الصوت): أُعيدت بطلب وليد (2026-12-22) بعلامة «غير مؤكدة»
const L = (l, q) => Object.assign({ l }, q);
module.exports = { pri: 5, make: E => { const U = E.U, O = "Omar Bin Al-Khattab Model School (Module 7 enrichment booklet, Afedni 4725)", Z = "Afedni 4727 (enrichment sheets, answered copy)", C = "Choose the correct word.";
  const N = "All the options share the same vowel sound (/eə/), so the sheet's intended answer is unclear and the sheet has no key. We chose by spelling pattern. Ask the teacher.";
  return [
  L("7e", U(N, E.ch("vocab", "c2", O, C, "Which word has the same blend sound as the word (pear)?", ["bear", "there", "chair", "where"], 0))),
  L("7e", U(N, E.ch("vocab", "c2", O, C, "Which word has the same blend sounds as the word (chair)?", ["pear", "hair", "there", "where"], 1))),
  L("7e", U(N, E.ch("vocab", "c2", Z, C, "Which word doesn't belong?", ["chair", "pear", "hair", "fair"], 1))),
  L("7e", U(N, E.ch("vocab", "c2", Z, C, "Which word has the same middle sound as \"pear\"?", ["fear", "chair", "hair", "fair"], 1)))
  ] } };
