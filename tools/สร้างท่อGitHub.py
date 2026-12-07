#!/usr/bin/env python3
"""สร้างท่อตรวจของ GitHub Actions จาก `.gitlab-ci.yml` ⇒ **ด่านทุกตัววิ่งบน GitHub ครบเหมือนบนอัมกิต**

**ทำไมมีไฟล์นี้** ⇒ พี่เอมเคาะ 19 พ.ย. 2569 ⇒ ย้ายเว็บขึ้น GitHub แบบที่เก็บสาธารณะ เหมือนเว็บเพลง
  ⇒ บนอัมกิตท่อหนึ่งรอบใช้ 2 ชั่วโมงขึ้นไป เพราะตัวรันวิ่งได้ทีละราว 2 งาน
  ⇒ GitHub ให้ที่เก็บสาธารณะวิ่งพร้อมกันได้ 20 งาน ⛔ ไม่เสียเงิน

**ทำไมสร้างจาก `.gitlab-ci.yml` ⛔ ไม่เขียนท่อใหม่ด้วยมือ**
  ⇒ ด่านมี 232 งาน ⇒ เขียนสองที่ด้วยมือ วันหนึ่งสองที่จะไม่ตรงกัน แล้วด่านหายไปเงียบ ๆ
  ⇒ ด่านที่ตรวจตัวท่อเอง (เช่น ด่านทุกตัวต้องมีคู่ *ยังจับได้*) ยังอ่าน `.gitlab-ci.yml` ได้เหมือนเดิม
  ⇒ ⭐ **แก้ด่านที่ `.gitlab-ci.yml` ที่เดียว แล้วรันไฟล์นี้** ⇒ `--ตรวจ` บอกว่าไฟล์ของ GitHub ค้างรุ่นไหม

## รันยังไง

  python tools/สร้างท่อGitHub.py          ⇒ เขียน `.github/workflows/gates.yml`
  python tools/สร้างท่อGitHub.py --ตรวจ   ⇒ ⛔ ไม่เขียน ⇒ ไฟล์บนดิสก์ไม่ตรงกับที่ควรเป็น = ออกด้วยรหัส 1

## แปลงยังไง ⇒ **ทุกข้อเลือกทางที่เข้มกว่าหรือเท่าเดิม ⛔ ไม่หลวมลง**

1. **ด่าน 1 งาน = ขั้น 1 ขั้นที่ชื่อเดิม** ⇒ ด่านไหนแดง ยังเห็นชื่อด่านนั้นตรง ๆ (ในงานชุด)
   ⇒ ⚠️ **เดิมงาน 1 งานของกิตแล็บ = งาน 1 งานของ GitHub** ⇒ 254 งาน ⇒ GitHub วิ่งพร้อมกันได้ราว 20 งาน ⇒ ที่เหลือรอคิว
     ⇒ วัดรอบ 47830120138 (7 ธ.ค. 2569) ⇒ ทั้งรอบ 34 นาที · เวลาเครื่องรวม 354 นาที ⇒ เป็นการเตรียมงานซ้ำ ๆ 107 นาที
       (checkout · หยิบ LFS · หยิบชิ้นงาน) และดึงภาพ playwright ใหม่ทุกงานอีกงานละ ~20 วินาที
     ⇒ @krisada ถามว่าทำไมนานกว่าเว็บเพลง แล้วสั่งให้ทำให้เร็วขึ้น (7 ธ.ค. 2569)
   ⇒ **ด่านที่ไม่มีใครรอ (ไม่มีชิ้นงาน ⛔ ถูก needs) และเตรียมเหมือนกันทุกอย่าง ⇒ รวมเป็นงานชุด**
     ⇒ เตรียมงาน · ดึงภาพ ครั้งเดียวต่อชุด ⇒ ด่านแต่ละตัวเป็นขั้นชื่อเดิม ⇒ ขั้นหลังยังวิ่งแม้ขั้นก่อนแดง (`!cancelled()`)
     ⇒ ⭐ **ก่อนทุกด่าน คืนพื้นที่ให้เหมือนเพิ่งเตรียมเสร็จ** (`.github/คืนพื้นที่.sh`) ⇒ ด่านตัวก่อน ⛔ ทิ้งของไว้ให้ตัวถัดไป
     ⇒ แบ่งด่านลงชุดตามเวลาจริงของแต่ละด่าน (`.github/เวลาด่าน.json`) ⇒ ชุดละไม่เกินราว `เป้าเวลาชุด` นาที
   ⇒ งานที่มีชิ้นงานหรือมีคนรอ (สร้างเว็บ · พ่น…) ⇒ ยังเป็นงานเดี่ยวเหมือนเดิม
2. **ภาพ (image) เดิม** ⇒ วิ่งด้วย `docker run` ภาพเดียวกันทุกตัวอักษร ⇒ ⛔ ไม่ใช้ภาพของ GitHub แทน
3. **กฎ (rules)** ⇒ งานที่บนอัมกิตวิ่งในคำขอรวม ⇒ บน GitHub วิ่ง**ทุกรอบ** ⛔ ไม่ดู `changes:`
   ⇒ วิ่งมากกว่าเดิม ⛔ ไม่น้อยกว่า ⇒ งานที่ไม่วิ่งในคำขอรวมเลย (วางเว็บ · ปุ่มกด · ท่อลูก) ⇒ ยังไม่ย้าย
4. **ชิ้นงาน (artifacts)** ⇒ อัดเป็น tar ก้อนเดียว ⇒ ที่อยู่ไฟล์ตรงเดิมทุกตัว รวมโฟลเดอร์ที่ขึ้นต้นด้วยจุด
5. **ไฟล์ LFS** ⇒ งานแรกดึงครั้งเดียวแล้วเก็บแคช ⇒ งานอื่นหยิบจากแคช ⛔ ไม่ดึงจาก LFS ซ้ำทุกงาน
   ⇒ **ทำไม** ⇒ โควตาดาวน์โหลด LFS ของ GitHub มีเพดานต่อเดือน ⇒ ดึง 700 MB ทุกงานจะหมดในวันเดียว
   ⇒ ไบต์ที่งานเห็นตรงกับบนอัมกิต ⇒ `GIT_LFS_SKIP_SMUDGE=0` ได้ไบต์จริงของ `_data/` อย่างเดียว
     ⇒ `source/` กับ `เสียง/` ยังเป็นตัวชี้ จนงานสั่ง `git lfs pull` เอง ⇒ เหมือน `.lfsconfig`
6. **ตัวแปรของกิตแล็บ** ⇒ เติมค่าที่ตรงความหมายจาก GitHub ⇒ ดู `.github/actions/prep/action.yml`
7. **วิ่งในภาพเดิม** ⇒ `.github/run-job.sh`
"""
import argparse
import hashlib
import json
import os
import re
import sys
from pathlib import Path

import yaml

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

ราก = Path(__file__).resolve().parent.parent
ไฟล์ท่อเดิม = ราก / ".gitlab-ci.yml"
ไฟล์ท่อใหม่ = ราก / ".github" / "workflows" / "gates.yml"

ภาพที่รู้จัก = {
    "python:3.13-alpine",
    "node:24-alpine",
    "mcr.microsoft.com/playwright:v1.62.1-noble",
}


class เส้นยาว(str):
    """ข้อความหลายบรรทัด ⇒ เขียนออกเป็น `|` ให้คนอ่านได้"""


def _เขียนเส้นยาว(dumper, data):
    return dumper.represent_scalar("tag:yaml.org,2002:str", data, style="|")


yaml.add_representer(เส้นยาว, _เขียนเส้นยาว, Dumper=yaml.SafeDumper)


def แบน(รายการ):
    """anchor อย่าง `*pull_audio` ซ้อนเป็นรายการในรายการ ⇒ กิตแล็บแบนให้เอง ⇒ ที่นี่ต้องแบนเอง"""
    for x in รายการ or []:
        if isinstance(x, list):
            yield from แบน(x)
        else:
            yield str(x)


def วิ่งในคำขอรวมไหม(rules):
    """จำลองกฎของกิตแล็บตอน `CI_PIPELINE_SOURCE=merge_request_event` ⇒ ตอบ True/False

    ⇒ ⛔ ไม่ดู `changes:` ⇒ ถือว่าเปลี่ยนเสมอ ⇒ วิ่งมากกว่าเดิม ⛔ ไม่น้อยกว่า
    ⇒ ในคำขอรวม กิตแล็บ ⛔ ไม่ตั้ง `CI_COMMIT_BRANCH` ⇒ เงื่อนไขที่ต้องมีมัน = ไม่จริง
    """
    if rules is None:
        return True
    for r in rules:
        เงื่อนไข = r.get("if")
        if เงื่อนไข is None:
            จริง = True
        elif 'merge_request_event"' in เงื่อนไข and "==" in เงื่อนไข:
            จริง = "!=" not in เงื่อนไข
        elif "$CI_COMMIT_BRANCH" in เงื่อนไข or "parent_pipeline" in เงื่อนไข:
            จริง = False
        else:
            raise SystemExit(f"⛔ อ่านกฎนี้ไม่ออก ⇒ เติมการแปลให้ตรงความหมายก่อน ⇒ {เงื่อนไข}")
        if จริง:
            return r.get("when", "on_success") not in ("never", "manual")
    return False


def อ่านงาน():
    d = yaml.safe_load(ไฟล์ท่อเดิม.read_text(encoding="utf-8"))
    ตัวแปรกลาง = d.get("variables", {}) or {}
    ลำดับขั้น = d["stages"]
    งาน = {}
    for ชื่อ, v in d.items():
        if not isinstance(v, dict) or ชื่อ.startswith(".") or ชื่อ in ("variables",):
            continue
        if "trigger" in v or "script" not in v:
            continue
        if not วิ่งในคำขอรวมไหม(v.get("rules")):
            continue
        งาน[ชื่อ] = v
    return งาน, ตัวแปรกลาง, ลำดับขั้น


def รหัสงาน(ชื่อ):
    """ชื่องานของ GitHub ต้องเป็น a-z 0-9 _ - ⇒ ชื่อไทยใช้ไม่ได้ ⇒ ใช้ลายของชื่อแทน (คงที่ทุกรอบ)"""
    return "j" + hashlib.sha1(ชื่อ.encode("utf-8")).hexdigest()[:10]


def นาที(ข้อความ):
    if not ข้อความ:
        return 60
    m = re.fullmatch(r"\s*(\d+)\s*(minutes?|m|hours?|h)\s*", str(ข้อความ))
    if not m:
        raise SystemExit(f"⛔ อ่าน timeout ไม่ออก ⇒ {ข้อความ}")
    n = int(m.group(1))
    return n * 60 if m.group(2).startswith("h") else n


def สคริปต์ของงาน(v):
    บรรทัด = list(แบน(v.get("before_script"))) + list(แบน(v.get("script")))
    # ⭐ เหมือนตัวรันของกิตแล็บ ⇒ คำสั่งไหนล้ม งานจบทันที
    หัว = ["set -e", "(set -o pipefail) 2>/dev/null && set -o pipefail"]
    return "\n".join(หัว + บรรทัด) + "\n"


def ตัวแปรของงาน(v, ตัวแปรกลาง):
    ตัวแปร = dict(ตัวแปรกลาง)
    ตัวแปร.update(v.get("variables") or {})
    return ตัวแปร


def ต้องการของ(v):
    return [n if isinstance(n, str) else n["job"] for n in (v.get("needs") or [])]


def ขั้นวิ่งด่าน(ชื่อ, v, ตัวแปรกลาง):
    """ขั้นที่วิ่งสคริปต์ของด่านในภาพเดิม ⇒ ใช้ทั้งงานเดี่ยวและงานชุด"""
    ตัวแปร = ตัวแปรของงาน(v, ตัวแปรกลาง)
    ตัวแปร.pop("GIT_DEPTH", None)
    env_ส่ง = {k: str(x) for k, x in ตัวแปร.items() if not (k.startswith("FF_") or k.endswith("_COMPRESSION_LEVEL"))}
    return {
        "name": ชื่อ,
        "env": {"JOB_SCRIPT": เส้นยาว(สคริปต์ของงาน(v)), "JOB_VARS": " ".join(env_ส่ง), **env_ส่ง},
        "run": f"bash .github/run-job.sh {v.get('image')}",
    }


def ขั้นของงาน(ชื่อ, v, ตัวแปรกลาง, งานทั้งหมด):
    ตัวแปร = dict(ตัวแปรกลาง)
    ตัวแปร.update(v.get("variables") or {})
    ลึก = int(ตัวแปร.pop("GIT_DEPTH", 1) or 1)
    ข้ามsmudge = str(ตัวแปร.get("GIT_LFS_SKIP_SMUDGE", "1")) != "0"
    ภาพ = v.get("image")
    if ภาพ not in ภาพที่รู้จัก:
        raise SystemExit(f"⛔ งาน {ชื่อ} ใช้ภาพ {ภาพ} ที่ตัวแปลงยังไม่รู้จัก ⇒ เติมใน ภาพที่รู้จัก ก่อน")

    ต้องการ = v.get("needs")
    if ต้องการ is None:
        raise SystemExit(f"⛔ งาน {ชื่อ} ไม่มี needs ⇒ ตัวแปลงยังไม่รองรับการหยิบชิ้นงานทั้ง stage")
    ต้องการ = [n if isinstance(n, str) else n["job"] for n in ต้องการ]
    for n in ต้องการ:
        if n not in งานทั้งหมด:
            raise SystemExit(f"⛔ งาน {ชื่อ} รอ {n} ซึ่ง ⛔ ไม่ได้ย้ายมา ⇒ ด่านนี้จะวิ่งไม่ได้")

    ขั้น = [
        {
            "uses": "actions/checkout@v4",
            "with": {"lfs": False, "fetch-depth": ลึก},
            "env": {"GIT_LFS_SKIP_SMUDGE": "1"},
        },
        {
            "name": "เตรียมงาน",
            "uses": "./.github/actions/prep",
            "with": {"lfs-key": "${{ needs.lfs.outputs.key }}", "data": "0" if ข้ามsmudge else "1"},
        },
    ]
    if v.get("cache"):
        ขั้น.append(
            {
                "name": "แคช npm",
                "uses": "actions/cache@v4",
                "with": {"path": ".npm", "key": "npm-${{ hashFiles('package-lock.json') }}"},
            }
        )
    มีชิ้นงาน = [n for n in ต้องการ if งานทั้งหมด[n].get("artifacts")]
    for n in มีชิ้นงาน:
        ขั้น.append(
            {
                "name": f"หยิบชิ้นงานของ {n}",
                "uses": "actions/download-artifact@v4",
                "with": {"name": f"a-{รหัสงาน(n)}", "path": f"/tmp/ชิ้นงาน/{รหัสงาน(n)}"},
            }
        )
        ขั้น.append({"name": f"แกะชิ้นงานของ {n} ลงที่เดิม", "run": f'tar -xf "/tmp/ชิ้นงาน/{รหัสงาน(n)}/ชิ้นงาน.tar"'})

    ขั้น.append(ขั้นวิ่งด่าน(ชื่อ, v, ตัวแปรกลาง))
    if v.get("artifacts"):
        a = v["artifacts"]
        เส้นทาง = " ".join(f"'{p}'" for p in a["paths"])
        ขั้น.append(
            {
                "name": "อัดชิ้นงาน",
                "if": "always()" if a.get("when") == "always" else "success()",
                "run": เส้นยาว(
                    'mkdir -p "$RUNNER_TEMP/ชิ้นงาน"\n'
                    f'sudo tar -cf "$RUNNER_TEMP/ชิ้นงาน/ชิ้นงาน.tar" --ignore-failed-read {เส้นทาง} 2>/dev/null || '
                    f'sudo tar -cf "$RUNNER_TEMP/ชิ้นงาน/ชิ้นงาน.tar" -T /dev/null\n'
                ),
            }
        )
        ขั้น.append(
            {
                "name": "ส่งชิ้นงาน",
                "if": "always()" if a.get("when") == "always" else "success()",
                "uses": "actions/upload-artifact@v4",
                "with": {
                    "name": f"a-{รหัสงาน(ชื่อ)}",
                    "path": "${{ runner.temp }}/ชิ้นงาน/ชิ้นงาน.tar",
                    "retention-days": 7 if "week" in str(a.get("expire_in", "")) else 1,
                },
            }
        )
    return {
        "name": ชื่อ,
        "needs": ["lfs"] + [รหัสงาน(n) for n in ต้องการ],
        "runs-on": "ubuntu-latest",
        "timeout-minutes": นาที(v.get("timeout")),
        "steps": ขั้น,
    }


เป้าเวลาชุด = 11 * 60  # วินาที ⇒ ด่านที่นานที่สุดเหลือ ~5 นาทีแล้ว (ด่านออฟไลน์ยังจับได้ ⇒ 7 ธ.ค. 2569) ⇒ ชุดละราว 11 นาที ⇒ ชุดด่านเบราว์เซอร์ ~20 ชุด ⇒ พอดีคิว 20 งาน
เวลาที่ไม่รู้ = 90  # วินาที ⇒ ด่านใหม่ที่ยังไม่มีในตารางเวลา


def แบ่งชุด(งาน, ตัวแปรกลาง):
    """คืน (งานเดี่ยว, [(รหัสชุด, [ชื่อด่าน...]), ...]) ⇒ เหตุผลอยู่หัวไฟล์ ข้อ 1"""
    ไฟล์เวลา = ราก / ".github" / "เวลาด่าน.json"
    เวลา = json.loads(ไฟล์เวลา.read_text(encoding="utf-8"))["เวลา"] if ไฟล์เวลา.exists() else {}
    ถูกรอ = {n for v in งาน.values() for n in ต้องการของ(v)}
    เดี่ยว, กลุ่ม = [], {}
    for ชื่อ, v in งาน.items():
        if ชื่อ in ถูกรอ or v.get("artifacts"):
            เดี่ยว.append(ชื่อ)
            continue
        ต = ตัวแปรของงาน(v, ตัวแปรกลาง)
        กุญแจ = (
            v.get("image"),
            tuple(sorted(ต้องการของ(v))),
            str(ต.get("GIT_LFS_SKIP_SMUDGE", "1")) != "0",
            bool(v.get("cache")),
            int(ต.get("GIT_DEPTH", 1) or 1),
        )
        กลุ่ม.setdefault(กุญแจ, []).append(ชื่อ)
    ชุด = []
    for กุญแจ, ชื่อทั้งหมด in กลุ่ม.items():
        รวม = sum(เวลา.get(n, เวลาที่ไม่รู้) for n in ชื่อทั้งหมด)
        จำนวน = max(1, -(-รวม // เป้าเวลาชุด))
        # ⭐ ใส่ด่านที่นานที่สุดก่อน ลงชุดที่เบาที่สุดตอนนั้น (LPT) ⇒ ชุดยาวพอ ๆ กัน ⇒ ลำดับคงที่ทุกรอบที่สร้าง
        ถัง = [[0, i, []] for i in range(จำนวน)]
        for n in sorted(ชื่อทั้งหมด, key=lambda n: (-เวลา.get(n, เวลาที่ไม่รู้), n)):
            ถ = min(ถัง, key=lambda b: (b[0], b[1]))
            ถ[0] += เวลา.get(n, เวลาที่ไม่รู้)
            ถ[2].append(n)
        ลาย = hashlib.sha1(repr(กุญแจ).encode("utf-8")).hexdigest()[:6]
        for _, i, สมาชิก in ถัง:
            if สมาชิก:
                ชุด.append((f"s{ลาย}{i:02d}", sorted(สมาชิก, key=list(งาน).index)))
    return เดี่ยว, ชุด


def งานชุด(รหัส, สมาชิก, ตัวแปรกลาง, งานทั้งหมด):
    """ด่านหลายตัวในงานเดียว ⇒ เตรียมครั้งเดียว ⇒ ด่านละขั้น ⇒ คืนพื้นที่ก่อนทุกด่าน"""
    แรก = งานทั้งหมด[สมาชิก[0]]
    งานนี้ = ขั้นของงาน(สมาชิก[0], แรก, ตัวแปรกลาง, งานทั้งหมด)
    ขั้นเตรียม = งานนี้["steps"][:-1]  # ⭐ ขั้นสุดท้ายของงานเดี่ยว = ขั้นวิ่งด่าน ⇒ ที่เหลือคือเตรียมงาน
    ต = ตัวแปรของงาน(แรก, ตัวแปรกลาง)
    ข้อมูล = "1" if str(ต.get("GIT_LFS_SKIP_SMUDGE", "1")) == "0" else "0"
    tar = " ".join(f'"/tmp/ชิ้นงาน/{รหัสงาน(n)}/ชิ้นงาน.tar"' for n in ต้องการของ(แรก) if งานทั้งหมด[n].get("artifacts"))
    ขั้น = list(ขั้นเตรียม)
    for n in สมาชิก:
        วิ่ง = ขั้นวิ่งด่าน(n, งานทั้งหมด[n], ตัวแปรกลาง)
        วิ่ง["if"] = "${{ !cancelled() }}"
        วิ่ง["timeout-minutes"] = นาที(งานทั้งหมด[n].get("timeout"))
        วิ่ง["run"] = f"bash .github/คืนพื้นที่.sh {ข้อมูล} {tar}".rstrip() + " && " + วิ่ง["run"]
        ขั้น.append(วิ่ง)
    งานนี้["name"] = f"ชุด {สมาชิก[0]}" + (f" +{len(สมาชิก) - 1}" if len(สมาชิก) > 1 else "")
    งานนี้["timeout-minutes"] = min(360, sum(นาที(งานทั้งหมด[n].get("timeout")) for n in สมาชิก))
    งานนี้["steps"] = ขั้น
    return งานนี้


def งานเตรียมLFS():
    return {
        "name": "เตรียมไฟล์ LFS (ดึงครั้งเดียว แล้วเก็บแคช)",
        "runs-on": "ubuntu-latest",
        "outputs": {"key": "${{ steps.key.outputs.key }}"},
        "steps": [
            {"uses": "actions/checkout@v4", "with": {"lfs": False}, "env": {"GIT_LFS_SKIP_SMUDGE": "1"}},
            {
                "id": "key",
                "name": "ชื่อแคช = ลายของรายการไฟล์ LFS ทั้งหมด",
                "run": 'echo "key=lfs-$(git lfs ls-files -l | sha256sum | cut -c1-32)" >> "$GITHUB_OUTPUT"',
            },
            # ⭐ หยิบแคชเก่าที่ใกล้ที่สุดมาก่อน ⇒ แล้วดึงเฉพาะไฟล์ที่ยังไม่มี
            #   ⇒ เสียงรายคืนเพิ่มไฟล์ทุกคืน ⇒ ⛔ ไม่ทำแบบนี้ = ดึงใหม่ 700 MB ทุกคืน ⇒ โควตา 10 GiB/เดือนหมดในสองสัปดาห์
            {
                "id": "cache",
                "uses": "actions/cache/restore@v4",
                "with": {
                    "path": ".git/lfs/objects",
                    "key": "${{ steps.key.outputs.key }}",
                    "restore-keys": "lfs-",
                },
            },
            {
                "if": "steps.cache.outputs.cache-hit != 'true'",
                "name": "ดึงเฉพาะไฟล์ LFS ที่แคชยังไม่มี",
                "run": "git -c lfs.fetchexclude= lfs fetch origin HEAD",
            },
            {
                "if": "steps.cache.outputs.cache-hit != 'true'",
                "uses": "actions/cache/save@v4",
                "with": {"path": ".git/lfs/objects", "key": "${{ steps.key.outputs.key }}"},
            },
        ],
    }


def งานปล่อยเว็บ(ตัวแปรกลาง, งาน, รหัสด่านทั้งหมด):
    """วางเว็บที่ phrakham.life/v3/ เอง ⇒ เมื่อดันขึ้นสาขา v3 และด่าน**ทุกตัว**ผ่าน

    ⭐ พี่เอมเคาะ 19 พ.ย. 2569 (ทาง 1) ⇒ บนอัมกิตงานนี้เป็นปุ่มที่คนต้องกด ⇒ บน GitHub วิ่งเอง
      ⇒ ด่านของกฎ "ห้ามเผยแพร่เว็บเอง" ย้ายจากคนกด ⇒ มาเป็น `needs` ที่รอด่านครบทุกตัว
    ⇒ ใช้สคริปต์ของงาน `ปล่อยเว็บ` ใน .gitlab-ci.yml ตรง ๆ ⇒ สร้างเว็บใหม่ ตรวจ แล้วส่งขึ้น `v3-dist`
      ⇒ แล้วปลุก deploy.yml บน main ด้วย `repository_dispatch` ⇒ ⛔ ไม่แตะสาขา main
    ⇒ ชิ้นงานที่ต้องใช้ = ของงาน `ซ้อมปล่อยเว็บ` ⇒ สองงานสร้างเว็บด้วยสคริปต์เดียวกัน
    ⇒ กุญแจ = GITHUB_TOKEN ของรอบนั้นเอง ⇒ ⛔ ไม่ต้องตั้งความลับเพิ่ม
      ⇒ `repository_dispatch` จาก GITHUB_TOKEN ยังปลุกท่ออื่นได้ (ข้อยกเว้นที่ GitHub เขียนไว้)
    """
    d = yaml.safe_load(ไฟล์ท่อเดิม.read_text(encoding="utf-8"))
    v = dict(d["ปล่อยเว็บ"])
    v["needs"] = d["ซ้อมปล่อยเว็บ"]["needs"]
    v["variables"] = {
        **(v.get("variables") or {}),
        "PUBLISH_REPO": "${{ github.repository }}",
        "PUBLISH_BRANCH": "v3-dist",
        "PUBLISH_DISPATCH_EVENT": "v3-delivered",
        "GITHUB_TOKEN_PHRAKHAM": "${{ secrets.GITHUB_TOKEN }}",
    }
    งานนี้ = ขั้นของงาน("ปล่อยเว็บ", v, ตัวแปรกลาง, งาน)
    งานนี้["needs"] = ["lfs"] + รหัสด่านทั้งหมด
    งานนี้["if"] = "github.event_name == 'push' && github.ref == 'refs/heads/v3'"
    งานนี้["permissions"] = {"contents": "write"}
    งานนี้["concurrency"] = {"group": "ปล่อยเว็บ-v3", "cancel-in-progress": False}
    return งานนี้


def สร้าง():
    งาน, ตัวแปรกลาง, _ = อ่านงาน()
    jobs = {"lfs": งานเตรียมLFS()}
    เดี่ยว, ชุด = แบ่งชุด(งาน, ตัวแปรกลาง)
    for ชื่อ in เดี่ยว:
        jobs[รหัสงาน(ชื่อ)] = ขั้นของงาน(ชื่อ, งาน[ชื่อ], ตัวแปรกลาง, งาน)
    for รหัส, สมาชิก in ชุด:
        jobs[รหัส] = งานชุด(รหัส, สมาชิก, ตัวแปรกลาง, งาน)
    jobs["publish"] = งานปล่อยเว็บ(ตัวแปรกลาง, งาน, [รหัสงาน(n) for n in เดี่ยว] + [r for r, _ in ชุด])
    ท่อ = {
        "name": "ตรวจ",
        "on": {"pull_request": None, "push": {"branches": ["main", "v3"]}, "workflow_dispatch": None},
        "concurrency": {"group": "ตรวจ-${{ github.ref }}", "cancel-in-progress": True},
        "permissions": {"contents": "read"},
        "defaults": {"run": {"shell": "bash"}},
        "jobs": jobs,
    }
    หัว = (
        "# ⛔⛔ ไฟล์นี้สร้างด้วยเครื่อง ⇒ ห้ามแก้ด้วยมือ\n"
        "#   ⇒ แก้ที่ .gitlab-ci.yml แล้วรัน `python tools/สร้างท่อGitHub.py` ⇒ เหตุผลอยู่หัวไฟล์นั้น\n"
        f"#   ⇒ ด่าน {len(งาน)} งาน จาก .gitlab-ci.yml ⇒ งานเดี่ยว {len(เดี่ยว)} · งานชุด {len(ชุด)}\n"
    )
    เนื้อ = yaml.dump(ท่อ, Dumper=yaml.SafeDumper, allow_unicode=True, sort_keys=False, width=1000)
    # PyYAML เขียน `on:` เป็น `'on':` ⇒ GitHub อ่านได้ทั้งคู่ ⇒ แต่ `null` ของ pull_request ต้องว่าง
    เนื้อ = เนื้อ.replace(": null\n", ":\n")
    return หัว + เนื้อ, len(งาน)


def main():
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument("--ตรวจ", action="store_true", help="⛔ ไม่เขียน ⇒ ไฟล์ค้างรุ่น = ออกด้วยรหัส 1")
    a = p.parse_args()
    เนื้อ, จำนวน = สร้าง()
    if getattr(a, "ตรวจ"):
        เดิม = ไฟล์ท่อใหม่.read_text(encoding="utf-8") if ไฟล์ท่อใหม่.exists() else ""
        if เดิม != เนื้อ:
            print(f"⛔ {ไฟล์ท่อใหม่.relative_to(ราก)} ไม่ตรงกับ .gitlab-ci.yml ⇒ รัน python tools/สร้างท่อGitHub.py แล้วคอมมิต")
            return 1
        print(f"✅ ท่อของ GitHub ตรงกับ .gitlab-ci.yml ({จำนวน} งาน)")
        return 0
    ไฟล์ท่อใหม่.parent.mkdir(parents=True, exist_ok=True)
    ไฟล์ท่อใหม่.write_text(เนื้อ, encoding="utf-8", newline="\n")
    print(f"✅ เขียน {ไฟล์ท่อใหม่.relative_to(ราก)} ⇒ {จำนวน} งาน")
    return 0


if __name__ == "__main__":
    sys.exit(main())
