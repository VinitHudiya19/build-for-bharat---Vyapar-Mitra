"""Correct sub-point print rounding while preserving text, links, and tags."""
from pathlib import Path
import fitz

path = Path(__file__).resolve().parents[1] / "Vyapar_Mitra_AI_Pitch_Deck.pdf"
with fitz.open(path) as document:
    for page in document:
        width, height = page.rect.width, page.rect.height
        exact = width * 9 / 16
        if not 0 <= height - exact <= 1:
            raise ValueError(f"Unexpected browser print size {width} × {height}")
        page.set_cropbox(fitz.Rect(0, 0, width, exact))
    document.saveIncr()
