// أدوات أسئلة مادة الإنجليزي (تُشغَّل بـ node). نوع السؤال = قسم الاختبار حسب المواصفات
// lf: Language Functions · vocab: Vocabulary · grammar: Grammar · reading: Reading · writing: Writing
const TY = { lf: "Language Functions", vocab: "Vocabulary", grammar: "Grammar", reading: "Reading", writing: "Writing" };
// U: يعلّم السؤال «إجابة غير مؤكدة» (يظهر لوحة الأهل ومفتاح الطباعة فقط) ويضع سبب الشك
const U = (note, q) => Object.assign(q, { unv: note });
const E = {
  U,
  // اختيار من متعدد: ins = تعليمات السؤال كما في المصدر
  ch: (t, c, src, ins, q, o, a, why) => ({ type: t, abc: true, c, src, q: ins, items: [{ k: "choice", q, o, a, why }] }),
  // إكمال بكلمة/عبارة: acc = الإجابات المقبولة، show = الإجابة المعروضة
  fill: (t, c, src, ins, q, acc, show) => ({ type: t, c, src, q: ins, items: [{ k: "term", q, acc: [].concat(acc), show: show || [].concat(acc)[0] }] }),
  // إجابة مكتوبة يقيّمها الطالب بنفسه مقارنة بالإجابة النموذجية
  wr: (t, c, src, ins, q, model) => ({ type: t, c, src, q: ins, items: [{ k: "text", q, model }] }),
  // سؤال من عدة أجزاء (قطعة قراءة أو صِل): parts = [{k:'choice',q,o,a}|{k:'term',q,acc,show}|{k:'text',q,model}]
  parts: (t, c, src, stem, parts) => ({ type: t, abc: true, c, src, q: stem, items: parts.map(p => Object.assign({}, p, p.k === "term" ? { acc: [].concat(p.acc), show: p.show || [].concat(p.acc)[0] } : {})) })
};
module.exports = { E, TY };
