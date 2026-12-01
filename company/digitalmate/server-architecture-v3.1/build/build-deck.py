import argparse
import re
from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR
from pptx.util import Inches, Pt

parser = argparse.ArgumentParser(description="Build the English v3.1 deck from diagram rasters.")
parser.add_argument("--png", required=True, help="folder with 12 sorted PNGs, pages 01..12")
parser.add_argument("--md", required=True, help="English page text, used for speaker notes")
parser.add_argument("--out", required=True, help="output .pptx path")
args = parser.parse_args()

PNGS = Path(args.png)
MD = Path(args.md)
OUT = Path(args.out)

NAVY = RGBColor(0x23, 0x39, 0x51)
SLATE = RGBColor(0x53, 0x6A, 0x7E)
MUTED = RGBColor(0x7C, 0x8C, 0x9C)
HAIR = RGBColor(0xDF, 0xE6, 0xEE)
MINT = RGBColor(0xDF, 0xF3, 0xE8)
BLUE = RGBColor(0xE0, 0xEE, 0xFB)
CREAM = RGBColor(0xFF, 0xF0, 0xD8)
LAVENDER = RGBColor(0xEC, 0xE8, 0xF8)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)

FONT = "Segoe UI"


# ---------------------------------------------------------------- source text
def strip_md(text: str) -> str:
    text = re.sub(r"\*\*(.+?)\*\*", r"\1", text)
    text = re.sub(r"`(.+?)`", r"\1", text)
    text = re.sub(r"^\s*[-*]\s+", "• ", text, flags=re.M)
    text = text.replace(" | ", "  ·  ").replace("|", " ")
    return text


def read_pages():
    lines = MD.read_text(encoding="utf-8").splitlines()
    pages, current = [], None
    for line in lines:
        m = re.match(r"^## Page (\d+) [—-] (.*)$", line)
        if m:
            current = {"n": int(m.group(1)), "title": m.group(2).strip(), "body": []}
            pages.append(current)
            continue
        if current is None:
            continue
        if line.strip() == "---":
            continue
        if line.startswith("Footer:"):
            continue
        current["body"].append(line)
    for p in pages:
        body = strip_md("\n".join(p["body"]))
        body = re.sub(r"\n{3,}", "\n\n", body).strip()
        p["notes"] = body
        p["num"], _, p["name"] = p["title"].partition(" / ")
        p["num"] = p["num"].strip()
        p["name"] = p["name"].strip()
    return pages


# ---------------------------------------------------------------- helpers
def textbox(slide, x, y, w, h, *, anchor=MSO_ANCHOR.TOP, wrap=True):
    box = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = box.text_frame
    tf.word_wrap = wrap
    tf.vertical_anchor = anchor
    tf.margin_left = 0
    tf.margin_right = 0
    tf.margin_top = 0
    tf.margin_bottom = 0
    return box


def add_run(par, text, *, size, color, bold=False, font=FONT, space=None):
    run = par.add_run()
    run.text = text
    f = run.font
    f.name = font
    f.size = Pt(size)
    f.bold = bold
    f.color.rgb = color
    if space:
        f._rPr.set("spc", str(int(space * 100)))
    return run


def para(tf, first=False):
    return tf.paragraphs[0] if first else tf.add_paragraph()


def rule(slide, x, y, w, h, color):
    shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    shape.fill.solid()
    shape.fill.fore_color.rgb = color
    shape.line.fill.background()
    shape.shadow.inherit = False
    return shape


def white_background(slide):
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = WHITE


def set_slide_name(slide, name):
    slide._element.cSld.set("name", name)


def add_notes(slide, text):
    tf = slide.notes_slide.notes_text_frame
    tf.text = text
    for p in tf.paragraphs:
        for r in p.runs:
            r.font.name = FONT
            r.font.size = Pt(11)


# ---------------------------------------------------------------- build
pages = read_pages()
prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
blank = prs.slide_layouts[6]

W, H = 13.333, 7.5

# ---- 1. cover
s = prs.slides.add_slide(blank)
white_background(s)
set_slide_name(s, "Cover")

rule(s, 0.95, 1.28, 1.15, 0.055, NAVY)

tb = textbox(s, 0.95, 1.5, 9.0, 0.4)
p = para(tb.text_frame, first=True)
add_run(p, "DIGITALMATE  ·  SERVER PLATFORM", size=11, color=SLATE, bold=True, space=2.4)

tb = textbox(s, 0.95, 1.95, 11.2, 2.3)
tf = tb.text_frame
p = para(tf, first=True)
add_run(p, "Server Target Architecture", size=44, color=NAVY, bold=True)
p = para(tf)
p.space_before = Pt(2)
add_run(p, "v3.1", size=44, color=SLATE, bold=False)

tb = textbox(s, 0.95, 4.02, 10.2, 0.5)
p = para(tb.text_frame, first=True)
add_run(p, "HostAPI and message flows", size=20, color=NAVY)
add_run(p, "   ·   English edition", size=20, color=MUTED)

rule(s, 0.95, 4.62, 7.6, 0.012, HAIR)

tb = textbox(s, 0.95, 4.86, 7.35, 1.25)
tf = tb.text_frame
p = para(tf, first=True)
p.line_spacing = 1.25
add_run(
    p,
    "How a message becomes a run: routing, the agent loop, model and tool calls, "
    "recovery from Live, Offloaded and Archived state, and the persistence rules behind success.",
    size=13,
    color=SLATE,
)

tb = textbox(s, 0.95, 6.42, 11.4, 0.35)
p = para(tb.text_frame, first=True)
add_run(p, "12 diagrams", size=11, color=NAVY, bold=True)
add_run(p, "      ·      2026-11-05      ·      digitalmate", size=11, color=MUTED)

# palette motif, echoes the diagrams' fills
for i, c in enumerate((BLUE, MINT, CREAM, LAVENDER)):
    sq = s.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE, Inches(10.62 + i * 0.52), Inches(6.34), Inches(0.42), Inches(0.42)
    )
    sq.adjustments[0] = 0.22
    sq.fill.solid()
    sq.fill.fore_color.rgb = c
    sq.line.color.rgb = WHITE
    sq.line.width = Pt(1)
    sq.shadow.inherit = False

# ---- 2. contents
s = prs.slides.add_slide(blank)
white_background(s)
set_slide_name(s, "Contents")

tb = textbox(s, 0.95, 0.78, 8.0, 0.55)
p = para(tb.text_frame, first=True)
add_run(p, "Contents", size=30, color=NAVY, bold=True)

rule(s, 0.95, 1.42, 0.62, 0.045, NAVY)

tb = textbox(s, 0.95, 1.62, 8.6, 0.4)
p = para(tb.text_frame, first=True)
add_run(p, "Architecture, then the flows through it", size=13, color=MUTED)

col_x = (0.95, 6.95)
row_pitch = 0.72
for idx, page in enumerate(pages):
    col = 0 if idx < 6 else 1
    row = idx % 6
    x = col_x[col]
    y = 2.28 + row * row_pitch

    num = textbox(s, x, y, 0.55, 0.4)
    p = para(num.text_frame, first=True)
    add_run(p, page["num"], size=14, color=NAVY, bold=True)

    title = textbox(s, x + 0.62, y - 0.02, 4.85, 0.48)
    p = para(title.text_frame, first=True)
    add_run(p, page["name"], size=13, color=SLATE)

    rule(s, x, y + 0.52, 4.9, 0.008, HAIR)

tb = textbox(s, 0.95, 6.92, 11.4, 0.3)
p = para(tb.text_frame, first=True)
add_run(
    p,
    "Every diagram is the English redraw of its original page; the speaker notes carry the full page text.",
    size=9.5,
    color=MUTED,
)

# ---- 3..14 diagram slides
AREA_X, AREA_Y, AREA_W, AREA_H = 0.45, 0.45, 12.433, 6.6

pngs = sorted(PNGS.glob("*.png"))
if len(pngs) != len(pages):
    raise SystemExit(f"expected {len(pages)} PNGs in {PNGS}, found {len(pngs)}")

for page, png in zip(pages, pngs):
    # image pixel size -> aspect
    from PIL import Image

    with Image.open(png) as im:
        iw, ih = im.size
    aspect = iw / ih

    w = AREA_W
    h = w / aspect
    if h > AREA_H:
        h = AREA_H
        w = h * aspect
    x = AREA_X + (AREA_W - w) / 2
    y = AREA_Y + (AREA_H - h) / 2

    s = prs.slides.add_slide(blank)
    white_background(s)
    set_slide_name(s, page["title"])

    pic = s.shapes.add_picture(str(png), Inches(x), Inches(y), Inches(w), Inches(h))
    pic._element.nvPicPr.cNvPr.set(
        "descr", f"{page['num']} / {page['name']} — English redraw of the v3.1 diagram"
    )

    add_notes(s, page["notes"])

prs.core_properties.title = "DigitalMate Server — Target Architecture v3.1 (English)"
prs.core_properties.subject = "HostAPI and message flows"
prs.core_properties.author = "DigitalMate"
prs.core_properties.comments = "English edition of foundation-HostAPI-v3.1.pdf, 12 diagrams."
prs.core_properties.language = "en-US"

prs.save(OUT)
print("wrote", OUT, "with", len(prs.slides._sldIdLst), "slides")
