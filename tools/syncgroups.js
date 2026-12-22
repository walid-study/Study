// يزامن عدد المجموعات ("groups") في catalog.js مع ملفات lessons/ بعد إعادة البناء. الاستعمال: node tools/syncgroups.js [مادة ...]  (مثال: eng soc isl ar؛ بلا وسائط = الكل)
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, ".."), file = path.join(root, "catalog.js"), only = process.argv.slice(2);
const lines = fs.readFileSync(file, "utf8").split("\n");
let kid = null, sid = null, lid = null, inPlan = false, n = 0;
lines.forEach((ln, i) => {
  if (ln.startsWith("window.PLAN")) inPlan = true; else if (ln.startsWith("window.REFS")) inPlan = false;
  if (!inPlan) return;
  let m;
  if ((m = ln.match(/^  "(\w+)": \{$/))) kid = m[1];
  else if ((m = ln.match(/^    "(\w+)": \{$/))) sid = m[1];
  else if ((m = ln.match(/^ {12}"id": "([^"]+)",$/))) lid = m[1];
  else if ((m = ln.match(/^( {12}"groups": )(\d+)$/)) && kid && sid && lid && (!only.length || only.includes(sid))) {
    const f = path.join(root, "lessons", `${kid}-${sid}-${lid}.js`); if (!fs.existsSync(f)) return;
    const w = { LESSONS: {} }; vm.runInContext(fs.readFileSync(f, "utf8"), vm.createContext({ window: w }));
    const g = w.LESSONS[`${kid}/${sid}/${lid}`].GROUPS.length;
    if (+m[2] !== g) { console.log(`${kid}/${sid}/${lid}: ${m[2]} → ${g}`); lines[i] = m[1] + g; n++ }
  }
});
if (n) fs.writeFileSync(file, lines.join("\n"));
console.log(n ? `حُدّث ${n} درسًا` : "لا تغيير");
