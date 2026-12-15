// ด่านตรวจ — **ตัวเลือก *เลื่อนจอตามเสียง* ในแผง Aa ต้องทำงานจริง และจำค่าไว้**
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์ ⇒ ท่อ CI แดง
//
// **ทำไมต้องมี** — 15 ธ.ค. 2569 พี่เอมขอให้เลือกได้ว่าระหว่างฟัง จะให้จอเลื่อนตามข้อที่อ่านอยู่หรือไม่
//   ⇒ เลือก *ข้อที่อ่านอยู่บนสุด* ⇒ กติกาอยู่ที่ `app/composables/เลื่อนจอตามเสียง.ts` ⛔ ไม่จดซ้ำที่นี่
//   ⇒ ตัวเลือกที่กดแล้วจอไม่เปลี่ยน = ⛔ ปุ่มหลอก (ใบ #76)
//
// **ด่านนี้ตรวจอะไร** — เปิดหน้าจริงด้วยเบราว์เซอร์ แล้วถามของจริง 4 ข้อ
//   ① **กลุ่มอยู่ถูกหน้า** ⇒ หน้าอ่านมีหัว *เลื่อนจอตามเสียง* กับปุ่ม *เลื่อนตาม* · *ไม่เลื่อน* ⇒ เปิดครั้งแรกเลือก *เลื่อนตาม* อยู่
//      ⇒ หน้าแรก ⛔ ไม่มีกลุ่มนี้ เพราะไม่มีเสียงพระคำ
//   ② **เลื่อนตาม ⇒ ข้อที่อ่านอยู่คือข้อบนสุดของช่องอ่าน** ⇒ ฟังจากต้นบท 4 ⇒ เดินไปหลายข้อ ⇒ ข้อแรกที่ตาเห็นต้องเป็นข้อที่อ่านอยู่
//   ③ **ไม่เลื่อน ⇒ จอนิ่ง** ⇒ เลือกแล้วเปิดหน้าใหม่ ⇒ ปุ่ม *ไม่เลื่อน* ยังถูกเลือก ⇒ ฟังไปหลายข้อ ⇒ จอต้อง ⛔ ขยับ ⇒ ไฮไลต์ยังเดิน
//   ④ **จำค่าในเครื่อง** ⇒ *ไม่เลื่อน* = กุญแจ `pk-follow` เป็น `0` ⇒ กลับมา *เลื่อนตาม* = กุญแจหาย
//
// **วิธีพิสูจน์ว่าด่านนี้แดงได้จริง** ⛔ อย่าเชื่อว่ามันเฝ้าอยู่
//
//   node tools/ด่านเลื่อนจอตามเสียง.mjs <ที่อยู่เว็บ> --ทดสอบตัวเอง
//
//   ⇒ ทำของพังจริง 2 ท่า ⇒ ทุกท่าต้องมีข้อของมันแดง ⇒ ท่าไหนจับไม่ได้ = ด่านตายแล้ว ⇒ คืนรหัสไม่เป็นศูนย์
//
//   node tools/ด่านเลื่อนจอตามเสียง.mjs <ที่อยู่เว็บ>

import { chromium } from 'playwright'
import { เส้นทางเว็บ, กางแผงAa, พับแผงAa } from './หน้าที่ตรวจ.mjs'

const ฐาน = (process.argv.slice(2).find((x) => !x.startsWith('--')) || `http://127.0.0.1:5396${เส้นทางเว็บ}`).replace(/\/+$/, '')
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')
const หัวกลุ่ม = 'เลื่อนจอตามเสียง'

// ⭐ ของพังที่ยัดเข้าไปตอนทดสอบตัวเอง ⇒ แต่ละท่ามีข้อที่ต้องแดง
const ของพัง = [
  {
    ชื่อ: 'เลือกเลื่อนตามแต่จอไม่เลื่อน',
    ข้อ: '②',
    // ⇒ หน้าสั่งเลื่อนเมื่อไร ⇒ ทิ้งคำสั่ง ⇒ ตัวเลือกยังอยู่ แต่จอนิ่ง
    สคริปต์: `window.scrollTo = () => {}`,
  },
  {
    ชื่อ: 'ไม่จำค่าไว้ในเครื่อง',
    ข้อ: '③',
    // ⇒ ที่เก็บรับค่าแต่ทิ้งทุกครั้ง ⇒ เปิดหน้าใหม่แล้วกลับเป็นเลื่อนตาม
    สคริปต์: `(() => { const s = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k === 'pk-follow') return; return s.call(this, k, v) } })()`,
  },
]

const รอจน = async (เงื่อนไข, นาน = 15000) => {
  const ถึง = Date.now() + นาน
  for (;;) {
    if (await เงื่อนไข()) return true
    if (Date.now() > ถึง) return false
    await new Promise((r) => setTimeout(r, 120))
  }
}

async function เปิด(แท็บ, ทาง) {
  await แท็บ.goto(`${ฐาน}${ทาง}`, { waitUntil: 'domcontentloaded' })
  await แท็บ.waitForFunction(() => document.getElementById('__nuxt')?.__vue_app__, null, { timeout: 30000 })
  await แท็บ.waitForTimeout(800)
}

/** ปุ่มในกลุ่ม ⇒ ค่าที่ถูกเลือก (`aria-checked`) */
async function สถานะกลุ่ม(แท็บ) {
  await กางแผงAa(แท็บ)
  const ได้ = await แท็บ.evaluate((หัวกลุ่ม) => {
    const หัว = [...document.querySelectorAll('#pk-แผงAa .pk-หัวเมนู')].find((e) => e.textContent.trim() === หัวกลุ่ม)
    if (!หัว) return null
    const กลุ่ม = document.querySelector(`[role="radiogroup"][aria-labelledby="${หัว.id}"]`)
    return [...(กลุ่ม?.querySelectorAll('[role="radio"]') || [])].map((b) => ({
      คำ: b.textContent.trim(),
      เลือก: b.getAttribute('aria-checked') === 'true',
    }))
  }, หัวกลุ่ม)
  return ได้
}

async function เลือก(แท็บ, คำ) {
  await กางแผงAa(แท็บ)
  await แท็บ.locator(`#pk-แผงAa [data-เลื่อน="${คำ}"]`).click()
  await พับแผงAa(แท็บ)
}

/** เร่งเสียง 16 เท่าและปิดเสียง ⇒ ท่าเดียวกับ `ด่านฟังพระคำบนหน้า.mjs` */
const เร่ง = (แท็บ) =>
  แท็บ.evaluate(() => {
    const a = document.querySelector('audio')
    if (a) {
      a.defaultPlaybackRate = 16
      a.playbackRate = 16
      a.muted = true
    }
  })

const ข้อที่อ่าน = (แท็บ) =>
  แท็บ.evaluate(() => document.querySelector('.pk-ตัวบท .pk-กำลังอ่าน')?.getAttribute('data-ข้อ') || '')

/** ข้อแรกที่ตาเห็นใต้แถบหนึบทุกแถบ ⇒ ท่าเดียวกับ `หาข้อบนจอ` ของหน้าอ่าน */
const ข้อบนสุด = (แท็บ) =>
  แท็บ.evaluate(() => {
    let บน = document.querySelector('.pk-แถบบน')?.getBoundingClientRect().bottom || 0
    for (const h of document.querySelectorAll('.pk-หัวคอลัมน์')) {
      if (getComputedStyle(h).position === 'sticky') บน = Math.max(บน, h.getBoundingClientRect().bottom)
    }
    const el = [...document.querySelectorAll('.pk-ตัวบท [data-ข้อ]')].find(
      (e) => e.getClientRects().length && e.getBoundingClientRect().bottom > บน + 8,
    )
    return el?.getAttribute('data-ข้อ') || ''
  })

/** ฟังจากต้นบท 4 ⇒ เร่ง ⇒ รอจนอ่านถึงข้อ `ถึง` ⇒ หยุดพัก ⇒ คืนข้อที่อ่านอยู่ตอนหยุด */
async function ฟังจนถึง(แท็บ, ถึง) {
  const ปุ่ม = แท็บ.locator('[data-ปุ่ม="ฟัง"]')
  await ปุ่ม.click()
  await รอจน(() => แท็บ.evaluate(() => !!document.querySelector('audio')?.currentSrc))
  await เร่ง(แท็บ)
  await รอจน(async () => Number((await ข้อที่อ่าน(แท็บ)).split(':')[1] || 0) >= ถึง, 30000)
  await ปุ่ม.click()
  await แท็บ.waitForTimeout(700)
  return ข้อที่อ่าน(แท็บ)
}

async function ตรวจ(พัง) {
  const ตก = []
  const เบราว์เซอร์ = await chromium.launch()
  try {
    const บริบท = await เบราว์เซอร์.newContext({ viewport: { width: 1280, height: 900 } })
    if (พัง?.สคริปต์) await บริบท.addInitScript(พัง.สคริปต์)
    const แท็บ = await บริบท.newPage()

    // ① กลุ่มอยู่ถูกหน้า
    await เปิด(แท็บ, '/')
    const บนหน้าแรก = await สถานะกลุ่ม(แท็บ)
    await พับแผงAa(แท็บ)
    if (บนหน้าแรก) ตก.push('① หน้าแรกมีกลุ่ม *เลื่อนจอตามเสียง* ทั้งที่ไม่มีเสียงพระคำ ⇒ ปุ่มที่กดแล้วไม่เกิดอะไร')
    await เปิด(แท็บ, '/read/MRK?c=4')
    const กลุ่ม = await สถานะกลุ่ม(แท็บ)
    await พับแผงAa(แท็บ)
    const คำ = (กลุ่ม || []).map((x) => x.คำ).join(' · ')
    if (!กลุ่ม) ตก.push('① หน้าอ่าน ⛔ ไม่มีกลุ่ม *เลื่อนจอตามเสียง* ในแผง Aa')
    else if (คำ !== 'เลื่อนตาม · ไม่เลื่อน') ตก.push(`① ปุ่มในกลุ่มคือ "${คำ}" ⇒ ต้องเป็น เลื่อนตาม · ไม่เลื่อน`)
    else if (!กลุ่ม[0].เลือก) ตก.push('① เปิดครั้งแรก ⛔ ได้เลือก *เลื่อนตาม* ไว้')
    else console.log('✅ ① หน้าอ่านมีกลุ่ม เลื่อนจอตามเสียง ⇒ เลื่อนตาม · ไม่เลื่อน ⇒ เริ่มที่ เลื่อนตาม · หน้าแรกไม่มี')

    // ② เลื่อนตาม ⇒ ข้อที่อ่านอยู่บนสุด
    const อ่านอยู่ = await ฟังจนถึง(แท็บ, 8)
    const บนสุด = await ข้อบนสุด(แท็บ)
    if (!อ่านอยู่) ตก.push('② กดฟังแล้ว ⛔ ไม่มีข้อที่ไฮไลต์')
    else if (อ่านอยู่ !== บนสุด) ตก.push(`② เลือกเลื่อนตาม ⇒ อ่านอยู่ที่ ${อ่านอยู่} แต่ข้อบนสุดของจอคือ ${บนสุด} ⇒ ข้อที่อ่านอยู่ ⛔ ได้อยู่บนสุด`)
    else console.log(`✅ ② เลื่อนตาม ⇒ อ่านถึง ${อ่านอยู่} ⇒ เป็นข้อบนสุดของช่องอ่านพอดี`)

    // ③ ④ ไม่เลื่อน ⇒ จำค่า ⇒ จอนิ่ง
    await เลือก(แท็บ, 'ไม่เลื่อน')
    const จำ = await แท็บ.evaluate(() => localStorage.getItem('pk-follow'))
    if (จำ !== '0' && !พัง) ตก.push(`④ เลือกไม่เลื่อนแล้ว กุญแจ pk-follow เป็น ${JSON.stringify(จำ)} ⇒ ต้องเป็น "0"`)
    await เปิด(แท็บ, '/read/MRK?c=4')
    const หลังเปิดใหม่ = await สถานะกลุ่ม(แท็บ)
    await พับแผงAa(แท็บ)
    const ที่ก่อน = await แท็บ.evaluate(() => scrollY)
    const อ่านถึง = await ฟังจนถึง(แท็บ, 20)
    const ที่หลัง = await แท็บ.evaluate(() => scrollY)
    if (!หลังเปิดใหม่?.[1]?.เลือก) ตก.push('③ เลือกไม่เลื่อนแล้วเปิดหน้าใหม่ ⇒ ปุ่มกลับไปเลือก เลื่อนตาม ⇒ ⛔ จำค่าไว้')
    else if (Number(อ่านถึง.split(':')[1] || 0) < 20) ตก.push(`③ เลือกไม่เลื่อน ⇒ ไฮไลต์ ⛔ เดินตามเสียง (ค้างที่ "${อ่านถึง}")`)
    else if (Math.abs(ที่หลัง - ที่ก่อน) > 4) ตก.push(`③ เลือกไม่เลื่อน แต่จอยังเลื่อนจาก ${ที่ก่อน} ไป ${ที่หลัง}`)
    else console.log(`✅ ③ ไม่เลื่อน ⇒ จำได้หลังเปิดหน้าใหม่ ⇒ ฟังไปถึง ${อ่านถึง} แล้วจอนิ่งที่เดิม`)

    // ④ กลับเป็นเลื่อนตาม ⇒ กุญแจหาย
    await เลือก(แท็บ, 'เลื่อนตาม')
    const หลังคืน = await แท็บ.evaluate(() => localStorage.getItem('pk-follow'))
    if (หลังคืน !== null) ตก.push(`④ กลับมาเลือกเลื่อนตาม แต่กุญแจ pk-follow ยังเป็น ${JSON.stringify(หลังคืน)}`)
    else if (จำ === '0') console.log('✅ ④ ไม่เลื่อน = pk-follow "0" · กลับมาเลื่อนตาม = กุญแจหาย')
    await บริบท.close()
  } finally {
    await เบราว์เซอร์.close()
  }
  return ตก
}

if (ทดสอบตัวเอง) {
  let ตาย = 0
  for (const พัง of ของพัง) {
    const ตก = await ตรวจ(พัง)
    const จับได้ = ตก.some((t) => t.startsWith(พัง.ข้อ))
    console.log(`${จับได้ ? '✅' : '⛔'} ยัด *${พัง.ชื่อ}* ⇒ ข้อ ${พัง.ข้อ} ${จับได้ ? 'แดง' : '⛔ แดง'}${ตก[0] ? ` ⇒ เช่น ${ตก[0]}` : ''}`)
    if (!จับได้) ตาย++
  }
  if (ตาย) {
    console.log(`\n⛔ ด่านจับของพังไม่ได้ ${ตาย} ท่า ⇒ ด่านตายแล้ว ⇒ ต้องแก้ด่าน`)
    process.exit(1)
  }
  console.log(`\n✅ ด่านยังจับได้ครบทั้ง ${ของพัง.length} ท่า`)
  process.exit(0)
}

const ตก = await ตรวจ(null)
for (const t of ตก) console.log(`⛔ ${t}`)
if (ตก.length) {
  console.log(`\n⛔ ตก ${ตก.length} ข้อ`)
  process.exit(1)
}
console.log('\n✅ เลื่อนจอตามเสียงเลือกได้จริง ⇒ เลื่อนตามให้ข้อที่อ่านอยู่บนสุด · ไม่เลื่อนจอนิ่ง · จำค่าไว้')
