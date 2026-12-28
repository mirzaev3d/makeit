# 43 page themes: seeds -> full light/dark palettes with checked contrast. Writes themes40.json
import json
GF={x[0]:x for x in json.load(open('gfonts.json'))}; FB=['sans-serif','serif','sans-serif','cursive','monospace']
BI={'Inter':'inter','Playfair Display':'playfair','Unbounded':'unbounded','Montserrat':'montserrat','Lora':'lora','Manrope':'manrope'}
def F(n):
    if n in BI: return BI[n]
    assert GF[n][2],n; return f"'{n}',{FB[GF[n][1]]}"
rgb=lambda h:[int(h[i:i+2],16) for i in (1,3,5)]
hx=lambda r:'#'+''.join('%02X'%max(0,min(255,round(v))) for v in r)
mix=lambda a,b,k:hx([x+(y-x)*k for x,y in zip(rgb(a),rgb(b))])
def lum(h):
    v=[x/255 for x in rgb(h)]; v=[x/12.92 if x<=.03928 else ((x+.055)/1.055)**2.4 for x in v]; return .2126*v[0]+.7152*v[1]+.0722*v[2]
def cr(a,b): x,y=lum(a),lum(b); return (max(x,y)+.05)/(min(x,y)+.05)
def reach(c,bg,to,m):
    k=0;r=c
    while cr(r,bg)<m and k<1: k+=.04; r=mix(c,to,min(1,k))
    return r
W,K='#FFFFFF','#0B0B0C'
def pal(bg,tx,ac,a2,inv=None,surf=None,minac=3):
    L=lum(bg)>.18; surf=surf or ((W if lum(bg)<.93 else mix(bg,tx,.045)) if L else mix(bg,W,.07))
    s2=mix(bg,tx,.1 if L else .14); worst=min((bg,surf,s2),key=lambda q:cr(q,tx))
    t2=reach(mix(tx,bg,.28),worst,tx,4.6); t3=reach(mix(tx,bg,.48),bg,tx,3.6)
    inv=inv or (tx if L else tx); on=bg if cr(bg,inv)>=7 else (W if cr(W,inv)>cr(K,inv) else K)
    o2=reach(mix(on,inv,.25),inv,on,4.6); ia=reach(ac,inv,on,3.2); A=reach(ac,bg,tx,minac)
    return dict(bg=bg,surface=surf,surface2=s2,text=tx,text2=t2,text3=t3,accent=A,onAccent=W if cr(W,A)>=4.5 or cr(W,A)>=cr(K,A) else K,inv=inv,onInv=on,onInv2=o2,invAccent=ia,line=mix(bg,tx,.17),accent2=reach(a2,bg,tx,1.6))
T=[]
def add(cat,key,name,head,body,bg,tx,ac,a2,inv=None,dbg=None,dac=None,mode='l'):
    if mode=='d': l=pal(bg,tx,ac,a2,inv); d=pal(mix(bg,'#000000',.35),tx,ac,a2,inv)
    else:
        db=dbg or mix(tx,'#000000',.35)
        while lum(db)>.022: db=mix(db,'#000000',.15)
        l=pal(bg,tx,ac,a2,inv); d=pal(db,mix(bg if lum(bg)>.6 else W,W,.35),reach(dac or ac,db,W,4.5),reach(a2,db,W,3))
    T.append([key,dict(name=name,cat=cat,head=F(head),body=F(body),light=l,dark=d)])
M='minimal'
add(M,'paper','Paper','Onest','Onest','#FFFFFF','#111111','#111111','#8C8C8C')
add(M,'swiss','Swiss Grid','Inter','Inter','#F4F4F2','#0D0D0D','#E4002B','#0D0D0D')
add(M,'nordic','Nordic','Golos Text','Golos Text','#F2F4F5','#1E2A32','#3F6C86','#B9A58C')
add(M,'stone','Stone','Manrope','Manrope','#EFEDE8','#24221F','#6B6257','#A89A86')
add(M,'monoline','Mono Line','IBM Plex Mono','IBM Plex Sans','#FAFAFA','#161616','#0F62FE','#8D8D8D')
M='modern'
add(M,'cobalt','Cobalt','Onest','Onest','#FFFFFF','#0B1220','#1746FF','#00B8D9')
add(M,'graphitelime','Graphite Lime','Wix Madefor Display','Wix Madefor Display','#F3F4F1','#15171A','#4C7A00','#C6F432',inv='#15171A',dac='#C6F432')
add(M,'coral','Coral Studio','Geologica','Geologica','#FFF8F5','#231815','#E5482D','#2F6F73')
add(M,'violet','Violet Shift','Montserrat','Inter','#F7F5FF','#171330','#5B3DF5','#FF7AB6')
add(M,'tealwave','Teal Wave','Rubik','Rubik','#F1F8F7','#0D2624','#0B7A70','#F2A541')
M='trend'
add(M,'cloud','Cloud White','Commissioner','Commissioner','#F1F0EC','#2B2B2E','#55616D','#C7B8A6')
add(M,'mocha','Mocha','Literata','Golos Text','#F3EAE1','#33231B','#8A5A44','#C9A188')
add(M,'butter','Butter Yellow','Unbounded','Onest','#FFF3BF','#2A2410','#B4471F','#5B7F95')
add(M,'lavender','Digital Lavender','Onest','Onest','#EEEAFB','#221B3A','#6A4BD8','#F2A7C3')
add(M,'matcha','Matcha','Geologica','Geologica','#EEF3E2','#1F2A17','#567A2B','#D98E73')
M='business'
add(M,'navy','Navy Report','IBM Plex Sans','IBM Plex Sans','#FFFFFF','#0E1F3D','#0E4DA4','#E0A526',inv='#0E1F3D')
add(M,'emeraldco','Emerald Co','Source Serif 4','Inter','#F6F8F5','#10241C','#0B6B4B','#C29A4B')
add(M,'burgundy','Burgundy','Literata','Commissioner','#FBF7F5','#2A1216','#8E1F36','#C7A17A')
add(M,'slate','Slate Consulting','Golos Text','Golos Text','#F5F7F9','#1C2733','#2F5D8A','#E07A3F')
add(M,'orangeink','Orange & Ink','Manrope','Manrope','#FFFFFF','#141414','#D9480F','#3B5B92')
M='dark'
add(M,'midnight','Midnight','Onest','Onest','#0B1020','#EEF2FF','#7C9BFF','#36D6C3',mode='d',inv='#EEF2FF')
add(M,'terminal','Terminal','JetBrains Mono','JetBrains Mono','#0A0E0B','#DDF5E2','#3DDC84','#F0B429',mode='d',inv='#DDF5E2')
add(M,'ultraviolet','Ultraviolet','Tektur','Onest','#120A24','#F3ECFF','#B388FF','#FF5FA2',mode='d',inv='#F3ECFF')
add(M,'ember','Ember','Unbounded','Manrope','#15100E','#FBEFE7','#FF7A45','#FFC46B',mode='d',inv='#FBEFE7')
add(M,'carbon','Carbon','Inter','Inter','#111214','#F2F3F5','#E6FF4F','#8FA3B8',mode='d',inv='#F2F3F5')
M='editorial'
add(M,'fashion','Fashion Page','Prata','Raleway','#FFFFFF','#121212','#A3182B','#BFA27A')
add(M,'atelier','Atelier','Cormorant Garamond','Raleway','#F6F1EA','#2A2320','#8C5E3C','#5F6F65')
add(M,'marble','Marble & Gold','Tenor Sans','Commissioner','#F7F7F6','#22262B','#8F6B1E','#9AA3AB')
add(M,'broadsheet','Broadsheet','Old Standard TT','Literata','#F5F0E3','#1B1A17','#1D3E72','#9C2C1F')
add(M,'noirlux','Noir Luxe','Forum','Manrope','#13110F','#F5EDE0','#D9B777','#8E6F5E',mode='d',inv='#F5EDE0')
M='nature'
add(M,'forestfloor','Forest Floor','Bitter','Golos Text','#F1F0E6','#1E2B20','#3B6B3F','#B7793E')
add(M,'terracotta','Terracotta','Yeseva One','Rubik','#FAEFE6','#38201A','#B5472B','#6F8F72')
add(M,'oceanic','Oceanic','Jost','Jost','#EDF5F8','#0C2B3A','#0E6C93','#F09A6A')
add(M,'desert','Desert','Spectral','Commissioner','#F8EFE0','#3B2A1A','#A65B1C','#4F7C82')
add(M,'alpine','Alpine','Exo 2','Exo 2','#F3F7FA','#16283A','#2B6CB0','#5FAE8B')
M='bold'
add(M,'popart','Pop Art','Dela Gothic One','Rubik','#FFE94D','#17130A','#D61F45','#1B5FE0',inv='#17130A')
add(M,'poster','Poster Red','Oswald','Golos Text','#A51B0B','#FFF6EE','#FFE08A','#17120F',mode='d',inv='#17120F')
add(M,'arcade','Arcade','Russo One','Exo 2','#EDE9FF','#1A1040','#6A1BFF','#00B39A')
add(M,'bubble','Bubble','Comfortaa','Nunito','#FFF0F6','#3A1030','#C7257D','#4B7BEC')
add(M,'electric','Electric Blue','Rubik Mono One','Onest','#0F27DB','#FFFFFF','#D8FF3E','#FF8AD4',mode='d',inv='#0A0F2E')
# three themes after Nuxt UI: green on slate, lime on zinc, blue on slate. The values are set by hand
KEYS='bg surface surface2 text text2 text3 accent onAccent inv onInv onInv2 invAccent line accent2'.split()
def fixed(k,name,l,d): T.append((k,dict(name=name,cat='nuxt',head='inter',body='inter',light=dict(zip(KEYS,l.split())),dark=dict(zip(KEYS,d.split())))))
fixed('nxmint','Mint Slate','#FFFFFF #F8FAFC #F1F5F9 #0F172A #475569 #64748B #007F45 #FFFFFF #0F172A #FFFFFF #94A3B8 #00DC82 #E2E8F0 #2563EB','#0F172A #151F35 #1E293B #F8FAFC #A3B1C6 #7C8BA1 #00DC82 #0F172A #F8FAFC #0F172A #475569 #007F45 #2A374C #60A5FA')
fixed('nxvolt','Volt Zinc','#FFFFFF #FAFAFA #F4F4F5 #09090B #52525B #71717A #4D7C0F #FFFFFF #09090B #FFFFFF #A1A1AA #A3E635 #E4E4E7 #0369A1','#09090B #121214 #1D1D20 #FAFAFA #A1A1AA #7F7F89 #BEF264 #09090B #FAFAFA #09090B #52525B #4D7C0F #2A2A2E #38BDF8')
fixed('nxsky','Sky Slate','#FFFFFF #F8FAFC #F1F5F9 #0F172A #475569 #64748B #1D4ED8 #FFFFFF #0F172A #FFFFFF #94A3B8 #60A5FA #E2E8F0 #007F45','#020617 #0A1122 #141E33 #F8FAFC #9FB0C8 #74849C #60A5FA #020617 #F8FAFC #020617 #475569 #1D4ED8 #1F2B42 #34D399')
assert len(T)==43
bad=0
for k,t in T:
    for m in ('light','dark'):
        p=t[m]
        for a,b,mn in (('text','bg',7),('text','surface',6.3),('text','surface2',5.5),('text2','bg',4.5),('text2','surface',4.5),('accent','bg',3),('onAccent','accent',4.2),('onInv','inv',7),('onInv2','inv',4.5),('invAccent','inv',3)):
            if cr(p[a],p[b])<mn: bad+=1; print(k,m,a,b,round(cr(p[a],p[b]),2),p[a],p[b])
print(len(T),'bad',bad)
json.dump(dict(T),open('themes40.json','w'),ensure_ascii=False,separators=(',',':'))
