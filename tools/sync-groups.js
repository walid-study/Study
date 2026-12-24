// يزامن عدد المجموعات (groups) في catalog.js مع ملفات الدروس المبنية في lessons/. الاستعمال: node tools/sync-groups.js
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const cnt = {};
global.window = {};
for (const f of fs.readdirSync(path.join(root, "lessons")).filter(f => f.endsWith(".js"))) {
  window.LESSONS = {}; require(path.join(root, "lessons", f));
  for (const [k, v] of Object.entries(window.LESSONS)) if (v.GROUPS) cnt[k] = v.GROUPS.length;
}
const lines = fs.readFileSync(path.join(root, "catalog.js"), "utf8").split("\n");
let kid = "", sub = "", changed = 0, lastId = "";
const out = lines.map(l => {
  let m;
  if ((m = l.match(/^  (faisal|nahla|atiya): \{/))) kid = m[1];
  else if ((m = l.match(/^    (sci|eng|math|soc|isl|ar|comp|cs): \{/))) sub = m[1];
  else if (kid && sub && (m = l.match(/^\s*"id": "([^"]+)",?\s*$/))) { lastId = m[1]; return l }
  else if (kid && sub && lastId && (m = l.match(/^(\s*"groups": )(\d+)(,?)\s*$/))) {
    const n = cnt[`${kid}/${sub}/${lastId}`]; if (n && n !== +m[2]) { changed++; return `${m[1]}${n}${m[3]}` } return l;
  }
  else if (kid && sub) return l.replace(/\{ id: "([^"]+)"([^}]*?)groups: (\d+)/g, (all, id, mid, g) => {
    const n = cnt[`${kid}/${sub}/${id}`]; if (n && n !== +g) { changed++; return `{ id: "${id}"${mid}groups: ${n}` } return all;
  });
  return l;
});
fs.writeFileSync(path.join(root, "catalog.js"), out.join("\n"));
console.log("updated", changed, "lesson group counts");
