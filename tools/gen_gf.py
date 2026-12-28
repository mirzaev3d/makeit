import os; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import json
D=ROOT+'/node_modules/google-font-metadata/data/'
a=json.load(open(D+'google-fonts-v2.json')); C={'sans-serif':0,'serif':1,'display':2,'handwriting':3,'monospace':4}; out=[]
for k,v in a.items():
    s=v['subsets']; ws=sorted(int(w) for w in v['weights']); out.append([v['family'],C.get(v['category'],0),(2 if 'cyrillic-ext' in s else 1) if 'cyrillic' in s else 0,''.join(str(w//100) for w in ws if w%100==0),1 if 'italic' in v['styles'] else 0])
out.sort(); json.dump(out,open(ROOT+'/src/gfonts.json','w'),ensure_ascii=False,separators=(',',':')); print(len(out),sum(1 for x in out if x[2]),sum(1 for x in out if x[2]==2),len(open(ROOT+'/src/gfonts.json').read()))
N={x[0]:x for x in out}
for n in ['Onest','Golos Text','Unbounded','Geologica','Rubik','Montserrat','Raleway','Playfair Display','Cormorant Garamond','Cormorant','Prata','Oswald','Comfortaa','Nunito','Jost','Commissioner','IBM Plex Sans','IBM Plex Mono','IBM Plex Serif','JetBrains Mono','Tenor Sans','Forum','Spectral','Literata','Exo 2','Russo One','Dela Gothic One','Yeseva One','Wix Madefor Display','Inter Tight','Climate Crisis','Geist','Geist Mono','Source Serif 4','EB Garamond','Alegreya','Old Standard TT','Bitter','Roboto Slab','Tektur','Handjet','Advent Pro','Podkova','Sofia Sans','Sofia Sans Extra Condensed','Fira Code','Mulish','Ysabeau','Playpen Sans','Rubik Mono One','Bona Nova','Noto Serif Display','Noto Sans','PT Serif','Philosopher','Play','M PLUS Rounded 1c','Golos UI','Instrument Serif','Space Grotesk','Bricolage Grotesque','Finlandica','STIX Two Text','Press Start 2P','Pangolin','Balsamiq Sans','Caveat']: print(N.get(n) or ('--',n),end=' ')
