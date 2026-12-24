# สุ่มตัวอย่าง "ส่วนที่อยู่หน้ากริยา" ในร้อยแก้วฮีบรู ⇒ ผลปรึกษา 24 ธ.ค. 2569 (ดู ../22-ป้ายบนคำฮีบรู.md)
# รัน: python3 สุ่มตัวอย่าง.py <โฟลเดอร์ macula-hebrew WLC/lowfat> <.output/public/api> <ไฟล์รายชื่อบทที่เลขข้อต่าง: เล่ม บท ...>
# ⚠️ บั๊กที่ O จับได้ ⇒ ต่อคำตามลำดับต้นไม้ประโยค (cl.iter) ⛔ ลำดับคำจริง ⇒ GEN 28:13 ออกผิด ⇒ ของจริงต้องเรียงตาม xml:id
import glob,collections,json,random,re,sys
import xml.etree.ElementTree as ET
API=sys.argv[2]  # .output/public/api ของเว็บที่สร้างแล้ว
POET={'PSA','PRO','JOB','SNG','LAM'}
SUBP={'PrepCL','relCL','PtclCL','Relp2CL','ppCL','NpCL','CL2NP','CL2Adjp','relNp'}
Q={'מָה','מִי','אֵיךְ','לָמָה','מַדּוּעַ','אַיֵּה','אָנָה','מָתַי','אֵי','הֲ'}
ต่าง=set(l.split()[0]+' '+l.split()[1] for l in open(sys.argv[3]) if len(l.split())==4)
ผ่าน=[]; นับ=collections.Counter()
for f in sorted(glob.glob(sys.argv[1]+'/*.xml')):
    root=ET.parse(f).getroot()
    parent={c:p for p in root.iter() for c in p}
    for cl in root.iter('wg'):
        if cl.get('class')!='cl': continue
        kids=[k for k in cl if k.get('role')]
        roles=[k.get('role') for k in kids]
        if 'v' not in roles: continue
        vi=roles.index('v')
        if vi==0: continue
        นับ['มีของหน้ากริยา']+=1
        if vi!=1: นับ['ตัด หลายส่วนหน้ากริยา']+=1; continue
        if roles[0] not in ('o','o2','pp'): นับ['ตัด ไม่ใช่ o/pp']+=1; continue
        _w=next(cl.iter('w'),None)
        if _w is not None and _w.get('ref','').split()[0] in POET: นับ['ตัด บทกวี']+=1; continue
        v=kids[vi]; vw=list(v.iter('w')) if v.tag=='wg' else [v]
        t=vw[0].get('type','') if vw else ''
        if t not in ('qatal','yiqtol'): นับ['ตัด กริยาไม่ใช่ qatal yiqtol']+=1; continue
        p=parent.get(cl)
        if p is not None and p.get('rule') in SUBP: นับ['ตัด อนุประโยครอง']+=1; continue
        allw=list(cl.iter('w'))
        if any(w.get('lemma') in Q for w in allw) or any(w.get('morph','').startswith('Ti') for w in allw): นับ['ตัด คำถาม']+=1; continue
        if any(w.get('lemma')=='כֹּה' for w in allw): นับ['ตัด כֹּה']+=1; continue
        # וַיְהִי frame: พี่น้องก่อนหน้าเป็น וַיְהִי
        if p is not None:
            sib=list(p); i=sib.index(cl)
            prev=[w for s in sib[:i] for w in (s.iter('w') if s.tag=='wg' else [s])]
            if any(w.get('lemma')=='הָיָה' and w.get('type')=='wayyiqtol' for w in prev[-3:]): นับ['ตัด וַיְהִי']+=1; continue
        นับ['ผ่าน']+=1
        ref=allw[0].get('ref','').split('!')[0]
        book=ref.split()[0]; ch=ref.split()[1].split(':')[0]
        fr=kids[0]; frw=list(fr.iter('w')) if fr.tag=='wg' else [fr]
        ผ่าน.append(dict(ref=ref, book=book, ch=ch, บทบาท=roles[0],
            ฮีบรู=' '.join(w.text or '' for w in allw),
            ยกหน้า=' '.join(w.text or '' for w in frw), ยกหน้าอังกฤษ=' '.join(w.get('gloss','') for w in frw),
            ทั้งประโยคอังกฤษ=' '.join(w.get('gloss','') for w in allw), กริยา=t))
print(dict(นับ), file=sys.stderr)
random.seed(20261224)
ok=[x for x in ผ่าน if f"{x['book']} {x['ch']}" not in ต่าง]
บัญชี=[]; เล่ม=collections.Counter()
for x in random.sample(ok, len(ok)):
    if เล่ม[x['book']]>=2: continue
    เล่ม[x['book']]+=1; บัญชี.append(x)
    if len(บัญชี)==30: break
for i,x in enumerate(sorted(บัญชี,key=lambda x:x['ref']),1):
    b,cv=x['ref'].split(); c,v=cv.split(':')
    try: d=json.load(open(f'{API}/chapter/{b}/{c}.json'))['ชั้น']; tcv=d['TCV'].get(v,''); web=d.get('WEB',{}).get(v,'')
    except Exception: tcv=web=''
    print(f"### {i}. {x['ref']}  (ยกหน้า: {x['บทบาท']} · กริยา {x['กริยา']})\n- ฮีบรูทั้งประโยค: {x['ฮีบรู']}\n- คำต่อคำ: {x['ทั้งประโยคอังกฤษ']}\n- ส่วนที่อยู่หน้ากริยา: {x['ยกหน้า']} = {x['ยกหน้าอังกฤษ']}\n- WEB: {web}\n- TCV: {tcv}\n")
