// الاستعمال: KID=faisal|nahla|atiya node src/islamic/build.js [رقم الدرس ...]  → يكتب lessons/<kid>-isl-<id>.js
const fs = require("fs"), path = require("path");
const { Q, compose, validate } = require("../lib");
const kid = process.env.KID || "faisal", dir = path.join(__dirname, "..", "islamic-" + kid);
const root = path.join(__dirname, "..", ".."), dsl = require("../dsl");
const banks = fs.readdirSync(path.join(dir, "bank")).filter(f => f.endsWith(".txt")).map(f => dsl.load(path.join(dir, "bank", f), { pri: 5, src: f }));
const want = process.argv.slice(2), files = fs.readdirSync(path.join(dir, "lessons")).filter(f => f.endsWith(".js"));
let bad = 0;
for (const f of files) {
  const lid = f.replace(".js", ""); if (want.length && !want.includes(lid)) continue;
  const Ls = require(path.join(dir, "lessons", f));
  const src = []; banks.forEach(b => b.make(Q).forEach(q => { const ls = Array.isArray(q.l) ? q.l : [q.l]; if (ls.includes(lid)) src.push(Object.assign({}, q, { pri: b.pri, l: lid })) }));
  const { groups, nSrc, nDrill, unused } = compose(lid, src, Ls.drills(Q), 25);
  const errs = validate(lid, groups, Ls.concepts); if (errs.length) { console.error(errs.join("\n")); bad++ }
  const raw = { L: { id: lid, title: Ls.title, unit: Ls.unit, pages: Ls.pages }, CON: Ls.concepts, CARDS: Ls.cards, GROUPS: groups, SUM: Ls.summary };
  fs.writeFileSync(path.join(root, "lessons", `${kid}-isl-${lid}.js`), `window.LESSONS = window.LESSONS || {};\nwindow.LESSONS["${kid}/isl/${lid}"] = ${JSON.stringify(raw)};\n`);
  console.log(`${lid}: ${nSrc} من المصادر + ${nDrill} تدريب = ${groups.map(g => g.qs.length).join(" + ")} سؤال في ${groups.length} مجموعات${unused ? ` (تدريبات غير مستعملة: ${unused})` : ''}`);
}
process.exit(bad ? 1 : 0);
