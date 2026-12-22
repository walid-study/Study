// لوحة متابعة الأهل: تقرأ نشاط الأولاد تلقائياً من جدول Google
// اختر الولد، ثم المادة: النشاط اليومي، الإتقان، المحاولات، سجل الأخطاء الدائم
{
const { esc, scoreItem, compute, pct, fmt, col, bars, kidBy, subj, plan, lessonsOf } = window.C;
const { loadLesson, cachedLesson } = window.C;
// يحمّل كل الدروس الجاهزة لتُقرأ أسئلتها عند حساب الإتقان وعرض المحاولات
const preload = () => Promise.all(window.KIDS.flatMap(k => Object.keys(window.SUBJECTS.reduce((o, x) => (plan(k.id, x.id) ? (o[x.id] = 1) : 0, o), {})).flatMap(sid => lessonsOf(plan(k.id, sid)).filter(l => l.ready).map(l => loadLesson(k.id, sid, l.id).catch(() => null)))));
const app = document.getElementById('app'), hdr = document.getElementById('hdr');
const KK = 'parent-key', CK = 'parent-events';
let KEY = '';
try { const q = new URLSearchParams(location.search).get('k'); if (q) { localStorage.setItem(KK, q); history.replaceState(null, '', location.pathname + location.hash) } KEY = localStorage.getItem(KK) || '' } catch (e) { }
let EV = [], lastLoad = 0, loadErr = '';
try { EV = JSON.parse(localStorage.getItem(CK)) || [] } catch (e) { }
let cur = null, pview = 'days';

// ---------- جلب النشاط من الجدول ----------
async function load() {
  if (!window.TRACK_URL) {
    // نسخة الصفحة الواحدة: النشاط محفوظ على هذا الجهاز
    try { EV = (JSON.parse(localStorage.getItem('events-local')) || []).sort((a, b) => a.t - b.t) } catch (e) { EV = [] }
    loadErr = 'local'; lastLoad = Date.now(); return;
  }
  if (!KEY) { loadErr = 'nokey'; return }
  const since = EV.length ? EV[EV.length - 1].t : 0;
  try {
    const r = await fetch(window.TRACK_URL + '?key=' + encodeURIComponent(KEY) + '&since=' + since);
    const j = await r.json();
    if (j.error) { loadErr = 'badkey'; return }
    const sig = e => e.t + '|' + e.kid + '|' + e.e + '|' + JSON.stringify(e.d);
    const seen = new Set(EV.map(sig));
    j.forEach(e => { try { e.d = typeof e.d === 'string' ? JSON.parse(e.d || '{}') : (e.d || {}) } catch (x) { e.d = {} } if (!seen.has(sig(e))) { seen.add(sig(e)); EV.push(e) } });
    EV.sort((a, b) => a.t - b.t);
    try { localStorage.setItem(CK, JSON.stringify(EV)) } catch (e) { }
    loadErr = ''; lastLoad = Date.now();
  } catch (e) { loadErr = 'net' }
}
async function sendOverride(at, id, v) {
  const d = { g: at.g, t0: at.t0, id, v };
  EV.push({ t: Date.now(), kid: at.kid, s: at.s, l: at.l, e: 'override', d });
  window.C.track('override', { kid: at.kid, s: at.s, l: at.l }, d);
  if (window.TRACK_URL) await window.C.flush();
}

// ---------- بناء المحاولات من النشاط ----------
const evOf = (kid, sid) => EV.filter(e => e.kid === kid && (!sid || e.s === sid));
function attempts(evs) {
  const A = {};
  evs.forEach(e => {
    const d = e.d || {}; if (!d.g || !d.t0) return;
    const id = e.l + '|' + d.g + '|' + d.t0;
    const at = A[id] = A[id] || { id, kid: e.kid, s: e.s, l: e.l, g: d.g, t0: d.t0, t1: null, last: d.t0, a: {}, r: {}, ov: {} };
    at.last = Math.max(at.last, e.t);
    if (e.e === 'answer') at.a[d.id] = d.v;
    else if (e.e === 'rate') at.r[d.id] = d.r;
    else if (e.e === 'group_end') at.t1 = d.t1;
    else if (e.e === 'override') at.ov[d.id] = d.v;
  });
  return Object.values(A).sort((a, b) => b.last - a.last);
}
const dataFor = at => cachedLesson(at.kid, at.s, at.l);
function mastery(atts) {
  const last = {};
  atts.slice().sort((a, b) => a.last - b.last).forEach(at => { const Dx = dataFor(at); if (!Dx) return; Dx.gItems(at.g).forEach(it => { const s = scoreItem(it, at.a[it.id], at.r[it.id], at.ov[it.id]); if (s != null) last[at.l + '|' + it.id] = { l: at.l, Dx, cc: it.cc, s } }) });
  const v = Object.values(last); let g = 0; v.forEach(x => g += x.s);
  return { g, m: v.length, last };
}

// ---------- تنسيق الوقت ----------
const pad = n => String(n).padStart(2, '0');
const hm = t => { const d = new Date(t); return pad(d.getHours()) + ':' + pad(d.getMinutes()) };
const dayKey = t => { const d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) };
const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
function dayName(k) {
  const today = dayKey(Date.now()), y = dayKey(Date.now() - 864e5);
  if (k === today) return 'اليوم'; if (k === y) return 'أمس';
  const [a, b, c] = k.split('-').map(Number), d = new Date(a, b - 1, c);
  return `${DAYS[d.getDay()]} ${c}/${b}/${a}`;
}
const ago = t => t ? 'آخر نشاط: ' + dayName(dayKey(t)) + ' ' + hm(t) : 'لا نشاط بعد';
const mins = ms => Math.max(1, Math.round(ms / 60000));

// ---------- الرأس ----------
function head(kid, sid) {
  hdr.className = 'noTabs'; document.title = 'لوحة متابعة الأهل';
  hdr.innerHTML = `<div class="in"><div class="top"><small style="flex:1">لوحة متابعة الأهل</small>${window.PARENT_IN_PAGE ? '<a class="back" href="#start">الصفحة الرئيسية</a>' : ''}</div><h1>${sid ? esc(subj(sid).name) + ': ' : ''}${esc(kidBy(kid).name)}</h1>
  <div class="pills" style="padding-bottom:12px">${window.KIDS.map(k => `<a class="btn ${k.id === kid ? '' : 'sec'}" style="${k.id === kid ? 'background:#fff;color:var(--red)' : 'color:#fff;border-color:rgba(255,255,255,.7)'}" href="#k-${k.id}">${esc(k.name)}</a>`).join('')}</div></div>`;
}
function status() {
  if (loadErr === 'nokey') return `<div class="focus">اللوحة غير مربوطة بالجدول بعد. افتحها من الرابط الخاص الذي أرسلته لك.</div>`;
  if (loadErr === 'badkey') return `<div class="focus">المفتاح السري غير صحيح. افتح اللوحة من الرابط الخاص الذي أرسلته لك.</div>`;
  if (loadErr === 'local') return `<p class="muted">يعرض النشاط المسجّل على هذا الجهاز فقط.</p>`;
  return `<p class="muted" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${loadErr === 'net' ? 'تعذّر التحديث، المعروض آخر نشاط محفوظ.' : 'محدّثة الساعة ' + (lastLoad ? hm(lastLoad) : '')} <button class="sec" id="refresh" style="min-height:40px;padding:4px 14px">تحديث</button></p>`;
}
function bindRefresh() { const b = document.getElementById('refresh'); if (b) b.onclick = async () => { b.disabled = true; await load(); route(true) } }

// ---------- ملخص يوم ----------
function daySummary(evs) {
  const byL = {};
  evs.forEach(e => { const k = e.s + '|' + e.l; (byL[k] = byL[k] || []).push(e) });
  return Object.entries(byL).map(([k, list]) => {
    const [s, l] = k.split('|'), first = list[0].t, last = list[list.length - 1].t;
    const lines = [];
    const cards = new Set(list.filter(e => e.e === 'card').map(e => e.d.n)), of = (list.find(e => e.e === 'card') || { d: {} }).d.of;
    if (cards.size) lines.push(`فتح الشرح وشاهد ${cards.size} من ${of || cards.size} بطاقات`);
    const checks = list.filter(e => e.e === 'check');
    if (checks.length) lines.push(`أجاب عن ${checks.length} من الأسئلة السريعة في الشرح، الصحيح منها ${checks.filter(e => e.d.ok).length}`);
    const gs = {}; list.filter(e => e.e === 'answer').forEach(e => { (gs[e.d.g] = gs[e.d.g] || new Set()).add(e.d.id) });
    Object.entries(gs).forEach(([g, set]) => lines.push(`حلّ ${set.size} جزءاً من المجموعة ${g}`));
    list.filter(e => e.e === 'group_end').forEach(e => lines.push(`<b>أنهى المجموعة ${e.d.g}</b> بنتيجة <span dir="ltr">${pct(e.d.got, e.d.max)}%</span> (${fmt(e.d.got)} من ${e.d.max})`));
    if (list.some(e => e.e === 'summary' || (e.e === 'lesson' && e.d.tab === 'sum'))) lines.push('فتح الملخص');
    if (list.some(e => e.e === 'pdf')) lines.push('نزّل ملخصاً PDF');
    list.filter(e => e.e === 'ref').forEach(e => lines.push('فتح المرجع: ' + esc(e.d.name)));
    if (!lines.length) lines.push('فتح الصفحة فقط');
    const title = l ? `${esc(subj(s) ? subj(s).name : s)} · الدرس ${esc(l)}` : (s && subj(s) ? esc(subj(s).name) : 'الصفحة الرئيسية');
    return `<div class="ans"><div class="meta">من ${hm(first)} إلى ${hm(last)} · نحو ${mins(last - first)} دقيقة</div><div style="font-weight:700">${title}</div><ul style="margin:4px 0 0">${lines.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
  }).join('');
}
function daysView(evs) {
  const real = evs.filter(e => e.e !== 'override');
  if (!real.length) return '<p class="muted">لا يوجد نشاط مسجّل بعد.</p>';
  const by = {}; real.forEach(e => { (by[dayKey(e.t)] = by[dayKey(e.t)] || []).push(e) });
  return Object.keys(by).sort().reverse().map(k => `<h3 class="unitH">${dayName(k)}</h3><div class="list">${daySummary(by[k])}</div>`).join('');
}

// ---------- الولد: المواد ----------
function kidView(kid) {
  head(kid);
  const evs = evOf(kid);
  app.innerHTML = `${status()}
  <div class="q" style="margin-bottom:14px"><b>${ago(evs.length ? evs[evs.length - 1].t : 0)}</b></div>
  <div class="subj">${window.SUBJECTS.map(s => {
    const p = plan(kid, s.id), se = evOf(kid, s.id), M = mastery(attempts(se)), P = pct(M.g, M.m);
    if (!p) return `<a class="tile empty" href="#k-${kid}-${s.id}"><b>${s.name}</b><span>لم يُضف محتوى بعد</span></a>`;
    return `<a class="tile" href="#k-${kid}-${s.id}"><b>${s.name}</b><span>${M.m ? `الإتقان <b dir="ltr" style="display:inline;font-size:15px;color:${col(P)}">${P}%</b>` : 'لم يحلّ أسئلة بعد'}<br>${ago(se.length ? se[se.length - 1].t : 0)}</span>
    ${M.m ? `<div class="bar" style="margin:8px 0 0"><i style="width:${P}%;background:${col(P)}"></i></div>` : ''}</a>`;
  }).join('')}</div>
  <h2 class="unitH">النشاط اليومي في كل المواد</h2>${daysView(evs)}`;
  bindRefresh();
}

// ---------- المادة ----------
function subjectView(kid, sid) {
  head(kid, sid);
  const p = plan(kid, sid), s = subj(sid);
  if (!p) { app.innerHTML = `<p><a href="#k-${kid}" class="muted">رجوع إلى المواد</a></p><div class="pend">لم يُضف محتوى ${s.name} لـ${esc(kidBy(kid).name)} بعد.</div>`; return }
  const evs = evOf(kid, sid), atts = attempts(evs);
  const rows = lessonsOf(p).map(l => {
    if (!l.ready) return `<div class="tile empty"><div class="lrow"><b style="color:var(--mute)">الدرس ${l.id}</b><em class="soon">لا محتوى بعد</em></div><span>${esc(l.name)}</span></div>`;
    const le = evs.filter(e => e.l === l.id), la = atts.filter(a => a.l === l.id), M = mastery(la), P = pct(M.g, M.m);
    const done = new Set(la.filter(a => a.t1).map(a => a.g)).size, cards = new Set(le.filter(e => e.e === 'card').map(e => e.d.n)).size;
    const of = (le.find(e => e.e === 'card') || { d: {} }).d.of;
    return `<div class="tile"><div class="lrow"><b>الدرس ${l.id}</b><em>${M.m ? `<span dir="ltr">${P}%</span>` : le.length ? 'بدأ' : 'لم يفتحه'}</em></div><span>${esc(l.name)}<br>الشرح: ${cards ? `شاهد ${cards} من ${of} بطاقات` : 'لم يفتحه'} · المجموعات المنجزة: ${done} من ${l.groups || 0}<br>${ago(le.length ? le[le.length - 1].t : 0)}</span>${M.m ? `<div class="bar" style="margin:8px 0 0"><i style="width:${P}%;background:${col(P)}"></i></div>` : ''}${keys(kid, sid, l)}</div>`;
  });
  app.innerHTML = `<p style="margin:0 0 10px"><a href="#k-${kid}" class="muted">رجوع إلى المواد</a></p>${status()}
  <h2 class="unitH" style="margin-top:0">الدروس</h2><div class="grid">${rows.join('')}</div>
  ${focusBox(atts)}
  <div class="pills" style="margin:20px 0 4px;flex-wrap:wrap"><button data-pv="days">النشاط اليومي</button><button data-pv="attempt">المحاولات</button><button data-pv="record">سجل الأخطاء الدائم</button></div><div id="pv"></div>`;
  bindRefresh();
  app.querySelectorAll('[data-pv]').forEach(b => b.onclick = () => { pview = b.dataset.pv; renderPV(evs, atts) });
  renderPV(evs, atts);
}
function keys(kid, sid, l) {
  const k = [...Array(l.groups || 0)].map((_, i) => i + 1).filter(n => window.PDFS[`${kid}/${sid}/${l.id}-g${n}-key`]);
  return k.length ? `<span style="margin-top:8px">نسخ الطباعة: ${k.map(n => `<a href="${window.PDFS[`${kid}/${sid}/${l.id}-g${n}`]}" target="_blank">أسئلة م${n}</a> · <a href="${window.PDFS[`${kid}/${sid}/${l.id}-g${n}-key`]}" target="_blank">مفتاح م${n}</a>`).join(' | ')}</span>` : '';
}
function focusBox(atts) {
  const M = mastery(atts); if (!M.m) return '';
  const by = {}; Object.values(M.last).forEach(x => { const k = x.l + '|' + x.cc; const t = by[k] = by[k] || { l: x.l, name: x.Dx.CON[x.cc], g: 0, m: 0 }; t.g += x.s; t.m++ });
  const weak = Object.values(by).filter(t => pct(t.g, t.m) < 70).sort((a, b) => pct(a.g, a.m) - pct(b.g, b.m));
  return weak.length ? `<div class="focus" style="margin-top:16px"><b>أين يركّز الآن: </b>${weak.map(t => `${esc(t.name)} (الدرس ${esc(t.l)}، <span dir="ltr">${pct(t.g, t.m)}%</span>)`).join('، ')}</div>` : '<div class="fb ok" style="margin-top:16px">كل أجزاء الدروس المحلولة فوق 70%.</div>';
}
function renderPV(evs, atts) {
  app.querySelectorAll('[data-pv]').forEach(b => b.className = b.dataset.pv === pview ? '' : 'sec');
  const pv = document.getElementById('pv');
  if (pview === 'days') pv.innerHTML = daysView(evs); else if (pview === 'record') renderRecord(atts); else renderList(atts);
}
function renderList(atts) {
  const pv = document.getElementById('pv');
  if (!atts.length) { pv.innerHTML = '<p class="muted">لم يبدأ أي مجموعة أسئلة بعد.</p>'; return }
  if (!cur || !atts.find(x => x.id === cur)) cur = atts[0].id;
  pv.innerHTML = `<div class="pills">${atts.map(a => { const Dx = dataFor(a); const R = Dx ? compute(Dx.gItems(a.g), a.a, a.r, a.ov) : { got: 0, max: 0 }; return `<button class="${a.id === cur ? '' : 'sec'}" data-at="${esc(a.id)}">الدرس ${esc(a.l)} · المجموعة ${esc(a.g)} · ${dayName(dayKey(a.t0))} · <span dir="ltr">${pct(R.got, R.max)}%</span>${a.t1 ? '' : ' · لم تكتمل'}</button>` }).join('')}</div><div id="attView"></div>`;
  pv.querySelectorAll('[data-at]').forEach(b => b.onclick = () => { cur = b.dataset.at; renderList(atts) });
  renderAttempt(atts.find(x => x.id === cur), atts);
}
function kidAns(Dx, it, a) {
  if (a == null) return '<i>بلا إجابة</i>';
  if (it.k === 'choice') return esc(it.o[a]); if (it.k === 'multi') return esc(a.map(i => it.o[i]).join('، '));
  if (it.k === 'row') return Dx.QBY[it.qid].cols.map((c, i) => `${c}: ${esc(a[i] || '—')}`).join('\n');
  return esc(a);
}
function ansCard(Dx, it, at, showOv) {
  const s = scoreItem(it, at.a[it.id], at.r[it.id], at.ov[it.id]); const cls = s === 1 ? 'ok' : s === 0.5 ? 'half' : s === 0 ? 'no' : '';
  const self = at.r[it.id], txt = it.k === 'text' || it.k === 'row', kn = esc(kidBy(at.kid).name), lab = v => v === 1 ? 'صحيحة' : v === 0.5 ? 'ناقصة' : 'خاطئة';
  const unv = Dx.QBY[it.qid] && Dx.QBY[it.qid].unv, unvH = unv ? `<div class="unv">⚠ إجابة غير مؤكدة: ${unv}</div>` : '';
  return `<div class="ans ${cls}">${unvH}<div class="meta">الدرس ${esc(at.l)} · المجموعة ${it.g} · ${Dx.TY[it.type]} · ${Dx.CON[it.cc]} · المصدر: ${esc(it.src)}</div>
  <div style="font-weight:700">${Dx.itemText(it)}</div><div class="kid">${kidAns(Dx, it, at.a[it.id])}</div>
  <div class="model"><b>${txt ? 'النموذجية' : 'الصحيحة'}: </b>${Dx.rightAns(it)}</div>
  ${txt && showOv ? `<div class="muted" style="margin-top:6px">تقييم ${kn} لنفسه: ${self == null ? 'لم يقيّم' : lab(self)}${at.ov[it.id] != null ? ` · تقييمك: ${lab(at.ov[it.id])}` : ''}</div>
  <div class="rate"><button class="r1" data-ov="1" data-it="${it.id}">صحيحة</button><button class="r5" data-ov="0.5" data-it="${it.id}">ناقصة</button><button class="r0" data-ov="0" data-it="${it.id}">خاطئة</button></div>` : ''}</div>`;
}
function renderAttempt(at, atts) {
  const av = document.getElementById('attView'), Dx = dataFor(at);
  if (!Dx) { av.innerHTML = '<p class="muted">محتوى هذا الدرس غير متاح في اللوحة.</p>'; return }
  const its = Dx.gItems(at.g), R = compute(its, at.a, at.r, at.ov), m = at.t1 ? mins(at.t1 - at.t0) : null;
  const weak = Object.entries(R.byC).filter(([k, v]) => v.m && pct(v.g, v.m) < 70).sort((x, y) => pct(x[1].g, x[1].m) - pct(y[1].g, y[1].m));
  const filt = av.dataset.f || 'wrong';
  const rows = its.filter(it => { const s = scoreItem(it, at.a[it.id], at.r[it.id], at.ov[it.id]); if (filt === 'wrong') return s == null || s < 1; if (filt === 'text') return it.k === 'text' || it.k === 'row'; return true });
  av.innerHTML = `<div class="q" style="margin-top:12px"><div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div class="big" dir="ltr">${pct(R.got, R.max)}%</div>
  <div>الدرس ${esc(at.l)} · المجموعة ${esc(at.g)}${at.t1 ? '' : ' · لم تكتمل بعد'}<br><span class="muted">${fmt(R.got)} من ${R.max}${R.unanswered ? ` · ${R.unanswered} جزءاً بلا إجابة` : ''}${m ? ` · ${m} دقيقة` : ''}</span></div></div>
  ${weak.length ? `<div class="focus"><b>يحتاج إلى تركيز: </b>${weak.map(([k, v]) => `${Dx.CON[k]} (${pct(v.g, v.m)}%)`).join('، ')}</div>` : '<div class="fb ok" style="margin-top:10px">لا يوجد جزء أقل من 70%.</div>'}
  <h3 style="margin:14px 0 4px">حسب أجزاء الدرس</h3>${bars(R.byC, Dx.CON)}
  <h3 style="margin:14px 0 4px">حسب نوع السؤال</h3>${bars(R.byT, Dx.TY)}</div>
  <div class="pills" style="margin:16px 0 10px"><button class="${filt === 'wrong' ? '' : 'sec'}" data-f="wrong">الأخطاء والناقص</button><button class="${filt === 'text' ? '' : 'sec'}" data-f="text">الإجابات المكتوبة</button><button class="${filt === 'all' ? '' : 'sec'}" data-f="all">كل الإجابات</button></div>
  <div class="list">${rows.length ? rows.map(it => ansCard(Dx, it, at, true)).join('') : '<p class="muted">لا شيء هنا.</p>'}</div>`;
  av.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { av.dataset.f = b.dataset.f; renderAttempt(at, atts) });
  av.querySelectorAll('[data-ov]').forEach(b => b.onclick = async () => { b.parentElement.style.opacity = .5; at.ov[b.dataset.it] = +b.dataset.ov; await sendOverride(at, b.dataset.it, +b.dataset.ov); renderList(atts) });
}
function renderRecord(atts) {
  const pv = document.getElementById('pv'), rec = {};
  atts.slice().sort((a, b) => a.last - b.last).forEach(at => { const Dx = dataFor(at); if (!Dx) return; Dx.gItems(at.g).forEach(it => {
    const s = scoreItem(it, at.a[it.id], at.r[it.id], at.ov[it.id]); if (s == null) return;
    const e = rec[at.l + '|' + it.id] = rec[at.l + '|' + it.id] || { it, Dx, tries: 0, miss: 0, last: null, at: null }; e.tries++; if (s < 1) { e.miss++; e.at = at } e.last = s;
  }) });
  const miss = Object.values(rec).filter(e => e.miss > 0);
  if (!miss.length) { pv.innerHTML = '<p class="muted">لا توجد أخطاء مسجّلة بعد.</p>'; return }
  const byL = {}; miss.forEach(e => { (byL[e.at.l] = byL[e.at.l] || []).push(e) });
  pv.innerHTML = `<p class="muted">يجمع هذا السجل كل جزء أخطأ فيه الطالب أو أجاب عنه إجابة ناقصة في كل المحاولات، مرتّباً حسب الدرس ثم أجزاء الدرس، ويُستخدم لاحقاً لإعداد قائمة أسئلة جديدة تركّز على النقاط التي لم يتقنها.</p>` +
    Object.entries(byL).map(([l, list]) => {
      const Dx = list[0].Dx, tot = {}; Object.values(rec).filter(e => e.Dx === Dx).forEach(e => { const t = tot[e.it.cc] = tot[e.it.cc] || { g: 0, m: 0 }; t.m += e.tries; t.g += e.tries - e.miss });
      const byC = {}; list.forEach(e => { (byC[e.it.cc] = byC[e.it.cc] || []).push(e) });
      return `<h2 class="unitH">الدرس ${esc(l)}: ${esc(Dx.L.title)}</h2><h3 style="margin:6px 0 4px">نسبة الإتقان التراكمية لكل جزء</h3>${bars(tot, Dx.CON)}` +
        Object.entries(byC).sort((x, y) => y[1].length - x[1].length).map(([c, ls]) => `<h3 style="color:var(--red2);margin:16px 0 6px">${Dx.CON[c]} · عدد الأجزاء: ${ls.length}</h3><div class="list">${ls.map(e => `<div>${ansCard(Dx, e.it, e.at, false)}<div class="muted" style="margin:4px 8px 0">أخطأ فيه ${e.miss} من ${e.tries} · آخر محاولة: ${e.last === 1 ? 'صحيحة' : e.last === 0.5 ? 'ناقصة' : 'خاطئة'}</div></div>`).join('')}</div>`).join('');
    }).join('');
}

// ---------- التوجيه ----------
let first = true;
async function route(skipLoad) {
  if (window.PARENT_IN_PAGE && !location.hash.startsWith('#k-')) return; // صفحة الأولاد
  if (!window.TRACK_URL) await load();
  if (first) { app.innerHTML = '<p>جارٍ تحميل النشاط…</p>'; first = false; await Promise.all([load(), preload()]) }
  else if (!skipLoad && Date.now() - lastLoad > 60000) await load();
  const m = location.hash.match(/^#k-([a-z]+)(?:-([a-z]+))?$/);
  const kid = m && kidBy(m[1]) ? m[1] : window.KIDS[0].id, sid = m && m[2] && subj(m[2]) ? m[2] : null;
  if (sid) subjectView(kid, sid); else kidView(kid);
}
addEventListener('hashchange', () => route());
setInterval(async () => { if (document.visibilityState === 'visible') { await load(); route(true) } }, 120000);
route();
}
