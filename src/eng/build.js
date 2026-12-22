// الاستعمال: [KID=nahla|atiya] node src/eng/build.js [رقم الدرس ...]  → يكتب lessons/faisal-eng-<id>.js
const fs = require("fs"), path = require("path");
const { compose, validate } = require("../lib");
const { E, TY } = require("./lib");
const kid = process.env.KID || "faisal", D = kid === "faisal" ? __dirname : path.join(__dirname, "..", "eng-" + kid);
const root = path.join(__dirname, "..", ".."), banks = fs.readdirSync(path.join(D, "bank")).filter(f => f.endsWith(".js")).map(f => require(path.join(D, "bank", f)));
const want = process.argv.slice(2), files = fs.readdirSync(path.join(D, "lessons")).filter(f => f.endsWith(".js"));
let bad = 0;
// قسم التدريب للاختبار: المفهوم حسب نوع السؤال
const EXC = { lf: "c1", reading: "c2", vocab: "c3", grammar: "c4", writing: "c4" };
for (const f of files) {
  const lid = f.replace(".js", ""); if (want.length && !want.includes(lid)) continue;
  const Ls = require(path.join(D, "lessons", f));
  const src = []; banks.forEach(b => b.make(E).forEach(q => { const ls = Array.isArray(q.l) ? q.l : [q.l]; if (ls.includes(lid)) src.push(Object.assign({}, q, { pri: b.pri, l: lid }, lid === "ex" ? { c: EXC[q.type] } : {})) }));
  // نفس جملة السؤال في مصدرين = سؤال مكرّر (حتى لو اختلفت التعليمات أو عدد الخيارات): نُبقي الأعلى أولوية ونضيف اسم المصدر
  const key = q => q.items.map(i => String(i.q || "").toLowerCase().replace(/<[^>]+>/g, "").replace(/\([^)]*\)/g, "").replace(/[^a-z0-9]/g, "")).join("|") + (q.items.length > 1 ? String(q.q).toLowerCase().replace(/[^a-z]/g, "").slice(0, 200) : "");
  const kept = new Map(), dd = [];
  src.sort((a, b) => a.pri - b.pri).forEach(q => { const k = key(q); if (k.replace(/\|/g, "").length < 12) { dd.push(q); return } const o = kept.get(k); if (o) { if (!o.src.includes(q.src)) o.src += "، " + q.src; return } const c = Object.assign({}, q); kept.set(k, c); dd.push(c) });
  src.length = 0; src.push(...dd);
  const { groups, nSrc, nDrill, unused } = compose(lid, src, Ls.drills ? Ls.drills(E) : [], 25);
  const errs = validate(lid, groups, Ls.concepts); if (errs.length) { console.error(errs.join("\n")); bad++ }
  const raw = { L: { id: lid, title: Ls.title, unit: Ls.unit, pages: Ls.pages, lang: "en" }, TY, CON: Ls.concepts, CARDS: Ls.cards, GROUPS: groups, SUM: Ls.summary };
  fs.writeFileSync(path.join(root, "lessons", `${kid}-eng-${lid}.js`), `window.LESSONS = window.LESSONS || {};\nwindow.LESSONS["${kid}/eng/${lid}"] = ${JSON.stringify(raw)};\n`);
  console.log(`${lid}: ${nSrc} من المصادر + ${nDrill} تدريب = ${groups.map(g => g.qs.length).join(" + ")} سؤال في ${groups.length} مجموعات${unused ? ` (تدريبات غير مستعملة: ${unused})` : ''}`);
}
process.exit(bad ? 1 : 0);
