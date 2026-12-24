#!/usr/bin/env python3
"""พ่น **ป้าย *บอกเวลาก่อน* บนคำฮีบรู** ⇒ ร้อยแก้วที่ยกวลีบอกเวลาขึ้นหน้ากริยา

รัน  python3 tools/สร้างบอกเวลาก่อน.py   ⇒ เขียน `_พ่น/บอกเวลาก่อน.json.gz`
⇒ ต้องมีไบต์จริงของ `source/macula-hebrew-main.zip` ⇒ `git -c lfs.fetchexclude= lfs pull -I "source/macula-hebrew-main.zip"`
⇒ ต้องมีไบต์จริงของ `_data/` (คำฮีบรู กับตัวบท TCV) ⇒ ท่อใช้ `*lfs_data`

@krisada อนุมัติ 24 ธ.ค. 2569 ⇒ ผลปรึกษา G N O กับผลวัดอยู่ `docs/ผลปรึกษา/22-ป้ายบนคำฮีบรู.md` ส่วน *เฟส 2*

## ทำไมต้องพ่น ⛔ ไม่คิดสดตอนสร้างเว็บเหมือน 2 ป้ายแรก

⇒ ป้ายนี้ต้องรู้ว่าวลีไหนเป็นส่วนหนึ่งของประโยคไหน ⇒ ต้องใช้ต้นไม้ประโยค (lowfat) ของ MACULA
⇒ กองคำฮีบรูใน `_data/ภาษาเดิม/` มีแต่คำเรียงกัน ⛔ ไม่มีต้นไม้ ⇒ จึงอ่าน zip ตรง ๆ ตรงนี้
⇒ ⛔ **ห้ามย้ายเข้า `_data/`** ⇒ `tools/ด่านเทียบต้นทาง.py` ตรึงลายนิ้วมือทุกไฟล์ในนั้น

## กฎ ⇒ ทุกข้อต้องผ่าน

① ประโยค (`class="cl"`) ที่ส่วนแรกเป็นบุพบทวลี (`role="pp"`) อยู่หน้ากริยา ⇒ คั่นได้แค่ประธาน
② วลีนั้นบอกเวลา ⇒ คำหลักคำแรกหลังบุพบทเป็นคำบอกเวลา (ตาราง `คำเวลา`)
   หรือ בְּ/כְּ + infinitive construct (*เมื่อเขาไป*)
   ⇒ ⭐ **คำหลักต้องเป็นคำแรก** ⇒ รอบวัดแรกเจอ *เหมือนเครื่องบูชาตอนเช้า* · *ตามจำนวนปี* ⇒ ⛔ ไม่ได้บอกเวลา
③ กริยาเป็น qatal หรือ yiqtol ⇒ ⛔ wayyiqtol ที่ขึ้นต้นประโยคเองอยู่แล้ว
④ ลำดับคำจริง (xml:id) วลีอยู่หน้ากริยาจริง ⇒ ⛔ เชื่อลำดับในต้นไม้อย่างเดียว (O จับได้ว่า ปฐก. 28:13 สลับ)
⑤ ตัดคำอราเมอิก · ตัดเล่มกวี 5 เล่ม · ตัดข้อที่ TCV จัดเป็นบรรทัดกลอน
⑥ ตัดอนุประโยค ⇒ คำเชื่อมที่อยู่หน้าประโยคจริง (כִּי אִם אֲשֶׁר ฯลฯ) ⇒ ⛔ แค่มีคำนั้นในข้อไม่พอ
⑦ ตัดคำถาม

⇒ ป้ายติดที่ **คำหลักของวลี** (คำบอกเวลา หรือ infinitive) ⛔ ไม่ติดทุกคำ ⇒ บางวลียาวเกือบทั้งข้อ

## ⛔⛔ ตัวพ่นคือด่านในตัว ⇒ ผ่านไม่ครบ = ⛔ ไม่เขียนซอง

⇒ คำที่ติดป้ายต้องสะกดตรงกับคำในกองที่ตำแหน่งเดียวกัน ⇒ ⛔ ตรง = ล้ม
⇒ จำนวนจุดต้องตรง `ควรได้` ⇒ จำนวนที่สุ่มวัดแล้วถูก 50/50 ⇒ กฎหรือข้อมูลขยับ = ล้ม ⇒ ต้องวัดใหม่ก่อนแก้เลข

## รูปของซอง

```
{ "แหล่ง": ["MACULA Hebrew"], "บท": { "GEN/7": [[11, 1], [13, 3]] }, "นับ": {...} }
```
⇒ `[ข้อ, ลำดับคำในข้อ]` ⇒ ลำดับนับจาก 0 ตามกองคำฮีบรู (นับคำที่ไม่มีตัวด้วย)
"""
import gzip
import json
import re
import sys
import unicodedata
import zipfile
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict
from pathlib import Path

ที่เก็บ = Path(__file__).resolve().parent.parent
ไฟล์zip = ที่เก็บ / "source" / "macula-hebrew-main.zip"
กองภาษาเดิม = ที่เก็บ / "_data" / "ภาษาเดิม"
ซองเนื้อบท = ที่เก็บ / "_data" / "เนื้อบท.json.gz"
ปลายทาง = ที่เก็บ / "_พ่น" / "บอกเวลาก่อน.json.gz"

# ⭐ ตรึงจากรอบวัด 24 ธ.ค. 2569 ⇒ เวลา 206 · infinitive 83 ⇒ สุ่ม 50 ถูก 50
ควรได้ = {"ผ่าน": 289, "ผ่าน time": 206, "ผ่าน inf": 83}

XID = "{http://www.w3.org/XML/1998/namespace}id"
N = lambda s: unicodedata.normalize("NFC", s or "")
เล่มกวี = {"PSA", "PRO", "JOB", "SNG", "LAM"}
กฎรอง = {"PrepCL", "relCL", "PtclCL", "Relp2CL", "ppCL", "NpCL", "CL2NP", "CL2Adjp", "relNp"}
คำเชื่อมรอง = {N(x) for x in ("כִּי", "אִם", "אֲשֶׁר", "לְמַעַן", "פֶּן", "לוּ", "לוּלֵא", "יַעַן", "עֵקֶב", "טֶרֶם", "כַּאֲשֶׁר", "עַד", "בַּעֲבוּר")}
คำถาม = {N(x) for x in ("מָה", "מִי", "אֵיךְ", "לָמָה", "מַדּוּעַ", "אַיֵּה", "אָנָה", "מָתַי", "אֵי")}
คำเวลา = {N(x) for x in ("יוֹם", "שָׁנָה", "עֵת", "קֵץ", "בֹּקֶר", "עֶרֶב", "לַיְלָה", "חֹדֶשׁ", "שָׁבוּעַ", "מָחֳרָת", "פַּעַם",
                         "תְּחִלָּה", "אַחֲרִית", "רִאשׁוֹן", "צָהֳרַיִם", "עוֹלָם", "קֶדֶם", "רֶגַע", "מוֹעֵד", "עֶצֶם")}
บุพบท = {N(x) for x in ("בְּ", "כְּ", "לְ", "מִן", "אַחַר", "אַחֲרֵי", "עַד")}
ข้ามได้ = {N("וְ"), N("הַ")}


def ตาย(ข้อความ):
    print("⛔ " + ข้อความ)
    raise SystemExit(1)


def อ่านกซ(ทาง: Path):
    ไบต์ = ทาง.read_bytes()
    if ไบต์[:40].startswith(b"version https://git-lfs"):
        ตาย(f'{ทาง.relative_to(ที่เก็บ)} เป็นตัวชี้ของ Git LFS ⇒ git -c lfs.fetchexclude= lfs pull -I "_data/"')
    return json.loads(gzip.decompress(ไบต์))


def คำใน(e):
    return list(e.iter("w")) if e.tag == "wg" else [e]


def อนุประโยค(cl, พ่อ) -> bool:
    n = cl
    for _ in range(4):
        p = พ่อ.get(n)
        if p is None or p.tag != "wg":
            return False
        if p.get("rule") in กฎรอง:
            return True
        ลูก = list(p)
        for s in reversed(ลูก[: ลูก.index(n)]):
            if s.tag == "w":
                l = N(s.get("lemma"))
                if l == N("וְ"):
                    continue
                return l in คำเชื่อมรอง
            return False
        n = p
    return False


def คำหลักเวลา(วลี):
    """⇒ (ชนิด, คำหลัก) ⇒ ⛔ ไม่บอกเวลา = None"""
    ws = คำใน(วลี)
    lem = [N(w.get("lemma")) for w in ws]
    if not lem or (lem[0] not in บุพบท and not (lem[0] == N("וְ") and len(lem) > 1 and lem[1] in บุพบท)):
        return None
    if lem[0] in {N("בְּ"), N("כְּ")}:
        for w in ws[:3]:
            if re.match(r"^H?V.c", w.get("morph", "")):
                return "inf", w
    หลัก = [(w, l) for w, l in zip(ws, lem) if l not in บุพบท and l not in ข้ามได้]
    if หลัก and หลัก[0][1] in คำเวลา:
        return "time", หลัก[0][0]
    return None


def main():
    if not ไฟล์zip.exists():
        ตาย(f"ไม่มี {ไฟล์zip.relative_to(ที่เก็บ)}")
    if ไฟล์zip.read_bytes()[:40].startswith(b"version https://git-lfs"):
        ตาย(f'{ไฟล์zip.relative_to(ที่เก็บ)} เป็นตัวชี้ของ Git LFS ⇒ git -c lfs.fetchexclude= lfs pull -I "source/macula-hebrew-main.zip"')
    เนื้อบท = อ่านกซ(ซองเนื้อบท)["บท"]
    กองบท: dict = {}

    def คำของข้อ(เล่ม, บท, ข้อ):
        k = (เล่ม, บท)
        if k not in กองบท:
            ไฟล์ = กองภาษาเดิม / เล่ม / f"{บท}.json.gz"
            กองบท[k] = อ่านกซ(ไฟล์)["ชั้น"]["คำฮีบรู"] if ไฟล์.exists() else {}
        return กองบท[k].get(str(ข้อ)) or []

    นับ = Counter()
    ของบท = defaultdict(list)
    z = zipfile.ZipFile(ไฟล์zip)
    # ⛔ zip มีไฟล์รวมทั้งเล่ม `macula-hebrew-lowfat.xml` อีกไฟล์ ⇒ อ่านด้วย = นับทุกประโยคซ้ำสองรอบ ⇒ เอาแค่ไฟล์บท
    ชื่อ = sorted(n for n in z.namelist() if re.search(r"/WLC/lowfat/\d\d-\w+-\d{3}-lowfat\.xml$", n))
    if len(ชื่อ) != 929:
        ตาย(f"ไฟล์ lowfat ใน zip {len(ชื่อ)} ไฟล์ ⇒ ควรได้ 929 (บทละไฟล์)")
    for n in ชื่อ:
        root = ET.fromstring(z.read(n))
        พ่อ = {c: p for p in root.iter() for c in p}
        # ลำดับคำในข้อ ⇒ เรียง xml:id ⇒ ตรงกับลำดับแถวของ TSV ที่กองคำฮีบรูใช้
        ลำดับ: dict[str, int] = {}
        ข้อของคำ = defaultdict(list)
        for w in root.iter("w"):
            ข้อของคำ[w.get("ref", "").split("!")[0]].append(w.get(XID))
        for ids in ข้อของคำ.values():
            for i, x in enumerate(sorted(ids)):
                ลำดับ[x] = i
        for cl in root.iter("wg"):
            if cl.get("class") != "cl":
                continue
            ลูก = [k for k in cl if k.get("role")]
            บทบาท = [k.get("role") for k in ลูก]
            if "v" not in บทบาท or บทบาท.index("v") == 0 or บทบาท[0] != "pp":
                continue
            vi = บทบาท.index("v")
            if any(r != "s" for r in บทบาท[1:vi]):
                continue
            ได้ = คำหลักเวลา(ลูก[0])
            if not ได้:
                continue
            ชนิด, หลัก = ได้
            นับ["กรอบเวลาก่อนกริยา"] += 1
            ทั้งหมด = list(cl.iter("w"))
            ref = ทั้งหมด[0].get("ref", "").split("!")[0]
            เล่ม = ref.split()[0]
            บท, ข้อ = ref.split()[1].split(":")
            vw = คำใน(ลูก[vi])
            if any(w.get("lang") != "H" for w in ทั้งหมด):
                นับ["ตัด อราเมอิก"] += 1
                continue
            if (vw[0].get("type") or "") not in ("qatal", "yiqtol"):
                นับ["ตัด กริยาไม่ใช่ qatal yiqtol"] += 1
                continue
            if max(x.get(XID) for x in คำใน(ลูก[0])) > min(x.get(XID) for x in vw):
                นับ["ตัด ลำดับคำจริงไม่ได้อยู่หน้า"] += 1
                continue
            if เล่ม in เล่มกวี:
                นับ["ตัด เล่มบทกวี"] += 1
                continue
            tcv = (เนื้อบท.get(f"{เล่ม}/{บท}") or {}).get("TCV", {}).get(ข้อ) or ""
            if "\n  " in tcv or tcv.startswith("  "):
                นับ["ตัด บรรทัดกลอนของ TCV"] += 1
                continue
            if อนุประโยค(cl, พ่อ):
                นับ["ตัด อนุประโยครอง"] += 1
                continue
            if any(N(w.get("lemma")) in คำถาม for w in ทั้งหมด) or any(w.get("morph", "").startswith("HTi") for w in ทั้งหมด):
                นับ["ตัด คำถาม"] += 1
                continue
            # ⭐ ด่านในตัว ⇒ คำที่ติดป้ายต้องสะกดตรงกับคำในกองที่ตำแหน่งเดียวกัน
            ข้อหลัก = หลัก.get("ref", "").split("!")[0].split(":")[1]
            i = ลำดับ[หลัก.get(XID)]
            คำกอง = คำของข้อ(เล่ม, int(บท), ข้อหลัก)
            if i >= len(คำกอง) or N(คำกอง[i].get("ตัว")) != N(หลัก.text):
                ตาย(f"{เล่ม} {บท}:{ข้อหลัก} คำที่ {i} ⇒ lowfat {หลัก.text!r} ⛔ ไม่ตรงกับกอง "
                    f"{(คำกอง[i].get('ตัว') if i < len(คำกอง) else 'ไม่มีคำ')!r}")
            นับ["ผ่าน"] += 1
            นับ["ผ่าน " + ชนิด] += 1
            ของบท[f"{เล่ม}/{int(บท)}"].append([int(ข้อหลัก), i])

    print(" · ".join(f"{k} {v:,}" for k, v in sorted(นับ.items())))
    ผิด = {k: (นับ[k], v) for k, v in ควรได้.items() if นับ[k] != v}
    if ผิด:
        ตาย("จำนวนจุดไม่ตรงที่วัดไว้ " + " · ".join(f"{k} ได้ {a} ควรได้ {b}" for k, (a, b) in ผิด.items())
            + " ⇒ กฎหรือข้อมูลขยับ ⇒ สุ่มวัดใหม่ แล้วค่อยแก้ `ควรได้`")

    ซอง = {
        # ⭐ แหล่งที่ซองนี้ใช้ ⇒ `tools/ด่านแผนภาพตรงรายชื่อ.py` ข้อ ⑦ อ่านช่องนี้
        "แหล่ง": [json.loads((กองภาษาเดิม / "บัญชี.json").read_text(encoding="utf-8"))["แหล่งของชั้น"]["คำฮีบรู"]],
        "บท": {k: sorted(v) for k, v in sorted(ของบท.items())},
        "นับ": dict(sorted(นับ.items())),
    }
    ปลายทาง.parent.mkdir(parents=True, exist_ok=True)
    ไบต์ = json.dumps(ซอง, ensure_ascii=False, separators=(",", ":"), sort_keys=True).encode("utf-8")
    with open(ปลายทาง, "wb") as ฟ:
        with gzip.GzipFile(fileobj=ฟ, mode="wb", mtime=0) as g:
            g.write(ไบต์)
    print(f"✅ เขียน {ปลายทาง.relative_to(ที่เก็บ)} ⇒ {นับ['ผ่าน']} จุด ใน {len(ของบท)} บท ⇒ {ปลายทาง.stat().st_size:,} ไบต์")


if __name__ == "__main__":
    main()
