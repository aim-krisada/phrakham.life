// ด่านตรวจ — **การ์ดคำขยายได้** ⇒ จอคอมเป็นคอลัมน์ขวาสุด · มือถือหรือจอที่ที่ไม่พอเป็นเต็มจอ
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์
//
// พี่เอมเคาะ 27 ธ.ค. 2569 ⇒ *"เคาะ ทำเลย"* ⇒ แบบที่ผ่าน G N O ⇒ `docs/ผลปรึกษา/26-การ์ดเต็มคอลัมน์.md`
//
// ## ทำไมต้องมี
//
// การ์ดเดิมสูงแค่ครึ่งจอ ⇒ อ่านรายการยาว ๆ ต้องเลื่อนในกล่องเล็ก ⇒ พี่เอมขอ *"ดูเต็ม ๆ เหมือนพระคัมภีร์อีกฉบับ"*
//   ⇒ ของที่พังเงียบได้ ⇒ คอลัมน์ทับตัวบท · คำที่อ่านอยู่เลื่อนหนี · แตะตัวบทแล้วคอลัมน์ปิดเอง · มือถือเต็มจอแต่โฟกัสหลุดไปข้างหลัง
//
// ## ตรวจ 8 ข้อ ⇒ วัดของจริงบนหน้าเว็บ (มก. 1:10 πνεῦμα)
//   ① 🔴 **ปุ่มขยายบนจอคอม** ⇒ ชื่อ *ขยายเต็มคอลัมน์* · `aria-expanded=false` · สูงอย่างน้อย 44 จุด
//   ② 🔴 **เป็นคอลัมน์จริง** ⇒ จอ 1440 เปิด 2 ฉบับ ⇒ การ์ดสูงเกือบเต็มจอ · อยู่ขวาของตัวบท ⛔ ทับ · หน้าไม่ล้นซ้ายขวา
//      ⇒ ปุ่มเปลี่ยนเป็น *ย่อเป็นการ์ด* · `aria-expanded=true` · โฟกัสอยู่ที่ปุ่ม · ประกาศ *ขยายเต็มคอลัมน์แล้ว*
//   ③ 🔴 **คำที่แตะอยู่ที่เดิมบนจอ** ตอนขยายและตอนย่อ (พี่เอมสั่งกับคอลัมน์ฉบับ)
//   ④ 🔴 **คอลัมน์ตามคำและเปิดค้าง** ⇒ แตะคำใหม่ ⇒ คงคอลัมน์ · เนื้อการ์ดกลับบนสุด · แตะที่ว่างในตัวบท ⛔ ปิด
//   ⑤ 🔴 **⛔ จำข้ามการเปิด** ⇒ ปิดแล้วแตะคำใหม่ ⇒ กลับเป็นการ์ดปกติ
//   ⑥ 🔴 **จอคอมที่ที่ไม่พอ** ⇒ จอ 1280 เปิด 2 ฉบับ ⇒ ปุ่ม *ขยายเต็มจอ* ⇒ การ์ดเต็มจอ
//   ⑦ 🔴 **มือถือ** ⇒ ปุ่ม *ขยายเต็มจอ* ⇒ เต็มจอ · ล็อกการเลื่อนข้างหลัง · `aria-modal=true` · Tab วนในการ์ด ⇒ *ย่อครึ่งจอ* ⇒ กลับครึ่งจอ
//   ⑧ 🔴 **ลากขีดได้** ⇒ ลากขึ้นขยาย · ลากลงย่อ
//   ⇒ ⭐ **ด่านจดคำไทยไว้เองโดยเจตนา** ⛔ import ⇒ ใครแก้คำโดยไม่ผ่านพี่เอม ด่านแดง
//
// ## วิธีพิสูจน์ว่าด่านนี้แดงได้จริง
//
//   node tools/ด่านการ์ดเต็มคอลัมน์.mjs <ที่อยู่เว็บ> --ทดสอบตัวเอง

import { chromium } from 'playwright'

const ฐาน = (process.argv[2] ?? '').replace(/\/$/, '')
if (!ฐาน) {
  console.error('⛔ ต้องบอกที่อยู่เว็บ ⇒ node tools/ด่านการ์ดเต็มคอลัมน์.mjs http://127.0.0.1:5396/phrakham [--ทดสอบตัวเอง]')
  process.exit(2)
}
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')

const คำ = {
  ขยายคอลัมน์: 'ขยายเต็มคอลัมน์',
  ขยายจอ: 'ขยายเต็มจอ',
  ย่อการ์ด: 'ย่อเป็นการ์ด',
  ย่อครึ่ง: 'ย่อครึ่งจอ',
  ประกาศคอลัมน์: 'ขยายเต็มคอลัมน์แล้ว',
}

const ปุ่มขนาด = '[data-ปุ่มขนาดการ์ด]'

async function เปิดหน้า(b, ยัด, กว้าง, สูง, ฉบับ) {
  const ctx = await b.newContext({ viewport: { width: กว้าง, height: สูง }, serviceWorkers: 'block' })
  if (ยัด.สคริปต์) await ctx.addInitScript(ยัด.สคริปต์)
  const แท็บ = await ctx.newPage()
  await แท็บ.goto(`${ฐาน}/read/MRK?c=1&v=10&t=${ฉบับ}`)
  await แท็บ.waitForSelector('.pk-ข้อคำ .pk-คำ', { timeout: 45000 })
  if (ยัด.ซีเอสเอส) await แท็บ.addStyleTag({ content: ยัด.ซีเอสเอส })
  return { ctx, แท็บ }
}
const คำตัวอย่าง = (แท็บ) => แท็บ.locator('[data-ข้อเดิม="1:10"] > .pk-คำ').filter({ hasText: 'πνεῦμα' }).first()
async function แตะคำ(แท็บ) {
  await คำตัวอย่าง(แท็บ).click()
  await แท็บ.waitForSelector(ปุ่มขนาด, { timeout: 15000 })
  await แท็บ.waitForTimeout(500)
}
const ข้อความปุ่ม = async (แท็บ) => ((await แท็บ.locator(ปุ่มขนาด).textContent()) ?? '').replace(/[▲▼]/g, '').trim()
const ขนาด = (แท็บ) => แท็บ.locator('[data-การ์ดคำ]').getAttribute('data-ขนาดการ์ด')
const บนของคำ = async (แท็บ) => (await คำตัวอย่าง(แท็บ).boundingBox())?.y ?? NaN

async function ตรวจ(ยัด = {}) {
  const ตก = []
  const b = await chromium.launch()
  try {
    // ---------------------------------------------------------------- จอคอม 1440 · 2 ฉบับ ⇒ คอลัมน์
    {
      const { ctx, แท็บ } = await เปิดหน้า(b, ยัด, 1440, 900, 'TCV,SBLGNT')
      await แตะคำ(แท็บ)
      const ปุ่ม = แท็บ.locator(ปุ่มขนาด)
      // ①
      if ((await ข้อความปุ่ม(แท็บ)) !== คำ.ขยายคอลัมน์) ตก.push(`① ชื่อปุ่ม *${await ข้อความปุ่ม(แท็บ)}* ⛔ *${คำ.ขยายคอลัมน์}*`)
      if ((await ปุ่ม.getAttribute('aria-expanded')) !== 'false') ตก.push('① ปุ่มก่อนขยาย ⛔ aria-expanded=false')
      const สูงปุ่ม = (await ปุ่ม.boundingBox())?.height ?? 0
      if (สูงปุ่ม < 44) ตก.push(`① ปุ่มสูง ${สูงปุ่ม.toFixed(0)} จุด ⛔ ถึง 44`)
      // ② + ③
      const บนก่อน = await บนของคำ(แท็บ)
      await ปุ่ม.click()
      await แท็บ.waitForTimeout(900)
      if ((await ขนาด(แท็บ)) !== 'คอลัมน์') ตก.push(`② กดขยายแล้วได้ *${await ขนาด(แท็บ)}* ⛔ คอลัมน์`)
      const วัด = await แท็บ.evaluate(() => {
        const c = document.querySelector('[data-การ์ดคำ]').getBoundingClientRect()
        const ห = document.querySelector('.pk-หน้าอ่าน').getBoundingClientRect()
        const ราก = document.documentElement
        return { ซ้ายการ์ด: c.left, ขวาหน้า: ห.right, สูง: c.height, จอ: innerHeight, ล้น: ราก.scrollWidth > ราก.clientWidth, โฟกัส: !!document.activeElement?.closest('[data-ปุ่มขนาดการ์ด]'), ประกาศ: document.querySelector('[data-ประกาศขนาดการ์ด]')?.textContent?.trim() }
      })
      if (วัด.สูง < วัด.จอ * 0.9) ตก.push(`② คอลัมน์สูง ${วัด.สูง.toFixed(0)} จาก ${วัด.จอ} ⛔ เกือบเต็มจอ`)
      if (วัด.ซ้ายการ์ด < วัด.ขวาหน้า - 1) ตก.push(`② คอลัมน์ทับตัวบท ⇒ การ์ดเริ่ม ${วัด.ซ้ายการ์ด.toFixed(0)} ตัวบทจบ ${วัด.ขวาหน้า.toFixed(0)}`)
      if (วัด.ล้น) ตก.push('② หน้าล้นซ้ายขวา')
      if ((await ข้อความปุ่ม(แท็บ)) !== คำ.ย่อการ์ด) ตก.push(`② ชื่อปุ่มหลังขยาย *${await ข้อความปุ่ม(แท็บ)}* ⛔ *${คำ.ย่อการ์ด}*`)
      if ((await ปุ่ม.getAttribute('aria-expanded')) !== 'true') ตก.push('② ปุ่มหลังขยาย ⛔ aria-expanded=true')
      if (!วัด.โฟกัส) ตก.push('② กดขยายแล้วโฟกัสไม่อยู่ที่ปุ่ม')
      if (วัด.ประกาศ !== คำ.ประกาศคอลัมน์) ตก.push(`② ประกาศ *${วัด.ประกาศ}* ⛔ *${คำ.ประกาศคอลัมน์}*`)
      const บนหลังขยาย = await บนของคำ(แท็บ)
      if (Math.abs(บนหลังขยาย - บนก่อน) > 3) ตก.push(`③ ขยายแล้วคำเลื่อนจาก ${บนก่อน.toFixed(0)} ไป ${บนหลังขยาย.toFixed(0)}`)
      // ④
      await แท็บ.evaluate(() => (document.querySelector('[data-การ์ดคำ]').scrollTop = 300))
      await แท็บ.locator('[data-ข้อเดิม="1:11"] > .pk-คำ').first().click()
      await แท็บ.waitForTimeout(900)
      if ((await ขนาด(แท็บ)) !== 'คอลัมน์') ตก.push(`④ แตะคำใหม่แล้วได้ *${await ขนาด(แท็บ)}* ⛔ คงคอลัมน์`)
      const เลื่อน = await แท็บ.evaluate(() => document.querySelector('[data-การ์ดคำ]')?.scrollTop ?? -1)
      if (เลื่อน !== 0) ตก.push(`④ แตะคำใหม่แล้วการ์ดค้างที่ ${เลื่อน} ⛔ กลับบนสุด`)
      await แท็บ.mouse.click(200, 520)
      await แท็บ.waitForTimeout(500)
      if (!(await แท็บ.locator('[data-การ์ดคำ]').count())) ตก.push('④ แตะที่ว่างในตัวบทแล้วคอลัมน์ปิด')
      // ③ ตอนย่อ
      if (await แท็บ.locator('[data-การ์ดคำ]').count()) {
        await คำตัวอย่าง(แท็บ).click()
        await แท็บ.waitForTimeout(700)
        const บนก่อนย่อ = await บนของคำ(แท็บ)
        await แท็บ.locator(ปุ่มขนาด).click()
        await แท็บ.waitForTimeout(900)
        const บนหลังย่อ = await บนของคำ(แท็บ)
        if (Math.abs(บนหลังย่อ - บนก่อนย่อ) > 3) ตก.push(`③ ย่อแล้วคำเลื่อนจาก ${บนก่อนย่อ.toFixed(0)} ไป ${บนหลังย่อ.toFixed(0)}`)
        if ((await ขนาด(แท็บ)) !== 'ปกติ') ตก.push(`③ กดย่อแล้วได้ *${await ขนาด(แท็บ)}* ⛔ ปกติ`)
        // ⑤
        await แท็บ.locator(ปุ่มขนาด).click()
        await แท็บ.waitForTimeout(700)
        await แท็บ.keyboard.press('Escape')
        await แท็บ.waitForTimeout(500)
        await แตะคำ(แท็บ)
        if ((await ขนาด(แท็บ)) !== 'ปกติ') ตก.push(`⑤ ปิดแล้วเปิดใหม่ได้ *${await ขนาด(แท็บ)}* ⛔ การ์ดปกติ`)
      }
      await ctx.close()
    }
    // ---------------------------------------------------------------- จอคอม 1280 · 2 ฉบับ ⇒ ที่ไม่พอ ⇒ เต็มจอ
    {
      const { ctx, แท็บ } = await เปิดหน้า(b, ยัด, 1280, 800, 'TCV,SBLGNT')
      await แตะคำ(แท็บ)
      if ((await ข้อความปุ่ม(แท็บ)) !== คำ.ขยายจอ) ตก.push(`⑥ จอ 1280 ชื่อปุ่ม *${await ข้อความปุ่ม(แท็บ)}* ⛔ *${คำ.ขยายจอ}*`)
      await แท็บ.locator(ปุ่มขนาด).click()
      await แท็บ.waitForTimeout(800)
      if ((await ขนาด(แท็บ)) !== 'เต็มจอ') ตก.push(`⑥ จอ 1280 กดขยายแล้วได้ *${await ขนาด(แท็บ)}* ⛔ เต็มจอ`)
      if ((await ข้อความปุ่ม(แท็บ)) !== คำ.ย่อการ์ด) ตก.push(`⑥ จอ 1280 ชื่อปุ่มหลังขยาย *${await ข้อความปุ่ม(แท็บ)}* ⛔ *${คำ.ย่อการ์ด}*`)
      await ctx.close()
    }
    // ---------------------------------------------------------------- มือถือ 375
    {
      const { ctx, แท็บ } = await เปิดหน้า(b, ยัด, 375, 812, 'TCV,SBLGNT')
      await แตะคำ(แท็บ)
      if (!(await แท็บ.locator('[data-แถวขนาดการ์ด] [data-ปุ่มขนาดการ์ด]').count())) ตก.push('⑦ มือถือ ⇒ ปุ่มขนาดไม่ได้อยู่แถวขีดลาก')
      if ((await ข้อความปุ่ม(แท็บ)) !== คำ.ขยายจอ) ตก.push(`⑦ มือถือ ชื่อปุ่ม *${await ข้อความปุ่ม(แท็บ)}* ⛔ *${คำ.ขยายจอ}*`)
      await แท็บ.locator(ปุ่มขนาด).click()
      await แท็บ.waitForTimeout(800)
      const ม = await แท็บ.evaluate(() => {
        const c = document.querySelector('[data-การ์ดคำ]')
        return { ขนาด: c.dataset.ขนาดการ์ด, สูง: c.getBoundingClientRect().height, จอ: innerHeight, ล้น: getComputedStyle(document.documentElement).overflow, โมดัล: c.getAttribute('aria-modal') }
      })
      if (ม.ขนาด !== 'เต็มจอ' || ม.สูง < ม.จอ * 0.98) ตก.push(`⑦ มือถือ กดขยายแล้ว ${ม.ขนาด} สูง ${ม.สูง.toFixed(0)} ⛔ เต็มจอ`)
      if (ม.ล้น !== 'hidden') ตก.push('⑦ มือถือเต็มจอ ⇒ ตัวบทข้างหลังยังเลื่อนได้')
      if (ม.โมดัล !== 'true') ตก.push('⑦ มือถือเต็มจอ ⛔ aria-modal=true')
      if ((await ข้อความปุ่ม(แท็บ)) !== คำ.ย่อครึ่ง) ตก.push(`⑦ มือถือ ชื่อปุ่มหลังขยาย *${await ข้อความปุ่ม(แท็บ)}* ⛔ *${คำ.ย่อครึ่ง}*`)
      let หลุด = 0
      for (let i = 0; i < 40; i++) {
        await แท็บ.keyboard.press('Tab')
        if (!(await แท็บ.evaluate(() => !!document.activeElement?.closest('[data-การ์ดคำ]')))) หลุด++
      }
      if (หลุด) ตก.push(`⑦ มือถือเต็มจอ ⇒ กด Tab แล้วโฟกัสหลุดออกนอกการ์ด ${หลุด} ครั้ง`)
      await แท็บ.locator(ปุ่มขนาด).click()
      await แท็บ.waitForTimeout(800)
      const ย = await แท็บ.evaluate(() => {
        const c = document.querySelector('[data-การ์ดคำ]')
        return { ขนาด: c.dataset.ขนาดการ์ด, สูง: c.getBoundingClientRect().height, จอ: innerHeight, ล้น: getComputedStyle(document.documentElement).overflow }
      })
      if (ย.ขนาด !== 'ปกติ' || ย.สูง > ย.จอ * 0.6) ตก.push(`⑦ มือถือ กดย่อแล้ว ${ย.ขนาด} สูง ${ย.สูง.toFixed(0)} ⛔ ครึ่งจอ`)
      if (ย.ล้น === 'hidden') ตก.push('⑦ มือถือ ย่อแล้วตัวบทยังถูกล็อกการเลื่อน')
      // ⑧ ลากขีด
      const ลาก = async (ระยะ) => {
        const ขีด = await แท็บ.locator('[data-แถวขนาดการ์ด] .pk-ขีดลาก').boundingBox()
        if (!ขีด) return
        const x = ขีด.x + ขีด.width / 2
        const y = ขีด.y + 4
        await แท็บ.mouse.move(x, y)
        await แท็บ.mouse.down()
        await แท็บ.mouse.move(x, y + ระยะ, { steps: 6 })
        await แท็บ.mouse.up()
        await แท็บ.waitForTimeout(800)
      }
      await ลาก(-80)
      if ((await ขนาด(แท็บ)) !== 'เต็มจอ') ตก.push(`⑧ ลากขีดขึ้นแล้วได้ *${await ขนาด(แท็บ)}* ⛔ เต็มจอ`)
      await ลาก(80)
      if ((await ขนาด(แท็บ)) !== 'ปกติ') ตก.push(`⑧ ลากขีดลงแล้วได้ *${await ขนาด(แท็บ)}* ⛔ ครึ่งจอ`)
      await ctx.close()
    }
  } catch (e) {
    ตก.push(`⓪ ด่านพังกลางทาง ⇒ ${String(e?.message ?? e).split('\n')[0]}`)
  } finally {
    await b.close()
  }
  return ตก
}

/** ของพังที่ยัดในโหมดพิสูจน์ ⇒ ⛔ ไม่ใช่ของในเว็บจริง */
const เมื่อกดปุ่มขนาด = (ทำ) =>
  `document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-ปุ่มขนาดการ์ด]')) { ${ทำ} } }, true)`
const ของพัง = {
  ชื่อปุ่มเพี้ยน: {
    สคริปต์: `new MutationObserver(() => document.querySelectorAll('[data-ปุ่มขนาดการ์ด]').forEach((e) => { if (e.textContent.includes('ขยายเต็มคอลัมน์')) e.textContent = 'ขยาย' })).observe(document, { subtree: true, childList: true, characterData: true })`,
  },
  ปุ่มเตี้ย: { ซีเอสเอส: `[data-ปุ่มขนาดการ์ด] { min-height: 0 !important; height: 24px !important }` },
  คอลัมน์ทับตัวบท: { ซีเอสเอส: `.pk-หน้า { padding-right: 0 !important }` },
  คอลัมน์เตี้ย: { ซีเอสเอส: `.pk-การ์ดคำ.pk-การ์ดเต็มคอลัมน์ { top: auto !important; max-height: 55vh !important }` },
  โฟกัสหลง: { สคริปต์: เมื่อกดปุ่มขนาด(`setTimeout(() => document.activeElement?.blur(), 80)`) },
  ประกาศหาย: {
    สคริปต์: `new MutationObserver(() => document.querySelectorAll('[data-ประกาศขนาดการ์ด]').forEach((e) => { if (e.textContent) e.textContent = '' })).observe(document, { subtree: true, childList: true, characterData: true })`,
  },
  คำเลื่อนหนี: { สคริปต์: เมื่อกดปุ่มขนาด(`setTimeout(() => scrollBy(0, 200), 500)`) },
  แตะตัวบทแล้วปิด: {
    สคริปต์: `document.addEventListener('click', (e) => { if (e.detail && e.target.closest && !e.target.closest('[data-การ์ดคำ], .pk-คำ')) document.querySelector('.pk-ปุ่มปิดการ์ด')?.click() }, true)`,
  },
  จำขนาด: {
    สคริปต์: `window.__จำ = 0; document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-ปุ่มขนาดการ์ด]')) window.__จำ = 1 }, true);
      new MutationObserver(() => { const c = document.querySelector('[data-การ์ดคำ]'); if (!c) { window.__ปิดแล้ว = 1; return } if (window.__จำ && window.__ปิดแล้ว && c.dataset.ขนาดการ์ด === 'ปกติ') { window.__ปิดแล้ว = 0; c.querySelector('[data-ปุ่มขนาดการ์ด]')?.click() } }).observe(document, { subtree: true, childList: true, attributes: true })`,
  },
  ไม่ล็อกเลื่อน: { ซีเอสเอส: `html.pk-ล็อกเลื่อนการ์ด { overflow: visible !important }` },
  โฟกัสหลุด: { สคริปต์: `addEventListener('keydown', (e) => { if (e.key === 'Tab') e.stopImmediatePropagation() }, true)` },
  ลากไม่ได้: { สคริปต์: `addEventListener('pointerup', (e) => { if (e.target.closest && e.target.closest('[data-แถวขนาดการ์ด]')) e.stopPropagation() }, true)` },
}

const ผลจริง = await ตรวจ()
if (ผลจริง.length) {
  console.error('⛔ ด่านการ์ดเต็มคอลัมน์แดง\n' + ผลจริง.map((x) => '  ' + x).join('\n'))
  process.exit(1)
}
console.log('✅ ด่านการ์ดเต็มคอลัมน์เขียว ⇒ ปุ่มชื่อตรง · เป็นคอลัมน์จริงไม่ทับตัวบท · คำอยู่ที่เดิม · ตามคำและเปิดค้าง · ไม่จำข้ามการเปิด · ที่ไม่พอเป็นเต็มจอ · มือถือกักโฟกัส · ลากได้')

if (ทดสอบตัวเอง) {
  const กรณี = [
    ['ชื่อปุ่มเพี้ยน', ของพัง.ชื่อปุ่มเพี้ยน, '①'],
    ['ปุ่มเตี้ยจนกดพลาด', ของพัง.ปุ่มเตี้ย, '①'],
    ['คอลัมน์ทับตัวบท', ของพัง.คอลัมน์ทับตัวบท, '②'],
    ['คอลัมน์เตี้ยเท่าการ์ดเดิม', ของพัง.คอลัมน์เตี้ย, '②'],
    ['กดขยายแล้วโฟกัสหลง', ของพัง.โฟกัสหลง, '②'],
    ['ประกาศหาย', ของพัง.ประกาศหาย, '②'],
    ['คำเลื่อนหนีตอนขยาย', ของพัง.คำเลื่อนหนี, '③'],
    ['แตะตัวบทแล้วคอลัมน์ปิด', ของพัง.แตะตัวบทแล้วปิด, '④'],
    ['จำขนาดข้ามการเปิด', ของพัง.จำขนาด, '⑤'],
    ['มือถือเต็มจอแต่ตัวบทยังเลื่อนได้', ของพัง.ไม่ล็อกเลื่อน, '⑦'],
    ['มือถือเต็มจอแต่โฟกัสหลุด', ของพัง.โฟกัสหลุด, '⑦'],
    ['ลากขีดไม่ได้', ของพัง.ลากไม่ได้, '⑧'],
  ]
  const ไม่แดง = []
  for (const [ชื่อ, พัง, ข้อ] of กรณี) {
    const ตก = await ตรวจ(พัง)
    const จับได้ = ตก.some((x) => x.startsWith(ข้อ))
    console.log(`${จับได้ ? '✅' : '⛔'} โหมดพิสูจน์ ${ชื่อ} ⇒ ${จับได้ ? `แดงที่ข้อ ${ข้อ}` : 'ไม่แดง'}${จับได้ ? '' : ` (ได้ ${ตก.join(' | ') || 'เขียว'})`}`)
    if (!จับได้) ไม่แดง.push(ชื่อ)
  }
  if (ไม่แดง.length) {
    console.error(`⛔ โหมดพิสูจน์ ⇒ ยัดของพังแล้วไม่แดง ${ไม่แดง.length} ชิ้น ⇒ ${ไม่แดง.join(' · ')}`)
    process.exit(1)
  }
  console.log(`✅ ด่านการ์ดเต็มคอลัมน์จับของพังได้ครบ ${กรณี.length} แบบ`)
}
