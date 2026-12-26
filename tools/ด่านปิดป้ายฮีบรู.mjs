// ด่านตรวจ — **ผู้อ่านปิดป้ายบนคำฮีบรูได้เองในกล่องเฟือง** และระบบจำค่าไว้
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์
//
// พี่เอมสั่ง 27 ธ.ค. 2569 ⇒ *"ทำปุ่มปิดป้ายฮีบรูต่อเลย"* ⇒ บันทึก `docs/ผลปรึกษา/24-ปิดป้ายฮีบรู.md`
//
// ## ทำไมต้องมี
//
// ป้ายฮีบรู 3 ชนิดขึ้นบนคำ 1,564 จุด ⇒ คนที่ไม่อยากเห็นต้องปิดได้ (หลัก *แสดงน้อยที่สุด*)
//   ⇒ ปิดแล้วต้องหายจริง · ปิดชนิดหนึ่งต้องไม่ลากอีกชนิดไปด้วย · เปิดหน้าใหม่ต้องยังปิดอยู่
//
// ## ตรวจ 5 ข้อ ⇒ วัดของจริงบนหน้าเว็บ
//   ① 🔴 **กล่องเฟืองของคอลัมน์ฮีบรูมีกลุ่มช่องติ๊ก** ⇒ หัวกลุ่มตามถ้อยคำที่อนุมัติ · 3 ช่องตามชื่อป้ายที่อนุมัติ ตามลำดับ · ตั้งต้นติ๊กครบ
//   ② 🔴 **ปิด *ซ้ำคำย้ำความ* ⇒ เส้นใต้ที่ ปฐก. 2:16 · 2:17 หายจริง** ⇒ ช่องอื่นยังติ๊กอยู่
//      ⇒ ปฐก. 22 ⇒ ปิด *ซ้ำคำย้ำความ* แล้ว *ชวนให้สังเกต* 3 คำยังอยู่ ⇒ ⛔ ปิดทีเดียวหายหมด
//   ③ 🔴 **จำค่า** ⇒ เปิดหน้าใหม่แล้วยังปิดอยู่ ⇒ ติ๊กคืนแล้วเส้นกลับมา
//   ④ 🔴 **คอลัมน์กรีกไม่มีกลุ่มนี้** ⇒ มาระโก 1 ⇒ กล่องเฟืองมีเครื่องหมายช่วยอ่านของกรีก ⛔ ไม่มีป้ายฮีบรู
//   ⑤ 🔴 **เป้านิ้วพอ** ⇒ แถวช่องติ๊กสูงอย่างน้อย 44 จุด
//   ⇒ จอ 375 ⇒ ⭐ **ด่านจดคำไทยไว้เองโดยเจตนา** ⛔ import ⇒ ใครแก้คำโดยไม่ผ่านพี่เอม ด่านแดง
//
// ## วิธีพิสูจน์ว่าด่านนี้แดงได้จริง
//
//   node tools/ด่านปิดป้ายฮีบรู.mjs <ที่อยู่เว็บ> --ทดสอบตัวเอง
//
//   ⇒ ตรวจของจริงก่อน ⇒ แล้วยัดของพังทีละชิ้น ⇒ แต่ละชิ้นต้องแดงที่ข้อที่ควรแดง

import { chromium } from 'playwright'

const ฐาน = (process.argv[2] ?? '').replace(/\/$/, '')
if (!ฐาน) {
  console.error('⛔ ต้องบอกที่อยู่เว็บ ⇒ node tools/ด่านปิดป้ายฮีบรู.mjs http://127.0.0.1:5396/phrakham [--ทดสอบตัวเอง]')
  process.exit(2)
}
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')

const คำ = {
  หัว: 'ป้ายบนคำ',
  ช่อง: ['ชวนให้สังเกต', 'ซ้ำคำย้ำความ', 'บอกเวลาก่อน'],
  เฟือง: 'เครื่องมือภาษาเดิม',
}
const หน้า = (เล่ม, c, v, t) => `${ฐาน}/read/${เล่ม}?c=${c}&v=${v}&t=${t}`
const เส้น = '.pk-คำ[data-ลค~="hb"]'

/** ของพังที่ยัดในโหมดพิสูจน์ ⇒ ⛔ ไม่ใช่ของในเว็บจริง */
const ของพัง = {
  หัวเพี้ยน: {
    สคริปต์: `new MutationObserver(() => document.querySelectorAll('[data-แผงป้ายฮีบรู] legend').forEach((e) => { if (e.textContent !== 'ป้ายพิเศษ') e.textContent = 'ป้ายพิเศษ' })).observe(document, { subtree: true, childList: true })`,
  },
  กลุ่มหาย: { css: `[data-แผงป้ายฮีบรู] { display: none !important }` },
  ตั้งต้นไม่ครบ: { สคริปต์: `if (!sessionStorage.getItem('ยัดแล้ว')) { sessionStorage.setItem('ยัดแล้ว', '1'); localStorage.setItem('phrakham.view', JSON.stringify({ ป้ายฮีบรู: ['ส'] })) }` },
  ติ๊กไม่มีผล: { สคริปต์: `document.addEventListener('change', (e) => { if (e.target.closest && e.target.closest('[data-แผงป้ายฮีบรู]')) e.stopImmediatePropagation() }, true)` },
  ปิดทีเดียวหายหมด: {
    สคริปต์: `document.addEventListener('change', (e) => { const l = e.target.closest && e.target.closest('[data-แผงป้ายฮีบรู]'); if (l && !e.target.checked) l.querySelectorAll('input:checked').forEach((i) => { if (i !== e.target) i.click() }) }, false)`,
  },
  ไม่จำค่า: {
    สคริปต์: `try { const k = 'phrakham.view'; const v = JSON.parse(localStorage.getItem(k) || 'null'); if (v && v.ป้ายฮีบรู) { delete v.ป้ายฮีบรู; localStorage.setItem(k, JSON.stringify(v)) } } catch {}`,
  },
  เป้าเล็ก: { css: `[data-แผงป้ายฮีบรู] .pk-สวิตช์เครื่องหมาย { min-height: 0 !important; height: 20px !important; overflow: hidden }` },
}

async function เปิดเฟือง(p) {
  await p.getByRole('button', { name: คำ.เฟือง }).first().click({ timeout: 10000 })
  await p.waitForTimeout(600)
}
async function นับเส้น(p, ข้อ) {
  return p.locator(ข้อ.map((x) => `[data-ข้อเดิม="${x}"] ${เส้น}`).join(', ')).count()
}

async function ตรวจ(พัง = {}) {
  const ตก = []
  const b = await chromium.launch()
  try {
    const ctx = await b.newContext({ viewport: { width: 375, height: 800 } })
    if (พัง.สคริปต์) await ctx.addInitScript(พัง.สคริปต์)
    if (พัง.css) await ctx.addInitScript(`addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = ${JSON.stringify(พัง.css)}; document.head.append(s) })`)
    const p = await ctx.newPage()
    await p.goto(หน้า('GEN', 2, 17, 'TCV,WLC'))
    await p.locator(`[data-ข้อเดิม="2:17"] ${เส้น}`).first().waitFor({ timeout: 45000 }).catch(() => {})
    const ก่อน = await นับเส้น(p, ['2:16', '2:17'])
    if (ก่อน !== 2) ตก.push(`① ปฐก. 2:16–17 ⇒ ตอนเปิดหน้ามีเส้นใต้ ${ก่อน} คำ ⛔ ต้อง 2 (ตั้งต้นต้องติ๊กครบ)`)

    await เปิดเฟือง(p)
    const กลุ่ม = p.locator('[data-แผงป้ายฮีบรู]')
    if (!(await กลุ่ม.count()) || !(await กลุ่ม.isVisible())) {
      ตก.push('① กล่องเฟืองของคอลัมน์ฮีบรู ⇒ ไม่เห็นกลุ่มช่องติ๊กป้าย')
    } else {
      const หัว = (await กลุ่ม.locator('legend').textContent())?.trim()
      if (หัว !== คำ.หัว) ตก.push(`① หัวกลุ่ม "${หัว}" ⛔ ต้องเป็น "${คำ.หัว}"`)
      const ชื่อ = (await กลุ่ม.locator('label').allInnerTexts()).map((s) => s.trim())
      if (ชื่อ.join('|') !== คำ.ช่อง.join('|')) ตก.push(`① ช่องติ๊ก [${ชื่อ.join(' · ')}] ⛔ ต้องเป็น [${คำ.ช่อง.join(' · ')}]`)
      const ติ๊ก = await กลุ่ม.locator('input').evaluateAll((xs) => xs.map((x) => x.checked))
      if (ติ๊ก.some((x) => !x)) ตก.push(`① ตั้งต้น ⇒ ช่องติ๊ก [${ติ๊ก}] ⛔ ต้องติ๊กครบ`)
      for (const l of await กลุ่ม.locator('label').all()) {
        const h = (await l.boundingBox())?.height ?? 0
        if (h < 44) ตก.push(`⑤ แถวช่องติ๊ก "${(await l.innerText()).trim()}" สูง ${Math.round(h)} จุด ⛔ ต้องอย่างน้อย 44`)
      }

      await กลุ่ม.locator('[data-ป้ายฮีบรู="ซ"]').click({ timeout: 5000 }).catch(() => ตก.push('② กดช่องซ้ำคำย้ำความไม่ได้'))
      await p.waitForTimeout(600)
      const หลังปิด = await นับเส้น(p, ['2:16', '2:17'])
      if (หลังปิด !== 0) ตก.push(`② ปิดซ้ำคำย้ำความ ⇒ ปฐก. 2:16–17 ยังมีเส้นใต้ ${หลังปิด} คำ ⛔ ต้อง 0`)
      const ติ๊กหลัง = await กลุ่ม.locator('input').evaluateAll((xs) => xs.map((x) => x.checked))
      if (ติ๊กหลัง.join() !== 'true,false,true') ตก.push(`② ปิดซ้ำคำย้ำความ ⇒ ช่องติ๊กกลายเป็น [${ติ๊กหลัง}] ⛔ ต้องปิดแค่ช่องนี้`)
    }

    // ② ปิดชนิดหนึ่ง ⛔ ลากชนิดอื่นไปด้วย ⇒ ปฐก. 22 มีชวนให้สังเกต 3 คำ (22:7 · 22:13 · 22:20)
    await p.goto(หน้า('GEN', 22, 7, 'TCV,WLC'))
    await p.locator(`[data-ข้อเดิม="22:7"] .pk-คำ`).first().waitFor({ timeout: 45000 }).catch(() => {})
    await p.waitForTimeout(800)
    const สังเกต = await นับเส้น(p, ['22:7', '22:13', '22:20'])
    if (สังเกต < 3) ตก.push(`② ปิดซ้ำคำย้ำความแล้ว ⇒ ปฐก. 22 ชวนให้สังเกตเหลือ ${สังเกต} คำ ⛔ ต้องยังมี 3`)

    // ③ จำค่า ⇒ เปิดหน้าใหม่ ⇒ ยังปิด ⇒ ติ๊กคืน ⇒ กลับมา
    await p.goto(หน้า('GEN', 2, 17, 'TCV,WLC'))
    await p.locator(`[data-ข้อเดิม="2:17"] .pk-คำ`).first().waitFor({ timeout: 45000 }).catch(() => {})
    await p.waitForTimeout(800)
    const หลังโหลด = await นับเส้น(p, ['2:16', '2:17'])
    if (หลังโหลด !== 0) ตก.push(`③ เปิดหน้าใหม่ ⇒ ซ้ำคำย้ำความกลับมา ${หลังโหลด} คำ ⛔ ต้องยังปิดอยู่`)
    await เปิดเฟือง(p)
    const ช่องซ = p.locator('[data-แผงป้ายฮีบรู] [data-ป้ายฮีบรู="ซ"]')
    if ((await ช่องซ.count()) && (await ช่องซ.isVisible())) {
      if (await ช่องซ.locator('input').isChecked()) await ช่องซ.click({ timeout: 5000 })
      await ช่องซ.click({ timeout: 5000 })
      await p.waitForTimeout(600)
      const คืน = await นับเส้น(p, ['2:16', '2:17'])
      if (คืน !== 2) ตก.push(`③ ติ๊กซ้ำคำย้ำความคืน ⇒ เส้นใต้ ${คืน} คำ ⛔ ต้องกลับมา 2`)
    }

    // ④ คอลัมน์กรีก ⇒ ⛔ มีกลุ่มป้ายฮีบรู
    await p.goto(หน้า('MRK', 1, 1, 'TCV,SBLGNT'))
    await p.locator('.pk-คำ').first().waitFor({ timeout: 45000 }).catch(() => {})
    await เปิดเฟือง(p)
    if (await p.locator('[data-แผงป้ายฮีบรู]').count()) ตก.push('④ คอลัมน์กรีก ⇒ กล่องเฟืองมีกลุ่มป้ายฮีบรู ⛔ ต้องมีเฉพาะคอลัมน์ฮีบรู')
    if (!(await p.locator('[data-แผงเครื่องหมาย]').count())) ตก.push('④ คอลัมน์กรีก ⇒ เครื่องหมายช่วยอ่านหาย')
    await ctx.close()
  } finally {
    await b.close()
  }
  return ตก
}

const ผลจริง = await ตรวจ()
if (ผลจริง.length) {
  console.error('⛔ ด่านปิดป้ายฮีบรูแดง\n' + ผลจริง.map((x) => '  ' + x).join('\n'))
  process.exit(1)
}
console.log('✅ ด่านปิดป้ายฮีบรูเขียว ⇒ มีกลุ่มช่องติ๊ก · ปิดแล้วหายจริงทีละชนิด · จำค่า · ไม่โผล่ในกรีก · เป้านิ้วพอ')

if (ทดสอบตัวเอง) {
  const กรณี = [
    ['หัวกลุ่มเพี้ยน', ของพัง.หัวเพี้ยน, '①'],
    ['กลุ่มช่องติ๊กหาย', ของพัง.กลุ่มหาย, '①'],
    ['ตั้งต้นติ๊กไม่ครบ', ของพัง.ตั้งต้นไม่ครบ, '①'],
    ['ติ๊กออกแล้วไม่มีผล', ของพัง.ติ๊กไม่มีผล, '②'],
    ['ปิดชนิดเดียวแล้วหายหมด', ของพัง.ปิดทีเดียวหายหมด, '②'],
    ['ไม่จำค่า', ของพัง.ไม่จำค่า, '③'],
    ['แถวช่องติ๊กเตี้ยจนกดพลาด', ของพัง.เป้าเล็ก, '⑤'],
  ]
  const ไม่แดง = []
  for (const [ชื่อ, พัง, ข้อ] of กรณี) {
    const ตก = await ตรวจ(พัง)
    const จับได้ = ตก.some((x) => x.startsWith(ข้อ))
    console.log(`${จับได้ ? '✅' : '⛔'} โหมดพิสูจน์ ${ชื่อ} ⇒ ${จับได้ ? `แดงที่ข้อ ${ข้อ}` : 'ไม่แดง'}`)
    if (!จับได้) ไม่แดง.push(ชื่อ)
  }
  if (ไม่แดง.length) {
    console.error(`⛔ โหมดพิสูจน์ ⇒ ยัดของพังแล้วไม่แดง ${ไม่แดง.length} ชิ้น ⇒ ${ไม่แดง.join(' · ')}`)
    process.exit(1)
  }
  console.log(`✅ ด่านปิดป้ายฮีบรูจับของพังได้ครบ ${กรณี.length} แบบ`)
}
