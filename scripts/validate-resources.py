from io import BytesIO
from pathlib import Path

from PIL import Image

root = Path(__file__).resolve().parents[1]
pdfs = [
    "makeup-inventory-template.pdf",
    "makeup-usage-tracker.pdf",
    "beauty-wishlist-template.pdf",
    "self-care-planner.pdf",
    "vision-board-2027-checklist.pdf",
]
csvs = {
    "makeup-inventory-template.csv": "Product name,Brand,Category,Shade,Opening date,Expiration date,Usage count,Notes",
    "makeup-usage-tracker.csv": "Product name,Usage count,Last used,Notes",
    "beauty-wishlist-template.csv": "Product name,Brand,Shade,Price,Category,Notes",
}

for name in pdfs:
    data = (root / "public/resources" / name).read_bytes()
    if not data.startswith(b"%PDF"):
        raise SystemExit(f"{name} is not a PDF")
    if b"%%EOF" not in data[-64:]:
        raise SystemExit(f"{name} is missing a PDF trailer")
    pages = data.count(b"/Type /Page") - data.count(b"/Type /Pages")
    images = []
    start = 0
    while True:
        soi = data.find(b"\xff\xd8\xff", start)
        if soi < 0:
            break
        eoi = data.find(b"\xff\xd9", soi)
        if eoi < 0:
            break
        images.append(data[soi : eoi + 2])
        start = eoi + 2
    if not images:
        raise SystemExit(f"{name} has no embedded page images")
    for index, blob in enumerate(images, 1):
        with Image.open(BytesIO(blob)) as image:
            image.load()
            print(f"{name} page image {index}: {image.size} {image.mode}")
    print(f"{name}: {len(data)} bytes, page objects {pages}, images {len(images)}")

for name, header in csvs.items():
    text = (root / "public/resources" / name).read_text(encoding="utf-8")
    first = text.splitlines()[0]
    if first != header:
        raise SystemExit(f"{name} header mismatch: {first}")
    print(f"{name}: header ok, {len(text.splitlines())} lines")

print("ok")
