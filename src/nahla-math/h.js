// أدوات مساعدة لبنوك الكتاب (نهلة): اختيار من متعدد بموضع إجابة متغيّر، وإجابة قصيرة، وسؤال غير مؤكد
const { Q } = require("./lib");
const { m } = require("./lib");
let k = 0;
const mc = (c, src, q, right, wrongs, why) => { const o = wrongs.slice(), p = (k++) % (o.length + 1); o.splice(p, 0, right); return Q.mcq(c, src, q, o, p, why || "") };
const num = (c, src, q, acc, show) => ({ type: "term", c, src, q: "", items: [{ k: "term", q, acc, show: show || acc[0] }] });
const ess = (c, src, q, model) => Q.essay(c, src, q, model);
const unv = (q, note) => Object.assign(q, { unv: note });
const L = (l, q) => Object.assign({ l }, q);
module.exports = { Q, m, mc, num, ess, unv, L };
