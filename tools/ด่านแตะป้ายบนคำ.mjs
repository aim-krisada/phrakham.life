// ด่านตรวจ — **แตะป้ายบนคำ ⇒ การ์ดกางคำอธิบายของป้ายนั้นให้เลย · แตะส่วนอื่นของคำ ⇒ การ์ดเหมือนเดิม**
//   พี่เอมสั่งทำรอบแรกของการ์ดคำใหม่ 18 ธ.ค. 2569 ข้อ 5 ⇒ โค้ดอยู่ที่ `ส่วนที่แตะ` ใน `หน้าอ่าน.vue` · `กางตามป้าย` ใน `การ์ดคำ.vue`
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์ ⇒ ท่อ CI แดง
//
// **ด่านนี้ตรวจ 5 ข้อ ⇒ มาระโก 14 (คำกรีก) ⇒ จอ 375 · 1280**
//   ① **แตะป้าย Levinsohn** (ช่องหน้าตัวเดิมที่ `::before` วาดป้าย) ⇒ ทุก *อ่านต่อ* ในการ์ดกางและตาเห็น ⇒ แถวกาล ⛔ กาง
//   ② **แตะตัวเดิมของคำเดียวกัน** ⇒ ⛔ กางอะไรเลย ⇒ การ์ดสั้นเท่าเดิม (*แสดงน้อยที่สุด*)
//   ③ **แตะภาพกาล** ⇒ แถว *ความหมายของกาล* ตาเห็น ⇒ ปุ่มกาลในแถวรูปผันบอก `aria-expanded="true"` ⇒ Levinsohn ⛔ กาง
//   ④ **คำที่เปิดอยู่แล้ว แตะป้ายของมันซ้ำ** ⇒ ยังกาง ⇒ ⛔ ต้องปิดการ์ดก่อน
//   ⑤ **กดด้วยแป้น Enter** ⇒ ⛔ กางอะไร ⇒ ไม่มีจุดแตะ ⇒ คนใช้แป้นกางเองด้วยปุ่มในการ์ด
//
// ⚠️ **ด่านนี้ ⛔ ได้ตรวจ** ⇒ คำฮีบรู (ยังไม่มีป้าย Levinsohn และภาพกาล) · คอลัมน์เทียบคนละที่ · ตอนปิดภาพกาลที่หัวคอลัมน์
//
// **วิธีพิสูจน์ว่าด่านนี้แดงได้จริง**
//   node tools/ด่านแตะป้ายบนคำ.mjs <ที่อยู่เว็บ> --ทดสอบตัวเอง
//   ⇒ ยัดของพังทีละแบบ (รายชื่ออยู่ที่ `ของพัง`) ⇒ ข้อที่คู่กันต้องแดงทุกแบบ
//
//   node tools/ด่านแตะป้ายบนคำ.mjs <ที่อยู่เว็บ>

import { chromium } from 'playwright'
import { เส้นทางเว็บ } from './หน้าที่ตรวจ.mjs'

const ฐาน = (process.argv[2] || `http://127.0.0.1:5396${เส้นทางเว็บ}`).replace(/\/+$/, '')
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')
const จอ = [375, 1280]
const หน้าตรวจ = `${ฐาน}/read/MRK?c=14&v=1&t=TCV,SBLGNT`
const ปุ่มป้าย = '.pk-ข้อคำ > .pk-คำ[data-ป้าย]'
const ปุ่มกาล = '.pk-ข้อคำ > .pk-คำ:has(> .pk-กาล:not([data-ซ่อน]))'

async function เปิด(กว้าง, ยัด) {
  const ctx = await เบราว์เซอร์.newContext({ viewport: { width: กว้าง, height: 900 }, serviceWorkers: 'block' })
  if (ยัด?.สคริปต์) await ctx.addInitScript(ยัด.สคริปต์)
  const แท็บ = await ctx.newPage()
  await แท็บ.goto(หน้าตรวจ)
  await แท็บ.waitForSelector('.pk-ข้อคำ .pk-คำ', { timeout: 30000 })
  if (ยัด?.ซีเอสเอส) await แท็บ.addStyleTag({ content: ยัด.ซีเอสเอส })
  return แท็บ
}

/** ⭐ สภาพการ์ดตอนนี้ ⇒ แถวกาลตาเห็นไหม · ปุ่มกาลบอกอะไร · อ่านต่อแต่ละตัวตาเห็นไหม */
async function สภาพ(แท็บ) {
  await แท็บ.waitForSelector('[data-การ์ดคำ] h2', { timeout: 15000 })
  await แท็บ.waitForTimeout(700)
  return แท็บ.evaluate(() => {
    const การ์ด = document.querySelector('[data-การ์ดคำ]')
    const เห็น = (e) => !!e && e.checkVisibility() && e.getBoundingClientRect().height > 0
    return {
      กาล: เห็น(การ์ด.querySelector('[data-กาลในการ์ด]')),
      ปุ่มกาล: การ์ด.querySelector('[data-ปุ่มศัพท์รูปผัน="กาล"]')?.getAttribute('aria-expanded') ?? null,
      เน้น: [...การ์ด.querySelectorAll('[data-เน้นเต็ม]')].map(เห็น),
    }
  })
}

async function ปิดการ์ด(แท็บ) {
  await แท็บ.keyboard.press('Escape')
  await แท็บ.waitForSelector('[data-การ์ดคำ]', { state: 'detached', timeout: 10000 }).catch(() => {})
}

/** ⭐ แตะช่องป้าย ⇒ ข้างหน้าตัวเดิม 3 จุดจากขอบปุ่ม ⇒ แถวบน ⇒ ⛔ ใช้ `click()` ของปุ่ม เพราะมันกดกลางปุ่ม */
async function แตะป้าย(แท็บ, ปุ่ม) {
  await ปุ่ม.scrollIntoViewIfNeeded()
  const ก = await ปุ่ม.boundingBox()
  const ตัว = await ปุ่ม.locator(':scope > .pk-ตัวเดิม').boundingBox()
  await แท็บ.mouse.click(ก.x + 3, ตัว.y + ตัว.height / 2)
}

async function ตรวจจอ(กว้าง, ยัด) {
  const ตก = []
  const ป้าย = `จอ ${กว้าง}`
  const แท็บ = await เปิด(กว้าง, ยัด)
  let ขั้น = 'เปิดหน้า'
  try {
    const คำป้าย = แท็บ.locator(ปุ่มป้าย).first()
    const ชื่อป้าย = await คำป้าย.getAttribute('data-ป้าย')
    // ①
    ขั้น = `แตะป้าย ${ชื่อป้าย}`
    await แตะป้าย(แท็บ, คำป้าย)
    let ส = await สภาพ(แท็บ)
    if (!ส.เน้น.length) ตก.push(`① ${ป้าย} ⇒ คำที่มีป้าย ${ชื่อป้าย} แต่การ์ด ⛔ มี *อ่านต่อ* ⇒ ตัวอย่างของด่านใช้ไม่ได้แล้ว`)
    else if (!ส.เน้น.every(Boolean)) ตก.push(`① ${ป้าย} ⇒ แตะป้าย ${ชื่อป้าย} แล้วคำอธิบายของ Levinsohn ⛔ กาง (${JSON.stringify(ส.เน้น)})`)
    if (ส.กาล) ตก.push(`① ${ป้าย} ⇒ แตะป้าย ${ชื่อป้าย} แล้วแถวกาลกางไปด้วย`)
    // ④ คำนี้เปิดอยู่แล้ว ⇒ ปิดคำอธิบายเอง ⇒ แตะป้ายซ้ำ ⇒ ต้องกางอีก
    ขั้น = 'แตะป้ายซ้ำ'
    for (const ป of await แท็บ.locator('[data-การ์ดคำ] [data-ปุ่มอ่านต่อเน้น][aria-expanded="true"]').all()) await ป.click()
    await แตะป้าย(แท็บ, คำป้าย)
    ส = await สภาพ(แท็บ)
    if (!ส.เน้น.length || !ส.เน้น.every(Boolean)) ตก.push(`④ ${ป้าย} ⇒ การ์ดของคำนี้เปิดอยู่แล้ว แตะป้าย ${ชื่อป้าย} ซ้ำ ⇒ ⛔ กาง`)
    await ปิดการ์ด(แท็บ)
    // ②
    ขั้น = 'แตะตัวเดิม'
    await คำป้าย.locator(':scope > .pk-ตัวเดิม').click()
    ส = await สภาพ(แท็บ)
    if (ส.กาล || ส.เน้น.some(Boolean)) ตก.push(`② ${ป้าย} ⇒ แตะตัวเดิม (ไม่ใช่ป้าย) แล้วการ์ดกางเอง ${JSON.stringify(ส)}`)
    await ปิดการ์ด(แท็บ)
    // ③
    ขั้น = 'แตะภาพกาล'
    const คำกาล = แท็บ.locator(ปุ่มกาล).first()
    await คำกาล.scrollIntoViewIfNeeded()
    await คำกาล.locator(':scope > .pk-กาล').click({ force: true })
    ส = await สภาพ(แท็บ)
    if (!ส.กาล) ตก.push(`③ ${ป้าย} ⇒ แตะภาพกาลแล้วแถว *ความหมายของกาล* ⛔ กาง`)
    if (ส.ปุ่มกาล !== 'true') ตก.push(`③ ${ป้าย} ⇒ แตะภาพกาลแล้วปุ่มกาลในแถวรูปผันบอก aria-expanded="${ส.ปุ่มกาล}" ⇒ ควรเป็น "true"`)
    if (ส.เน้น.some(Boolean)) ตก.push(`③ ${ป้าย} ⇒ แตะภาพกาลแล้ว Levinsohn กางไปด้วย`)
    await ปิดการ์ด(แท็บ)
    // ⑤
    ขั้น = 'กด Enter'
    await คำป้าย.focus()
    await แท็บ.keyboard.press('Enter')
    ส = await สภาพ(แท็บ)
    if (ส.กาล || ส.เน้น.some(Boolean)) ตก.push(`⑤ ${ป้าย} ⇒ กด Enter ที่คำแล้วการ์ดกางเอง ${JSON.stringify(ส)}`)
  } catch (e) {
    ตก.push(`${ป้าย} ⇒ ตรวจไม่จบตอน${ขั้น} ⇒ ${String(e.message).split('\n')[0]}`)
  } finally {
    await แท็บ.context().close()
  }
  return ตก
}

async function ตรวจทั้งหมด(ยัด) {
  const ตก = []
  for (const ก of จอ) ตก.push(...(await ตรวจจอ(ก, ยัด)))
  return ตก
}

// ---------------------------------------------------------------- ของพัง ⇒ แต่ละแบบต้องทำให้ข้อของมันแดง
/** ⭐ จำลองการ์ดที่กางทุกอย่างเองเมื่อเปิด ⇒ `เฉพาะแป้น` ⇒ ทำเฉพาะตอนกดด้วยแป้น (`detail` 0)
 *   ⇒ ส่งเป็นข้อความ ⇒ สคริปต์ที่ยัดใส่หน้าเว็บ ⛔ เห็นตัวแปรของด่าน */
const กางเองทุกครั้ง = (เฉพาะแป้น) => ({
  content: `document.addEventListener('click', (e) => {
    if (!e.target.closest?.('.pk-ข้อคำ > .pk-คำ') || (${เฉพาะแป้น} && e.detail)) return
    setTimeout(() => document.querySelectorAll('[data-การ์ดคำ] [data-ปุ่มอ่านต่อเน้น][aria-expanded="false"], [data-การ์ดคำ] [data-ปุ่มศัพท์รูปผัน="กาล"][aria-expanded="false"]').forEach((b) => b.click()), 400)
  }, true)`,
})
const ของพัง = [
  { ชื่อ: 'คำอธิบาย Levinsohn ไม่ขึ้น', ข้อ: '①', ยัด: { ซีเอสเอส: '.pk-เน้นเต็ม{display:none!important}' } },
  { ชื่อ: 'การ์ดกางเองทุกครั้งที่แตะคำ', ข้อ: '②', ยัด: { สคริปต์: กางเองทุกครั้ง(false) } },
  { ชื่อ: 'แถวกาลไม่ขึ้น', ข้อ: '③', ยัด: { ซีเอสเอส: '[data-กาลในการ์ด]{display:none!important}' } },
  { ชื่อ: 'กดแป้นแล้วการ์ดกางเอง', ข้อ: '⑤', ยัด: { สคริปต์: กางเองทุกครั้ง(true) } },
]

const เบราว์เซอร์ = await chromium.launch()
let รหัสออก = 0
if (ทดสอบตัวเอง) {
  for (const พ of ของพัง) {
    const ตก = await ตรวจทั้งหมด(พ.ยัด)
    if (ตก.some((x) => x.includes(พ.ข้อ))) console.log(`  ✅ ${พ.ชื่อ} ⇒ ข้อ ${พ.ข้อ} แดง`)
    else {
      console.log(`⛔ ${พ.ชื่อ} ⇒ ข้อ ${พ.ข้อ} ⛔ ไม่แดง ⇒ ด่านจับของพังแบบนี้ไม่ได้แล้ว`)
      for (const x of ตก) console.log(`     ${x}`)
      รหัสออก = 1
    }
  }
  console.log(รหัสออก ? '\n⛔ ด่านแตะป้ายบนคำจับของพังไม่ครบ' : `\n✅ ด่านแตะป้ายบนคำจับของพังได้ครบ ${ของพัง.length} แบบ`)
} else {
  const ตก = await ตรวจทั้งหมด()
  if (ตก.length) {
    console.log(`⛔ ด่านแตะป้ายบนคำแดง — ${ตก.length} เรื่อง`)
    for (const x of ตก) console.log(`  · ${x}`)
    รหัสออก = 1
  } else console.log('✅ ด่านแตะป้ายบนคำเขียว ⇒ แตะป้ายกาง Levinsohn · แตะภาพกาลกางกาล · แตะตัวคำหรือกดแป้นไม่กาง · แตะซ้ำยังกาง ⇒ มาระโก 14 · จอ 375 · 1280')
}
await เบราว์เซอร์.close()
process.exit(รหัสออก)
