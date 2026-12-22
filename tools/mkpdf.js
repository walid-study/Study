// يبني ملفات PDF: ملخص كل درس، وملخص كل وحدة، وملخص النطاق كله، ونسخ طباعة المجموعات (مع مفتاح الإجابات)
// الاستعمال: (python3 -m http.server 8772 &) ثم: node tools/mkpdf.js [sci|eng|math] [faisal|nahla|atiya]   (يحدّث pdf/ ويدمج روابط المادة في pdfs.js)
const fs = require("fs"), path = require("path"), vm = require("vm");
const { chromium } = require("/opt/node-tools/node_modules/playwright");
const root = path.join(__dirname, ".."), out = path.join(root, "pdf"); fs.mkdirSync(out, { recursive: true });
const sandbox = { window: {} }; vm.createContext(sandbox); vm.runInContext(fs.readFileSync(path.join(root, "catalog.js"), "utf8"), sandbox);
const W = sandbox.window, sid = process.argv[2] || "sci", kid = process.argv[3] || "faisal", P = kid === "faisal" ? sid : `${kid}-${sid}`, plan = W.PLAN[kid][sid], EN = plan.lang === "en";
const ONLY = process.env.ONLY ? new Set(process.env.ONLY.split(",")) : null; // ONLY="8-1,8-2": يعيد بناء ملفات هذه الدروس فقط (نسخ الطباعة + ملخص الدرس) ويحافظ على باقي الروابط
const lessons = plan.units.flatMap(u => u.lessons.filter(l => l.ready && (!ONLY || ONLY.has(l.id))).map(l => ({ unit: u, ...l })));
const AR = EN ? ["A", "B", "C", "D", "E", "F", "G", "H"] : ["أ", "ب", "ج", "د", "هـ", "و", "ز", "ح"];
const css = `@page{size:A4;margin:14mm 12mm}body{font-family:Tajawal,"Noto Naskh Arabic","Noto Sans Arabic",sans-serif;direction:${EN ? "ltr" : "rtl"};font-size:13.5pt;line-height:1.7;color:#111}
h1{font-size:17pt;margin:0}h2{font-size:13pt;margin:2px 0 8px;color:#333;font-weight:600}.hd{border-bottom:2px solid #333;padding-bottom:6px;margin-bottom:10px}
.who{display:flex;gap:30px;margin-top:6px;font-size:12pt}.q{break-inside:avoid;margin:0 0 12px;padding:6px 0;border-bottom:1px dashed #bbb;overflow:hidden}
.n{font-weight:700;margin-inline-end:8px;float:${EN ? "left" : "right"}}.opts{display:grid;grid-template-columns:1fr 1fr;gap:2px 20px;margin-block:4px 0;margin-inline:0 18px}.ln{border-bottom:1px solid #777;height:28px}
table{border-collapse:collapse;width:100%;margin-top:6px}td,th{border:1px solid #555;padding:6px;vertical-align:top}th{background:#eee}td.e{height:46px}
img{max-height:200px;display:block;margin:6px auto;max-width:100%}.part{margin-block:4px 0;margin-inline:18px 0}.box{display:inline-block;width:16px;height:16px;border:1.5px solid #333;margin-left:6px;vertical-align:middle}
.ans{color:#0a5a2a;font-weight:600}.src{font-size:10pt;color:#666}`;
const fixSym = s => s.replace(/\s?ﷺ/g, " صلى الله عليه وسلم").replace(/\s?ﷻ/g, " عز وجل"); // رمزا ﷺ وﷻ لا يظهران في خط الـ PDF
const fixDom = () => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) n.nodeValue = n.nodeValue.replace(/\s?ﷺ/g, " صلى الله عليه وسلم").replace(/\s?ﷻ/g, " عز وجل") };
const lines = n => '<div class="ln"></div>'.repeat(n);
function item(it, Q, key) {
  const q = it.q && it.k !== "row" ? `<div>${it.q}</div>` : "";
  if (it.k === "choice") {
    if (it.o.length === 2 && it.o[0] === "صح") return `<div>${it.q} &nbsp; ( &nbsp;&nbsp;&nbsp; )</div>` + (key ? `<div class="ans">${it.o[it.a]}${it.fix ? " · التصحيح: " + it.fix : ""}</div>` : '<div class="src">إذا كانت خاطئة فصحّحها:</div>' + lines(1));
    return q + `<div class="opts">${it.o.map((o, i) => `<div>${key && i === it.a ? '<b class="ans">✔ ' : ""}${AR[i]}) ${o}${key && i === it.a ? "</b>" : ""}</div>`).join("")}</div>`;
  }
  if (it.k === "multi") return q + `<div class="opts">${it.o.map((o, i) => `<div><span class="box">${key && it.a.includes(i) ? "✔" : ""}</span>${o}</div>`).join("")}</div>`;
  if (it.k === "term") return q + (key ? `<div class="ans">${it.show}</div>` : lines(1));
  if (it.k === "text") return q + (key ? `<div class="ans">${it.model}</div>` : lines(it.model.length > 110 ? 4 : 3));
  return "";
}
function question(Q, i, key) {
  let h = `<div class="q"><span class="n">${i}.</span>`;
  if (Q.q) h += `<b>${Q.q}</b>`; if (Q.img) h += `<img src="file://${root}/${Q.img}">`;
  const rows = Q.items.filter(x => x.k === "row");
  if (rows.length) h += `<table><tr><th></th>${Q.cols.map(c => `<th>${c}</th>`).join("")}</tr>${rows.map(r => `<tr><th>${r.label}</th>${Q.cols.map((c, j) => `<td class="e">${key ? `<span class="ans">${r.model[j]}</span>` : ""}</td>`).join("")}</tr>`).join("")}</table>`;
  const rest = Q.items.filter(x => x.k !== "row"), multi = rest.length > 1;
  rest.forEach((it, j) => { h += `<div class="${multi || Q.q ? "part" : ""}">${multi ? `<b>${"abcdefgh"[j]}.</b> ` : ""}${item(it, Q, key)}</div>` });
  if (key && Q.unv) h += `<div class="src" style="color:#a15c00;font-weight:700">${EN ? "⚠ UNVERIFIED answer" : "⚠ إجابة غير مؤكدة"}: ${Q.unv}</div>`;
  if (key) h += `<div class="src">${EN ? "Source" : "المصدر"}: ${Q.src}</div>`;
  return h + "</div>";
}
const page = (L, g, key) => EN
  ? `<!DOCTYPE html><html lang="en" dir="ltr"><meta charset="utf-8"><style>${css}</style><body><div class="hd"><h1>${key ? "Answer key: " : ""}${L.title}</h1><h2>Grade ${({faisal:8,nahla:6,atiya:4})[kid]} English · Group ${g.n} (${g.qs.length} questions)</h2>${key ? "" : '<div class="who"><span>Name: ....................................</span><span>Date: ..................</span><span>Mark: ........</span></div>'}</div>${g.qs.map((Q, i) => question(Q, i + 1, key)).join("")}</body></html>`
  : `<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><style>${css}</style><body><div class="hd"><h1>${key ? "مفتاح الإجابات: " : ""}الدرس <span dir="ltr">${L.id}</span>: ${L.title}</h1><h2>${plan.subj || "علوم الصف الثامن"} · المجموعة ${g.n} (${g.qs.length} سؤالاً)</h2>${key ? "" : '<div class="who"><span>الاسم: ....................................</span><span>التاريخ: ..................</span><span>الدرجة: ........</span></div>'}</div>${g.qs.map((Q, i) => question(Q, i + 1, key)).join("")}</body></html>`;
(async () => {
  const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--allow-file-access-from-files"] });
  const p = await b.newPage({ viewport: { width: 800, height: 1100 } }), keys = {};
  const opt = { format: "A4", printBackground: true, margin: { top: "10mm", bottom: "10mm", left: "8mm", right: "8mm" } };
  // نسخ الطباعة
  for (const l of lessons) {
    const sb = { window: {} }; vm.createContext(sb); vm.runInContext(fs.readFileSync(path.join(root, "lessons", `${kid}-${sid}-${l.id}.js`), "utf8"), sb);
    const raw = sb.window.LESSONS[`${kid}/${sid}/${l.id}`];
    for (const g of raw.GROUPS) for (const key of [0, 1]) {
      const f = path.join(out, `${P}-${l.id}-g${g.n}${key ? "-key" : ""}.html`); fs.writeFileSync(f, fixSym(page(raw.L, g, key)));
      await p.goto("file://" + f); await p.waitForTimeout(500);
      const pf = `${P}-${l.id}-g${g.n}${key ? "-key" : ""}.pdf`;
      await p.pdf({ path: path.join(out, pf), format: "A4", printBackground: true, margin: { top: "12mm", bottom: "12mm", left: "10mm", right: "10mm" }, displayHeaderFooter: true, headerTemplate: "<span></span>", footerTemplate: '<div style="font-size:9px;width:100%;text-align:center"><span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
      fs.unlinkSync(f); keys[`${kid}/${sid}/${l.id}-g${g.n}${key ? "-key" : ""}`] = "pdf/" + pf;
    }
  }
  // الملخصات
  await p.goto("http://localhost:8772/"); await p.waitForTimeout(800); await p.click(`[data-kid=${kid}]`); await p.waitForTimeout(300);
  await p.emulateMedia({ media: "print", colorScheme: "light" });
  for (const l of lessons) {
    await p.evaluate(h => location.hash = h, `#${sid}-${l.id}-sum`); await p.waitForTimeout(800);
    await p.evaluate(fixDom); await p.pdf({ ...opt, path: path.join(out, `${P}-${l.id}.pdf`) }); keys[`${kid}/${sid}/${l.id}`] = `pdf/${P}-${l.id}.pdf`;
  }
  await p.evaluate(h => location.hash = h, `#${sid}-sum`); await p.waitForTimeout(800);
  for (const u of ONLY ? [] : plan.units) {
    if (!u.lessons.some(l => l.ready)) continue;
    await p.evaluate(id => document.querySelector(`[data-l="u${id}"]`).click(), u.id); await p.waitForTimeout(900);
    await p.evaluate(fixDom); await p.pdf({ ...opt, path: path.join(out, `${P}-u${u.id}.pdf`) }); keys[`${kid}/${sid}/u${u.id}`] = `pdf/${P}-u${u.id}.pdf`;
  }
  if (!ONLY) { await p.evaluate(() => document.querySelector('[data-l="exam"]').click()); await p.waitForTimeout(1200);
  await p.evaluate(fixDom); await p.pdf({ ...opt, path: path.join(out, `${P}-exam.pdf`) }); keys[`${kid}/${sid}/exam`] = `pdf/${P}-exam.pdf`; }
  await b.close();
  const sb2 = { window: {} }; vm.createContext(sb2); try { vm.runInContext(fs.readFileSync(path.join(root, "pdfs.js"), "utf8"), sb2) } catch (e) {}
  const all = Object.assign({}, sb2.window.PDFS || {}); if (!ONLY) Object.keys(all).forEach(k => { if (k.startsWith(`${kid}/${sid}/`)) delete all[k] }); Object.assign(all, keys);
  fs.writeFileSync(path.join(root, "pdfs.js"), "// يُولَّد تلقائياً بواسطة tools/mkpdf.js\nwindow.PDFS = " + JSON.stringify(all, null, 1) + ";\n");
  console.log(Object.keys(keys).length, "ملفات");
})();
