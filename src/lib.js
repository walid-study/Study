// أدوات بناء الأسئلة وتركيب الدروس (تُشغَّل بـ node، ولا تُحمَّل في الموقع)
const TF = ["صح", "خطأ"];
const Q = {
  mcq: (c, src, q, o, a, why) => ({ type: "mcq", c, src, items: [{ k: "choice", q, o, a, why }] }),
  tf: (c, src, q, a, fix) => ({ type: "tf", c, src, q: "حدّد إن كانت العبارة صحيحة أو خاطئة، وصحّح الخطأ إن وُجد.", items: [{ k: "choice", q, o: TF, a, fix }] }),
  term: (c, src, q, acc, show) => ({ type: "term", c, src, q: "اكتب المصطلح العلمي المناسب.", items: [{ k: "term", q, acc, show }] }),
  fill: (c, src, q, acc, show) => ({ type: "fill", c, src, q: "أكمل العبارة بالكلمة المناسبة.", items: [{ k: "term", q, acc, show }] }),
  essay: (c, src, q, model) => ({ type: "essay", c, src, items: [{ k: "text", q, model }] }),
  // سؤال من عدة أجزاء: parts = [{k:'choice'|'term'|'text', ...}]
  parts: (type, c, src, stem, parts, extra) => Object.assign({ type, c, src, q: stem, items: parts }, extra || {}),
  // جدول يكمله الطالب: rows = [[عنوان الصف, [إجابة العمود 1, إجابة العمود 2...]]]
  table: (c, src, stem, cols, rows) => ({ type: "table", c, src, q: stem, cols, items: rows.map(r => ({ k: "row", label: r[0], model: r[1] })) })
};
const norm = s => process.env.MATHSIG
  ? String(s).replace(/<[^>]+>/g, "").replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[−–—]/g, "-").replace(/[^\u0621-\u064Aa-zA-Z0-9+\-=*\/^<>√π×÷%,.()°]/g, "")
  : String(s).replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[^\u0621-\u064Aa-zA-Z0-9]/g, "");
const sig = q => norm((q.q || "") + q.items.map(i => (i.q || i.label || "") + (i.o ? i.o.join("") : "")).join(""));

function validate(lid, groups, CON) {
  const err = [];
  groups.forEach(g => g.qs.forEach(q => {
    if (!CON[q.c]) err.push(`${lid} ${q.id}: مفهوم غير معرّف ${q.c}`);
    q.items.forEach(it => {
      if (it.c && !CON[it.c]) err.push(`${lid} ${it.id}: مفهوم غير معرّف ${it.c}`);
      if (it.k === "choice" && !(Number.isInteger(it.a) && it.a >= 0 && it.a < it.o.length)) err.push(`${lid} ${it.id}: رقم الإجابة غير صحيح`);
      if (it.k === "multi" && !(Array.isArray(it.a) && it.a.every(x => x < it.o.length))) err.push(`${lid} ${it.id}: إجابات متعدّدة غير صحيحة`);
      if (it.k === "term" && !(it.acc && it.acc.length && it.show)) err.push(`${lid} ${it.id}: سؤال مصطلح بلا إجابة`);
      if ((it.k === "text") && !it.model) err.push(`${lid} ${it.id}: سؤال مقالي بلا إجابة نموذجية`);
      if (it.k === "row" && !(it.model && it.model.length === q.cols.length)) err.push(`${lid} ${it.id}: صف جدول ناقص`);
    });
  }));
  return err;
}

// يركّب مجموعات الدرس: أسئلة المصادر (حسب الأولوية) موزّعة بالتساوي ومخلوطة بتدريبات المحتوى، 25 سؤالاً في المجموعة تقريباً
function compose(lid, srcList, drills, per) {
  per = per || 25;
  // إزالة المكرّر تماماً، ودمج أسماء المصادر
  const seen = new Map(), uniq = [];
  srcList.slice().sort((a, b) => a.pri - b.pri).forEach(q => {
    const s = sig(q);
    if (seen.has(s)) { const o = seen.get(s); if (!o.src.includes(q.src)) o.src += "، " + q.src; return; }
    const c = JSON.parse(JSON.stringify(q)); seen.set(s, c); uniq.push(c);
  });
  const total = uniq.length + drills.length;
  const n = Math.max(1, Math.floor(total / per), Math.ceil(uniq.length / per));
  const G = Array.from({ length: n }, (_, i) => ({ n: i + 1, qs: [] }));
  uniq.forEach((q, i) => G[i % n].qs.push(Object.assign({ from: "s" }, q)));
  // نكمّل كل مجموعة بتدريبات حتى 25 سؤالاً بالضبط (تُهمل التدريبات الزائدة، ولا يُهمل أي سؤال من المصادر)
  let di = 0, used = 0;
  G.forEach(g => { while (g.qs.length < per && di < drills.length) { g.qs.push(Object.assign({ from: "d" }, drills[di++])); used++ } });
  // خلط: تتبادل أسئلة المصادر والتدريبات داخل المجموعة
  G.forEach(g => {
    const s = g.qs.filter(q => q.from === "s"), d = g.qs.filter(q => q.from === "d"), out = [];
    const r = Math.max(s.length, d.length);
    for (let i = 0; i < r; i++) { if (s[i]) out.push(s[i]); if (d[i]) out.push(d[i]) }
    g.qs = out;
  });
  const unused = drills.length - used;
  let sN = 0, dN = 0;
  G.forEach(g => g.qs.forEach(q => {
    const id = q.from + String(q.from === "s" ? ++sN : ++dN).padStart(2, "0"); delete q.from; delete q.pri; delete q.l;
    q.id = id; q.items.forEach((it, i) => { it.id = q.items.length > 1 ? id + "abcdefghijklmnop"[i] : id });
  }));
  return { groups: G, nSrc: uniq.length, nDrill: used, unused };
}
module.exports = { Q, TF, compose, validate, sig, norm };
