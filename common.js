// أدوات مشتركة بين روابط الأولاد ولوحة المتابعة: التصحيح، الحساب، ترميز النتيجة
window.C = (() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s || '').toLowerCase().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[−–—]/g, '-').replace(/[()\[\]]/g, '').replace(/[’‘`]/g, "'").replace(/[.,!?;:"]/g, '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/(^|\s)ال/g, '$1').replace(/\s+/g, '');
  const termOk = (it, v) => { const n = norm(v); return !!n && it.acc.some(a => n.includes(norm(a))) };
  function scoreItem(it, a, r, ov) {
    if (ov != null) return ov;
    if (a == null || a === '') return null;
    if (it.k === 'choice') return a === it.a ? 1 : 0;
    if (it.k === 'multi') return [...a].sort().join() === [...it.a].sort().join() ? 1 : 0;
    if (it.k === 'term') return termOk(it, a) ? 1 : 0;
    if (it.k === 'text' || it.k === 'row') return r == null ? null : r;
    return null;
  }
  // أنواع الأسئلة المشتركة
  const TY = { mcq: "اختيار من متعدد", table: "أكمل الجدول", tf: "صح وخطأ مع التصحيح", label: "سمِّ أجزاء الشكل", data: "تحليل بيانات", essay: "صِف / اشرح / وضّح / قارن", list: "اختر من القائمة", term: "المصطلح العلمي", fill: "أكمل العبارة", short: "إجابة قصيرة", match: "صِل", order: "رتّب" };
  // يبني بيانات الدرس من الملف الخام (lessons/*.js)
  function buildLesson(raw) {
    const D = { L: raw.L, CARDS: raw.CARDS, GROUPS: raw.GROUPS, CON: raw.CON, TY: Object.assign({}, TY, raw.TY || {}), SUM: raw.SUM, ITEMS: [], QBY: {} };
    D.GROUPS.forEach(g => g.qs.forEach(q => { D.QBY[q.id] = q; q.g = g.n; q.items.forEach(it => D.ITEMS.push(Object.assign({ qid: q.id, g: g.n, type: q.type, cc: it.c || q.c, src: q.src }, it))) }));
    D.ITEM = Object.fromEntries(D.ITEMS.map(i => [i.id, i]));
    D.gItems = n => D.ITEMS.filter(i => i.g === n);
    D.rightAns = it => it.k === 'choice' ? it.o[it.a] + (it.fix ? ' · التصحيح: ' + it.fix : '') : it.k === 'multi' ? it.a.map(i => it.o[i]).join(' و') : it.k === 'term' ? it.show : it.k === 'row' ? D.QBY[it.qid].cols.map((c, i) => c + ': ' + it.model[i]).join(' · ') : it.model;
    D.itemText = it => it.k === 'row' ? D.QBY[it.qid].q + ' (' + it.label + ')' : it.q || D.QBY[it.qid].q;
    return D;
  }
  // تحميل ملف الدرس عند الحاجة (lessons/<kid>-<subject>-<lesson>.js) وحفظه في الذاكرة
  window.LESSONS = window.LESSONS || {};
  const DS = {}, LP = {};
  const lkey = (kid, sid, lid) => kid + '/' + sid + '/' + lid;
  function loadLesson(kid, sid, lid) {
    const k = lkey(kid, sid, lid);
    if (DS[k]) return Promise.resolve(DS[k]);
    if (!LP[k]) LP[k] = new Promise((res, rej) => {
      const done = () => { if (window.LESSONS[k]) { DS[k] = buildLesson(window.LESSONS[k]); res(DS[k]) } else rej(new Error('missing ' + k)) };
      if (window.LESSONS[k]) return done();
      const sc = document.createElement('script'); sc.src = `lessons/${kid}-${sid}-${lid}.js?v=${window.BUILD || 1}`;
      sc.onload = done; sc.onerror = () => { delete LP[k]; rej(new Error('load ' + k)) }; document.head.appendChild(sc);
    });
    return LP[k];
  }
  const cachedLesson = (kid, sid, lid) => DS[lkey(kid, sid, lid)] || null;
  function compute(items, a, r, ov) {
    ov = ov || {}; let got = 0, max = 0; const byC = {}, byT = {};
    items.forEach(it => {
      const s = scoreItem(it, a[it.id], r[it.id], ov[it.id]);
      const cc = byC[it.cc] = byC[it.cc] || { g: 0, m: 0 }, tt = byT[it.type] = byT[it.type] || { g: 0, m: 0 };
      if (s == null) return; got += s; max++; cc.g += s; cc.m++; tt.g += s; tt.m++;
    });
    return { got, max, byC, byT, unanswered: items.filter(it => a[it.id] == null).length };
  }
  const pct = (g, m) => m ? Math.round(g / m * 100) : 0;
  const fmt = n => Number.isInteger(n) ? n : n.toFixed(1);
  const col = p => p >= 80 ? 'var(--ok)' : p >= 50 ? 'var(--plasma)' : 'var(--bad)';
  function bars(obj, names) {
    return `<div class="stat">${Object.entries(obj).filter(([k, v]) => v.m).map(([k, v]) => { const p = pct(v.g, v.m); return `<div class="srow"><span>${names[k]}</span><span class="t"><i style="width:${p}%;background:${col(p)}"></i></span><b dir="ltr">${p}%</b></div>` }).join('')}</div>`;
  }
  const b64u = bytes => { let s = ''; bytes.forEach(b => s += String.fromCharCode(b)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') };
  const ub64 = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const bin = atob(s); return Uint8Array.from(bin, c => c.charCodeAt(0)) };
  async function encode(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    if (window.CompressionStream) { try { const z = await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer(); return 'Z' + b64u(new Uint8Array(z)) } catch (e) { } }
    return 'J' + b64u(bytes);
  }
  async function decode(code) {
    const t = code[0], bytes = ub64(code.slice(1)); let out = bytes;
    if (t === 'Z') out = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    return JSON.parse(new TextDecoder().decode(out));
  }
  // تنزيل ملف PDF جاهز
  // داخل Claude: عبر خاصية التنزيل. على موقع عادي: رابط تنزيل مباشر
  let dlP = null;
  async function downloadPdf(path, name, msg) {
    if (!window.claude) { const a = document.createElement('a'); a.href = path; a.download = name; document.body.appendChild(a); a.click(); a.remove(); msg.textContent = 'بدأ التنزيل.'; return }
    msg.textContent = 'جارٍ تجهيز الملف…';
    try {
      const blob = await (await fetch(path)).blob();
      if (!dlP) dlP = Promise.race([window.claude.use('downloads'), new Promise(r => setTimeout(() => r(null), 8000))]).catch(() => null);
      const dl = await dlP;
      if (!dl) { msg.innerHTML = `التنزيل غير متاح هنا. <a href="${path}" target="_blank" rel="noopener">افتح الملف</a>`; return }
      await dl.save({ filename: name, data: blob }); msg.textContent = 'تم التنزيل.';
    } catch (e) { msg.textContent = e && e.code === 'declined' ? 'أُلغي التنزيل.' : 'تعذّر التنزيل، حاول مرة أخرى.' }
  }
  // التسجيل التلقائي للنشاط: يُرسل إلى جدول Google، ويُحفظ مؤقتاً على الجهاز إن انقطع الإنترنت
  const TQ = 'trackq';
  let tq = [], ft = null, busy = false;
  try { tq = JSON.parse(localStorage.getItem(TQ)) || [] } catch (e) { }
  const persist = () => { try { localStorage.setItem(TQ, JSON.stringify(tq.slice(-2000))) } catch (e) { } };
  function track(e, ctx, d) {
    if (!window.TRACK_URL) {
      // بلا جدول Google: يُحفظ النشاط على هذا الجهاز وتقرؤه لوحة المتابعة من الصفحة نفسها
      try { const L = JSON.parse(localStorage.getItem('events-local')) || []; L.push({ t: Date.now(), kid: ctx.kid, s: ctx.s || '', l: ctx.l || '', e, d: d || {} }); localStorage.setItem('events-local', JSON.stringify(L.slice(-20000))) } catch (x) { }
      return;
    }
    tq.push({ t: Date.now(), kid: ctx.kid, s: ctx.s || '', l: ctx.l || '', e, d: d || {} }); persist();
    clearTimeout(ft); ft = setTimeout(flush, 2500);
  }
  async function flush() {
    if (busy || !tq.length || !window.TRACK_URL) return; busy = true;
    const batch = tq.slice(0, 100);
    try {
      await fetch(window.TRACK_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ events: batch }) });
      tq = tq.slice(batch.length); persist();
    } catch (e) { }
    busy = false; if (tq.length) ft = setTimeout(flush, 8000);
  }
  addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'hidden' || busy || !tq.length || !window.TRACK_URL || !navigator.sendBeacon) return;
    const batch = tq.slice(0, 100);
    if (navigator.sendBeacon(window.TRACK_URL, new Blob([JSON.stringify({ events: batch })], { type: 'text/plain' }))) { tq = tq.slice(batch.length); persist() }
  });
  setTimeout(flush, 1500);
  const kidBy = v => window.KIDS.find(k => k.id === v || k.name === v);
  const subj = id => window.SUBJECTS.find(s => s.id === id);
  const plan = (kid, s) => (window.PLAN[kid] || {})[s];
  const lessonsOf = p => p ? p.units.flatMap(u => u.lessons.map(l => Object.assign({ unit: u }, l))) : [];
  return { esc, norm, termOk, scoreItem, buildLesson, loadLesson, cachedLesson, TY, compute, pct, fmt, col, bars, encode, decode, downloadPdf, track, flush, kidBy, subj, plan, lessonsOf };
})();
