// الاستعمال: node src/build.js [رقم الدرس ...]  → يكتب lessons/nahla-sci-<id>.js

const fs = require("fs"), path = require("path");
const { Q, compose, validate } = require("../lib");
const TYM = { term: "أجب بالقيمة أو بكلمة", fill: "أكمل", essay: "حلّ / وضّح / برّر" };
const root = path.join(__dirname, "..", ".."), dsl = require("../dsl"), banks = fs.readdirSync(path.join(__dirname, "bank")).filter(f => /\.(js|txt)$/.test(f)).map(f => f.endsWith(".js") ? require("./bank/" + f) : dsl.load(path.join(__dirname, "bank", f), { pri: 5, src: f }));
const want = process.argv.slice(2), files = fs.readdirSync(path.join(__dirname, "lessons")).filter(f => f.endsWith(".js"));
let bad = 0;
for (const f of files) {
  const lid = f.replace(".js", ""); if (want.length && !want.includes(lid)) continue;
  const Ls = require("./lessons/" + f);
  const src = []; banks.forEach(b => b.make(Q).forEach(q => { const ls = Array.isArray(q.l) ? q.l : [q.l]; if (ls.includes(lid)) src.push(Object.assign({}, q, { pri: b.pri, l: lid })) }));
  const { groups, nSrc, nDrill, unused } = compose(lid, src, Ls.drills(Q), 25);
  const errs = validate(lid, groups, Ls.concepts); if (errs.length) { console.error(errs.join("\n")); bad++ }
  const raw = { L: { id: lid, title: Ls.title, unit: Ls.unit, pages: Ls.pages }, TY: TYM, CON: Ls.concepts, CARDS: Ls.cards, GROUPS: groups, SUM: Ls.summary };
  const U = "(?:m\\/s|km\\/h|kg|km|N|m|s|h)";
  const W = x => `<bdi dir="ltr">${x}</bdi>`;
  const fix = t => t.split(/(<bdi[^>]*>.*?<\/bdi>)/).map(seg => seg.startsWith("<bdi") ? seg : seg
    .replace(new RegExp(`\\d+(?:\\.\\d+)?(?: ?[×÷+=] ?\\d+(?:\\.\\d+)?)+(?: ?${U}(?![A-Za-z\\/]))?`, "g"), W)
    .split(/(<bdi[^>]*>.*?<\/bdi>)/).map(s2 => s2.startsWith("<bdi") ? s2 : s2
      .replace(new RegExp(`\\d+(?:\\.\\d+)? ?${U}(?![A-Za-z\\/])`, "g"), W)
      .replace(/(?<![A-Za-z>])(?:m\/s|km\/h|kg|N)(?![A-Za-z\/<])/g, W)).join("")).join("");
  const LTR = t => typeof t === "string" ? fix(t) : Array.isArray(t) ? t.map(LTR) : t && typeof t === "object" ? Object.fromEntries(Object.entries(t).map(([k, v]) => [k, LTR(v)])) : t;
  fs.writeFileSync(path.join(root, "lessons", `nahla-sci-${lid}.js`), `window.LESSONS = window.LESSONS || {};\nwindow.LESSONS["nahla/sci/${lid}"] = ${JSON.stringify(LTR(raw))};\n`);
  console.log(`${lid}: ${nSrc} من المصادر + ${nDrill} تدريب = ${groups.map(g => g.qs.length).join(" + ")} سؤال في ${groups.length} مجموعات${unused ? ` (تدريبات غير مستعملة: ${unused})` : ''}`);
}
process.exit(bad ? 1 : 0);
