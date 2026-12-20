# الاستعمال: python3 tools/crop.py ملف.pdf رقم_الصفحة x0 y0 x1 y1 خرج.jpg  (الإحداثيات بمقياس 70 نقطة/بوصة كما في المعاينة)
import sys, subprocess, tempfile, os
from PIL import Image
pdf, page, x0, y0, x1, y1, out = sys.argv[1], sys.argv[2], *map(float, sys.argv[3:7]), sys.argv[7]
d = tempfile.mkdtemp(); subprocess.run(['pdftoppm', '-f', page, '-l', page, '-r', '140', '-png', pdf, d + '/p'], check=True)
im = Image.open(os.path.join(d, os.listdir(d)[0])).convert('RGB'); k = 2
im.crop((int(x0 * k), int(y0 * k), int(x1 * k), int(y1 * k))).save(out, quality=80, optimize=True)
print(out, os.path.getsize(out))
