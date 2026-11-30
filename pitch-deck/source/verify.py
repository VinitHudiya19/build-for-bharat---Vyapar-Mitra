"""Render every exported page and verify size, geometry, text and hyperlinks."""
from pathlib import Path
import sys
import math
import unicodedata
from collections import Counter
from html.parser import HTMLParser
import fitz
from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
pdf = root / "Vyapar_Mitra_AI_Pitch_Deck.pdf"
output = Path(sys.argv[1]) if len(sys.argv) > 1 else root / "qa"
output.mkdir(parents=True, exist_ok=True)

class SlideText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.slides = []
        self.inside = False

    def handle_starttag(self, tag, attrs):
        if tag == "section" and "slide" in dict(attrs).get("class", "").split():
            self.slides.append([])
            self.inside = True

    def handle_endtag(self, tag):
        if tag == "section":
            self.inside = False

    def handle_data(self, text):
        if self.inside:
            self.slides[-1].append(text)

def tokens(text):
    normalized = unicodedata.normalize("NFKC", text).casefold()
    return Counter("".join(ch if unicodedata.category(ch)[0] in "LMN" else " "
                           for ch in normalized).split())

source = SlideText()
source.feed((root / "source" / "deck.html").read_text(encoding="utf-8"))
with fitz.open(pdf) as doc:
    assert len(doc) == len(source.slides) == 14
    assert pdf.stat().st_size < 10_000_000
    links = []
    for i, page in enumerate(doc):
        assert math.isclose(page.rect.width / page.rect.height, 16 / 9, abs_tol=0.000001)
        text = page.get_text()
        missing = tokens(" ".join(source.slides[i])) - tokens(text)
        assert not missing, (i+1, missing)
        assert "\ufffd" not in text, i+1
        for record in page.get_links():
            links.append(record["uri"])
        page.get_pixmap(matrix=fitz.Matrix(1,1), alpha=False).save(output / f"page-{i+1:02}.png")
    assert any("mospi.gov.in" in uri for uri in links)
    assert any("groq.com" in uri for uri in links)
    assert any("sarvam.ai" in uri for uri in links)
    assert any("wisprflow.ai" in uri for uri in links)
    hindi_page = doc[5]
    assert all(phrase in hindi_page.get_text() for phrase in ("पुष्टि करें","जतन करा")), "Devanagari text missing from PDF"
    # Chromium may self-contain variable-font glyph programs as Type 3 fonts.
    assert any(font[2] == "Type3" or doc.extract_font(font[0])[3]
               for font in hindi_page.get_fonts()), "No fonts or glyph programs embedded"
    print(f"{len(doc)} pages | {pdf.stat().st_size:,} bytes | {len(links)} clickable citations | all slide text extracted")

for start in (1, 5, 9, 13):
    sheet = Image.new("RGB", (1440, 830), "#ced9d3")
    for i in range(start, min(start+4, 15)):
        thumbnail = Image.open(output / f"page-{i:02}.png").convert("RGB")
        thumbnail.thumbnail((702, 395))
        thumbnail = ImageOps.expand(thumbnail, border=1, fill="#91a79b")
        slot = i-start
        sheet.paste(thumbnail, (12+(slot%2)*720, 12+(slot//2)*410))
    sheet.save(output / f"review-{start:02}.jpg",quality=92)
