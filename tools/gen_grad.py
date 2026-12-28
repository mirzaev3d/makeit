import os; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
"""Colourful mesh / linear / conic gradients that fill every template picture frame."""
import numpy as np, os
from PIL import Image
W, H = 1000, 750; OUT = ROOT+'/src/grad/'; os.makedirs(OUT, exist_ok=True)
hx = lambda s: np.array([int(s[i:i+2], 16) for i in (0, 2, 4)], np.float32)
Y, X = np.mgrid[0:H, 0:W].astype(np.float32); X /= W; Y /= H
S = {  # base colour, then blobs (x, y, radius, colour)
 'sunset': ('FF7A59', [(.1,.1,.55,'FFD166'), (.85,.2,.5,'FF4D8D'), (.8,.95,.6,'6A2CF5'), (.15,.9,.5,'FF9F45')]),
 'ocean': ('1277E1', [(.1,.15,.5,'5CE1E6'), (.9,.15,.5,'2B50FF'), (.75,.9,.6,'0B1E6B'), (.2,.9,.5,'22C1A3')]),
 'violet': ('7B4DFF', [(.1,.2,.5,'C9A7FF'), (.9,.1,.5,'FF7AD9'), (.85,.9,.6,'2E1A8A'), (.2,.95,.5,'5EA8FF')]),
 'mint': ('7BE3B0', [(.1,.1,.5,'E8FF9C'), (.9,.2,.55,'4FD1E8'), (.8,.95,.6,'1C9C82'), (.2,.9,.5,'B6F09C')]),
 'sky': ('9CCBFF', [(.15,.1,.5,'FFFFFF'), (.9,.15,.5,'B8A6FF'), (.8,.9,.6,'4C8DFF'), (.15,.9,.5,'FFD1E8')]),
 'coral': ('FF8A7A', [(.1,.1,.5,'FFE0B8'), (.9,.2,.5,'FF5C8A'), (.8,.95,.6,'C2307A'), (.2,.9,.5,'FFB067')]),
 'lime': ('B4F05A', [(.1,.1,.5,'F6FF8C'), (.9,.15,.5,'4BE08A'), (.8,.95,.6,'118C6B'), (.2,.95,.5,'E8F54A')]),
 'ice': ('DCEBFA', [(.1,.1,.5,'FFFFFF'), (.9,.2,.5,'BFD4FF'), (.8,.95,.6,'9FB8E8'), (.2,.9,.5,'D8F5F0')]),
 'dusk': ('4A3AA8', [(.1,.1,.5,'FF9A8B'), (.9,.1,.5,'8A5CFF'), (.8,.95,.6,'141446'), (.2,.9,.5,'D1478F')]),
 'electric': ('2A2BFF', [(.1,.1,.5,'00E5FF'), (.9,.2,.5,'B026FF'), (.8,.95,.6,'0A0A5C'), (.25,.9,.5,'FF2E93')]),
 'gold': ('E9A93A', [(.1,.1,.5,'FFF0B8'), (.9,.2,.5,'FF8A3D'), (.8,.95,.6,'7A3E10'), (.2,.9,.5,'F5D061')]),
 'aurora': ('0B3B4A', [(.2,.2,.5,'2DF5A5'), (.8,.15,.5,'35B8FF'), (.8,.95,.6,'1B0F4D'), (.35,.8,.45,'8A5CFF')]),
 'candy': ('FF7AC6', [(.1,.1,.5,'FFE45C'), (.9,.2,.5,'8E7BFF'), (.8,.95,.6,'FF3D7F'), (.2,.9,.5,'6FE3FF')]),
 'peach': ('FFC9A3', [(.1,.1,.5,'FFF3DC'), (.9,.2,.5,'FFA3B5'), (.8,.95,.6,'E98BD0'), (.2,.9,.5,'FFD98A')]),
 'rose': ('F2A7C3', [(.1,.1,.5,'FFF0F5'), (.9,.2,.5,'E56BA0'), (.8,.95,.6,'8E3B7A'), (.2,.9,.5,'FFC2B0')]),
 'fire': ('F2452E', [(.1,.1,.5,'FFC93C'), (.9,.2,.5,'FF2E63'), (.8,.95,.6,'4A0D2B'), (.2,.9,.5,'FF7B1C')]),
 'forest': ('2E7D5B', [(.1,.1,.5,'C7E88A'), (.9,.2,.5,'3FB6A0'), (.8,.95,.6,'0C2E2A'), (.2,.9,.5,'7FB347')]),
 'berry': ('A02C8E', [(.1,.1,.5,'FF8FB1'), (.9,.2,.5,'6A4DFF'), (.8,.95,.6,'2B0B45'), (.2,.9,.5,'F0467A')]),
 'mono': ('8D929C', [(.1,.1,.5,'F2F3F5'), (.9,.2,.5,'B9BEC8'), (.8,.95,.6,'2A2D34'), (.2,.9,.5,'DADDE2')]),
 'brass': ('C98A4B', [(.1,.1,.5,'F7EFE0'), (.9,.2,.5,'E08E45'), (.8,.95,.6,'171A21'), (.2,.9,.5,'D9C7A8')]),
}
rng = np.random.default_rng(4); tot = 0
for i, (n, (b, bl)) in enumerate(S.items()):
    a = np.repeat(hx(b)[None, None], H, 0).repeat(W, 1).astype(np.float32)
    # gentle domain warp keeps the mesh organic
    wx = X + .06 * np.sin(Y * 5 + i) + .03 * np.sin(X * 9 + i * 2); wy = Y + .06 * np.cos(X * 5 + i * 1.7)
    for x, y, r, c in bl:
        d = ((wx - x) * 1.15) ** 2 + (wy - y) ** 2; k = np.exp(-d / (r * r * .55))[..., None]; a = a * (1 - k) + hx(c) * k
    a += rng.normal(0, .7, (H, W, 1)).astype(np.float32)
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)); im.save(OUT + n + '.jpg', quality=84); tot += os.path.getsize(OUT + n + '.jpg')
print(len(S), tot // 1024, 'KB')
