#!/bin/bash
# คืนพื้นที่ทำงานให้เหมือนเพิ่งเตรียมเสร็จ ⇒ เรียกก่อนด่านทุกตัวในชุดเดียวกัน (tools/สร้างท่อGitHub.py)
#   ⇒ ด่านตัวก่อนแก้ไฟล์ · ติดตั้งของ · ทิ้งไฟล์ไว้ ⇒ ⛔ ไปถึงด่านตัวถัดไป ⇒ ทุกด่านยังเห็นสภาพเหมือนวิ่งงานเดี่ยว
#   $1 = '1' ⇒ ไบต์จริงของ _data (เหมือน GIT_LFS_SKIP_SMUDGE=0) · ที่เหลือ = ไฟล์ชิ้นงาน tar ที่ต้องแกะลงที่เดิม
set -euo pipefail
DATA="$1"; shift
# ⭐ ด่านวิ่งในภาพด้วยผู้ใช้ root ⇒ ไฟล์ที่มันเขียนเป็นของ root ⇒ ต้องคืนเจ้าของก่อนล้าง
sudo chown -R "$(id -u):$(id -g)" "$GITHUB_WORKSPACE"
GIT_LFS_SKIP_SMUDGE=1 git reset -q --hard
# ⭐ เก็บแคช npm (.npm) ไว้ ⇒ เป็นแค่ที่พักของดาวน์โหลด ⛔ ไม่ใช่สภาพที่ด่านเห็น
git clean -qfdx -e .npm
for t in "$@"; do tar -xf "$t"; done
if [ "$DATA" = 1 ]; then git lfs checkout _data; fi
