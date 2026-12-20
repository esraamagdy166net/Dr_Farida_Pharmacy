"""
Auto-download a product image for every item in data/products.json.

Usage (from inside the Dr_Farida_Pharmacy folder):
    pip install ddgs pillow requests
    python download_images.py            # all products
    python download_images.py 20         # only the first 20 (test run)

- Saves images to assets/products/<id>.jpg (skips ones already downloaded)
- Updates data/products.json and js/products-data.js with the new image paths
- Products where nothing is found keep their category illustration
"""
import io, json, re, sys, time
from pathlib import Path
import requests
from PIL import Image
from ddgs import DDGS

ROOT = Path(__file__).parent
DATA = ROOT / "data" / "products.json"
JS = ROOT / "js" / "products-data.js"
OUT = ROOT / "assets" / "products"
OUT.mkdir(parents=True, exist_ok=True)

products = json.loads(DATA.read_text(encoding="utf-8"))
limit = int(sys.argv[1]) if len(sys.argv) > 1 else len(products)
headers = {"User-Agent": "Mozilla/5.0"}

def query_for(p):
    # drop pack counts / forms so the search matches the brand name
    name = re.sub(r"\b\d+\s*(mg|gm|ml|tabs?|tablets?|caps?|f\.c\.tabs\.?|vial|amp).*", "", p["name_en"], flags=re.I)
    return f"{name.strip()} egypt medicine box"

def fetch(url):
    r = requests.get(url, headers=headers, timeout=15)
    r.raise_for_status()
    img = Image.open(io.BytesIO(r.content)).convert("RGB")
    img.thumbnail((600, 600))
    return img

ok = 0
with DDGS() as ddgs:
    for p in products[:limit]:
        dest = OUT / f"{p['id']}.jpg"
        rel = f"assets/products/{p['id']}.jpg"
        if dest.exists():
            p["image"] = rel; ok += 1; continue
        try:
            results = ddgs.images(query_for(p), max_results=6)
        except Exception as e:
            print(f"[{p['id']}] search failed: {e}"); time.sleep(3); continue
        for r in results:
            try:
                fetch(r["image"]).save(dest, "JPEG", quality=85)
                p["image"] = rel; ok += 1
                print(f"[{p['id']}] {p['name_en']} ✓"); break
            except Exception:
                continue
        else:
            print(f"[{p['id']}] {p['name_en']} – no image found")
        time.sleep(1.5)  # be polite, avoid being rate-limited

DATA.write_text(json.dumps(products, ensure_ascii=False, indent=1), encoding="utf-8")
JS.write_text("window.PRODUCTS=" + DATA.read_text(encoding="utf-8") + ";\n", encoding="utf-8")
print(f"\nDone: {ok}/{limit} products have images. Review them in assets/products/ before publishing.")
