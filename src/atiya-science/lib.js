// أدوات أسئلة الرياضيات: المعادلات تُكتب من اليسار إلى اليمين داخل النص العربي
const { Q, TF } = require("../lib");
const m = s => `<bdi dir="ltr">${s}</bdi>`;
const img = (p, q) => Object.assign(q, { img: p });
// جواب قيمة أو نقطة: يُقبل كل شكل شائع للكتابة (الإحداثيات تُطبَّع: تُهمل الأقواس والفواصل والمسافات)
const pairAcc = (x, y) => [`${x}${y}`, `x=${x}y=${y}`, `x=${x}و y=${y}`];
const ans = (c, src, q, acc, show) => ({ type: "term", c, src, q: "", items: [{ k: "term", q, acc, show }] });
module.exports = { Q, TF, m, img, pairAcc, ans };
