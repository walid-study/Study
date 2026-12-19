// كود جدول متابعة الأولاد. الصقه كاملاً في Apps Script (الإضافات ← Apps Script)
// يحفظ كل نشاط يرسله رابط الولد في ورقة اسمها log، ويعيده للوحة المتابعة فقط مع المفتاح السري.
const KEY = 'اكتب_المفتاح_هنا';

function sheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName('log');
  if (!sh) { sh = ss.insertSheet('log'); sh.appendRow(['الوقت', 'الولد', 'المادة', 'الدرس', 'النشاط', 'التفاصيل']); }
  return sh;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    const list = (d.events || [d]).slice(0, 200);
    const rows = list.map(x => [new Date(x.t || Date.now()), String(x.kid || ''), String(x.s || ''), String(x.l || ''), String(x.e || ''), JSON.stringify(x.d || {})]);
    if (rows.length) { const sh = sheet_(); sh.getRange(sh.getLastRow() + 1, 1, rows.length, 6).setValues(rows); }
    return ContentService.createTextOutput('ok');
  } finally { lock.releaseLock(); }
}

function doGet(e) {
  const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  if (!e.parameter || e.parameter.key !== KEY) return out({ error: 'key' });
  const since = Number(e.parameter.since || 0);
  const v = sheet_().getDataRange().getValues().slice(1);
  return out(v.map(r => ({ t: new Date(r[0]).getTime(), kid: r[1], s: r[2], l: r[3], e: r[4], d: r[5] })).filter(x => x.t > since));
}
