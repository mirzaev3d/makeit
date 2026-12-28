"""Test PDF files for the QA scripts: /tmp/v1.pdf, v2, v3, one.pdf (needs reportlab)"""
from reportlab.pdfgen import canvas
def mk(p,n,tag,col):
    c=canvas.Canvas(p,pagesize=(842,595))
    for i in range(n):
        c.setFillColorRGB(*col); c.rect(40,40,762,515,fill=1); c.setFillColorRGB(1,1,1); c.setFont('Helvetica-Bold',90); c.drawString(120,280,f'{tag} p{i+1}'); c.showPage()
    c.save()
mk('/tmp/v1.pdf',4,'V1',(.1,.3,.7)); mk('/tmp/v2.pdf',4,'V2 new',(.8,.2,.2)); mk('/tmp/v3.pdf',2,'V3',(.1,.6,.3)); mk('/tmp/one.pdf',1,'ONE',(.3,.3,.3));
