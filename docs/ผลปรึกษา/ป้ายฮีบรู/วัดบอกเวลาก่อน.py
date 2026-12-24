# วัดป้าย บอกเวลาก่อน ⇒ python3 วัดบอกเวลาก่อน.py <macula-hebrew WLC/lowfat> <.output/public/api> <ไฟล์ผล> [seed]
# วัดป้าย "บอกเวลาก่อน" ⇒ กฎใหม่ตามที่ G N O ตกลง 24 ธ.ค. 2569 ⇒ ⛔ ยังไม่ขึ้นเว็บ
import glob,collections,json,random,re,sys,unicodedata
import xml.etree.ElementTree as ET
LOW, API, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
XID='{http://www.w3.org/XML/1998/namespace}id'
POET={'PSA','PRO','JOB','SNG','LAM'}
SUBP={'PrepCL','relCL','PtclCL','Relp2CL','ppCL','NpCL','CL2NP','CL2Adjp','relNp'}
SUBCONJ={'כִּי','אִם','אֲשֶׁר','לְמַעַן','פֶּן','לוּ','לוּלֵא','יַעַן','עֵקֶב','טֶרֶם','כַּאֲשֶׁר','עַד','בַּעֲבוּר','אֲשֶׁר'}
Q={'מָה','מִי','אֵיךְ','לָמָה','מַדּוּעַ','אַיֵּה','אָנָה','מָתַי','אֵי'}
TIME={'יוֹם','שָׁנָה','עֵת','קֵץ','בֹּקֶר','עֶרֶב','לַיְלָה','חֹדֶשׁ','שָׁבוּעַ','מָחֳרָת','פַּעַם','תְּחִלָּה','אַחֲרִית','רִאשׁוֹן','צָהֳרַיִם','עוֹלָם','קֶדֶם','רֶגַע','מוֹעֵד'}
PREP={'בְּ','כְּ','לְ','מִן','אַחַר','אַחֲרֵי','עַד'}
N=lambda s: unicodedata.normalize('NFC',s or '')
SUBCONJ={N(x) for x in SUBCONJ}; Q={N(x) for x in Q}; TIME={N(x) for x in TIME}; PREP={N(x) for x in PREP}
def words(e): return list(e.iter('w')) if e.tag=='wg' else [e]
def poetry_verse(book,ch,v,cache={}):
    k=(book,ch)
    if k not in cache:
        try: cache[k]=json.load(open(f'{API}/chapter/{book}/{ch}.json'))['ชั้น']['TCV']
        except Exception: cache[k]=None
    t=cache[k]
    if t is None: return None
    return '\n  ' in (t.get(str(v)) or '') or (t.get(str(v)) or '').startswith('  ')
def subordinate(cl,parent):
    n=cl
    for _ in range(4):
        p=parent.get(n)
        if p is None or p.tag!='wg': return False
        if p.get('rule') in SUBP: return True
        sib=list(p); i=sib.index(n)
        for s in reversed(sib[:i]):
            if s.tag=='w':
                l=N(s.get('lemma'))
                if l=='וְ': continue
                return l in SUBCONJ
            return False
        n=p
    return False
def temporal(fr):
    ws=words(fr)
    lem=[N(w.get('lemma')) for w in ws]
    if not lem or lem[0] not in PREP and not (lem[0]=='וְ' and len(lem)>1 and lem[1] in PREP): return None
    if any(re.match(r'^HV.c',w.get('morph','')) or re.match(r'^V.c',w.get('morph','')) for w in ws[:3]) and lem[0] in {N('בְּ'),N('כְּ')}: return 'inf'
    # ⭐ รอบ 2 ⇒ คำบอกเวลาต้องเป็นคำหลักคำแรกหลังบุพบท ⇒ ตัด *เหมือนเครื่องบูชาตอนเช้า* · *ตามจำนวนปี*
    หลัก=[l for w,l in zip(ws,lem) if l not in PREP and l not in {N('וְ'),N('הַ')}]
    if หลัก and (หลัก[0] in TIME or หลัก[0]==N('עֶצֶם')): return 'time'
    return None
นับ=collections.Counter(); ผ่าน=[]
for f in sorted(glob.glob(LOW+'/*.xml')):
    root=ET.parse(f).getroot(); parent={c:p for p in root.iter() for c in p}
    for cl in root.iter('wg'):
        if cl.get('class')!='cl': continue
        kids=[k for k in cl if k.get('role')]; roles=[k.get('role') for k in kids]
        if 'v' not in roles or roles.index('v')==0 or roles[0]!='pp': continue
        vi=roles.index('v')
        if any(r not in ('s',) for r in roles[1:vi]): continue
        kind=temporal(kids[0])
        if not kind: continue
        นับ['กรอบเวลาก่อนกริยา']+=1
        allw=list(cl.iter('w')); w0=allw[0]; ref=w0.get('ref','').split('!')[0]; book=ref.split()[0]; ch,v=ref.split()[1].split(':')
        vw=words(kids[vi]); t=vw[0].get('type','')
        if any(w.get('lang')!='H' for w in allw): นับ['ตัด อราเมอิก']+=1; continue
        if t not in ('qatal','yiqtol'): นับ['ตัด กริยาไม่ใช่ qatal yiqtol']+=1; continue
        if max(x.get(XID) for x in words(kids[0])) > min(x.get(XID) for x in vw): นับ['ตัด ลำดับคำจริงไม่ได้อยู่หน้า']+=1; continue
        if book in POET: นับ['ตัด เล่มบทกวี']+=1; continue
        pv=poetry_verse(book,ch,v)
        if pv: นับ['ตัด บรรทัดกลอนของ TCV']+=1; continue
        if subordinate(cl,parent): นับ['ตัด อนุประโยครอง']+=1; continue
        if any(N(w.get('lemma')) in Q for w in allw) or any(w.get('morph','').startswith('HTi') for w in allw): นับ['ตัด คำถาม']+=1; continue
        นับ['ผ่าน']+=1; นับ['ผ่าน '+kind]+=1
        ws_sorted=sorted(allw,key=lambda x:x.get(XID))
        frid={x.get(XID) for x in words(kids[0])}
        ผ่าน.append(dict(ref=ref,book=book,ch=ch,v=v,kind=kind,
            ฮีบรู=' '.join(('【'+(w.text or '')+'】') if w.get(XID) in frid else (w.text or '') for w in ws_sorted),
            อังกฤษ=' '.join(('['+w.get('gloss','')+']') if w.get(XID) in frid else w.get('gloss','') for w in ws_sorted)))
print(dict(นับ))
random.seed(int(sys.argv[4]) if len(sys.argv)>4 else 20261224); ok=random.sample(ผ่าน,len(ผ่าน)); บัญชี=[]; เล่ม=collections.Counter()
for x in ok:
    if เล่ม[x['book']]>=3: continue
    เล่ม[x['book']]+=1; บัญชี.append(x)
    if len(บัญชี)==50: break
with open(OUT,'w',encoding='utf-8') as o:
    o.write(f"# บอกเวลาก่อน ⇒ ผ่านกฎ {len(ผ่าน)} จุด ⇒ สุ่ม 50 (seed 20261224 · เล่มละไม่เกิน 3)\n\n{dict(นับ)}\n\n")
    for i,x in enumerate(sorted(บัญชี,key=lambda x:x['ref']),1):
        try: tcv=json.load(open(f"{API}/chapter/{x['book']}/{x['ch']}.json"))['ชั้น']['TCV'].get(x['v'],'')
        except Exception: tcv=''
        o.write(f"{i}. {x['ref']} ({x['kind']}) | {x['ฮีบรู']}\n   {x['อังกฤษ']}\n   TCV: {re.sub(r'\\s+',' ',tcv)[:200]}\n")
