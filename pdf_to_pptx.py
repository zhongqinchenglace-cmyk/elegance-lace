#!/usr/bin/env python3
"""Convert lace PDFs to PPTX — one slide per page, full-page image."""
import fitz  # PyMuPDF
from pptx import Presentation
from pptx.util import Inches
from io import BytesIO
import os

PDFS = {
    "water-soluble": "/Users/jeff/Desktop/Positioning water-soluble lace edging.pdf",
    "g-lace":        "/Users/jeff/Desktop/G-Lace fabric.pdf",
    "non-stretch":   "/Users/jeff/Desktop/C-Non-stretch lace.pdf",
    "elastic":       "/Users/jeff/Desktop/B-Elastic lace.pdf",
}

OUT_DIR = "/Users/jeff/Desktop/蕾丝PPT"

os.makedirs(OUT_DIR, exist_ok=True)

for name, pdf_path in PDFS.items():
    doc = fitz.open(pdf_path)
    total = len(doc)
    print(f"Converting {name}: {total} pages → PPTX")

    prs = Presentation()
    # 16:9 widescreen
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]  # blank

    for i, page in enumerate(doc):
        pix = page.get_pixmap(dpi=150)
        img_data = pix.tobytes("png")

        slide = prs.slides.add_slide(blank_layout)

        # Insert image filling the slide (with small margin)
        stream = BytesIO(img_data)
        margin = Inches(0.2)
        slide.shapes.add_picture(
            stream,
            margin, margin,
            prs.slide_width - 2 * margin,
            prs.slide_height - 2 * margin
        )

        if (i + 1) % 10 == 0:
            print(f"  {name}: {i+1}/{total}")

    out_path = os.path.join(OUT_DIR, f"{name.upper()}_Lace.pptx")
    prs.save(out_path)
    doc.close()
    print(f"  ✓ Saved: {out_path} ({total} slides)")

print(f"\nDone! All PPTX files in: {OUT_DIR}")
