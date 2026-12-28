// ด่านตรวจ — **บรรทัด *ในประโยค* บนการ์ดคำ** กับกรอบกลุ่มในคอลัมน์ ขึ้นถูกคำ ถูกถ้อยคำ และถูกหน้าตา
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์
//
// @krisada เคาะแบบและอนุมัติถ้อยคำ 28 ธ.ค. 2569 ⇒ บันทึก `docs/ผลปรึกษา/27-หน้าที่ในประโยค.md`
//   ⇒ ข้อมูลตรวจที่ `tools/ด่านหน้าที่ในประโยค.mjs` แล้ว ⇒ ด่านนี้ตรวจ **ของที่วาดออกมาบนหน้าจริง**
//
// ## ตรวจ 6 ข้อ ⇒ จอ 375 กับ 1280
//   ① 🔴 **คำที่ไม่ใช่คำหลัก** ⇒ มก. 14:47 แตะ ἀρχιερέως ⇒ *อยู่ในกลุ่มที่เป็น สิ่งที่ถูกทำ ของ ἔπαισεν (struck)*
//      ⇒ กรอบกลุ่มในคอลัมน์ 4 คำ τὸν δοῦλον τοῦ ἀρχιερέως ⇒ กับดักใหญ่ที่สุด (O ทัก) ⇒ คนที่ถูกตีคือทาส
//   ② 🔴 **ปุ่มดูหน้าที่ของทั้งกลุ่ม** ⇒ แตะ μάχαιραν ⇒ *สิ่งที่ถูกทำ ของ σπασάμενος (having drawn)* + ปุ่ม สูง ≥ 44 จุด
//      ⇒ กดแล้ว ⇒ บรรทัด *ทั้งกลุ่มเป็น ส่วนขยาย ของ ἔπαισεν (struck)* · กรอบขยายเป็น 3 คำ · ชั้นนอกสุดแล้ว ⇒ ปุ่มหาย
//   ③ 🔴 **ไม่ขึ้นเมื่อไม่ควรขึ้น** ⇒ δέ (คำเชื่อม) · ἔπαισεν (คำกริยาที่มีแถว *คนทำ* อยู่แล้ว) ⇒ ⛔ มีบรรทัด
//   ④ 🔴 **หน้าตากรอบ** ⇒ มีเส้นประ (ลายพื้นหลัง) ⛔ สีอย่างเดียว ⇒ แตะคำแล้วกล่องคำ ⛔ สูงขึ้น (บรรทัดในคอลัมน์ ⛔ ขยับ)
//   ⑤ 🔴 **ฮีบรูด้วย** ⇒ ปฐก. 1:1 แตะ אָרֶץ ⇒ *สิ่งที่ถูกทำ ของ בָּרָ֣א (he.created)* · กรอบ 7 คำ
//   ⑥ 🔴 **ปิดการ์ดแล้วกรอบหาย**
//   ⇒ ⭐ **ด่านจดคำไทยไว้เองโดยเจตนา** ⛔ import จากไฟล์ถ้อยคำ ⇒ ใครแก้คำโดยไม่ผ่านพี่เอม ด่านแดง
//
// ## วิธีพิสูจน์ว่าด่านนี้แดงได้จริง
//
//   node tools/ด่านหน้าที่ในประโยคบนหน้า.mjs <ที่อยู่เว็บ> --ทดสอบตัวเอง
//
//   ⇒ ตรวจของจริงก่อน ⇒ แล้วยัดของพังทีละชิ้น ⇒ แต่ละชิ้นต้องแดงที่ข้อที่คู่กัน
//     ① ตัดคำว่า *อยู่ในกลุ่มที่* · กรอบหดเหลือคำเดียว ② ปุ่มหาย ③ คำเชื่อมได้หน้าที่
//     ④ กรอบเหลือสีพื้นอย่างเดียว · กรอบเป็นเส้นใต้หนา (บรรทัดขยับ) ⑤ ฮีบรูหาย ⑥ กรอบค้างหลังปิดการ์ด

import { chromium } from 'playwright'

const ฐาน = (process.argv[2] ?? '').replace(/\/$/, '')
if (!ฐาน) {
  console.error('⛔ ต้องบอกที่อยู่เว็บ ⇒ node tools/ด่านหน้าที่ในประโยคบนหน้า.mjs http://127.0.0.1:5396/phrakham [--ทดสอบตัวเอง]')
  process.exit(2)
}
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')

const หัว = 'ในประโยค'
const ปุ่ม = 'ดูหน้าที่ของทั้งกลุ่ม'
const คาด = {
  ทาส: 'อยู่ในกลุ่มที่เป็น สิ่งที่ถูกทำ ของ ἔπαισεν (struck)',
  ดาบ: 'สิ่งที่ถูกทำ ของ σπασάμενος (having drawn)',
  ดาบนอก: 'ทั้งกลุ่มเป็น ส่วนขยาย ของ ἔπαισεν (struck)',
  แผ่นดิน: 'สิ่งที่ถูกทำ ของ בָּרָ֣א (he.created)',
}
const หน้า = (เล่ม, c, v, t) => `${ฐาน}/read/${เล่ม}?c=${c}&v=${v}&t=${t}`
const เปล่า = (s) => (s ?? '').normalize('NFC').replace(/\s+/g, ' ').trim()

/** ของพังที่ยัดในโหมดพิสูจน์ ⇒ ⛔ ไม่ใช่ของในเว็บจริง */
function แก้คำ(d, ข้อ, ลำดับ, แปลง) {
  const ชั้น = Object.values(d.ชั้น)[0]
  const ช่อง = ชั้น[ข้อ][ลำดับ].split('~')
  while (ช่อง.length < 7) ช่อง.push('')
  ช่อง[6] = แปลง(ช่อง[6])
  ชั้น[ข้อ][ลำดับ] = ช่อง.join('~')
  return d
}
const ของพัง = {
  '① ตัดคำว่าอยู่ในกลุ่มที่': {
    ข้อ: '①',
    สคริปต์: `new MutationObserver(() => document.querySelectorAll('[data-ชั้นในประโยค]').forEach((e) => { if (e.textContent.includes('อยู่ในกลุ่มที่เป็น ')) e.firstChild.textContent = e.firstChild.textContent.replace('อยู่ในกลุ่มที่เป็น ', '') })).observe(document, { subtree: true, childList: true, characterData: true })`,
  },
  '① กรอบหดเหลือคำเดียว': {
    ข้อ: '①',
    ดัก: { ไฟล์: 'MRK/14', แก้: (d) => { const g = Object.values(d.ชั้น)[0]['47'][12].split('~')[6].replace('*', ''); const x = d.กลุ่ม[g].split('|'); x[2] = '47.12'; d.กลุ่ม[g] = x.join('|'); return d } },
  },
  '② ปุ่มหาย': { ข้อ: '②', css: `[data-ปุ่มทั้งกลุ่ม] { display: none !important }` },
  '③ คำเชื่อมได้หน้าที่': { ข้อ: '③', ดัก: { ไฟล์: 'MRK/14', แก้: (d) => แก้คำ(d, '47', 1, () => '0*') } },
  '④ กรอบเหลือสีพื้นอย่างเดียว': { ข้อ: '④', css: `.pk-คำ.pk-คำในกลุ่ม { background: #ddd !important }` },
  '④ กรอบเป็นเส้นใต้หนา': { ข้อ: '④', css: `.pk-คำ.pk-คำในกลุ่ม { border-bottom: 5px dashed #000 !important }` },
  '⑤ ฮีบรูหาย': {
    ข้อ: '⑤',
    ดัก: { ไฟล์: 'GEN/1', แก้: (d) => { for (const แถว of Object.values(Object.values(d.ชั้น)[0])) for (let i = 0; i < แถว.length; i++) แถว[i] = แถว[i].split('~').slice(0, 6).join('~'); return d } },
  },
  '⑥ กรอบค้างหลังปิดการ์ด': {
    ข้อ: '⑥',
    สคริปต์: `let เคย = []; new MutationObserver(() => { const x = [...document.querySelectorAll('.pk-คำในกลุ่ม')]; if (x.length) เคย = x; else if (เคย.length && !document.querySelector('.pk-การ์ดคำ')) เคย.forEach((e) => e.classList.add('pk-คำในกลุ่ม')) }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] })`,
  },
}

async function เปิด(b, กว้าง, พัง) {
  const ctx = await b.newContext({ viewport: { width: กว้าง, height: 844 }, serviceWorkers: 'block' })
  if (พัง?.สคริปต์) await ctx.addInitScript({ content: พัง.สคริปต์ })
  if (พัง?.css)
    await ctx.addInitScript({
      content: `addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = ${JSON.stringify(พัง.css)}; document.head.append(s) })`,
    })
  if (พัง?.ดัก) {
    await ctx.route(`**/api/card/${พัง.ดัก.ไฟล์}.json`, async (r) => {
      const res = await r.fetch()
      r.fulfill({ response: res, json: พัง.ดัก.แก้(await res.json()) })
    })
  }
  return ctx
}

async function แตะ(p, ข้อ, หา) {
  const w = p.locator(`[data-ข้อเดิม="${ข้อ}"] button.pk-คำ`).nth(หา)
  await w.scrollIntoViewIfNeeded()
  await w.click()
  await p.locator('.pk-การ์ดคำ').waitFor({ timeout: 20000 })
  await p.waitForTimeout(1500)
}
/** บรรทัดในการ์ด ⇒ { หัว, ชั้น[], ปุ่ม: ความสูง | null } ⇒ ⛔ มีแถว ⇒ null */
async function อ่านแถว(p) {
  return p.evaluate(() => {
    const r = document.querySelector('[data-ในประโยค]')
    if (!r) return null
    const ป = r.querySelector('[data-ปุ่มทั้งกลุ่ม]')
    return {
      หัว: r.querySelector('dt')?.textContent ?? '',
      ชั้น: [...r.querySelectorAll('[data-ชั้นในประโยค]')].map((e) => e.textContent ?? ''),
      ปุ่ม: ป ? { สูง: ป.getBoundingClientRect().height, คำ: ป.textContent ?? '' } : null,
    }
  })
}
async function กรอบ(p) {
  return p.$$eval('.pk-คำ.pk-คำในกลุ่ม', (xs) =>
    xs.map((x) => ({ ตัว: x.querySelector('.pk-ตัวเดิม')?.textContent?.trim() ?? '', ลาย: getComputedStyle(x).backgroundImage, สูง: x.getBoundingClientRect().height })),
  )
}
const ลำดับคำ = { δέ: 1, τὸν: 9, ἀρχιερέως: 12, μάχαιραν: 7, ἔπαισεν: 8 }

async function ตรวจ(พัง = null) {
  const ตก = []
  const b = await chromium.launch()
  try {
    for (const กว้าง of [375, 1280]) {
      const ctx = await เปิด(b, กว้าง, พัง)
      const p = await ctx.newPage()
      const จอ = `จอ ${กว้าง}`
      await p.goto(หน้า('MRK', 14, 47, 'TCV,SBLGNT'))
      await p.waitForSelector('[data-ข้อเดิม="14:47"] button.pk-คำ', { timeout: 45000 })
      await p.waitForTimeout(400)
      const สูงก่อน = await p.locator('[data-ข้อเดิม="14:47"] button.pk-คำ').nth(ลำดับคำ.τὸν).evaluate((e) => e.getBoundingClientRect().height)

      // ① ทาสของมหาปุโรหิต
      await แตะ(p, '14:47', ลำดับคำ.ἀρχιερέως)
      let แ = await อ่านแถว(p)
      if (!แ) ตก.push(`① มก. 14:47 ἀρχιερέως ${จอ} ⇒ ⛔ มีบรรทัด ${หัว}`)
      else {
        if (เปล่า(แ.หัว) !== หัว) ตก.push(`① ${จอ} ⇒ หัวแถว "${เปล่า(แ.หัว)}" ควรเป็น "${หัว}"`)
        if (เปล่า(แ.ชั้น[0]) !== คาด.ทาส) ตก.push(`① มก. 14:47 ἀρχιερέως ${จอ} ⇒ "${เปล่า(แ.ชั้น[0])}" ควรเป็น "${คาด.ทาส}"`)
        if (แ.ปุ่ม) ตก.push(`① ${จอ} ⇒ ἀρχιερέως ⛔ มีชั้นนอก แต่มีปุ่ม ${ปุ่ม}`)
      }
      let ก = await กรอบ(p)
      if (ก.map((x) => x.ตัว).join(' ') !== 'τὸν δοῦλον τοῦ ἀρχιερέως') ตก.push(`① ${จอ} ⇒ กรอบกลุ่ม "${ก.map((x) => x.ตัว).join(' ')}" ควรเป็น "τὸν δοῦλον τοῦ ἀρχιερέως"`)
      // ④ หน้าตากรอบ
      for (const x of ก) {
        if (!/repeating-linear-gradient/.test(x.ลาย)) ตก.push(`④ ${จอ} ⇒ กรอบที่ ${x.ตัว} ⛔ มีเส้นประ (ได้ ${x.ลาย.slice(0, 60)}) ⇒ ⛔ ใช้สีอย่างเดียว`)
      }
      const สูงหลัง = ก.find((x) => x.ตัว === 'τὸν')?.สูง
      if (สูงหลัง !== undefined && Math.abs(สูงหลัง - สูงก่อน) > 0.5) ตก.push(`④ ${จอ} ⇒ กล่องคำ τὸν สูง ${สูงก่อน} ⇒ ${สูงหลัง} ⇒ บรรทัดในคอลัมน์ขยับ`)

      // ② ปุ่มดูหน้าที่ของทั้งกลุ่ม
      await แตะ(p, '14:47', ลำดับคำ.μάχαιραν)
      แ = await อ่านแถว(p)
      if (!แ || เปล่า(แ.ชั้น[0]) !== คาด.ดาบ) ตก.push(`② มก. 14:47 μάχαιραν ${จอ} ⇒ "${เปล่า(แ?.ชั้น[0])}" ควรเป็น "${คาด.ดาบ}"`)
      if (!แ?.ปุ่ม) ตก.push(`② μάχαιραν ${จอ} ⇒ ⛔ มีปุ่ม ${ปุ่ม}`)
      else {
        if (เปล่า(แ.ปุ่ม.คำ) !== ปุ่ม) ตก.push(`② ${จอ} ⇒ ปุ่ม "${เปล่า(แ.ปุ่ม.คำ)}" ควรเป็น "${ปุ่ม}"`)
        if (แ.ปุ่ม.สูง < 44) ตก.push(`② ${จอ} ⇒ ปุ่ม ${ปุ่ม} สูง ${แ.ปุ่ม.สูง} ⛔ ถึง 44 จุด`)
      }
      // ⭐ ปุ่มซ่อนอยู่ (สูง 0) ⇒ ⛔ กดต่อ ⇒ playwright รอจนหมดเวลา ⇒ จดว่าตกที่ ② แล้วไปข้อถัดไป
      if (แ?.ปุ่ม && แ.ปุ่ม.สูง >= 44) {
        if (เปล่า((await กรอบ(p)).map((x) => x.ตัว).join(' ')) !== 'τὴν μάχαιραν') ตก.push(`② ${จอ} ⇒ กรอบก่อนกดปุ่ม ⛔ ใช่ τὴν μάχαιραν`)
        await p.locator('[data-ปุ่มทั้งกลุ่ม]').click()
        await p.waitForTimeout(400)
        แ = await อ่านแถว(p)
        if (เปล่า(แ?.ชั้น[1]) !== คาด.ดาบนอก) ตก.push(`② ${จอ} ⇒ หลังกดปุ่ม "${เปล่า(แ?.ชั้น[1])}" ควรเป็น "${คาด.ดาบนอก}"`)
        if (แ?.ปุ่ม) ตก.push(`② ${จอ} ⇒ ชั้นนอกสุดแล้ว ปุ่ม ${ปุ่ม} ต้องหาย`)
        ก = await กรอบ(p)
        if (ก.map((x) => x.ตัว).join(' ') !== 'σπασάμενος τὴν μάχαιραν') ตก.push(`② ${จอ} ⇒ กรอบหลังกด "${ก.map((x) => x.ตัว).join(' ')}" ควรเป็น "σπασάμενος τὴν μάχαιραν"`)
      }

      // ③ ไม่ขึ้นเมื่อไม่ควรขึ้น
      for (const คำ of ['δέ', 'ἔπαισεν']) {
        await แตะ(p, '14:47', ลำดับคำ[คำ])
        แ = await อ่านแถว(p)
        if (แ) ตก.push(`③ มก. 14:47 ${คำ} ${จอ} ⇒ ต้อง ⛔ มีบรรทัด ${หัว} แต่ได้ "${เปล่า(แ.ชั้น.join(' / '))}"`)
      }

      // ⑥ ปิดการ์ดแล้วกรอบหาย
      await แตะ(p, '14:47', ลำดับคำ.ἀρχιερέως)
      await p.keyboard.press('Escape')
      await p.waitForTimeout(600)
      if (await p.locator('.pk-การ์ดคำ').count()) ตก.push(`⑥ ${จอ} ⇒ กด Esc แล้วการ์ด ⛔ ปิด`)
      const ค้าง = (await กรอบ(p)).length
      if (ค้าง) ตก.push(`⑥ ${จอ} ⇒ ปิดการ์ดแล้วกรอบกลุ่มค้าง ${ค้าง} คำ`)

      // ⑤ ฮีบรู
      await p.goto(หน้า('GEN', 1, 1, 'TCV,WLC'))
      await p.waitForSelector('[data-ข้อเดิม="1:1"] button.pk-คำ', { timeout: 45000 })
      await p.waitForTimeout(400)
      await แตะ(p, '1:1', 10)
      แ = await อ่านแถว(p)
      if (!แ || เปล่า(แ.ชั้น[0]) !== เปล่า(คาด.แผ่นดิน)) ตก.push(`⑤ ปฐก. 1:1 אָרֶץ ${จอ} ⇒ "${เปล่า(แ?.ชั้น[0])}" ควรเป็น "${คาด.แผ่นดิน}"`)
      const กฮ = await กรอบ(p)
      if (กฮ.length !== 7) ตก.push(`⑤ ปฐก. 1:1 ${จอ} ⇒ กรอบกลุ่ม ${กฮ.length} คำ ควรเป็น 7`)
      await ctx.close()
    }
  } finally {
    await b.close()
  }
  return ตก
}

const ตกจริง = await ตรวจ()
if (ตกจริง.length) {
  console.error(`⛔ ด่านหน้าที่ในประโยคบนหน้า ⇒ ตก ${ตกจริง.length} ข้อ\n  ${ตกจริง.join('\n  ')}`)
  process.exit(1)
}
console.log('✅ ด่านหน้าที่ในประโยคบนหน้าเขียว ⇒ บรรทัดในประโยค · ปุ่มทั้งกลุ่ม · กรอบกลุ่ม · ฮีบรู · ปิดแล้วหาย ⇒ จอ 375 · 1280')

if (ทดสอบตัวเอง) {
  let พลาด = 0
  for (const [ชื่อ, พัง] of Object.entries(ของพัง)) {
    const ตก = await ตรวจ(พัง)
    const จับ = ตก.some((x) => x.startsWith(พัง.ข้อ))
    console.log(`${จับ ? '✅' : '⛔'} ${ชื่อ} ⇒ ${จับ ? `แดงที่ข้อ ${พัง.ข้อ}` : `⛔ ไม่แดงที่ข้อ ${พัง.ข้อ} (${ตก[0] ?? 'ไม่แดงเลย'})`}`)
    if (!จับ) พลาด++
  }
  if (พลาด) {
    console.error(`⛔ ด่านจับของพังไม่ได้ ${พลาด} แบบ`)
    process.exit(1)
  }
  console.log(`✅ จับของพังได้ครบ ${Object.keys(ของพัง).length} แบบ`)
}
