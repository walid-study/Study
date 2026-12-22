// قارئ بنوك الأسئلة النصّية: كل سطر سؤال، الحقول مفصولة بـ " | " والخيارات بـ " ;; "
// الصيغة:  الدرس | النوع | المفهوم | نص السؤال | ...   (النص بين { } يُكتب من اليسار لليمين)
//   mcq  | ... | خيار ;; خيار ;; خيار | رقم الإجابة (1 يعني الأول) | التعليل
//   tf   | ... | العبارة | ص أو خ | التصحيح
//   num  | ... | السؤال | إجابة مقبولة ;; إجابة ;; ... | الإجابة المعروضة   (إجابة قصيرة: رقم أو معادلة)
//   essay| ... | السؤال | الإجابة النموذجية
//   سؤال إجابته غير مؤكدة: أضف  | unv=سبب الشك  (يظهر في لوحة الأهل ومفتاح الطباعة فقط، وليس للطالب)
//   مثال صورة: أضف في آخر السطر  | img=img/xxx.jpg
// الأسطر التي تبدأ بـ # أو @ للتعليقات والإعدادات: @src نص المصدر  ،  @pri رقم الأولوية
const fs = require("fs");
const { Q } = require("./lib");
const m = s => `<bdi dir="ltr">${s}</bdi>`;
const fx = s => s.replace(/\{([^{}]+)\}/g, (_, e) => m(e));
function load(file, defaults) {
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  let src = defaults.src, pri = defaults.pri; const out = [];
  lines.forEach((ln, i) => {
    ln = ln.trim(); if (!ln || ln.startsWith("#")) return;
    if (ln.startsWith("@src ")) { src = ln.slice(5).trim(); return }
    if (ln.startsWith("@pri ")) { pri = +ln.slice(5); return }
    const f = ln.split(" | ").map(x => x.trim()); let img = null;
    const im = f.findIndex(x => x.startsWith("img=")); if (im > 0) { img = f[im].slice(4); f.splice(im, 1) }
    let unv = null; const uv = f.findIndex(x => x.startsWith("unv=")); if (uv > 0) { unv = f[uv].slice(4); f.splice(uv, 1) }
    const [L, ty, c] = f; let q;
    try {
      if (ty === "mcq") { const o = f[4].split(" ;; ").map(fx), a = +f[5] - 1; if (!(a >= 0 && a < o.length)) throw new Error("إجابة"); q = Q.mcq(c, src, fx(f[3]), o, a, f[6] ? fx(f[6]) : "") }
      else if (ty === "tf") q = Q.tf(c, src, fx(f[3]), f[4] === "ص" ? 0 : 1, f[5] ? fx(f[5]) : "")
      else if (ty === "num") q = { type: "term", c, src, q: "", items: [{ k: "term", q: fx(f[3]), acc: f[4].split(" ;; "), show: fx(f[5] || f[4].split(" ;; ")[0]) }] }
      else if (ty === "essay") q = Q.essay(c, src, fx(f[3]), fx(f[4]))
      else throw new Error("نوع");
    } catch (e) { throw new Error(`${file}:${i + 1}: ${e.message}: ${ln.slice(0, 60)}`) }
    if (img) q.img = img;
    if (unv) q.unv = fx(unv);
    out.push(Object.assign({ l: L.split(",").map(s => s.trim()) }, q, { l: L.split(",").map(s => s.trim()) }));
  });
  return { pri, make: () => out };
}
module.exports = { load, m, fx };
