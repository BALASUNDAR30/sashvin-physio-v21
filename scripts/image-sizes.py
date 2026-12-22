"""Regenerates src/data/image-sizes.json from public/images (needs Pillow). Run: npm run images:sizes"""
import json, os
from PIL import Image

out = {}
for d, _, files in os.walk("public/images"):
    for f in files:
        if f.lower().endswith((".jpg", ".jpeg", ".png", ".webp")):
            p = os.path.join(d, f)
            out[os.path.relpath(p, "public")] = list(Image.open(p).size)
json.dump(out, open("src/data/image-sizes.json", "w"), indent=1, sort_keys=True)
print(f"{len(out)} images")
