// ด่านตรวจ — **กดที่อยู่ข้ออื่นแล้วเปิดคอลัมน์ใหม่เสมอ ⛔ ไม่พาคอลัมน์ที่อ่านอยู่ไป แม้คอลัมน์เต็ม** (พี่เอมเคาะ 17 ธ.ค. 2569)
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์ ⇒ ท่อ CI แดง
//
// ⭐ กติกาอยู่ที่ `เปิดข้ออื่น` ใน `app/components/หน้าอ่าน.vue` ⇒ ด่านนี้ตรวจตอนคอลัมน์เต็มบนจอมือถือ (กว้าง 390 ⇒ เปิดได้ 2 คอลัมน์)
//   ⇒ ตอนยังไม่เต็ม ⇒ ตรวจที่ `ด่านเชิงอรรถบนหน้า.mjs` ข้อ ⑥ กับ `ด่านลิงก์ข้อในพจนานุกรม.mjs` ข้อ ④
//
// **ตรวจ 4 ข้อ** ⇒ ใช้บรรทัดคู่ขนานใต้หัวข้อ ⇒ มีทั้งในตารางและในคอลัมน์ตอนอื่น (เชิงอรรถมีแต่ในตาราง ⇒ ทางเดียวกัน `เปิดข้ออื่น`)
//   ① มาระโก 14 ⇒ แตะ มธ.26:2-16 ในตาราง ⇒ ได้คอลัมน์ มธ.26:2 (คอลัมน์แอบดู) ⇒ จอเต็มแล้วจริง (ปุ่มเพิ่มคอลัมน์ `aria-disabled`)
//   ② เต็มแล้ว ⇒ แตะที่อยู่ **ในคอลัมน์แอบดูเอง** (มก.14:1,2) ⇒ เปิดแท็บใหม่ ⇒ หน้านี้ ⛔ ขยับ ⇒ ⛔ ทับคอลัมน์ที่อ่านอยู่
//   ③ เต็มแล้ว ⇒ แตะ ลก.22:1-6 ในตาราง ⇒ **ใช้คอลัมน์แอบดูซ้ำ** ⇒ ⛔ แท็บใหม่ ⇒ คอลัมน์ยังมี 1
//   ④ มาระโก 3 เปิดคำกรีก ⇒ เต็มตั้งแต่ต้น ⇒ ⛔ มีคอลัมน์แอบดู ⇒ กดข้อใน Thayer ⇒ เปิดแท็บใหม่ · การ์ดยังเปิด · หน้า ⛔ ขยับ
//
// **วิธีพิสูจน์ว่าด่านนี้แดงได้จริง**
//   node tools/ด่านเปิดข้อคอลัมน์ใหม่.mjs <ที่อยู่เว็บ> --ทดสอบตัวเอง ⇒ ปิด `window.open` ของหน้า ⇒ ข้อ ② กับ ④ ต้องแดง
//
//   node tools/ด่านเปิดข้อคอลัมน์ใหม่.mjs <ที่อยู่เว็บ>
import { chromium } from 'playwright'
import { เส้นทางเว็บ, รอโค้ดของเว็บติด, เปิดคำเดิม, ปุ่มเพิ่มคอลัมน์, กางเมนูเทียบ, พับเมนูเทียบ } from './หน้าที่ตรวจ.mjs'

const ฐาน = (process.argv[2] || `http://127.0.0.1:5396${เส้นทางเว็บ}`).replace(/\/+$/, '')
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')
const รอนานสุด = 30000

const เบราว์เซอร์ = await chromium.launch()

async function ตรวจทั้งหมด(พัง) {
  const ตก = []
  const บริบท = await เบราว์เซอร์.newContext({ viewport: { width: 390, height: 844 } })
  if (พัง) await บริบท.addInitScript(() => (window.open = () => null))
  const แท็บ = await บริบท.newPage()
  const เปิด = async (ทาง) => {
    await แท็บ.goto(`${ฐาน}${ทาง}`, { waitUntil: 'domcontentloaded' })
    await แท็บ.waitForSelector('article.pk-เนื้อ h1')
    await รอโค้ดของเว็บติด(แท็บ)
    await แท็บ.waitForTimeout(300)
  }
  const p = async () => new URL(แท็บ.url()).searchParams.get('p') || ''
  const เต็มไหม = async () => {
    await กางเมนูเทียบ(แท็บ)
    const เต็ม = (await ปุ่มเพิ่มคอลัมน์(แท็บ).getAttribute('aria-disabled')) === 'true'
    await พับเมนูเทียบ(แท็บ)
    return เต็ม
  }
  /** แตะที่อยู่คู่ขนานตัวที่ `n` ⇒ `ในเทียบ` = ในคอลัมน์ตอนอื่นลำดับนั้น · ว่าง = ในตาราง ⇒ คืนแท็บใหม่ถ้ามี */
  const แตะคู่ขนาน = async (n, ในเทียบ = null) => {
    await แท็บ.locator('.pk-ที่อยู่คู่ขนาน').first().waitFor({ timeout: รอนานสุด })
    if (ในเทียบ != null) await แท็บ.locator(`section.pk-ตอนเทียบ[data-เทียบ="${ในเทียบ}"] .pk-ที่อยู่คู่ขนาน`).first().waitFor({ timeout: รอนานสุด })
    const เจอ = await แท็บ.evaluate(
      ([n, ใน]) => {
        const ทั้งหมด = [...document.querySelectorAll('.pk-ที่อยู่คู่ขนาน')].filter((x) => {
          if (!x.getClientRects().length) return false
          const ส = x.closest('section.pk-ตอนเทียบ')
          return ใน == null ? !ส : ส?.getAttribute('data-เทียบ') === String(ใน)
        })
        document.querySelectorAll('[data-ด่านแตะ]').forEach((x) => x.removeAttribute('data-ด่านแตะ'))
        ทั้งหมด[n]?.setAttribute('data-ด่านแตะ', '')
        return ทั้งหมด[n]?.textContent || ''
      },
      [n, ในเทียบ],
    )
    if (!เจอ) throw new Error(`ไม่มีที่อยู่คู่ขนานตัวที่ ${n + 1} ${ในเทียบ == null ? 'ในตาราง' : `ในคอลัมน์ ${ในเทียบ}`}`)
    const แท็บใหม่ = บริบท.waitForEvent('page', { timeout: 3000 }).catch(() => null)
    await แท็บ.locator('[data-ด่านแตะ]').click()
    const ได้ = await แท็บใหม่
    await แท็บ.waitForTimeout(800)
    return ได้
  }
  const ที่อยู่แท็บใหม่ = async (ใหม่) => {
    await ใหม่.waitForLoadState('domcontentloaded').catch(() => {})
    const u = new URL(ใหม่.url())
    await ใหม่.close()
    return `${u.pathname.replace(/^.*?(\/read\/)/, '$1').replace(/\/$/, '')}?c=${u.searchParams.get('c')}&v=${u.searchParams.get('v')}`
  }

  try {
    // ① + ② + ③
    await เปิด('/read/MRK/?c=14&t=TCV')
    const ผล1 = await แตะคู่ขนาน(0)
    if (ผล1) ตก.push('① จอยังไม่เต็ม แต่แตะที่อยู่แล้วเปิดแท็บใหม่ ⛔ ควรเปิดคอลัมน์ใหม่')
    if ((await p()) !== 'MAT.26.TCV.2') ตก.push(`① แตะ มธ.26:2-16 แล้ว p=${await p()} ⛔ ควรเป็น MAT.26.TCV.2`)
    else if (!(await เต็มไหม())) ตก.push('① จอกว้าง 390 เปิด 2 คอลัมน์แล้วยังไม่เต็ม ⇒ ด่านนี้ตรวจตอนเต็มไม่ได้ ⇒ ต้องปรับจอของด่าน')
    else {
      const ก่อน = แท็บ.url()
      const ผล2 = await แตะคู่ขนาน(0, 0)
      if (แท็บ.url() !== ก่อน) ตก.push(`② แตะที่อยู่ในคอลัมน์แอบดูตอนเต็ม แล้วหน้านี้เปลี่ยนเป็น ${แท็บ.url()} ⛔ ควรอยู่ที่เดิม`)
      if (!ผล2) ตก.push('② แตะที่อยู่ในคอลัมน์แอบดูตอนเต็ม ⛔ ไม่มีแท็บใหม่ ⇒ ควรเปิด มก.14:1 ในแท็บใหม่')
      else {
        const ถึง = await ที่อยู่แท็บใหม่(ผล2)
        if (ถึง !== '/read/MRK?c=14&v=1') ตก.push(`② แท็บใหม่ไปที่ ${ถึง} ⛔ ควรเป็น /read/MRK?c=14&v=1`)
      }
      const ผล3 = await แตะคู่ขนาน(1)
      if (ผล3) ตก.push('③ เต็มแล้วแต่มีคอลัมน์แอบดู ⇒ ⛔ ควรเปิดแท็บใหม่ ⇒ ควรใช้คอลัมน์แอบดูซ้ำ')
      if ((await p()) !== 'LUK.22.TCV.1') ตก.push(`③ แตะ ลก.22:1-6 ตอนเต็ม แล้ว p=${await p()} ⛔ ควรเป็น LUK.22.TCV.1 (ใช้คอลัมน์แอบดูซ้ำ)`)
    }

    // ④
    await เปิด('/read/MRK/?c=3&t=TCV')
    await เปิดคำเดิม(แท็บ)
    const ปุ่มคำ = แท็บ.locator('.pk-ชั้นคำ[aria-label$=" 3"] .pk-ข้อคำ[data-ข้อเดิม="3:28"] .pk-คำ').nth(0)
    await ปุ่มคำ.waitFor({ timeout: รอนานสุด })
    await ปุ่มคำ.scrollIntoViewIfNeeded()
    await ปุ่มคำ.click()
    // ⭐ 18 ธ.ค. 2569 ⇒ พจนานุกรมภาษาอังกฤษเป็นปุ่มกางรายเล่ม ⛔ ช่องติ๊ก
    const ช่อง = แท็บ.locator('[data-การ์ดคำ] [data-ปุ่มแหล่ง="thayer"]')
    await ช่อง.waitFor({ timeout: รอนานสุด })
    await ช่อง.click()
    const ลิงก์ = แท็บ.locator('[data-การ์ดคำ] [data-แหล่ง="thayer"] a[data-ข้อพจนานุกรม]').first()
    await ลิงก์.waitFor({ timeout: รอนานสุด })
    const ควร = await ลิงก์.evaluate((a) => {
      const u = new URL(a.href)
      return `${u.pathname.replace(/^.*?(\/read\/)/, '$1').replace(/\/$/, '')}?c=${u.searchParams.get('c')}&v=${u.searchParams.get('v')}`
    })
    const ก่อน = แท็บ.url()
    const แท็บใหม่ = บริบท.waitForEvent('page', { timeout: 3000 }).catch(() => null)
    await ลิงก์.click()
    const ผล4 = await แท็บใหม่
    await แท็บ.waitForTimeout(800)
    if (แท็บ.url() !== ก่อน) ตก.push(`④ กดข้อใน Thayer ตอนเต็ม แล้วหน้านี้เปลี่ยนเป็น ${แท็บ.url()} ⛔ ควรอยู่ที่เดิม`)
    if (!(await แท็บ.locator('[data-การ์ดคำ]').count())) ตก.push('④ กดข้อใน Thayer แล้วการ์ดปิด ⛔ ควรเปิดค้างไว้')
    if (!ผล4) ตก.push('④ กดข้อใน Thayer ตอนเต็ม ⛔ ไม่มีแท็บใหม่')
    else {
      const ถึง = await ที่อยู่แท็บใหม่(ผล4)
      if (ถึง !== ควร) ตก.push(`④ แท็บใหม่ไปที่ ${ถึง} ⛔ ควรเป็น ${ควร}`)
    }
  } catch (e) {
    ตก.push(`ด่านล้มระหว่างตรวจ ⇒ ${String(e.message).split('\n')[0]}`)
  }
  await บริบท.close()
  return ตก
}

let ล้ม = false
if (ทดสอบตัวเอง) {
  const ตก = await ตรวจทั้งหมด('ปิดแท็บใหม่')
  for (const ข้อ of ['②', '④']) {
    const จับได้ = ตก.some((x) => x.startsWith(ข้อ))
    console.log(`${จับได้ ? '✅' : '⛔'} โหมดพิสูจน์ ปิดแท็บใหม่ ⇒ ด่าน${จับได้ ? 'จับได้' : '⛔ จับไม่ได้'}ที่ข้อ ${ข้อ}`)
    if (!จับได้) ล้ม = true
  }
} else {
  const ตก = await ตรวจทั้งหมด()
  for (const x of ตก) console.log(`⛔ ${x}`)
  if (ตก.length) ล้ม = true
  else console.log('✅ กดที่อยู่ข้ออื่นตอนคอลัมน์เต็ม ⇒ ใช้คอลัมน์แอบดูซ้ำ หรือเปิดแท็บใหม่ ⛔ ไม่ทับที่อ่านอยู่ ครบ 4 ข้อ')
}
await เบราว์เซอร์.close()
process.exit(ล้ม ? 1 : 0)
