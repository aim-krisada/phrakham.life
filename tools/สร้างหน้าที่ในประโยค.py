#!/usr/bin/env python3
"""พ่น **หน้าที่ในประโยคของทุกคำ** ⇒ คำนี้เป็นตัวหลัก · สิ่งที่ถูกทำ · ส่วนขยาย ... ของคำกริยาตัวไหน

รัน  python3 tools/สร้างหน้าที่ในประโยค.py   ⇒ เขียน `_พ่น/หน้าที่ในประโยค.json.gz`
⇒ ต้องมีไบต์จริงของ zip ต้นทางทั้งสอง
   `git -c lfs.fetchexclude= lfs pull -I "source/macula-greek-main.zip,source/macula-hebrew-main.zip"`
⇒ ต้องมีไบต์จริงของ `_data/ภาษาเดิม/` ⇒ ท่อใช้ `*lfs_data`

@krisada เคาะ 28 ธ.ค. 2569 ⇒ ข้อเสนอ ผลปรึกษา G N O และถ้อยคำอยู่ `docs/ผลปรึกษา/27-หน้าที่ในประโยค.md` (ข้อ 5.5 ของการ์ดคำ)

## ทำไมต้องพ่น ⛔ ไม่คิดสดตอนสร้างเว็บ

⇒ ต้องใช้ต้นไม้ประโยคของ MACULA (lowfat) ⇒ กองคำใน `_data/ภาษาเดิม/` มีแต่คำเรียงกัน ⛔ ไม่มีต้นไม้
⇒ ⛔ **ห้ามย้ายเข้า `_data/`** ⇒ `tools/ด่านเทียบต้นทาง.py` ตรึงลายนิ้วมือทุกไฟล์ในนั้น ⇒ ท่าเดียวกับ `tools/สร้างบอกเวลาก่อน.py`

## หลัก

① **กลุ่ม** = ส่วนของต้นไม้ที่มี `role` ⇒ s v o o2 io p vc aux adv pp (ฮีบรูใช้ pp แทน adv ส่วนใหญ่)
   ⇒ role อื่น (MACULA กรีกมี `err_…` 7 ที่) ⇒ ข้ามขึ้นไปหากลุ่มชั้นถัดไป ⛔ ไม่เดาป้าย
② **คำกริยาของกลุ่ม** = ลูกที่ role เป็น v ของประโยค (`class="cl"`) ชั้นแรกที่ครอบกลุ่มนั้น ⇒ ไม่มี v ⇒ ใช้ vc
   ⇒ กลุ่มที่เป็น v เอง ⛔ ไม่ชี้คำกริยา
③ **คำหลักของกลุ่ม** ⛔ ไม่ใช่ทุกคำในกลุ่ม ⇒ *ทาสของมหาปุโรหิต* คนที่ถูกตีคือทาส (O ทัก)
   ⇒ กรีก ⇒ ต้นไม้ `SBLGNT/nodes/` มีเลขลูกหลัก (`Head`) ทุกชั้น ⇒ ไล่ลงตามเลขจนถึงคำ
   ⇒ ฮีบรู ⇒ lowfat มี `head="true"` บนกลุ่มลูกที่เป็นหลัก ⇒ ไล่ลง ⇒ ถึงชั้นที่มีแต่คำ ⇒ คำแรกที่ไม่ใช่
     บุพบท · คำนำหน้านาม · คำเชื่อม · อัตเท (`prep art cj om rel`) ⇒ ประโยคย่อย ⇒ ลงที่ v ของมัน
   ⇒ ⭐ **กลุ่ม "ก และ ข"** ⇒ ทุกตัวที่ถูกเชื่อมเป็นคำหลักหมด ⇒ *ฟ้าและแผ่นดิน* เป็นสิ่งที่ถูกทำทั้งคู่
     ⇒ ต้นไม้ทั้งสองชี้แค่ตัวแรก ⇒ แก้ที่นี่ด้วยชื่อกฎ (`Conj3Np` `NpaNp` `aCLaCL` ...)
④ **ชั้นนอก** = กลุ่มที่มี role ชั้นถัดขึ้นไป ⇒ ปุ่ม *ดูหน้าที่ของทั้งกลุ่ม*
⑤ คำเชื่อม (`conj` `cj`) ⇒ ⛔ ไม่ใส่ ⇒ การ์ดไม่แสดงบรรทัด (ทุก AI เห็นตรงกัน)

## ⛔⛔ ตัวพ่นคือด่านในตัว ⇒ ผ่านไม่ครบ = ⛔ ไม่เขียนซอง

⇒ คำทุกคำที่ได้หน้าที่ ต้องสะกดตรงกับคำในกองที่ตำแหน่งเดียวกัน ⇒ ⛔ ตรง = ล้ม
⇒ จำนวนต้องตรง `ควรได้` ⇒ กฎหรือข้อมูลขยับ ⇒ ตรวจใหม่แล้วค่อยแก้

## รูปของซอง

```
{ "แหล่ง": [...],
  "บท": { "MRK/14": { "ก": ["o|47.5|47.6-7|3", ...],      ← กลุ่ม ⇒ ป้าย|คำกริยา|คำในกลุ่ม|กลุ่มชั้นนอก
                      "ค": { "47": ["0*", "", "0", ...] } } },  ← ทีละคำ ⇒ เลขกลุ่ม · * = คำหลัก · "" = ไม่มี
  "นับ": {...} }
```
⇒ ที่อยู่คำ `ข้อ.ลำดับ` นับจาก 0 ตามกองคำ (ฮีบรูนับชิ้นส่วนด้วย) ⇒ คำกริยาคนละบท ⇒ `บท:ข้อ.ลำดับ`
⇒ คำในกลุ่ม ⇒ ช่วงคำติดกัน `47.6-7` คั่นด้วย `,` ⇒ เก็บเฉพาะคำในบทนี้ ⇒ หน้าเว็บตีกรอบได้ทีละช่วง
⇒ ⛔ ไม่ใช้ `~` ⇒ หลังบ้านการ์ดใช้ `~` คั่นช่องของคำ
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
zipกรีก = ที่เก็บ / "source" / "macula-greek-main.zip"
zipฮีบรู = ที่เก็บ / "source" / "macula-hebrew-main.zip"
กองภาษาเดิม = ที่เก็บ / "_data" / "ภาษาเดิม"
ปลายทาง = ที่เก็บ / "_พ่น" / "หน้าที่ในประโยค.json.gz"

XID = "{http://www.w3.org/XML/1998/namespace}id"
N = lambda s: unicodedata.normalize("NFC", s or "")
ป้ายที่ใช้ = {"s", "v", "o", "o2", "io", "p", "vc", "aux", "adv", "pp"}
คำเชื่อม = {"conj", "cj"}
ไม่ใช่คำหลักฮีบรู = {"prep", "art", "cj", "om", "rel"}
# ⭐ กลุ่ม "ก และ ข" ⇒ วัดชื่อกฎทั้งสองเล่ม 28 ธ.ค. 2569 ⇒ `Conj3Np` `aNpaNp` `CLaCL` `2PpaPp` `...AndNp`
# ⛔ `Conj-CL` คือ *คำเชื่อม + ประโยค* ⛔ ไม่ใช่การเชื่อมสองสิ่ง ⇒ ⛔ ใส่
# ⭐ สุ่มตรวจ 100 คำ 28 ธ.ค. 2569 ⇒ เจออีก 2 ทรง ⇒ `PPandPP` (อสย. 4:2 *เป็นความสูงส่งและเกียรติ*)
#   กับรายการเรียงยาวไม่มีคำเชื่อม `PpPpPp…` (2 คร. 6:7 มี 21 ตัว) ⇒ ใส่ด้วย
#   ⛔ คู่ 2 ตัว `PpPp` `NpNp` ⇒ ⛔ ใส่ ⇒ มักเป็นบุพบทวลีซ้อนกันหรือคำซ้อนความ ⛔ ใช่รายการ ⇒ ยกเว้น `ClCl` `AdjpAdjp`
_กฎเชื่อม = re.compile(
    r"^Conj\d|^ConjNp$|[A-Za-z0-9]a(Np|CL|Pp|Adjp|AdjP|Advp|VP|P)\b|a(Np|CL|Pp|Adjp|Advp)a|AndNp$"
    r"|and(Np|NP|Pp|PP|CL|Cl|Advp|Adjp|Relp|Nump)"
)
_รายการ = re.compile(r"^(Np|NP|Pp|PP|CL|Cl|Adjp|AdjP|Advp|AdvP)\1{2,}$")


class กฎเชื่อม:
    @staticmethod
    def search(กฎ: str) -> bool:
        return bool(_กฎเชื่อม.search(กฎ) or _รายการ.match(กฎ) or กฎ in ("ClCl", "AdjpAdjp"))

# ⭐ ตรึงจากรอบแรก 28 ธ.ค. 2569 ⇒ กฎหรือข้อมูลขยับ ⇒ ตรวจตัวอย่างใหม่ แล้วค่อยแก้
ควรได้ = {
    "กรีก ได้หน้าที่": 118920, "กรีก คำหลัก": 70802, "กรีก หาคำหลักทางสำรอง": 9511,
    "ฮีบรู ได้หน้าที่": 407389, "ฮีบรู คำหลัก": 211746,
}


def ตาย(ข้อความ):
    print("⛔ " + ข้อความ)
    raise SystemExit(1)


def อ่านกซ(ทาง: Path):
    ไบต์ = ทาง.read_bytes()
    if ไบต์[:40].startswith(b"version https://git-lfs"):
        ตาย(f"{ทาง.relative_to(ที่เก็บ)} เป็นตัวชี้ของ Git LFS ⇒ git lfs pull -I \"_data/\"")
    return json.loads(gzip.decompress(ไบต์))


def เปิดzip(ทาง: Path) -> zipfile.ZipFile:
    if not ทาง.exists():
        ตาย(f"ไม่มี {ทาง.relative_to(ที่เก็บ)}")
    if ทาง.read_bytes()[:40].startswith(b"version https://git-lfs"):
        ตาย(f'{ทาง.relative_to(ที่เก็บ)} เป็นตัวชี้ของ Git LFS ⇒ git -c lfs.fetchexclude= lfs pull -I "{ทาง.relative_to(ที่เก็บ)}"')
    return zipfile.ZipFile(ทาง)


def ตัวเปล่า(s: str) -> str:
    """เทียบตัวสะกด ⇒ ตัดเครื่องหมายวรรคตอนกับช่องว่าง ⇒ ⛔ ตัดเครื่องหมายเสียงฮีบรู"""
    return re.sub(r"[\s־׀׃.,;·:!?()\[\]⸀⸂⸃⸁’ʼ᾿᾽'\"—–-]", "", N(s))


class ต้นไม้:
    """ต้นไม้หนึ่งไฟล์ ⇒ รู้พ่อของทุกโหนด"""

    def __init__(self, root):
        self.root = root
        self.พ่อ = {c: p for p in root.iter() for c in p}

    def ขึ้น(self, e):
        e = self.พ่อ.get(e)
        while e is not None:
            yield e
            e = self.พ่อ.get(e)


def กลุ่มของ(ต: ต้นไม้, e):
    """โหนดที่มี role ที่ใช้ได้ ชั้นแรกที่ครอบ e (นับ e เองด้วย)"""
    if e.get("role") in ป้ายที่ใช้:
        return e
    for a in ต.ขึ้น(e):
        if a.get("role") in ป้ายที่ใช้:
            return a
    return None


def คำใน(e):
    return [e] if e.tag == "w" else list(e.iter("w"))


def คำกริยาของ(ต: ต้นไม้, ก):
    """② ⇒ ลูก role v (ไม่มี ⇒ vc) ของประโยคชั้นแรกเหนือกลุ่ม ⇒ คืนคำ w หรือ None"""
    if ก.get("role") == "v":
        return None
    for a in ต.ขึ้น(ก):
        if a.get("class") != "cl":
            continue
        for ป้าย in ("v", "vc"):
            for ลูก in a:
                if ลูก.get("role") == ป้าย:
                    คำ = [w for w in คำใน(ลูก) if w.get("class") == "verb"] or คำใน(ลูก)
                    # ⭐ ยน. 1:1 ⇒ ἦν เป็น vc เอง ⇒ ⛔ เขียนว่า *คำเชื่อมว่าเป็น/อยู่ ของ ἦν* ชี้ตัวเอง
                    if not คำ or คำ[0] in คำใน(ก):
                        return None
                    return คำ[0]
        return None
    return None


def main():
    zก = เปิดzip(zipกรีก)
    zฮ = เปิดzip(zipฮีบรู)
    บัญชี = json.loads((กองภาษาเดิม / "บัญชี.json").read_text(encoding="utf-8"))["แหล่งของชั้น"]
    นับ = Counter()
    กองบท: dict = {}

    def คำของข้อ(เล่ม, บท, ชั้น):
        k = (เล่ม, บท)
        if k not in กองบท:
            ไฟล์ = กองภาษาเดิม / เล่ม / f"{บท}.json.gz"
            กองบท[k] = อ่านกซ(ไฟล์)["ชั้น"].get(ชั้น, {}) if ไฟล์.exists() else {}
        return กองบท[k]

    # ผล ⇒ บท ⇒ {"ก": [...], "ค": {ข้อ: [...]}} ⇒ กลุ่มเดียวกันในบทเดียว = เลขเดียว
    ผล: dict[str, dict] = {}
    เลขกลุ่ม: dict[str, dict] = defaultdict(dict)

    def ทำไฟล์(ต: ต้นไม้, ภาษา: str, ที่อยู่ของ, คำหลักของ):
        ชั้น = "คำกรีก" if ภาษา == "กรีก" else "คำฮีบรู"

        def ทาง(w):
            return ที่อยู่ของ[w]  # (เล่ม, บท, ข้อ, ลำดับ)

        def ใส่กลุ่ม(กุญแจบท, บท, ก):
            เลข = เลขกลุ่ม[กุญแจบท]
            if id(ก) in เลข:
                return เลข[id(ก)]
            # ⭐ ใส่ชั้นนอกก่อน ⇒ เลขชั้นนอกมีแน่ตอนเขียนสตริง
            นอก = None
            for a in ต.ขึ้น(ก):
                if a.get("role") in ป้ายที่ใช้:
                    นอก = a
                    break
            เลขนอก = ใส่กลุ่ม(กุญแจบท, บท, นอก) if นอก is not None else ""
            v = คำกริยาของ(ต, ก)
            ที่v = ""
            if v is not None:
                _, บv, ขv, ลv = ทาง(v)
                ที่v = f"{ขv}.{ลv}" if บv == บท else f"{บv}:{ขv}.{ลv}"
            ตำแหน่ง = sorted(
                (int(ข), ล) for (_, บ, ข, ล) in (ทาง(w) for w in คำใน(ก)) if บ == บท
            )
            ช่วง = []
            for ข, ล in ตำแหน่ง:
                if ช่วง and ช่วง[-1][0] == ข and ช่วง[-1][2] == ล - 1:
                    ช่วง[-1][2] = ล
                else:
                    ช่วง.append([ข, ล, ล])
            สตริงช่วง = ",".join(f"{ข}.{a}" if a == b else f"{ข}.{a}-{b}" for ข, a, b in ช่วง)
            บทนี้ = ผล.setdefault(กุญแจบท, {"ก": [], "ค": {}})
            บทนี้["ก"].append(f"{ก.get('role')}|{ที่v}|{สตริงช่วง}|{เลขนอก}")
            เลข[id(ก)] = len(บทนี้["ก"]) - 1
            นับ[f"{ภาษา} กลุ่ม {ก.get('role')}"] += 1
            return เลข[id(ก)]

        for w in ต.root.iter("w"):
            if w not in ที่อยู่ของ:
                continue
            เล่ม, บท, ข้อ, ลำดับ = ทาง(w)
            กุญแจบท = f"{เล่ม}/{บท}"
            คำข้อ = คำของข้อ(เล่ม, บท, ชั้น).get(ข้อ) or []
            if ลำดับ >= len(คำข้อ) or ตัวเปล่า(คำข้อ[ลำดับ].get("ตัว")) != ตัวเปล่า(w.text):
                ตาย(f"{เล่ม} {บท}:{ข้อ} คำที่ {ลำดับ} ⇒ lowfat {w.text!r} ⛔ ไม่ตรงกับกอง "
                    f"{(คำข้อ[ลำดับ].get('ตัว') if ลำดับ < len(คำข้อ) else 'ไม่มีคำ')!r}")
            บทนี้ = ผล.setdefault(กุญแจบท, {"ก": [], "ค": {}})
            แถว = บทนี้["ค"].setdefault(ข้อ, [""] * len(คำข้อ))
            if w.get("class") in คำเชื่อม:
                นับ[f"{ภาษา} คำเชื่อม ⛔ ใส่"] += 1
                continue
            ก = กลุ่มของ(ต, w)
            if ก is None:
                นับ[f"{ภาษา} ไม่มีกลุ่ม"] += 1
                continue
            เลข = ใส่กลุ่ม(กุญแจบท, บท, ก)
            หลัก = w in คำหลักของ(ก)
            แถว[ลำดับ] = f"{เลข}*" if หลัก else str(เลข)
            นับ[f"{ภาษา} ได้หน้าที่"] += 1
            นับ[f"{ภาษา} คำหลัก" if หลัก else f"{ภาษา} อยู่ในกลุ่ม"] += 1

    # ---------------------------------------------------------------- กรีก
    ชื่อกรีก = sorted(n for n in zก.namelist() if re.search(r"/SBLGNT/lowfat/\d\d-[\w]+\.xml$", n))
    if len(ชื่อกรีก) != 27:
        ตาย(f"ไฟล์ lowfat กรีกใน zip {len(ชื่อกรีก)} ไฟล์ ⇒ ควรได้ 27 (เล่มละไฟล์)")
    for n in ชื่อกรีก:
        ต = ต้นไม้(ET.fromstring(zก.read(n)))
        nodes = ET.fromstring(zก.read(n.replace("/lowfat/", "/nodes/")))
        # ⭐ ③ กรีก ⇒ ชุดคำของทุกโหนด ⇒ คำหลักโดยไล่ตามเลข Head
        ลูกของ = lambda e: [c for c in e if c.tag == "Node"]
        หัวของโหนด: dict = {}
        ชุดของโหนด: dict = {}

        def ไล่(e):
            ลูก = ลูกของ(e)
            if not ลูก:
                x = e.get(XID)
                หัวของโหนด[e] = x
                ชุดของโหนด[e] = frozenset([x]) if x else frozenset()
                return
            for c in ลูก:
                ไล่(c)
            ชุดของโหนด[e] = frozenset().union(*(ชุดของโหนด[c] for c in ลูก))
            h = int(e.get("Head") or 0)
            หัวของโหนด[e] = หัวของโหนด[ลูก[min(h, len(ลูก) - 1)]]

        sys.setrecursionlimit(10000)
        หัวตามชุด: dict = {}
        พ่อโหนด: dict = {}
        ใบของid: dict = {}
        for t in nodes.iter("Tree"):
            for top in ลูกของ(t):
                ไล่(top)
                for p in top.iter("Node"):
                    for c in ลูกของ(p):
                        พ่อโหนด[c] = p
                    if not ลูกของ(p) and p.get(XID):
                        ใบของid[p.get(XID)] = p
        for e, ชุด in ชุดของโหนด.items():
            หัวตามชุด.setdefault(ชุด, หัวของโหนด[e])
        คำตามid = {w.get(XID): w for w in ต.root.iter("w")}

        def หัวสำรอง(ชุด):
            """⭐ กลุ่มของ lowfat ⛔ ตรงโหนดใดเลย (ราว 9 พันคำ) ⇒ ขึ้นหาโหนดเล็กสุดที่ครอบทุกคำ
            ⇒ ไล่ลงตามเลข Head ⇒ เจอโหนดที่อยู่ในกลุ่มทั้งก้อน ⇒ หัวของโหนดนั้น
            ⇒ ลูกหลักหลุดออกนอกกลุ่ม ⇒ ลงลูกที่ทับกลุ่มมากที่สุดแทน ⇒ ⛔ ได้คำนอกกลุ่ม"""
            ใบ = ใบของid.get(next(iter(ชุด)))
            e = ใบ
            while e is not None and not ชุด <= ชุดของโหนด[e]:
                e = พ่อโหนด.get(e)
            while e is not None:
                if ชุดของโหนด[e] <= ชุด:
                    return หัวของโหนด[e]
                ลูก = ลูกของ(e)
                if not ลูก:
                    return None
                h = ลูก[min(int(e.get("Head") or 0), len(ลูก) - 1)]
                e = h if ชุดของโหนด[h] & ชุด else max(ลูก, key=lambda c: len(ชุดของโหนด[c] & ชุด))
            return None

        def หัวกรีก(ก, _แคช={}):
            if ก.tag == "w":
                return {ก}
            if กฎเชื่อม.search(ก.get("rule") or ""):
                ผ = set()
                for c in ก:
                    if c.tag == "w" and c.get("class") in คำเชื่อม:
                        continue
                    if c.tag in ("w", "wg"):
                        ผ |= หัวกรีก(c)
                return ผ
            ชุด = frozenset(w.get(XID) for w in คำใน(ก))
            h = หัวตามชุด.get(ชุด)
            if h is None:
                h = หัวสำรอง(ชุด)
                นับ["กรีก หาคำหลักทางสำรอง" if h else "กรีก หาคำหลักไม่ได้"] += 1
            if h is None:
                return set()
            return {คำตามid[h]} if h in คำตามid else set()

        ที่อยู่ = {}
        for w in ต.root.iter("w"):
            m = re.match(r"^(\w+) (\d+):(\d+)!(\d+)$", w.get("ref", ""))
            if not m:
                นับ["กรีก ที่อยู่อ่านไม่ได้"] += 1
                continue
            ที่อยู่[w] = (m[1], int(m[2]), m[3], int(m[4]) - 1)
        ทำไฟล์(ต, "กรีก", ที่อยู่, หัวกรีก)

    # ---------------------------------------------------------------- ฮีบรู
    ชื่อฮีบรู = sorted(n for n in zฮ.namelist() if re.search(r"/WLC/lowfat/\d\d-\w+-\d{3}-lowfat\.xml$", n))
    if len(ชื่อฮีบรู) != 929:
        ตาย(f"ไฟล์ lowfat ฮีบรูใน zip {len(ชื่อฮีบรู)} ไฟล์ ⇒ ควรได้ 929 (บทละไฟล์)")

    def หัวฮีบรู(ก):
        if ก.tag == "w":
            return {ก}
        if กฎเชื่อม.search(ก.get("rule") or ""):
            ผ = set()
            for c in ก:
                if c.tag == "w" and c.get("class") in คำเชื่อม:
                    continue
                if c.tag in ("w", "wg", "c"):
                    ผ |= หัวฮีบรู(c)
            return ผ
        if ก.get("class") == "cl":
            for c in ก:
                if c.get("role") == "v":
                    return หัวฮีบรู(c)
        ลูกหลัก = [c for c in ก if c.tag != "w" and c.get("head") == "true"]
        if ลูกหลัก:
            return หัวฮีบรู(ลูกหลัก[0])
        เนื้อ = [c for c in ก if c.tag == "w" and c.get("class") not in ไม่ใช่คำหลักฮีบรู]
        if เนื้อ:
            return {เนื้อ[0]}
        กลุ่มลูก = [c for c in ก if c.tag != "w"]
        if กลุ่มลูก:
            return หัวฮีบรู(กลุ่มลูก[0])
        return set()

    for n in ชื่อฮีบรู:
        ต = ต้นไม้(ET.fromstring(zฮ.read(n)))
        # ลำดับคำในข้อ ⇒ เรียง xml:id ⇒ ตรงกับลำดับแถวของ TSV ที่กองคำฮีบรูใช้ (ท่าเดียวกับ สร้างบอกเวลาก่อน.py)
        ข้อของคำ = defaultdict(list)
        for w in ต.root.iter("w"):
            ข้อของคำ[w.get("ref", "").split("!")[0]].append(w)
        ที่อยู่ = {}
        for ref, ws in ข้อของคำ.items():
            m = re.match(r"^(\w+) (\d+):(\d+)$", ref)
            if not m:
                นับ["ฮีบรู ที่อยู่อ่านไม่ได้"] += len(ws)
                continue
            for i, w in enumerate(sorted(ws, key=lambda x: x.get(XID))):
                ที่อยู่[w] = (m[1], int(m[2]), m[3], i)
        ทำไฟล์(ต, "ฮีบรู", ที่อยู่, หัวฮีบรู)

    print(" · ".join(f"{k} {v:,}" for k, v in sorted(นับ.items())))
    ผิด = {k: (นับ[k], v) for k, v in ควรได้.items() if นับ[k] != v}
    if ผิด:
        ตาย("จำนวนไม่ตรงที่วัดไว้ " + " · ".join(f"{k} ได้ {a} ควรได้ {b}" for k, (a, b) in ผิด.items())
            + " ⇒ กฎหรือข้อมูลขยับ ⇒ ตรวจตัวอย่างใหม่ แล้วค่อยแก้ `ควรได้`")

    ซอง = {
        # ⭐ แหล่งที่ซองนี้ใช้ ⇒ `tools/ด่านแผนภาพตรงรายชื่อ.py` อ่านช่องนี้
        "แหล่ง": sorted({บัญชี["คำกรีก"], บัญชี["คำฮีบรู"]}),
        "บท": dict(sorted(ผล.items())),
        "นับ": dict(sorted(นับ.items())),
    }
    ปลายทาง.parent.mkdir(parents=True, exist_ok=True)
    ไบต์ = json.dumps(ซอง, ensure_ascii=False, separators=(",", ":"), sort_keys=True).encode("utf-8")
    with open(ปลายทาง, "wb") as ฟ:
        with gzip.GzipFile(fileobj=ฟ, mode="wb", mtime=0) as g:
            g.write(ไบต์)
    print(f"✅ เขียน {ปลายทาง.relative_to(ที่เก็บ)} ⇒ {len(ผล)} บท ⇒ {ปลายทาง.stat().st_size:,} ไบต์")


if __name__ == "__main__":
    main()
