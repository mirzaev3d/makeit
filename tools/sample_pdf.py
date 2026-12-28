"""Write a neutral 3-page sample PDF with 11 generated gradient pictures, for screenshots.

Usage: python3 tools/sample_pdf.py out.pdf   (needs reportlab)
"""
import glob, os, sys
from reportlab.pdfgen import canvas
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pics = sorted(glob.glob(ROOT + '/src/grad/*.jpg'))[:11]
TEXT = [('Riverside studio', 'Concept for a shared workspace'), ('Spaces', 'Workshop, library and garden'), ('Next steps', 'Survey, sketch design, budget')]
c = canvas.Canvas(sys.argv[1], pagesize=(842, 595))
for p, (title, body) in enumerate(TEXT):
    c.setFont('Helvetica-Bold', 34); c.drawString(50, 530, title); c.setFont('Helvetica', 16); c.drawString(50, 500, body)
    for i, f in enumerate(pics[p * 4:p * 4 + 4]):
        c.drawImage(f, 50 + (i % 2) * 380, 270 - (i // 2) * 230, 360, 215)
    c.showPage()
c.save()
