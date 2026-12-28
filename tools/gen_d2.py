# icons-d2 packs -> compact zlib+base64 strings for the page
import json,re,zlib,base64,collections
P='/tmp/d2/svg/'
SOL={'UI':'ui','Video':'media','Devices':'tech','Arrows':'arrows','Arrows Action':'arrows','Messages':'comm','IT':'tech','Security':'sec','Sports':'sport','Files':'files','Map':'travel','Text Formatting':'text','List':'files','Weather':'sky','Home':'home','Money':'money','School':'edu','Settings':'ui','Medicine':'health','Folders':'files','Astronomy':'sky','Tools':'tools','Notes':'files','Business':'charts','Time':'time','Shopping':'money','Users':'people','Call':'comm','Faces':'people','Search':'ui','Parts':'ui','Food':'food','Like':'people','Nature':'nature','Notifications':'comm','Building':'build','Hands':'people'}
K=[('people','avatar person people users? smile frown laugh meh angry annoyed baby hand handshake heart hearts thumbs human cupid skull ear eye footprints crown accessibility biceps love lips lipstick face emoji ghost alien'),
('party','party christmas santa sleigh reindeer snowman holly mistletoe wreath stocking gingerbread nutcracker bauble jingle halloween pumpkin jack witch cauldron coffin haunted bat spider zombie vampire diya rangoli kalash lotus dhol dhak dholak gulal pichkari holi rakhi ganesha puja pandal paisley mehndi marigold modak laddoo jalebi mithai firecracker sparkler balloon gift cake champagne fireworks confetti lantern dragon lunar mandarin chinese envelope valentine rose ring wedding easter turkey menorah dreidel ramadan mosque crescent festival trishul tilak temple torii alpana chocolate santa peacock sky-lantern paper-fan plum poinsettia black-cat crystal candy-corn candy-bucket candy-cane toran'),
('food','apple avocado bacon baguette banana beef beer bread broccoli burger candy carrot cheese cherry chef chocolate chopsticks citrus coffee cookie cooking croissant cup donut drumstick dumpling egg fish-symbol food grape ham ice-cream lollipop martini milk mug mushroom nut pizza popcorn popsicle pot-of rice salad sandwich shrimp soup steak strawberry sushi taco tea toast utensils fork-knife vegan watermelon wheat wine bean bowl cup-soda ramen noodles hot-dog hot-cocoa cocktail honey pretzel lemon'),
('nature','bee bird butterfly bug cactus cat clover dog dino feather fish flower leaf paw palm plant potted rabbit rat shell snail sprout squirrel tree turtle worm animal bone panda elephant fox owl tulip sunflower trees earth sea coral'),
('sky','cloud cloudy sun sunrise sunset moon star stars snowflake rainbow thermometer tornado umbrella wind droplet droplets drizzle haze orbit rocket satellite telescope planet zap flame fire waves mountain meteor weather'),
('travel','ambulance anchor bike boat bus cable-car car caravan compass forklift fuel helicopter luggage map motorcycle navigation parking passport plane plug-boat road route sailboat scooter ship signpost taxi tent tickets? tractor train tram truck van globe locate map-pin beach traffic milestone gps directions binoculars'),
('build','building castle church factory hospital hotel house landmark school store warehouse estate university city bridge brick cinema playground construction office'),
('home','air-vent armchair bath bed blinds chair door fan fence fireplace heater lamp microwave oven refrigerator shower sofa toilet washing window broom key? lightbulb'),
('money','badge-cent badge-dollar badge-euro badge-percent badge-indian badge-pound banknote barcode bitcoin cash coin coins credit currency dollar euro franc gem gold hand-coins invoice peso piggy pound price receipt ruble rupee shopping cart basket bag tag tags wallet yen won lira manat taka hryvnia tenge percent money store card sale ticket-percent'),
('charts','chart analytics presentation trending briefcase handshake target goal trophy award medal badge certificate kanban'),
('edu','book books graduation backpack library school notebook microscope atom flask test-tube dna brain calculator ruler pencil-ruler beaker sigma pi puzzle telescope'),
('health','activity bandage dental dna face-mask heart-pulse hospital pill pills stethoscope syringe tooth virus wheelchair medical biohazard radiation cannabis cigarette microbe'),
('sport','baseball basketball bowling boxing cricket dumbbell football golf tennis volleyball chess dice dices gamepad joystick medal skateboard ski swim running goal whistle racket shuttlecock kite sword swords play?ground spade club'),
('media','airplay album audio camera captions cassette clapperboard disc drum fast-forward film guitar headphones headset image images mic microphone movie music pause piano play podcast radio repeat rewind shuffle skip speaker step-back step-forward tv video voicemail volume piano clef vinyl gallery picture frame aperture projector stop record cast'),
('comm','at-sign bell contact inbox mail mailbox mails megaphone message messages phone reply rss send speech voicemail annotation comment chat forward antenna satellite-dish'),
('sec','ban fingerprint key lock shield siren scan-face password vault eye-off bomb unlock incognito gun cctv alert triangle-alert'),
('tech','app battery bluetooth bot braces brackets browser bug cable chip circuit cloud-cog code command component computer container cpu cuboid database docker drone ethernet git github gitlab gpu hard-drive keyboard laptop memory microchip monitor mouse network nfc plug power printer qr regex robot router satellite scan sd-card server smartphone tablet terminal usb webhook wifi signal ai algorithm android debug figma google linux windows variable binary npm deno'),
('time','alarm calendar calendars clock history hourglass timer watch date stopwatch metronome'),
('files','archive clipboard copy file files folder folders inbox list newspaper note notepad paperclip save scroll sticky table text-search bookmark article download upload trash package box boxes bulletlist stamp'),
('text','a-arrow a-large align bold case heading italic letter list-ordered pilcrow quote strikethrough subscript superscript text type underline whole-word wrap-text baseline indent ligature omega asterisk ampersand hash languages section spell'),
('tools','axe brush crayon drill eraser hammer highlighter lasso magnet paint paintbrush palette pen pencil pickaxe pin pipette scissors screwdriver shovel swatch tool tools wand wrench spray saw anvil nut- bolt ruler cog rolling'),
('arrows','arrow arrows chevron chevrons corner move undo redo refresh rotate expand collapse maximize minimize shrink fold unfold log-in log-out login logout external iteration swap transfer sort merge split carets cursor pointer mouse-pointer')]
RX=[(c,re.compile('|'.join(r'(?:^|-)'+w+r'(?=-|$|\d)' for w in s.split()))) for c,s in K]
PRE={'arrow':'arrows','chevron':'arrows','chart':'charts','calendar':'time','file':'files','folder':'files','message':'comm','mail':'comm','phone':'comm','letter':'text','circle':'ui','square':'ui','cloud':'sky','shield':'sec','user':'people','house':'build','home':'build','align':'text','book':'edu','badge':'ui'}
def cat(n):
    h=n.split('-')[0].rstrip('s')
    if h in PRE and not re.search('love|heart-gift',n): return PRE[h]
    for c,r in RX:
        if r.search(n): return c
    return 'ui'
INFO={}
def inner(f): return re.sub(r'^<svg[^>]*>|</svg>\s*$','',open(f).read().strip())
def pack(key,sub,styles,catf):
    m=json.load(open(P+sub+'manifest.json'))['icons']; by=collections.OrderedDict((s,{}) for s in styles)
    for x in m:
        st=x['style']
        if st not in by: continue
        s=inner(f'{P}{sub}svg/{x["name"]}.svg').replace('stroke="currentColor"','stroke="currentColor"')
        by[st][x['base']]=[catf(x),s]
    out={}
    for st,d in by.items():
        at={'fill':'none'}; w=None
        for ww in ('2','1.5'):
            if all(f'stroke-width="{ww}"' in v[1] or 'stroke' not in v[1] for v in list(d.values())[:60]) and any('stroke-width' in v[1] for v in list(d.values())[:60]): w=ww; break
        if key!='st' and w and 'bold' not in st:
            at.update(strokeWidth=w)
            for v in d.values(): v[1]=v[1].replace(f' stroke-width="{w}"','')
        cats=sorted({v[0] for v in d.values()}); out[st]={'a':at,'c':cats,'i':{n:cats.index(v[0]) for n,v in d.items()},'s':[v[1] for v in d.values()]}
    raw=json.dumps(out,separators=(',',':')).encode(); z=zlib.compress(raw,9); INFO[key]={'n':sum(len(d) for d in by.values()),'st':{s:len(d) for s,d in by.items()}}
    print(key,INFO[key],len(raw),len(z)); c=collections.Counter(v[0] for v in list(by.values())[0].values()); print(dict(c)); open(f'd2/{key}.b64','w').write(base64.b64encode(z).decode())
auto=lambda x:cat(x['base'])
pack('st','sticker/',['sticker'],auto); pack('va','vadivam/',['outline'],auto); pack('px','pixelarticons/',['regular','sharp','solid'],auto)
sol=lambda x:SOL[x['category']]
pack('sl','',['linear','line-duotone','broken'],sol); pack('sb','',['bold','bold-duotone'],sol)
json.dump(INFO,open('d2/info.json','w'))
