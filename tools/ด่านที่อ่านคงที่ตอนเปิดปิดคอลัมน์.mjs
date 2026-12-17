// ด่านตรวจ — **เปิดหรือปิดคอลัมน์ ⇒ ข้อที่อ่านอยู่บนสุดต้องอยู่ที่เดิมบนจอ** (พี่เอมขอ 17 ธ.ค. 2569)
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์ ⇒ ท่อ CI แดง
//
// ⭐ ต้นเหตุกับวิธีแก้อยู่ที่ `จดที่อ่าน` · `กลับไปที่อ่าน` ใน `app/components/หน้าอ่าน.vue` ⛔ ไม่จดซ้ำที่นี่
//
// **ตรวจ 4 ข้อ** ⇒ มาระโก 14 ⇒ เลื่อนด้วยล้อให้ 14:8 อยู่ใต้แถบหนึบ ⇒ แตะที่ว่างเหมือนคนจริง ⇒ แล้วกด มธ.26:2-16 ⇒ แล้วกด × ของคอลัมน์นั้น
//   ① จอกว้าง 1280 ⇒ เปิดแล้ว 14:8 ขยับ ≤ 2 จุด · ปิดแล้ว ≤ 2 จุด
//   ② จอคอมแคบ 860 ⇒ เหมือน ①
//   ③ มือถือ 390 ⇒ เหมือน ①
//   ④ จอกว้าง 1280 ⇒ กล่องคอลัมน์คนละที่ (มธ.26) เลื่อนลงไปกลางกล่อง ⇒ เปิดคอลัมน์ที่สอง (ลก.22) ⇒ ข้อบนสุดของกล่องขยับ ≤ 2 จุด
//        ⇒ ปิดคอลัมน์ที่สอง ⇒ ≤ 2 จุด ⇒ ปิดคอลัมน์มธ.26 ที่อยู่หน้า ⇒ ⛔ ใช้ลำดับ ⇒ ปิดอันหน้าแล้ว ลก.22 ยังอยู่ที่เดิม (ปิดตามลำดับนี้ ⇒ ลก.22 เป็นกล่องลำดับ 0 แทน)
//
// **วิธีพิสูจน์ว่าด่านนี้แดงได้จริง**
//   node tools/ด่านที่อ่านคงที่ตอนเปิดปิดคอลัมน์.mjs <ที่อยู่เว็บ> --ทดสอบตัวเอง
//   ⇒ ปิดการเลื่อนที่หน้าสั่งเอง (`scrollTo` ของหน้า · `scrollTop` ของกล่อง) หลังจดตำแหน่งก่อนกด ⇒ ทุกข้อต้องแดง
//
//   node tools/ด่านที่อ่านคงที่ตอนเปิดปิดคอลัมน์.mjs <ที่อยู่เว็บ>
import { chromium } from 'playwright'
import { เส้นทางเว็บ } from './หน้าที่ตรวจ.mjs'

const ฐาน = (process.argv[2] || `http://127.0.0.1:5396${เส้นทางเว็บ}`).replace(/\/+$/, '')
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')
const รอนานสุด = 30000
const ยอมได้ = 2

// ⭐ ของพัง ⇒ หลังตั้ง `window.__พัง` ⇒ หน้าสั่งเลื่อนเองไม่ได้ ⇒ เหมือนไม่มีตัวยึด ⇒ ข้อที่อ่านต้องไหล
const สคริปต์พัง = `(() => {
  const ไป = window.scrollTo.bind(window)
  window.scrollTo = (...a) => { if (!window.__พัง) ไป(...a) }
  const ช่อง = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollTop')
  Object.defineProperty(Element.prototype, 'scrollTop', {
    get() { return ช่อง.get.call(this) },
    set(v) { if (!window.__พัง || !this.classList?.contains('pk-เนื้อตอนเทียบ')) ช่อง.set.call(this, v) },
    configurable: true,
  })
})()`

const เบราว์เซอร์ = await chromium.launch()

async function เปิด(กว้าง, พัง) {
  const บริบท = await เบราว์เซอร์.newContext({ viewport: { width: กว้าง, height: 900 } })
  if (พัง) await บริบท.addInitScript({ content: สคริปต์พัง })
  const แท็บ = await บริบท.newPage()
  await แท็บ.goto(`${ฐาน}/read/MRK?c=14&t=TCV`, { waitUntil: 'domcontentloaded' })
  await แท็บ.waitForFunction(() => document.getElementById('__nuxt')?.__vue_app__, null, { timeout: รอนานสุด })
  await แท็บ.locator('.pk-ตัวบท [data-ข้อ="14:8"]').first().waitFor({ timeout: รอนานสุด })
  await แท็บ.waitForTimeout(800)
  return { บริบท, แท็บ }
}

/** ระดับบนจอของ 14:8 ที่ตาเห็น */
const บนของ148 = (แท็บ) =>
  แท็บ.evaluate(() => {
    const e = [...document.querySelectorAll('.pk-ตัวบท [data-ข้อ="14:8"]')].find((x) => x.getClientRects().length)
    return e ? e.getBoundingClientRect().top : null
  })

/** เลื่อนด้วยล้อ (มือผู้อ่าน) จนสิ่งที่ `ห่าง` วัดได้เหลือ 0 */
async function หมุนล้อ(แท็บ, ห่าง, x = 200, y = 500) {
  await แท็บ.mouse.move(x, y)
  for (let k = 0; k < 40; k++) {
    const d = await ห่าง()
    if (Math.abs(d) < 3) return
    await แท็บ.mouse.wheel(0, d)
    await แท็บ.waitForTimeout(150)
  }
}

/** แตะที่ว่างก่อน ⇒ เหมือนนิ้วจริงที่แตะปุ่ม (ปล่อยตัวยึดของหน้า) ⇒ แล้วกดปุ่มด้วยโค้ด ⇒ ⛔ ให้ playwright เลื่อนหาปุ่มเอง */
async function แตะแล้วกด(แท็บ, เลือก, พัง) {
  await แท็บ.mouse.click(3, 450)
  await แท็บ.waitForTimeout(250)
  await แท็บ.evaluate(([ส, พ]) => {
    if (พ) window.__พัง = 1
    document.querySelector(ส).click()
  }, [เลือก, พัง])
  await แท็บ.waitForTimeout(1800)
}

async function ตรวจหน้า(ข้อ, กว้าง, พัง) {
  const ตก = []
  const { บริบท, แท็บ } = await เปิด(กว้าง, พัง)
  try {
    await หมุนล้อ(แท็บ, async () => (await บนของ148(แท็บ)) - 150)
    const ก่อน = await บนของ148(แท็บ)
    await แตะแล้วกด(แท็บ, '.pk-ตัวบท .pk-ที่อยู่คู่ขนาน[data-ที่อยู่="MAT 26:2"], .pk-ที่อยู่คู่ขนาน[data-ที่อยู่="MAT 26:2"]', พัง)
    if ((await แท็บ.locator('section.pk-ตอนเทียบ').count()) !== 1) ตก.push(`${ข้อ} จอ ${กว้าง} ⇒ กด มธ.26:2-16 แล้ว ⛔ ได้คอลัมน์ใหม่`)
    const เปิดแล้ว = await บนของ148(แท็บ)
    if (เปิดแล้ว === null || Math.abs(เปิดแล้ว - ก่อน) > ยอมได้)
      ตก.push(`${ข้อ} จอ ${กว้าง} ⇒ เปิดคอลัมน์แล้ว 14:8 ย้ายจาก ${Math.round(ก่อน)} ไป ${เปิดแล้ว === null ? 'ไม่เห็น' : Math.round(เปิดแล้ว)} ⛔ ต้องอยู่ที่เดิม`)
    await แตะแล้วกด(แท็บ, 'section.pk-ตอนเทียบ [data-ปุ่ม="ปิดคอลัมน์"]', พัง)
    const ปิดแล้ว = await บนของ148(แท็บ)
    if (ปิดแล้ว === null || Math.abs(ปิดแล้ว - ก่อน) > ยอมได้)
      ตก.push(`${ข้อ} จอ ${กว้าง} ⇒ ปิดคอลัมน์แล้ว 14:8 ย้ายจาก ${Math.round(ก่อน)} ไป ${ปิดแล้ว === null ? 'ไม่เห็น' : Math.round(ปิดแล้ว)} ⛔ ต้องอยู่ที่เดิม`)
  } finally {
    await บริบท.close()
  }
  return ตก
}

/** ข้อบนสุดของกล่องคอลัมน์คนละที่ที่เป็นบท `บท` ⇒ กุญแจข้อ + ระยะจากขอบบนกล่อง */
const บนสุดของกล่อง = (แท็บ, ชื่อ, ข้อ) =>
  แท็บ.evaluate(
    ([ชื่อ, ข้อ]) => {
      const ห = [...document.querySelectorAll('section.pk-ตอนเทียบ')].find((s) => (s.getAttribute('aria-label') || '').includes(ชื่อ))
      const ม = ห?.querySelector('.pk-เนื้อตอนเทียบ')
      if (!ม) return null
      const บน = ม.getBoundingClientRect().top
      const e = ข้อ
        ? ม.querySelector(`[data-ข้อเทียบ="${ข้อ}"]`)
        : [...ม.querySelectorAll('[data-ข้อเทียบ]')].find((x) => x.getBoundingClientRect().top >= บน - 1)
      return e ? { ข้อ: e.getAttribute('data-ข้อเทียบ'), ระยะ: e.getBoundingClientRect().top - บน } : null
    },
    [ชื่อ, ข้อ],
  )

async function ตรวจกล่อง(พัง) {
  const ตก = []
  const ข้อ = '④'
  const { บริบท, แท็บ } = await เปิด(1280, พัง)
  try {
    await แตะแล้วกด(แท็บ, '.pk-ที่อยู่คู่ขนาน[data-ที่อยู่="MAT 26:2"]', false)
    const ม = แท็บ.locator('section.pk-ตอนเทียบ .pk-เนื้อตอนเทียบ').first()
    await ม.locator('[data-ข้อเทียบ="26:12"]').waitFor({ timeout: รอนานสุด })
    const ก = await ม.boundingBox()
    // ⭐ เลื่อนกล่องให้ 26:12 อยู่ราว 40 จุดใต้ขอบบนกล่อง ⇒ ด้วยล้อในกล่อง
    await หมุนล้อ(แท็บ, async () => (await บนสุดของกล่อง(แท็บ, 'มัทธิว 26', '26:12')).ระยะ - 40, ก.x + ก.width / 2, ก.y + ก.height / 2)
    const ก่อน = await บนสุดของกล่อง(แท็บ, 'มัทธิว 26')
    await แตะแล้วกด(แท็บ, '.pk-ตัวบท .pk-ที่อยู่คู่ขนาน[data-ที่อยู่="LUK 22:1"], .pk-ที่อยู่คู่ขนาน[data-ที่อยู่="LUK 22:1"]', พัง)
    if ((await แท็บ.locator('section.pk-ตอนเทียบ').count()) !== 2) ตก.push(`${ข้อ} กด ลก.22:1-6 แล้ว ⛔ ได้คอลัมน์ที่สอง`)
    const ดู = async (ตอน) => {
      const ตอนนี้ = await บนสุดของกล่อง(แท็บ, 'มัทธิว 26', ก่อน.ข้อ)
      if (!ตอนนี้ || Math.abs(ตอนนี้.ระยะ - ก่อน.ระยะ) > ยอมได้)
        ตก.push(`${ข้อ} ${ตอน} ⇒ กล่อง มธ.26 ข้อ ${ก่อน.ข้อ} ห่างขอบบน ${Math.round(ก่อน.ระยะ)} ⇒ ${ตอนนี้ ? Math.round(ตอนนี้.ระยะ) : 'หาไม่เจอ'} ⛔ ต้องอยู่ที่เดิม`)
    }
    await ดู('เปิดคอลัมน์ที่สอง')
    // ⭐ ปิดคอลัมน์ ลก.22 (อันหลัง) ⇒ กล่อง มธ.26 กว้างขึ้น
    await แตะแล้วกด(แท็บ, 'section.pk-ตอนเทียบ[data-เทียบ="1"] [data-ปุ่ม="ปิดคอลัมน์"]', พัง)
    await ดู('ปิดคอลัมน์ที่สอง')
    // ⭐ เปิด ลก.22 อีกครั้ง ⇒ เลื่อนกล่องของมัน ⇒ ปิด มธ.26 ที่อยู่หน้า ⇒ ลก.22 เลื่อนลำดับจาก 1 เป็น 0 ⇒ ต้องอยู่ที่เดิม
    await แตะแล้วกด(แท็บ, '.pk-ที่อยู่คู่ขนาน[data-ที่อยู่="LUK 22:1"]', false)
    const ล = แท็บ.locator('section.pk-ตอนเทียบ[data-เทียบ="1"] .pk-เนื้อตอนเทียบ')
    await ล.locator('[data-ข้อเทียบ="22:4"]').waitFor({ timeout: รอนานสุด })
    const กล = await ล.boundingBox()
    await หมุนล้อ(แท็บ, async () => (await บนสุดของกล่อง(แท็บ, 'ลูกา 22', '22:4')).ระยะ - 40, กล.x + กล.width / 2, กล.y + กล.height / 2)
    const ก่อนลก = await บนสุดของกล่อง(แท็บ, 'ลูกา 22')
    await แตะแล้วกด(แท็บ, 'section.pk-ตอนเทียบ[data-เทียบ="0"] [data-ปุ่ม="ปิดคอลัมน์"]', พัง)
    const หลังลก = await บนสุดของกล่อง(แท็บ, 'ลูกา 22', ก่อนลก.ข้อ)
    if (!หลังลก || Math.abs(หลังลก.ระยะ - ก่อนลก.ระยะ) > ยอมได้)
      ตก.push(`${ข้อ} ปิดคอลัมน์ข้างหน้า ⇒ กล่อง ลก.22 ข้อ ${ก่อนลก.ข้อ} ห่างขอบบน ${Math.round(ก่อนลก.ระยะ)} ⇒ ${หลังลก ? Math.round(หลังลก.ระยะ) : 'หาไม่เจอ'} ⛔ ต้องอยู่ที่เดิม`)
  } finally {
    await บริบท.close()
  }
  return ตก
}

async function ตรวจทั้งหมด(พัง) {
  const ตก = []
  for (const [ข้อ, กว้าง] of [['①', 1280], ['②', 860], ['③', 390]]) {
    try {
      ตก.push(...(await ตรวจหน้า(ข้อ, กว้าง, พัง)))
    } catch (e) {
      ตก.push(`${ข้อ} จอ ${กว้าง} ⇒ ด่านล้มระหว่างตรวจ ⇒ ${String(e.message).split('\n')[0]}`)
    }
  }
  try {
    ตก.push(...(await ตรวจกล่อง(พัง)))
  } catch (e) {
    ตก.push(`④ ด่านล้มระหว่างตรวจ ⇒ ${String(e.message).split('\n')[0]}`)
  }
  return ตก
}

let ล้ม = false
if (ทดสอบตัวเอง) {
  const ตก = await ตรวจทั้งหมด(true)
  for (const ข้อ of ['①', '②', '③', '④']) {
    const จับได้ = ตก.some((x) => x.startsWith(ข้อ) && !x.includes('ด่านล้มระหว่างตรวจ'))
    console.log(`${จับได้ ? '✅' : '⛔'} โหมดพิสูจน์ ⇒ หน้าเลื่อนเองไม่ได้ ⇒ ด่าน${จับได้ ? 'จับได้' : '⛔ จับไม่ได้'}ที่ข้อ ${ข้อ}`)
    if (!จับได้) ล้ม = true
  }
  if (ล้ม) for (const x of ตก) console.log(`   ${x}`)
} else {
  const ตก = await ตรวจทั้งหมด(false)
  for (const x of ตก) console.log(`⛔ ${x}`)
  if (ตก.length) ล้ม = true
  else console.log('✅ เปิดปิดคอลัมน์ ⇒ ข้อที่อ่านอยู่ที่เดิม ⇒ จอ 1280 · 860 · 390 · กล่องคอลัมน์คนละที่ ครบ 4 ข้อ')
}
await เบราว์เซอร์.close()
process.exit(ล้ม ? 1 : 0)
