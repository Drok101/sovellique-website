"""Generate SOVELLIQUE printable resources, CSVs, and preview images."""

from __future__ import annotations

import csv
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "resources"
PREVIEW = ROOT / "public" / "assets" / "img"
OUT.mkdir(parents=True, exist_ok=True)

PINK = (249, 229, 237)
PURPLE = (73, 48, 100)
DUSTY = (223, 145, 173)
ROSE = (201, 102, 140)
PORCELAIN = (255, 246, 248)
WHITE = (255, 255, 255)
LINE = (241, 220, 230)
MUTED = (142, 120, 151)
INK = (73, 48, 100)

FONT_REG = "C:/Windows/Fonts/calibri.ttf"
FONT_BOLD = "C:/Windows/Fonts/calibrib.ttf"
FONT_SERIF = "C:/Windows/Fonts/georgia.ttf"


def font(size: int, bold: bool = False, serif: bool = False) -> ImageFont.FreeTypeFont:
    path = FONT_SERIF if serif else (FONT_BOLD if bold else FONT_REG)
    return ImageFont.truetype(path, size)


def new_page(landscape: bool = False) -> tuple[Image.Image, ImageDraw.ImageDraw]:
    size = (1754, 1240) if landscape else (1240, 1754)
    image = Image.new("RGB", size, PORCELAIN)
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, size[0], 18), fill=PINK)
    draw.rectangle((0, size[1] - 18, size[0], size[1]), fill=PINK)
    return image, draw


def wrap(draw: ImageDraw.ImageDraw, text: str, face: ImageFont.FreeTypeFont, width: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        trial = word if not current else f"{current} {word}"
        if draw.textlength(trial, font=face) <= width:
            current = trial
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines or [""]


def header(draw: ImageDraw.ImageDraw, title: str, subtitle: str, width: int) -> int:
    draw.text((72, 48), "SOVELLIQUE", font=font(22, bold=True), fill=ROSE)
    draw.text((72, 86), title, font=font(42, bold=True), fill=PURPLE)
    y = 148
    for line in wrap(draw, subtitle, font(22), width - 144):
        draw.text((72, y), line, font=font(22), fill=MUTED)
        y += 30
    return y + 16


def footer(draw: ImageDraw.ImageDraw, page: Image.Image, note: str) -> None:
    draw.text((72, page.height - 58), note, font=font(16), fill=MUTED)
    label = "Free printable from sovellique.com"
    draw.text((page.width - 72 - draw.textlength(label, font=font(16)), page.height - 58), label, font=font(16), fill=MUTED)


def table(
    draw: ImageDraw.ImageDraw,
    x: int,
    y: int,
    widths: list[int],
    headers: list[str],
    rows: list[list[str]],
    row_h: int = 46,
) -> int:
    total = sum(widths)
    draw.rounded_rectangle((x, y, x + total, y + row_h), radius=10, fill=PINK)
    cx = x
    for header_text, width in zip(headers, widths):
        draw.text((cx + 10, y + 12), header_text, font=font(16, bold=True), fill=PURPLE)
        cx += width
    y += row_h
    for index, row in enumerate(rows):
        fill = WHITE if index % 2 == 0 else (255, 250, 252)
        draw.rectangle((x, y, x + total, y + row_h), fill=fill, outline=LINE)
        cx = x
        for value, width in zip(row, widths):
            text = value
            face = font(16)
            while text and draw.textlength(text, font=face) > width - 18:
                text = text[:-1]
            if text != value and text:
                text = text[:-1] + "…"
            draw.text((cx + 10, y + 12), text, font=face, fill=INK)
            cx += width
        y += row_h
    return y


def save_pdf(pages: list[Image.Image], path: Path) -> None:
    rgb = [page.convert("RGB") for page in pages]
    rgb[0].save(path, save_all=True, append_images=rgb[1:], resolution=140)


def save_preview(page: Image.Image, name: str) -> None:
    preview = page.copy()
    preview.thumbnail((1100, 1100))
    preview.save(PREVIEW / name, "WEBP", quality=82)


def write_csv(path: Path, headers: list[str], rows: list[list[str]], blank_rows: int = 18) -> None:
    with path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(headers)
        writer.writerows(rows)
        for _ in range(blank_rows):
            writer.writerow([""] * len(headers))


def inventory_pages() -> list[Image.Image]:
    headers = ["Product name", "Brand", "Category", "Shade", "Opened", "Expires", "Uses", "Notes"]
    widths = [250, 190, 150, 170, 140, 140, 90, 280]
    blank = [[""] * 8 for _ in range(12)]
    sample = [
        ["Velvet Matte Lipstick", "Maison Rosé", "Makeup", "Rose Nude 04", "2026-09-12", "2027-09-12", "18", "Everyday nude"],
        ["Nude Edit Palette", "Atelier Nue", "Makeup", "Nude Edit", "2026-06-02", "2028-06-02", "26", "Work palette"],
        ["Second Skin Tint", "Lune Beauty", "Makeup", "2N", "2026-08-20", "2027-08-20", "33", "Running low"],
        ["Petal Cheek Blush", "Petal & Co.", "Makeup", "Petal", "2026-07-14", "2028-07-14", "14", "Soft everyday"],
        ["Soft Lift Mascara", "Lash Atelier", "Makeup", "Black", "2026-10-08", "2027-01-08", "22", "Replace soon"],
        ["Glass Gloss Trio", "Maison Rosé", "Makeup", "Pink trio", "2026-11-01", "2027-11-01", "9", "Evening only"],
    ]

    cover, draw = new_page(True)
    y = header(
        draw,
        "Makeup inventory template",
        "A printable makeup collection spreadsheet for the products you already own. Write one product on each line.",
        cover.width,
    )
    notes = [
        "Use this as a makeup inventory spreadsheet or a paper makeup collection tracker.",
        "Record the exact shade, the date you opened the product, and any expiration date printed on the pack.",
        "Update the usage count when you want a simple record of what you actually wear.",
        "The sample page uses product names already shown on the SOVELLIQUE website. They are examples, not a recommended collection.",
    ]
    for note in notes:
        for line in wrap(draw, note, font(22), cover.width - 160):
            draw.text((72, y), line, font=font(22), fill=INK)
            y += 32
        y += 10
    footer(draw, cover, "Blank template and sample page included")

    blank_page, draw = new_page(True)
    y = header(draw, "Makeup inventory", "Fill one row for each product. Leave a field blank if you do not know it yet.", blank_page.width)
    table(draw, 72, y, widths, headers, blank, 52)
    footer(draw, blank_page, "Makeup inventory template")

    sample_page, draw = new_page(True)
    y = header(draw, "Completed sample", "A filled makeup collection tracker using sample products from the SOVELLIQUE website.", sample_page.width)
    table(draw, 72, y, widths, headers, sample + [[""] * 8 for _ in range(4)], 52)
    footer(draw, sample_page, "Sample entries only")
    return [cover, blank_page, sample_page]


def usage_pages() -> list[Image.Image]:
    headers = ["Product name", "Usage count", "Last used", "Notes"]
    widths = [420, 220, 240, 530]
    blank = [[""] * 4 for _ in range(14)]
    sample = [
        ["Velvet Matte Lipstick", "18", "Today", "Reached for most mornings"],
        ["Nude Edit Eyeshadow Palette", "26", "Yesterday", "Workdays"],
        ["Second Skin Tint", "33", "Today", "Running low"],
        ["Petal Cheek Blush", "14", "3 days ago", "Soft everyday blush"],
        ["Glass Gloss Trio", "9", "Last week", "Mostly evenings"],
        ["Petal Nail Lacquer", "4", "This month", "Occasional"],
    ]

    cover, draw = new_page(True)
    y = header(
        draw,
        "Makeup usage tracker",
        "A simple makeup use tracker for product names, usage counts, last-used dates and notes.",
        cover.width,
    )
    for note in [
        "Write the product name, then add one to the usage count each time you wear it.",
        "Update the last-used date so unused products are easy to see.",
        "This sheet does not calculate totals for you. Add the count yourself, or keep the same record in the SOVELLIQUE Android app.",
    ]:
        for line in wrap(draw, note, font(22), cover.width - 160):
            draw.text((72, y), line, font=font(22), fill=INK)
            y += 32
        y += 10
    footer(draw, cover, "Makeup usage tracker spreadsheet")

    blank_page, draw = new_page(True)
    y = header(draw, "Usage log", "One row per product. Change the last-used date whenever you wear it.", blank_page.width)
    table(draw, 72, y, widths, headers, blank, 52)
    footer(draw, blank_page, "Makeup usage tracker")

    sample_page, draw = new_page(True)
    y = header(draw, "Completed sample", "Sample usage notes based on the sample shelf already shown on the SOVELLIQUE website.", sample_page.width)
    table(draw, 72, y, widths, headers, sample + [[""] * 4 for _ in range(6)], 52)
    footer(draw, sample_page, "Sample entries only")
    return [cover, blank_page, sample_page]


def wishlist_pages() -> list[Image.Image]:
    headers = ["Product name", "Brand", "Shade", "Price", "Category", "Notes"]
    widths = [300, 220, 180, 140, 180, 390]
    blank = [[""] * 6 for _ in range(12)]
    sample = [
        ["Eau de Pivoine 50ml", "Maison Pivoine", "50ml", "Example", "Fragrance", "Birthday list"],
        ["Nude Edit Palette II", "Atelier Nue", "Nude Edit II", "Example", "Makeup", "Wait two weeks"],
        ["Glow Niacinamide Serum", "Lune Skin", "30ml", "Example", "Skincare", "Summer skin list"],
        ["Petal Hand Mirror", "Petal & Co.", "Pink", "Example", "Accessories", "Gift idea"],
        ["Soft Lift Mascara", "Lash Atelier", "Black", "Example", "Makeup", "Replace when finished"],
    ]

    cover, draw = new_page(True)
    y = header(
        draw,
        "Beauty wishlist template",
        "A makeup wishlist template and skincare wishlist template for products you want later.",
        cover.width,
    )
    for note in [
        "Save the exact product, shade and size before you buy it.",
        "Use the price column for the amount you saw. The sample page leaves prices as Example, because this sheet is not a price list.",
        "Keep wishes off your owned-product list until the product is yours.",
    ]:
        for line in wrap(draw, note, font(22), cover.width - 160):
            draw.text((72, y), line, font=font(22), fill=INK)
            y += 32
        y += 10
    footer(draw, cover, "Beauty wishlist template")

    blank_page, draw = new_page(True)
    y = header(draw, "Wishlist", "One row per wish. Add the list name in Notes if you keep more than one list.", blank_page.width)
    table(draw, 72, y, widths, headers, blank, 52)
    footer(draw, blank_page, "Beauty wishlist template")

    sample_page, draw = new_page(True)
    y = header(draw, "Completed sample", "Sample wishes using product names already shown on the SOVELLIQUE website.", sample_page.width)
    table(draw, 72, y, widths, headers, sample + [[""] * 6 for _ in range(5)], 52)
    footer(draw, sample_page, "Sample entries only")
    return [cover, blank_page, sample_page]


def planner_pages() -> list[Image.Image]:
    daily, draw = new_page(False)
    y = header(
        draw,
        "Daily self-care checklist",
        "A daily self-care planner with morning and evening routines you can rewrite to fit your own day.",
        daily.width,
    )
    draw.text((72, y), "Date", font=font(20, bold=True), fill=PURPLE)
    draw.line((140, y + 26, 520, y + 26), fill=DUSTY, width=2)
    y += 56
    draw.text((72, y), "Morning routine", font=font(28, bold=True), fill=PURPLE)
    y += 46
    for item in ["Water first", "Open the curtains", "Move for a few minutes", "Skincare", "One quiet minute", ""]:
        draw.rounded_rectangle((72, y, 108, y + 36), radius=8, outline=ROSE, width=2)
        label = item or "Add your own step"
        draw.text((128, y + 4), label, font=font(22), fill=INK if item else MUTED)
        y += 52
    y += 12
    draw.text((72, y), "Evening routine", font=font(28, bold=True), fill=PURPLE)
    y += 46
    for item in ["Wash the day off", "Evening skincare", "Lay out tomorrow", "A few pages or a bath", "Early night", ""]:
        draw.rounded_rectangle((72, y, 108, y + 36), radius=8, outline=ROSE, width=2)
        label = item or "Add your own step"
        draw.text((128, y + 4), label, font=font(22), fill=INK if item else MUTED)
        y += 52
    y += 16
    draw.text((72, y), "Reflection", font=font(28, bold=True), fill=PURPLE)
    y += 46
    for prompt in ["What felt kind today?", "What can wait until tomorrow?"]:
        draw.text((72, y), prompt, font=font(20), fill=MUTED)
        y += 34
        draw.rounded_rectangle((72, y, daily.width - 72, y + 90), radius=16, outline=LINE, width=2, fill=WHITE)
        y += 110
    footer(draw, daily, "Self-care planner")

    weekly, draw = new_page(True)
    y = header(draw, "Weekly self-care routine planner", "Choose a few rituals and mark the days you want to keep them. Leave a box empty if the day changes.", weekly.width)
    days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    rituals = ["Morning water", "Short walk", "Evening skincare", "Screen-free wind-down", "Tidy one surface", "Personal note"]
    left = 72
    top = y
    label_w = 340
    cell = 150
    draw.rectangle((left, top, left + label_w + cell * 7, top + 56), fill=PINK)
    for i, day in enumerate(days):
        draw.text((left + label_w + i * cell + 48, top + 16), day, font=font(20, bold=True), fill=PURPLE)
    for r, ritual in enumerate(rituals):
        yy = top + 56 + r * 70
        draw.rectangle((left, yy, left + label_w + cell * 7, yy + 70), outline=LINE, fill=WHITE)
        draw.text((left + 16, yy + 22), ritual, font=font(20), fill=INK)
        for i in range(7):
            x = left + label_w + i * cell + 55
            draw.rounded_rectangle((x, yy + 18, x + 34, yy + 52), radius=8, outline=ROSE, width=2)
    y = top + 56 + len(rituals) * 70 + 36
    draw.text((72, y), "Weekly reflection", font=font(26, bold=True), fill=PURPLE)
    draw.rounded_rectangle((72, y + 46, weekly.width - 72, y + 180), radius=16, outline=LINE, width=2, fill=WHITE)
    footer(draw, weekly, "Self-care routine planner")

    sample, draw = new_page(False)
    y = header(draw, "Completed sample day", "A filled daily self-care checklist using gentle steps already described in the SOVELLIQUE guides.", sample.width)
    draw.text((72, y), "Date: a sample weekday", font=font(22), fill=INK)
    y += 50
    draw.text((72, y), "Morning routine", font=font(28, bold=True), fill=PURPLE)
    y += 44
    for item, done in [("Water first", True), ("Open the curtains", True), ("Stretch for five minutes", True), ("Cleanse, moisturize, SPF", True), ("Write three lines", False)]:
        draw.rounded_rectangle((72, y, 108, y + 36), radius=8, outline=ROSE, width=2, fill=PINK if done else WHITE)
        if done:
            draw.line((80, y + 18, 90, y + 28), fill=PURPLE, width=3)
            draw.line((90, y + 28, 102, y + 10), fill=PURPLE, width=3)
        draw.text((128, y + 4), item, font=font(22), fill=INK)
        y += 50
    y += 10
    draw.text((72, y), "Evening routine", font=font(28, bold=True), fill=PURPLE)
    y += 44
    for item, done in [("Remove makeup", True), ("Evening skincare", True), ("Lay out tomorrow", True), ("Read ten pages", False)]:
        draw.rounded_rectangle((72, y, 108, y + 36), radius=8, outline=ROSE, width=2, fill=PINK if done else WHITE)
        if done:
            draw.line((80, y + 18, 90, y + 28), fill=PURPLE, width=3)
            draw.line((90, y + 28, 102, y + 10), fill=PURPLE, width=3)
        draw.text((128, y + 4), item, font=font(22), fill=INK)
        y += 50
    y += 12
    draw.text((72, y), "Reflection", font=font(28, bold=True), fill=PURPLE)
    y += 42
    draw.rounded_rectangle((72, y, sample.width - 72, y + 160), radius=16, outline=LINE, width=2, fill=WHITE)
    text = "The morning felt easier after the glass of water. Tomorrow I will keep the same short routine and leave the extra errands for later."
    ty = y + 20
    for line in wrap(draw, text, font(22), sample.width - 180):
        draw.text((92, ty), line, font=font(22), fill=INK)
        ty += 32
    footer(draw, sample, "Sample day only")
    return [daily, weekly, sample]


def vision_pages() -> list[Image.Image]:
    page, draw = new_page(False)
    y = header(
        draw,
        "2027 vision board planning checklist",
        "Use this checklist with the 2027 vision board ideas guide. Tick a line when it is done.",
        page.width,
    )
    items = [
        "Choose one focus for this board, such as personal growth, beauty, career, travel, relationships, lifestyle or self-care.",
        "Give the board a name that sets the feeling.",
        "Collect six to ten images that belong to that focus.",
        "Add one sentence in your own words.",
        "Write one action you can take this month.",
        "Check that every image still belongs on the board.",
        "Keep the board where you will see it.",
        "Look at it before a purchase, a booking, or a yes you are unsure about.",
        "Replace an image if it no longer feels true.",
        "Choose the next small step when a goal is done.",
    ]
    for item in items:
        draw.rounded_rectangle((72, y, 108, y + 36), radius=8, outline=ROSE, width=2)
        lines = wrap(draw, item, font(22), page.width - 200)
        for i, line in enumerate(lines):
            draw.text((128, y + i * 28), line, font=font(22), fill=INK)
        y += max(52, 28 * len(lines) + 16)
    y += 8
    draw.text((72, y), "This month's action", font=font(24, bold=True), fill=PURPLE)
    draw.rounded_rectangle((72, y + 44, page.width - 72, y + 150), radius=16, outline=LINE, width=2, fill=WHITE)
    footer(draw, page, "2027 vision board planning checklist")

    sample, draw = new_page(False)
    y = header(draw, "Completed sample", "A filled checklist for a sample travel board named Paris in spring.", sample.width)
    sample_items = [
        (True, "Focus: travel, one destination."),
        (True, "Board name: Paris in spring."),
        (True, "Images: blossom, a café, a croissant and coffee."),
        (True, "Sentence: I want a slow spring morning there."),
        (True, "This month: choose the month and start a travel note."),
        (False, "Look at the board before booking."),
    ]
    for done, item in sample_items:
        draw.rounded_rectangle((72, y, 108, y + 36), radius=8, outline=ROSE, width=2, fill=PINK if done else WHITE)
        if done:
            draw.line((80, y + 18, 90, y + 28), fill=PURPLE, width=3)
            draw.line((90, y + 28, 102, y + 10), fill=PURPLE, width=3)
        draw.text((128, y + 4), item, font=font(22), fill=INK)
        y += 56
    y += 10
    draw.text((72, y), "This month's action", font=font(24, bold=True), fill=PURPLE)
    draw.rounded_rectangle((72, y + 44, sample.width - 72, y + 160), radius=16, outline=LINE, width=2, fill=WHITE)
    draw.text((92, y + 68), "Choose the travel month and write down one café to look up.", font=font(22), fill=INK)
    footer(draw, sample, "Sample checklist only")
    return [page, sample]


def main() -> None:
    inventory = inventory_pages()
    usage = usage_pages()
    wishlist = wishlist_pages()
    planner = planner_pages()
    vision = vision_pages()

    save_pdf(inventory, OUT / "makeup-inventory-template.pdf")
    save_pdf(usage, OUT / "makeup-usage-tracker.pdf")
    save_pdf(wishlist, OUT / "beauty-wishlist-template.pdf")
    save_pdf(planner, OUT / "self-care-planner.pdf")
    save_pdf(vision, OUT / "vision-board-2027-checklist.pdf")

    save_preview(inventory[1], "preview-makeup-inventory.webp")
    save_preview(inventory[2], "preview-makeup-inventory-sample.webp")
    save_preview(usage[1], "preview-makeup-usage.webp")
    save_preview(usage[2], "preview-makeup-usage-sample.webp")
    save_preview(wishlist[1], "preview-beauty-wishlist.webp")
    save_preview(wishlist[2], "preview-beauty-wishlist-sample.webp")
    save_preview(planner[0], "preview-self-care-planner.webp")
    save_preview(planner[2], "preview-self-care-planner-sample.webp")
    save_preview(vision[0], "preview-vision-checklist.webp")

    write_csv(
        OUT / "makeup-inventory-template.csv",
        ["Product name", "Brand", "Category", "Shade", "Opening date", "Expiration date", "Usage count", "Notes"],
        [],
    )
    write_csv(
        OUT / "makeup-usage-tracker.csv",
        ["Product name", "Usage count", "Last used", "Notes"],
        [],
    )
    write_csv(
        OUT / "beauty-wishlist-template.csv",
        ["Product name", "Brand", "Shade", "Price", "Category", "Notes"],
        [],
    )
    print("Wrote resource files to", OUT)


if __name__ == "__main__":
    main()
