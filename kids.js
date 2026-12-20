// رابط الطالب: المواد ← الوحدات ← الدروس، وفي كل درس: الشرح، الأسئلة، الملخص
{
const { esc, termOk, scoreItem, compute, pct, fmt, bars, downloadPdf, track, subj, plan, lessonsOf, loadLesson } = window.C;
let KID = null;
try { KID = window.KIDS.find(k => k.id === localStorage.getItem('current-kid')) || null } catch (e) { }
let D = null; // بيانات الدرس المفتوح حالياً، تُحمَّل عند فتح الدرس
const LET = ['A', 'B', 'C', 'D'];
const app = document.getElementById('app'), hdr = document.getElementById('hdr');

// ---------- الرأس ----------
function head(title, back, tabs, cur) {
  hdr.className = tabs ? '' : 'noTabs';
  hdr.innerHTML = `<div class="in"><div class="top">${back ? `<a class="back" href="${back}">رجوع</a>` : ''}<small style="flex:1">${esc(KID.name)} · ${esc(KID.grade)}</small><button class="back" id="sw" style="background:transparent">تبديل الطالب</button></div><h1>${title}</h1></div>` +
    (tabs ? `<nav class="tabsTop">${tabs.map(t => `<a href="${t[0]}" class="${t[0] === cur ? 'on' : ''}">${t[1]}</a>`).join('')}</nav>` : '');
  document.getElementById('sw').onclick = switchKid;
  hdr.querySelectorAll('nav a').forEach(a => a.addEventListener('click', e => { if (location.hash === a.getAttribute('href')) { e.preventDefault(); route() } }));
  document.title = KID.name + ': ' + title.replace(/<[^>]+>/g, '');
}

// ---------- اختيار الطالب ----------
// زر متابعة الأهل يظهر فقط على جهاز الأب (الذي فُتح عليه رابط اللوحة بالمفتاح مرة واحدة)
function showParent() {
  if (!window.PARENT_IN_PAGE) return false;
  if (!window.TRACK_URL) return true; // نسخة Claude المحلية
  // على الموقع: لا تظهر أبداً في شاشة الأولاد، وتُمسح أي بيانات للوحة محفوظة على هذا الجهاز
  try { localStorage.removeItem('parent-key'); localStorage.removeItem('parent-events') } catch (e) { }
  return false;
}
function picker() {
  hdr.className = 'noTabs';
  hdr.innerHTML = `<div class="in"><small>منصة المذاكرة</small><h1>من يدرس الآن؟</h1></div>`;
  document.title = 'منصة المذاكرة';
  app.innerHTML = `<div class="grid" style="max-width:520px;margin:10px auto">${window.KIDS.map(k => `<button class="tile" data-kid="${k.id}" style="text-align:center;padding:26px"><b style="font-size:30px">${esc(k.name)}</b><span>${esc(k.grade)}</span></button>`).join('')}
  ${showParent() ? `<a class="tile" href="#k-${window.KIDS[0].id}" style="text-align:center;padding:20px;border-style:dashed"><b style="font-size:24px">متابعة الأهل</b><span>نشاط الأولاد ونتائجهم</span></a>` : ''}</div>`;
  app.querySelectorAll('[data-kid]').forEach(b => b.onclick = () => {
    KID = window.KIDS.find(k => k.id === b.dataset.kid);
    try { localStorage.setItem('current-kid', KID.id) } catch (e) { }
    loadS(); track('open', { kid: KID.id }, {});
    if (location.hash === '#home') route(); else location.hash = '#home';
  });
}
function switchKid() {
  KID = null;
  try { localStorage.removeItem('current-kid') } catch (e) { }
  if (location.hash === '#start') route(); else location.hash = '#start';
}

// ---------- الرئيسية: المواد ----------
function home() {
  app.classList.remove('en');
  head('موادي');
  app.innerHTML = `<div class="subj">${window.SUBJECTS.map(s => {
    const p = plan(KID.id, s.id), ls = lessonsOf(p), ready = ls.filter(l => l.ready).length;
    return p ? `<a class="tile" href="#${s.id}"><b>${s.name}</b><span>${ls.length} درساً · جاهز منها ${ready}</span></a>`
      : `<a class="tile empty" href="#${s.id}"><b>${s.name}</b><span>لم يُضف محتوى بعد</span></a>`;
  }).join('')}</div>`;
}

// ---------- المادة: الوحدات والملخصات ----------
function subject(sid, tab) {
  const s = subj(sid), p = plan(KID.id, sid);
  app.classList.toggle('en', !!(p && p.lang === 'en') && tab === 'sum');
  head(s.name, '#home', [['#' + sid, 'الوحدات والدروس'], ['#' + sid + '-sum', 'ملخص الوحدة والمادة'], ['#' + sid + '-ref', 'المراجع']], tab ? '#' + sid + '-' + tab : '#' + sid);
  if (!p) { app.innerHTML = `<div class="pend">لم يُضف محتوى ${s.name} بعد. يُضاف عند وصول الكتاب والأجندة الأسبوعية.</div>`; return }
  if (tab === 'sum') return subjectSum(sid, p);
  if (tab === 'ref') return refs(sid);
  app.innerHTML = `<p class="muted">${esc(p.exam)}</p>` + p.units.map(u => `<h2 class="unitH">${esc(u.name)}</h2><div class="grid">${u.lessons.map(l => l.ready
    ? `<a class="tile" href="#${sid}-${l.id}"><div class="lrow"><b>الدرس ${l.id}</b><em>${lessonBadge(l, sid)}</em></div><span>${esc(l.name)}</span></a>`
    : `<div class="tile empty"><div class="lrow"><b style="color:var(--mute)">الدرس ${l.id}</b><em class="soon">قريباً</em></div><span>${esc(l.name)}</span></div>`).join('')}</div>`).join('');
}
function lessonBadge(l, sid) {
  let st = null;
  try { st = JSON.parse(localStorage.getItem('study6-' + KID.id + '-' + sid + '-' + l.id)) } catch (e) { }
  const done = st && st.groups ? Object.values(st.groups).filter(g => g.t1).length : 0, tot = l.groups || 0;
  return done ? `أنهيت ${done}${tot ? ' من ' + tot : ''} مجموعات` : 'جاهز';
}
let sumLvl = null;
async function subjectSum(sid, p) {
  const opts = p.units.map(u => ['u' + u.id, u.pill || 'ملخص الوحدة ' + u.id]).concat([['exam', 'ملخص المادة ككل']]);
  if (!sumLvl || !opts.find(o => o[0] === sumLvl)) sumLvl = opts[0][0];
  let units, head2;
  if (sumLvl === 'exam') { units = p.units; head2 = `<h2 style="color:var(--red2);margin:6px 0">ملخص المادة ككل</h2><p class="muted">يجمع ملخصات كل الوحدات المقرّرة (${esc(p.exam)}).</p>` }
  else { units = [p.units.find(u => 'u' + u.id === sumLvl)]; head2 = `<h2 style="color:var(--red2);margin:6px 0">ملخص ${esc(units[0].name)}</h2><p class="muted">يجمع ملخصات دروس الوحدة.</p>` }
  const readyL = units.flatMap(u => u.lessons.filter(l => l.ready));
  app.innerHTML = '<p class="muted">جارٍ تحميل الملخصات…</p>';
  const ds = {};
  try { await Promise.all(readyL.map(l => loadLesson(KID.id, sid, l.id).then(d => { ds[l.id] = d }))) } catch (e) { app.innerHTML = '<div class="pend">تعذّر تحميل الملخصات. تأكد من الاتصال بالإنترنت وأعد المحاولة.</div>'; return }
  if (!location.hash.startsWith('#' + sid + '-sum')) return;
  const body = head2 + units.map(u => (sumLvl === 'exam' ? `<h3 style="font-size:21px">${esc(u.name)}</h3>` : '') + u.lessons.map(l => ds[l.id]
    ? `<div class="lessonHead">الدرس ${l.id}: ${esc(l.name)}</div>${lessonSummary(ds[l.id])}`
    : `<div class="pend">الدرس ${l.id}: ${esc(l.name)} · يُضاف ملخصه عند تجهيز الدرس</div>`).join('')).join('');
  const pdf = window.PDFS[`${KID.id}/${sid}/${sumLvl}`];
  app.innerHTML = `<div class="pills" style="flex-wrap:wrap">${opts.map(o => `<button data-l="${o[0]}" class="${o[0] === sumLvl ? '' : 'sec'}">${o[1]}</button>`).join('')}</div>
  ${readyL.length && pdf ? `<div class="pdfRow" style="margin:12px 0"><button class="sec" id="pdfBtn">تنزيل هذا الملخص PDF</button> <span class="muted" id="pdfMsg"></span></div>` : ''}<div class="sum">${body}</div>`;
  app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { sumLvl = b.dataset.l; subjectSum(sid, p) });
  const pb = document.getElementById('pdfBtn');
  if (pb) pb.onclick = () => { T('pdf', { lvl: sumLvl }, ''); downloadPdf(pdf, `${opts.find(o => o[0] === sumLvl)[1]} ${subj(sid).name} ${KID.name}.pdf`, document.getElementById('pdfMsg')) };
  T('summary', { lvl: sumLvl }, '');
}

// ---------- المراجع ----------
function refs(sid) {
  const R = (window.REFS || {})[KID.id + '/' + sid];
  if (!R) { app.innerHTML = '<div class="pend">لا توجد مراجع مضافة لهذه المادة بعد.</div>'; return }
  app.innerHTML = `<p class="muted">كل الملفات التي أُخذ منها الشرح والأسئلة والملخصات، مرتّبة حسب النوع.</p>` +
    R.map((c, ci) => `<h2 class="unitH">${esc(c.cat)}</h2><div class="list">${c.items.map((it, ii) => `<div class="ans"><div class="lrow"><b>${esc(it.name)}</b><button class="sec" data-ref="${ci}-${ii}" style="min-height:40px;padding:4px 14px;flex:none">فتح</button></div><div class="muted">${esc(it.desc)}</div><div class="muted" id="rm-${ci}-${ii}"></div></div>`).join('')}</div>`).join('');
  app.querySelectorAll('[data-ref]').forEach(b => b.onclick = () => {
    const [ci, ii] = b.dataset.ref.split('-').map(Number), it = R[ci].items[ii];
    T('ref', { name: it.name }, '');
    if (!window.claude) { window.open(it.path, '_blank', 'noopener'); return }
    downloadPdf(it.path, it.name + '.' + it.path.split('.').pop(), document.getElementById('rm-' + b.dataset.ref));
  });
}

// ---------- الدرس ----------
let SID = 'sci';
// حالة الدرس محفوظة لكل طالب على حدة
const KEY = () => 'study6-' + (KID ? KID.id : '') + '-' + SID + '-' + (D ? D.L.id : '');
function blankG() { return { a: {}, r: {}, dr: {}, t0: null, t1: null, qi: 0 } }
let S;
function loadS() {
  S = null;
  try { S = JSON.parse(localStorage.getItem(KEY())) } catch (e) { }
  if (!S || !S.groups) S = { ci: 0, cur: 1, groups: {} };
}
const G = n => S.groups[n] || (S.groups[n] = blankG());
const save = () => { try { localStorage.setItem(KEY(), JSON.stringify(S)) } catch (e) { } };
const unlocked = n => n === 1 || !!(S.groups[n - 1] && S.groups[n - 1].t1);
const T = (e, d, l) => track(e, { kid: KID.id, s: SID, l: l === undefined ? (D ? D.L.id : '') : l }, d);

function lessonHead(sid, lid, tab) {
  const base = '#' + sid + '-' + lid;
  head(D.L.title, '#' + sid, [[base, 'الشرح'], [base + '-quiz', 'الأسئلة'], [base + '-sum', 'ملخص الدرس']], tab ? base + '-' + tab : base);
  hdr.querySelector('small').textContent = `${KID.name} · ${subj(sid).name} · الدرس ${lid}`;
}

function learn() {
  const c = D.CARDS[S.ci] || D.CARDS[0]; save(); T('card', { n: S.ci + 1, of: D.CARDS.length });
  let h = `<div class="bar"><i style="width:${(S.ci + 1) / D.CARDS.length * 100}%"></i></div><div class="card"><span class="chip">البطاقة ${S.ci + 1} من ${D.CARDS.length}</span><h2>${c.title}</h2>`;
  if (c.img) h += `<figure><img src="${c.img}" alt="${esc(c.cap)}"><figcaption>${c.cap}</figcaption></figure>`;
  if (c.table) h += `<table><tr>${c.table.head.map(x => `<th>${x}</th>`).join('')}</tr>${c.table.rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
  h += `<ul>${c.body.map(b => `<li>${b}</li>`).join('')}</ul>`;
  if (c.vocab) h += `<table class="vocab">${c.vocab.map(v => `<tr><td>${v[0]}</td><td>${v[1]}</td></tr>`).join('')}</table>`;
  h += `<div class="between"><strong>بين السطور</strong>${c.between}</div>`;
  h += `<div class="check"><p>سؤال سريع: ${c.check.q}</p><div class="opts">${c.check.o.map((o, i) => `<button class="opt" data-i="${i}">${o}</button>`).join('')}</div><div id="cfb"></div></div></div>
  <div class="nav"><button class="sec" id="prev">السابق</button><button id="next">${S.ci === D.CARDS.length - 1 ? 'انتهى الشرح: إلى الأسئلة' : 'التالي'}</button></div>`;
  app.innerHTML = h; scrollTo(0, 0);
  app.querySelectorAll('.check .opt').forEach(b => b.onclick = () => {
    const i = +b.dataset.i; app.querySelectorAll('.check .opt').forEach((x, j) => { x.disabled = true; if (j === c.check.a) x.classList.add('right'); else if (j === i) x.classList.add('wrong') });
    T('check', { n: S.ci + 1, ok: i === c.check.a ? 1 : 0 });
    document.getElementById('cfb').innerHTML = `<div class="fb ${i === c.check.a ? 'ok' : 'no'}">${i === c.check.a ? 'إجابة صحيحة. ' : 'إجابة غير صحيحة. '}${c.check.why}</div>`;
  });
  const prev = document.getElementById('prev'), next = document.getElementById('next');
  prev.disabled = S.ci === 0;
  prev.onclick = () => { S.ci--; learn() };
  next.onclick = () => { if (S.ci < D.CARDS.length - 1) { S.ci++; learn() } else location.hash = '#' + SID + '-' + D.L.id + '-quiz' };
}

function groupsList() {
  const firstOpen = D.GROUPS.find(g => unlocked(g.n) && !(S.groups[g.n] && S.groups[g.n].t1));
  app.innerHTML = `<p class="muted">بنك أسئلة الدرس مقسّم إلى ${D.GROUPS.length} مجموعات، في كل مجموعة 25 سؤالاً. ابدأ بالمجموعة التالية بالترتيب، وتُفتح كل مجموعة بعد إنهاء التي قبلها.</p>
  <div class="grid">${D.GROUPS.map(g => {
    const st = S.groups[g.n], done = st && st.t1, open = unlocked(g.n), n = D.gItems(g.n).filter(i => st && st.a[i.id] != null).length;
    let cls = 'tile', sub;
    if (done) { cls += ' done'; const R = compute(D.gItems(g.n), st.a, st.r); sub = `مكتملة · النتيجة <span dir="ltr">${pct(R.got, R.max)}%</span>` }
    else if (open) { cls += (firstOpen && firstOpen.n === g.n ? ' next' : ''); sub = n ? `بدأتها · أجبت عن ${n} من ${D.gItems(g.n).length} جزءاً` : 'جاهزة للبدء' }
    else { cls += ' lock'; sub = 'مقفلة حتى تُنهي المجموعة ' + (g.n - 1) }
    return `<button class="${cls}" data-g="${g.n}" ${open ? '' : 'disabled'}><b>المجموعة ${g.n}</b>${g.title ? `<small class="muted">${g.title}</small>` : ''}<span>${sub}</span></button>`;
  }).join('')}</div>
  <h3>نسخة ورقية للطباعة</h3><p class="muted">ملف PDF لأسئلة كل مجموعة مع أماكن للإجابة، للحل على الورق.</p>
  <div class="pills">${D.GROUPS.map(g => window.PDFS[`${KID.id}/${SID}/${D.L.id}-g${g.n}`] ? `<button class="pill" data-pp="${g.n}">طباعة المجموعة ${g.n} (PDF)</button>` : '').join('')}</div><p id="ppMsg" class="muted"></p>`;
  app.querySelectorAll('[data-pp]').forEach(b => b.onclick = () => { const n = +b.dataset.pp; T('pdf', { lvl: 'group', g: n }); downloadPdf(window.PDFS[`${KID.id}/${SID}/${D.L.id}-g${n}`], `أسئلة الدرس ${D.L.id} المجموعة ${n}.pdf`, document.getElementById('ppMsg')) });
  app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { S.cur = +b.dataset.g; const st = G(S.cur); if (st.t1) result(); else { if (!st.t0) { st.t0 = Date.now(); T('group_start', { g: S.cur, t0: st.t0 }) } save(); quiz() } });
}

function itemHTML(it) {
  const st = G(it.g), a = st.a[it.id], r = st.r[it.id], shown = st.a[it.id + '_shown'], Q = D.QBY[it.qid];
  const locked = a != null && (it.k === 'choice' || it.k === 'multi' || it.k === 'term');
  let h = `<div class="item" data-id="${it.id}">`;
  if (it.k === 'row') h += `<p>${it.label}</p>`; else if (it.q) h += `<p>${it.q}</p>`;
  if (it.k === 'choice') {
    const short = it.o.length === 2, lettered = Q.type === 'mcq' || !!Q.abc;
    h += `<div class="opts" ${short ? 'style="grid-template-columns:1fr 1fr"' : ''}>${it.o.map((o, i) => { let cl = 'opt'; if (locked) { if (i === it.a) cl += ' right'; else if (i === a) cl += ' wrong' } return `<button class="${cl}" data-i="${i}" ${locked ? 'disabled' : ''}>${lettered ? LET[i] + ') ' : ''}${o}</button>` }).join('')}</div>`;
    if (locked) { const ok = a === it.a; h += `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? 'إجابة صحيحة.' : 'الإجابة الصحيحة: ' + it.o[it.a] + '.'}${it.why ? ' ' + it.why : ''}</div>`; if (it.fix) h += `<div class="model"><b>التصحيح: </b>${it.fix}</div>` }
  } else if (it.k === 'multi') {
    const sel = a || st.dr[it.id] || [];
    h += `<div class="opts">${it.o.map((o, i) => { let cl = 'opt'; if (locked) { if (it.a.includes(i)) cl += ' right'; else if (sel.includes(i)) cl += ' wrong' } else if (sel.includes(i)) cl += ' sel'; return `<button class="${cl}" data-m="${i}" ${locked ? 'disabled' : ''}>${sel.includes(i) ? '☑' : '☐'} ${o}</button>` }).join('')}</div>`;
    if (locked) { const ok = scoreItem(it, a) === 1; h += `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? 'إجابة صحيحة.' : 'الإجابة الصحيحة: ' + it.a.map(i => it.o[i]).join(' و') + '.'}${it.why ? ' ' + it.why : ''}</div>` }
    else h += `<div style="margin-top:8px"><button class="sec" data-mcheck>تحقّق</button></div>`;
  } else if (it.k === 'term') {
    h += `<input type="text" id="in_${it.id}" value="${esc(a || st.dr[it.id] || '')}" ${locked ? 'readonly' : ''} placeholder="اكتب إجابتك">`;
    if (locked) { const ok = termOk(it, a); h += `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? 'إجابة صحيحة: ' : 'الإجابة الصحيحة: '}${it.show}</div>` }
    else h += `<div style="margin-top:8px"><button class="sec" data-tcheck>تحقّق</button></div>`;
  } else {
    const dr = st.dr[it.id];
    if (it.k === 'row') { const v = a || dr || ['', ''];
      h += `<div class="rowf">${Q.cols.map((c, i) => `<label for="in_${it.id}_${i}">${c}</label><textarea id="in_${it.id}_${i}" style="min-height:64px" ${shown ? 'readonly' : ''}>${esc(v[i] || '')}</textarea>`).join('')}</div>`;
    } else h += `<textarea id="in_${it.id}" ${shown ? 'readonly' : ''} placeholder="اكتب إجابتك بأسلوبك">${esc(a || dr || '')}</textarea>`;
    if (!shown) h += `<div style="margin-top:8px"><button class="sec" data-show>اعرض الإجابة النموذجية</button></div><div class="muted" style="font-size:14px">اكتب إجابتك أولاً، ثم اعرض الإجابة النموذجية وقيّم إجابتك بصدق.</div>`;
    else {
      const m = it.k === 'row' ? Q.cols.map((c, i) => `<div><b>${c}: </b>${it.model[i]}</div>`).join('') : `<b>الإجابة النموذجية: </b>${it.model}`;
      h += `<div class="model">${m}</div>`;
      h += r == null ? `<p style="margin:10px 0 0;font-weight:700">قارن إجابتك بالنموذجية وقيّمها:</p><div class="rate"><button class="r1" data-r="1">صحيحة</button><button class="r5" data-r="0.5">ناقصة</button><button class="r0" data-r="0">خاطئة</button></div>`
        : `<div class="fb ${r === 1 ? 'ok' : r === 0.5 ? 'half' : 'no'}">تقييمك: ${r === 1 ? 'صحيحة' : r === 0.5 ? 'ناقصة' : 'خاطئة'}</div>`;
    }
  }
  return h + '</div>';
}
function quiz() {
  const g = D.GROUPS.find(x => x.n === S.cur) || D.GROUPS[0], st = G(g.n);
  if (st.qi >= g.qs.length) st.qi = g.qs.length - 1;
  const q = g.qs[st.qi]; save();
  const its = D.gItems(g.n), answered = its.filter(i => st.a[i.id] != null).length;
  app.innerHTML = `<div class="bar"><i style="width:${answered / its.length * 100}%"></i></div>
  <span class="chip">المجموعة ${g.n} · السؤال ${st.qi + 1} من ${g.qs.length} · ${D.TY[q.type]}</span>
  <div class="q">${q.q ? `<p class="stem">${q.q}</p>` : ''}${q.img ? `<figure><img src="${q.img}" alt="صورة السؤال"></figure>` : ''}
  ${q.items.map(i => itemHTML(D.ITEM[i.id])).join('')}</div>
  <div class="nav"><button class="sec" id="prev">السابق</button><button id="next">${st.qi === g.qs.length - 1 ? 'إنهاء المجموعة وعرض النتيجة' : 'التالي'}</button></div>
  <p style="text-align:center;margin-top:14px"><button class="sec" id="toList" style="min-height:40px;padding:6px 14px">قائمة المجموعات</button></p>`;
  bindItems();
  const prev = document.getElementById('prev'), next = document.getElementById('next');
  prev.disabled = st.qi === 0;
  prev.onclick = () => { st.qi--; quiz(); scrollTo(0, 0) };
  next.onclick = () => { if (st.qi < g.qs.length - 1) { st.qi++; quiz(); scrollTo(0, 0) } else { st.t1 = Date.now(); save(); const R = compute(D.gItems(g.n), st.a, st.r); T('group_end', { g: g.n, t0: st.t0, t1: st.t1, got: R.got, max: R.max }); result() } };
  document.getElementById('toList').onclick = groupsList;
}
const ans = (it, st) => T('answer', { g: it.g, t0: st.t0, id: it.id, v: st.a[it.id], sc: scoreItem(it, st.a[it.id], st.r[it.id]) });
function bindItems() {
  app.querySelectorAll('.item').forEach(el => {
    const it = D.ITEM[el.dataset.id], st = G(it.g);
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { st.a[it.id] = +b.dataset.i; save(); ans(it, st); rerender(el, it) });
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const i = +b.dataset.m; const s = new Set(st.dr[it.id] || []); s.has(i) ? s.delete(i) : s.add(i); st.dr[it.id] = [...s]; save(); rerender(el, it) });
    const mc = el.querySelector('[data-mcheck]'); if (mc) mc.onclick = () => { const cur = st.dr[it.id] || []; if (!cur.length) return; st.a[it.id] = cur; save(); ans(it, st); rerender(el, it) };
    const tc = el.querySelector('[data-tcheck]'); if (tc) tc.onclick = () => { const v = document.getElementById('in_' + it.id).value.trim(); if (!v) return; st.a[it.id] = v; save(); ans(it, st); rerender(el, it) };
    const sh = el.querySelector('[data-show]'); if (sh) sh.onclick = () => {
      let v; if (it.k === 'row') { v = [0, 1].map(i => document.getElementById('in_' + it.id + '_' + i).value.trim()); if (v.join('').length < 3) { sh.textContent = 'اكتب إجابتك أولاً'; return } }
      else { v = document.getElementById('in_' + it.id).value.trim(); if (v.length < 3) { sh.textContent = 'اكتب إجابتك أولاً'; return } }
      st.a[it.id] = v; st.a[it.id + '_shown'] = 1; save(); ans(it, st); rerender(el, it);
    };
    el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { st.r[it.id] = +b.dataset.r; save(); T('rate', { g: it.g, t0: st.t0, id: it.id, r: st.r[it.id] }); rerender(el, it) });
    el.querySelectorAll('textarea,input').forEach(f => f.oninput = () => {
      if (st.a[it.id + '_shown'] || (it.k === 'term' && st.a[it.id] != null)) return;
      st.dr[it.id] = it.k === 'row' ? [0, 1].map(i => document.getElementById('in_' + it.id + '_' + i).value) : f.value; clearTimeout(window._sv); window._sv = setTimeout(save, 500);
    });
  });
}
function rerender(el, it) {
  const t = document.createElement('div'); t.innerHTML = itemHTML(it); el.replaceWith(t.firstElementChild); bindItems();
  const st = G(it.g), its = D.gItems(it.g); const bar = app.querySelector('.bar i'); if (bar) bar.style.width = its.filter(i => st.a[i.id] != null).length / its.length * 100 + '%';
}
function result() {
  const g = S.cur, st = G(g), its = D.gItems(g);
  const R = compute(its, st.a, st.r);
  const wrong = its.filter(it => { const s = scoreItem(it, st.a[it.id], st.r[it.id]); return s != null && s < 1 });
  const weak = Object.entries(R.byC).filter(([k, v]) => v.m && pct(v.g, v.m) < 70).map(([k]) => D.CON[k]);
  const nextG = D.GROUPS.find(x => x.n === g + 1);
  app.innerHTML = `<div class="q" style="text-align:center"><div class="muted">نتيجتك في المجموعة ${g}</div><div class="big" dir="ltr">${pct(R.got, R.max)}%</div><div>${fmt(R.got)} من ${R.max}${R.unanswered ? ` · ${R.unanswered} جزءاً بلا إجابة` : ''}</div>
  <div class="fb ok" style="margin-top:10px">نتيجتك محفوظة وتصل إلى والدك تلقائياً.</div></div>
  <h2 style="color:var(--red2);font-size:22px;margin:18px 0 6px">حسب أجزاء الدرس</h2>${bars(R.byC, D.CON)}
  ${weak.length ? `<div class="focus"><b>ركّز أكثر على: </b>${weak.join('، ')}</div>` : ''}
  ${wrong.length ? `<h2 style="color:var(--red2);font-size:22px;margin:18px 0 6px">راجع أخطاءك</h2><div class="list">${wrong.map(it => `<div class="ans no"><div class="meta">${D.TY[it.type]} · ${D.CON[it.cc]}</div><div>${D.itemText(it)}</div><div class="model">${D.rightAns(it)}</div></div>`).join('')}</div>` : ''}
  <div class="nav"><button class="sec" id="back">قائمة المجموعات</button>${nextG ? `<button id="goNext">المجموعة ${nextG.n}</button>` : ''}</div>`;
  scrollTo(0, 0);
  document.getElementById('back').onclick = groupsList;
  if (nextG) document.getElementById('goNext').onclick = () => { S.cur = nextG.n; const s2 = G(nextG.n); if (!s2.t0) { s2.t0 = Date.now(); T('group_start', { g: nextG.n, t0: s2.t0 }) } save(); quiz() };
}
function lessonSummary(Dx) {
  const SUM = Dx.SUM;
  return (SUM.sections || []).map(sec => `<h3>${sec.h}</h3>` +
    (sec.table ? `<table><tr>${sec.table.head.map(x => `<th>${x}</th>`).join('')}</tr>${sec.table.rows.map(r => `<tr>${r.map((x, i) => `<td>${i ? x : '<b>' + x + '</b>'}</td>`).join('')}</tr>`).join('')}</table>` : '') +
    (sec.img ? `<figure><img src="${sec.img}" alt="${esc(sec.cap || '')}" style="max-height:240px"><figcaption>${sec.cap || ''}</figcaption></figure>` : '') +
    (sec.list ? `<ul>${sec.list.map(x => `<li>${x}</li>`).join('')}</ul>` : '')).join('') +
    (SUM.between && SUM.between.length ? `<div class="between"><strong>بين السطور (انتبه لها في الأسئلة)</strong><ul style="margin:0">${SUM.between.map(x => `<li>${x}</li>`).join('')}</ul></div>` : '');
}
function lessonSum(sid) {
  const pdf = window.PDFS[`${KID.id}/${sid}/${D.L.id}`];
  app.innerHTML = `${pdf ? `<div class="pdfRow" style="margin:0 0 12px"><button class="sec" id="pdfBtn">تنزيل ملخص الدرس PDF</button> <span class="muted" id="pdfMsg"></span></div>` : ''}
  <div class="sum"><h2 style="color:var(--red2);margin:6px 0">ملخص الدرس ${D.L.id}: ${D.L.title}</h2><p class="muted">${D.L.pages}</p>${lessonSummary(D)}</div>`;
  const pb = document.getElementById('pdfBtn');
  if (pb) pb.onclick = () => { T('pdf', { lvl: 'lesson' }); downloadPdf(pdf, `ملخص الدرس ${D.L.id} ${subj(sid).name} ${KID.name}.pdf`, document.getElementById('pdfMsg')) };
}

// ---------- التوجيه ----------
let routeN = 0;
async function route() {
  const n = ++routeN;
  if (location.hash.startsWith('#k-')) return; // لوحة المتابعة
  if (location.hash === '#start') { KID = null; try { localStorage.removeItem('current-kid') } catch (e) { } }
  if (!KID) return picker();
  const h = location.hash, m = h.match(/^#([a-z]+)(?:-(\d+-\d+|\d+[a-z]|ex))?(?:-(quiz|sum|ref))?$/);
  if (!m || m[1] === 'home' || !subj(m[1])) return home();
  const sid = m[1], lid = m[2], tab = m[3];
  if (!lid) return subject(sid, tab);
  const l = lessonsOf(plan(KID.id, sid)).find(x => x.id === lid);
  if (!l || !l.ready) { location.hash = '#' + sid; return }
  app.innerHTML = '<p class="muted">جارٍ تحميل الدرس…</p>';
  try { D = await loadLesson(KID.id, sid, lid) } catch (e) { if (n === routeN) app.innerHTML = '<div class="pend">تعذّر تحميل الدرس. تأكد من الاتصال بالإنترنت وأعد المحاولة.</div>'; return }
  if (n !== routeN) return;
  SID = sid; loadS(); app.classList.toggle('en', D.L.lang === 'en'); lessonHead(sid, lid, tab); T('lesson', { tab: tab || 'learn' });
  if (tab === 'quiz') groupsList(); else if (tab === 'sum') lessonSum(sid); else learn();
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
if (KID) track('open', { kid: KID.id }, {});
route();
}
