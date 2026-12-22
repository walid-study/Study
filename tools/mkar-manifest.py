# الاستعمال: python3 tools/mkar-manifest.py <kid> — يبني tools/arabic-<kid>.json (الخطة والمراجع) للغة العربية
import sys, os, json, glob, re
kid = sys.argv[1]; root = os.path.join(os.path.dirname(__file__), "..")
CFG = {
 "faisal": dict(folder="grade8-faisal", g="g8", subj="اللغة العربية للصف الثامن", plan=["920*"], spec=[("637*", "مواصفات اختبار اللغة العربية لمنتصف الفصل الثاني")]),
 "nahla": dict(folder="grade6-nahla", g="g6", subj="اللغة العربية للصف السادس", plan=["4472*"], spec=[("5522*", "مواصفات اختبار اللغة العربية لمنتصف الفصل الثاني")]),
 "atiya": dict(folder="grade4-atiya", g="g4", subj="اللغة العربية للصف الرابع", plan=["1058*"], spec=[("1999*", "مواصفات اختبار اللغة العربية لمنتصف الفصل الثاني")]),
}
c = CFG[kid]; base = f"/mnt/project-files/sem2/{c['folder']}/arabic"
# الدروس من ملفات src
units = {}; pages = []
for f in sorted(glob.glob(f"{root}/src/arabic-{kid}/lessons/*.js")):
    lid = os.path.basename(f)[:-3]; t = open(f, encoding="utf8").read()
    title = re.search(r'title: "([^"]*)"', t).group(1); unit = re.search(r'unit: "الوحدة (\d+)"', t).group(1)
    pg = re.search(r"ص (\d+) إلى ص (\d+)", t); pages.append((int(pg.group(1)), int(pg.group(2))))
    units.setdefault(unit, []).append((lid, title))
UN = {"1": "الوحدة الأولى", "2": "الوحدة الثانية", "3": "الوحدة الثالثة", "4": "الوحدة الرابعة", "5": "الوحدة الخامسة", "6": "الوحدة السادسة"}
ulist = [{"id": u, "name": UN[u], "lessons": [{"id": i, "name": t} for i, t in sorted(ls, key=lambda x: [int(p) for p in x[0].split("-")])]} for u, ls in sorted(units.items())]
lo = min(a for a, b in pages); hi = max(b for a, b in pages)
exam = ("نطاق اختبار منتصف الفصل الدراسي الثاني (مؤقت: حسب خطة العام الماضي، وسيُحدَّث عند صدور الخطة والمواصفات الجديدة): دروس القراءة والكلمة والجملة فقط. "
        "خارج المنصة: الإملاء والكتابة (التعبير) والحفظ والاستماع والتحدث والخط، وكذلك الملفات الإثرائية وملفات نهاية الفصل.")
refs = [{"cat": "الكتاب", "items": [{"name": f"كتاب اللغة العربية، الفصل الثاني (ص {lo} إلى {hi})", "desc": "نسخة مصغّرة من صفحات دروس القراءة والكلمة والجملة", "file": f"{c['g']}-ar-book.pdf", "made": True}]}]
plan = []
for lst, tag in ((c["plan"], "الخطة الفصلية للعام الماضي"), ([s[0] for s in c["spec"]], None)):
    for p in lst:
        f = glob.glob(f"{base}/مرجع*/{p}"); assert len(f) == 1, p
        nm = re.sub(r"^\d+ - |\.pdf$", "", os.path.basename(f[0]))
        plan.append({"name": nm, "desc": "من العام الماضي (مرجع مؤقت)", "src": f[0], "file": f"{c['g']}-ar-ref-{os.path.basename(f[0]).split(' ')[0]}.pdf"})
refs.append({"cat": "الخطة والمواصفات (للعام الماضي، مرجع مؤقت)", "items": plan})
EXC = re.compile(r"الإملاء|تعبير كتابي|التعليق على موقف")
ws = []
for sub in ["أوراق ومراجعات المدارس", "ملخصات وملازم", "حلول وحدات الكتاب"]:
    for f in sorted(glob.glob(f"{base}/{sub}/*.pdf")):
        b = os.path.basename(f)
        if EXC.search(b): continue
        m = re.match(r"(\d+) - (.*)\.pdf", b); idn = m.group(1); nm = m.group(2)
        n = re.search(r"\((\d)\)$", nm); nm = re.sub(r" ?\(\d\)$", "", nm).strip(); suffix = f"-{n.group(1)}" if n else ""
        ws.append({"name": nm + (f" ({n.group(1)})" if n else ""), "desc": "حلول وحدات الكتاب" if "حلول" in sub else "", "src": f, "file": f"{c['g']}-ar-ws-{idn}{suffix}.pdf"})
refs.append({"cat": "أوراق المدارس والملخصات والحلول", "items": ws})
json.dump({"subj": c["subj"], "exam": exam, "units": ulist, "refs": refs, "pages": [lo, hi]}, open(f"{root}/tools/arabic-{kid}.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(kid, len(ws), "ملفات", lo, hi, [len(u["lessons"]) for u in ulist])
