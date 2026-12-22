# الاستعمال: python3 tools/addisl.py <kid>  — يقرأ tools/islamic-<kid>.json ويضيف مادة الاجتماعيات إلى catalog.js (الخطة والمراجع) وينسخ ملفات المراجع إلى refs/islamic
import sys, json, re, os, shutil, glob
kid = sys.argv[1]; root = os.path.join(os.path.dirname(__file__), ".."); M = json.load(open(os.path.join(root, "tools", f"islamic-{kid}.json"), encoding="utf8"))
cat = open(os.path.join(root, "catalog.js"), encoding="utf8").read()
def groups(lid):
    t = open(os.path.join(root, "lessons", f"{kid}-isl-{lid}.js"), encoding="utf8").read(); j = json.loads(t.split("] = ", 1)[1].rstrip().rstrip(";"))
    return len(j["GROUPS"])
units = []
for u in M["units"]:
    units.append({"id": u["id"], "name": u["name"], "lessons": [{"id": l["id"], "name": l["name"], "ready": True, "groups": groups(l["id"])} for l in u["lessons"]]})
plan = {"subj": M["subj"], "exam": M["exam"], "units": units}
# المراجع
refs = []
for c in M["refs"]:
    items = []
    for it in c["items"]:
        src = it.get("src"); name = it["file"]
        if not it.get("made"):
            fs = glob.glob(src)
            assert len(fs) == 1, src
            shutil.copy(fs[0], os.path.join(root, "refs", "islamic", name))
        items.append({"name": it["name"], "desc": it.get("desc", ""), "path": "refs/islamic/" + name})
    refs.append({"cat": c["cat"], "items": items})
def ins_plan(cat):
    key = f"\n  {kid}: {{\n"
    i = cat.index(key) + len(key)
    return cat[:i] + "    isl: " + json.dumps(plan, ensure_ascii=False, indent=2).replace("\n", "\n    ") + ",\n" + cat[i:]
def ins_refs(cat):
    key = "window.REFS = {\n"
    i = cat.index(key) + len(key)
    return cat[:i] + f'  "{kid}/isl": ' + json.dumps(refs, ensure_ascii=False, indent=2).replace("\n", "\n  ") + ",\n" + cat[i:]
assert f'isl: {{' not in cat.split("window.REFS")[0].split(f"\n  {kid}: {{\n")[1].split("\n  }")[0] , "already present"
cat = ins_refs(ins_plan(cat))
open(os.path.join(root, "catalog.js"), "w", encoding="utf8").write(cat)
print("ok", kid, sum(len(u["lessons"]) for u in units), "lessons")
