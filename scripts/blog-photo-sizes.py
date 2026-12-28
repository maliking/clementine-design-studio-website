"""Smaller copies of the blog photos, so phones don't download the full-size file for a small card (added 12/26).

The full-size files stay as they are. This only adds smaller copies next to them:
  name.jpg (1200 wide)  ->  name-480.webp, name-800.webp, name-1080.webp
Browsers pick the smallest copy that's still sharp on that screen.

Run it from the repo folder after adding a photo:  python3 scripts/blog-photo-sizes.py
It skips copies that already exist (delete them first if you replace a photo). src/_data/blogPhotoSizes.js only uses
a copy if it exists, so a new photo without copies still works (it just loads the full-size file).
"""
import glob, os
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), "..", "src", "assets", "img", "blog", "photos")
WIDTHS = [480, 800, 1080]

made = 0
for path in sorted(glob.glob(os.path.join(ROOT, "*.jpg"))):
    im = None
    for w in WIDTHS:
        out = "%s-%d.webp" % (path[:-4], w)
        if os.path.exists(out):
            continue
        im = im or Image.open(path).convert("RGB")
        if w >= im.width:
            continue
        im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(out, "WEBP", quality=80, method=6)
        made += 1
print("made", made, "smaller copies")
