# الاستعمال: python3 tools/mkisl-manifest.py <kid> — يبني tools/islamic-<kid>.json (الخطة والمراجع) من مجلدات المشروع
import sys, os, json, glob, re
kid = sys.argv[1]; root = os.path.join(os.path.dirname(__file__), "..")
CFG = {
 "atiya": dict(folder="grade4-atiya", g="g4", subj="التربية الإسلامية للصف الرابع",
  book="كتاب التربية الإسلامية للصف الرابع، الفصل الثاني (ص 20 إلى 69 وص 81 إلى 89)", bdesc="نسخة مصغّرة من صفحات دروس منتصف الفصل",
  plan=["4433*"], spec=[("630*(4)*", "مواصفات اختبار التربية الإسلامية من الثالث للسادس (صفحة الصف الرابع)")],
  exam="نطاق اختبار منتصف الفصل الدراسي الثاني (مؤقت: حسب مواصفات العام الماضي، ويُحدَّث عند صدور مواصفات هذا العام): سورة التين (تفسير)، أهمية سلامة الصدر (شرح وحفظ)، الثواب والعقاب في اليوم الآخر، أحكام الصلاة (شروطها وأركانها)، مواقف من السيرة النبوية (الرحمة والعفو)، أدب الاستئذان. وأُضيف درس سورة العلق (تفسير: اهتمام الإسلام بالعلم) لأنه في خطة العام الماضي قبل الاختبار وليس في المواصفات. الجزء الشفهي (الحفظ والتلاوة والتجويد) خارج المنصة.",
  units=[("1","مجال القرآن الكريم",[("1-1","التذكير بنعم الله تعالى (سورة التين 1-8، تفسير)"),("1-2","اهتمام الإسلام بالعلم (سورة العلق، تفسير)")]),("2","مجال الحديث الشريف",[("2-1","أهمية سلامة الصدر (شرح وحفظ)")]),("3","مجال العقيدة الإسلامية",[("3-1","الثواب والعقاب في اليوم الآخر")]),("4","مجال الفقه الإسلامي",[("4-1","أحكام الصلاة: شروطها وأركانها")]),("5","مجال السيرة والبحوث الإسلامية",[("5-1","مواقف من السيرة النبوية الشريفة (الرحمة والعفو)")]),("6","مجال الآداب والأخلاق الإسلامية",[("6-1","أدب الاستئذان")])]),
}
c = CFG[kid]; base = f"/mnt/project-files/sem2/{c['folder']}/islamic"
refs = [{"cat": "الكتاب", "items": [{"name": c["book"], "desc": c["bdesc"], "file": f"{c['g']}-book.pdf", "made": True}]}]
plan = []
for p in c["plan"]:
    f = glob.glob(f"{base}/مرجع*/{p}"); assert len(f) == 1, p
    plan.append({"name": re.sub(r"^\d+ - |\.pdf$", "", os.path.basename(f[0])), "desc": "من العام الماضي (مرجع مؤقت)", "src": f[0], "file": f"{c['g']}-ref-{os.path.basename(f[0]).split(' ')[0]}.pdf"})
for p, nm in c["spec"]:
    f = glob.glob(f"{base}/مرجع*/{p}"); assert len(f) == 1, p
    plan.append({"name": nm, "desc": "من العام الماضي (مرجع مؤقت)", "src": f[0], "file": f"{c['g']}-ref-{os.path.basename(f[0]).split(' ')[0]}.pdf"})
refs.append({"cat": "الخطة والمواصفات (للعام الماضي، مرجع مؤقت)", "items": plan})
ws = []
for sub in ["أوراق ومراجعات المدارس", "حلول وحدات الكتاب"]:
    for f in sorted(glob.glob(f"{base}/{sub}/*.pdf")):
        b = os.path.basename(f); m = re.match(r"(\d+) - (.*)\.pdf", b); idn = m.group(1); nm = m.group(2)
        n = re.search(r"\((\d)\)$", nm); nm = re.sub(r" ?\(\d\)$", "", nm); suffix = f"-{n.group(1)}" if n else ""
        ws.append({"name": nm + (f" ({n.group(1)})" if n else ""), "desc": "حلول وحدات الكتاب" if "حلول" in sub else "", "src": f, "file": f"{c['g']}-ws-{idn}{suffix}.pdf"})
refs.append({"cat": "أوراق المدارس والملخصات والحلول", "items": ws})
units = [{"id": u, "name": n, "lessons": [{"id": i, "name": t} for i, t in ls] } for u, n, ls in c["units"]]
json.dump({"subj": c["subj"], "exam": c["exam"], "units": units, "refs": refs}, open(f"{root}/tools/islamic-{kid}.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(kid, len(ws), "ملفات أوراق")
