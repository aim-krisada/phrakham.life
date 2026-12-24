// ด่านตรวจ — **ป้ายบนคำฮีบรูที่ระบบติดเอง** ขึ้นถูกคำ ถูกหน้าตา และการ์ดบอกผู้อ่านตรง ๆ ว่าระบบติดเอง
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์
//
// พี่เอมอนุมัติ 24 ธ.ค. 2569 ⇒ บันทึก `docs/ผลปรึกษา/22-ป้ายบนคำฮีบรู.md` · กฎ `server/utils/ป้ายฮีบรู.mjs` · ถ้อยคำ `app/utils/ป้ายฮีบรู.ts`
//
// ## ทำไมต้องมี
//
// ป้ายพวกนี้ **โปรแกรมคิดเอง** ⛔ ไม่ใช่ผู้เชี่ยวชาญติด ⇒ ติดผิดคำ = ผู้อ่านเข้าใจพระคำผิด
//   ⇒ และการ์ดต้องบอกทุกครั้งว่าระบบติดเอง ⇒ ⛔ ห้ามหายเงียบ ⛔ ห้ามอ้างเครดิตของ Levinsohn
//
// ## ตรวจ 4 ข้อ ⇒ วัดของที่วาดออกมาจริงบนหน้าเว็บ
//   ① 🔴 **ติดถูกคำ** ⇒ ปฐมกาล 7 ⇒ บอกเวลาก่อน 2 คำ (7:11 · 7:13) ⇒ ปฐมกาล 22 ⇒ ชวนให้สังเกต 3 คำ (22:7 · 22:13 · 22:20) · ซ้ำคำย้ำความ 2 คำ (22:17)
//      ⇒ ปฐมกาล 2:16 · 2:17 ⇒ ซ้ำคำย้ำความ (אָכֹל תֹּאכֵל · מוֹת תָּמוּת)
//      ⇒ ⛔ ไม่ติด 1 ซามูเอล 3:4 ⇒ הִנְנִי *ข้าพเจ้าอยู่ที่นี่* ⇒ คำตอบรับ ⛔ ไม่ใช่คำชวนสังเกต
//      ⇒ ⛔ ไม่ติดคำกรีก ⇒ มาระโก 1 ⇒ หน้าอ่านอ่านป้ายนี้เฉพาะชั้นคำฮีบรูอยู่แล้ว ⇒ ข้อนี้กันคนแก้หน้าอ่านพลาด
//   ② 🔴 **หน้าตาคนละแบบกับเครื่องหมายกรีก** ⇒ เส้นใต้จุด สีทอง #9c7425 ⇒ ⛔ แดง เขียว น้ำเงิน ของ Levinsohn
//   ③ 🔴 **การ์ด** ⇒ แตะคำ ⇒ ขึ้นชื่อป้าย · *อ่านต่อ* กางคำอธิบายตามถ้อยคำที่อนุมัติ · บรรทัดท้ายบอกว่าระบบติดเอง
//      ⇒ ⛔ ไม่มีเครดิต LGNTDF ในแถวนี้ · ปุ่มอ่านต่อบอก aria-expanded
//   ④ 🔴 **หูได้ยินชื่อป้าย** ⇒ ท้ายปุ่มคำมีชื่อป้ายสำหรับโปรแกรมอ่านหน้าจอ (WCAG 2.2 SC 1.3.1)
//   ⇒ ① ② ④ ตรวจจอ 375 กับ 1280 · ③ จอ 375
//   ⇒ ⭐ **ด่านจดคำไทยไว้เองโดยเจตนา** ⛔ import จากไฟล์ถ้อยคำ ⇒ ใครแก้คำโดยไม่ผ่านพี่เอม ด่านแดง
//
// ## วิธีพิสูจน์ว่าด่านนี้แดงได้จริง
//
//   node tools/ด่านป้ายฮีบรู.mjs <ที่อยู่เว็บ> --ทดสอบตัวเอง
//
//   ⇒ ตรวจของจริงก่อน ⇒ แล้วยัดของพังทีละชิ้น ⇒ แต่ละชิ้นต้องแดงที่ข้อที่ควรแดง
//     ① ป้ายหายทั้งบท (ดักไฟล์ชั้นคำ) · ติด הִנְנִי ใน 1 ซามูเอล 3:4 · ซ้ำคำย้ำความเลื่อนไปข้อ 2:18
//     ② เส้นใต้กลายเป็นเส้นทึบสีแดง
//     ③ บรรทัดท้ายหาย · คำอธิบายเพี้ยน 1 คำ · ใส่เครดิต LGNTDF
//     ④ ชื่อป้ายของหูหาย

import { chromium } from 'playwright'

const ฐาน = (process.argv[2] ?? '').replace(/\/$/, '')
if (!ฐาน) {
  console.error('⛔ ต้องบอกที่อยู่เว็บ ⇒ node tools/ด่านป้ายฮีบรู.mjs http://127.0.0.1:5396/phrakham [--ทดสอบตัวเอง]')
  process.exit(2)
}
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')

const คำ = {
  ส: { ชื่อ: 'ชวนให้สังเกต', ความหมาย: 'คำนี้คล้ายคำว่า "ดูสิ" ชวนให้เราสังเกตสิ่งที่ตามมา' },
  ซ: { ชื่อ: 'ซ้ำคำย้ำความ', ความหมาย: 'ภาษาฮีบรูพูดคำกริยาเดียวกันสองครั้ง ซึ่งอาจช่วยให้คำพูดหนักแน่นขึ้น' },
  ว: { ชื่อ: 'บอกเวลาก่อน', ความหมาย: 'ภาษาฮีบรูบอกก่อนว่าเหตุการณ์เกิดขึ้นเมื่อไร แล้วจึงเล่าว่าเกิดอะไรขึ้น' },
  หมายเหตุ: 'ระบบติดป้ายจากคำและรูปประโยคโดยอัตโนมัติ ไม่ใช่ผู้เชี่ยวชาญติดทีละจุด',
}
const หน้า = (เล่ม, c, v, t = 'TCV,WLC') => `${ฐาน}/read/${เล่ม}?c=${c}&v=${v}&t=${t}`
const คาด = {
  'GEN/22': { ส: ['22:7', '22:13', '22:20'], ซ: ['22:17', '22:17'] },
  'GEN/2': { ส: [], ซ: ['2:16', '2:17'] },
  // ⭐ บอกเวลาก่อน ⇒ 7:11 *ในวันนั้น* (בַּיּוֹם) · 7:13 *ในวันเดียวกันนั้น* (בְּעֶצֶם) ⇒ ซองพ่นจาก tools/สร้างบอกเวลาก่อน.py
  'GEN/7': { ส: [], ซ: [], ว: ['7:11', '7:13'] },
}
const พยัญชนะ = (s) => s.normalize('NFD').replace(/[^א-ת]/g, '')

/** ของพังที่ยัดในโหมดพิสูจน์ ⇒ ⛔ ไม่ใช่ของในเว็บจริง */
const ของพัง = {
  ป้ายหาย: { ดัก: { ไฟล์: 'GEN/22', แก้: (d) => (delete d.ป้ายฮีบรู, d) } },
  ติดหินนี: { ดัก: { ไฟล์: '1SA/3', แก้: (d) => ((d.ป้ายฮีบรู = { ส: [[4, 5]] }), d) } },
  ติดผิดข้อ: { ดัก: { ไฟล์: 'GEN/2', แก้: (d) => ((d.ป้ายฮีบรู = { ซ: [[16, 14], [18, 3]] }), d) } },
  เส้นทึบแดง: { css: `.pk-คำ[data-ลค~='hb'] > .pk-ตัวเดิม { text-decoration: underline solid 2px #ff0000 !important }` },
  หมายเหตุหาย: { css: `[data-หมายเหตุป้ายฮีบรู] { display: none !important }` },
  คำเพี้ยน: { สคริปต์: `new MutationObserver(() => document.querySelectorAll('[data-ป้ายฮีบรูเต็ม]').forEach((e) => { if (!e.textContent.includes('ฟัง')) e.textContent = e.textContent.replace('สังเกต', 'ฟัง') })).observe(document, { subtree: true, childList: true })` },
  เครดิตเลวินโซน: { สคริปต์: `new MutationObserver(() => document.querySelectorAll('[data-หมายเหตุป้ายฮีบรู]').forEach((e) => { if (!e.textContent.includes('LGNTDF')) e.textContent += ' LGNTDF' })).observe(document, { subtree: true, childList: true })` },
  บอกเวลาหาย: { ดัก: { ไฟล์: 'GEN/7', แก้: (d) => (delete d.ป้ายฮีบรู, d) } },
  คำเวลาเพี้ยน: { สคริปต์: `new MutationObserver(() => document.querySelectorAll('[data-ป้ายฮีบรูเต็ม]').forEach((e) => { if (e.textContent.includes('เมื่อไร')) e.textContent = e.textContent.replace('เมื่อไร', 'ที่ไหน') })).observe(document, { subtree: true, childList: true, characterData: true })` },
  หูไม่ได้ยิน: { css: `[data-คำอ่านเครื่องหมาย] { display: none !important }`, สคริปต์: `new MutationObserver(() => document.querySelectorAll('[data-คำอ่านเครื่องหมาย]').forEach((e) => e.remove())).observe(document, { subtree: true, childList: true })` },
}

async function เปิด(b, กว้าง, พัง) {
  const ctx = await b.newContext({ viewport: { width: กว้าง, height: 844 }, serviceWorkers: 'block' })
  if (พัง?.สคริปต์) await ctx.addInitScript({ content: พัง.สคริปต์ })
  if (พัง?.css) await ctx.addInitScript({ content: `addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = ${JSON.stringify(พัง.css)}; document.head.append(s) })` })
  if (พัง?.ดัก) {
    await ctx.route(`**/api/words/${พัง.ดัก.ไฟล์}.json`, async (r) => {
      const res = await r.fetch()
      r.fulfill({ response: res, json: พัง.ดัก.แก้(await res.json()) })
    })
  }
  return ctx
}

/** คำที่ติดป้ายในหน้า ⇒ [{ข้อ, ตัว, รหัส, สี, เส้น, หู}] */
async function คำที่ติด(p) {
  return p.$$eval('.pk-คำ[data-ลค~="hb"]', (xs) =>
    xs.map((x) => {
      const ต = x.querySelector('.pk-ตัวเดิม')
      const cs = getComputedStyle(ต)
      return {
        ข้อ: x.closest('[data-ข้อเดิม]')?.getAttribute('data-ข้อเดิม') ?? '',
        ตัว: ต.textContent ?? '',
        สี: cs.textDecorationColor,
        เส้น: cs.textDecorationStyle + ' ' + cs.textDecorationLine,
        หู: x.querySelector('[data-คำอ่านเครื่องหมาย]')?.textContent?.trim() ?? '',
      }
    }),
  )
}

async function ตรวจ(พัง = null) {
  const ตก = []
  const b = await chromium.launch()
  try {
    for (const กว้าง of [375, 1280]) {
      const ctx = await เปิด(b, กว้าง, พัง)
      const p = await ctx.newPage()
      for (const [ไฟล์, ต้อง] of Object.entries(คาด)) {
        const [เล่ม, c] = ไฟล์.split('/')
        await p.goto(หน้า(เล่ม, c, 1))
        await p.waitForSelector(`[data-ข้อเดิม="${c}:1"] .pk-คำ`, { timeout: 45000 })
        await p.waitForTimeout(400)
        const ได้ = await คำที่ติด(p)
        const ข้อที่ได้ = ได้.map((x) => x.ข้อ).sort().join(' ')
        const ข้อที่ต้อง = [...ต้อง.ส, ...ต้อง.ซ, ...(ต้อง.ว ?? [])].sort().join(' ')
        if (ข้อที่ได้ !== ข้อที่ต้อง) ตก.push(`① ${เล่ม} ${c} จอ ${กว้าง} ⇒ คำที่ติดป้ายอยู่ข้อ [${ข้อที่ได้}] ⛔ ต้องเป็น [${ข้อที่ต้อง}]`)
        const หินเนห์ = ได้.filter((x) => x.หู.includes(คำ.ส.ชื่อ))
        for (const x of หินเนห์) if (พยัญชนะ(x.ตัว) !== 'הנה') ตก.push(`① ${x.ข้อ} จอ ${กว้าง} ⇒ ป้าย${คำ.ส.ชื่อ}ติดคำ ${x.ตัว} ⛔ ไม่ใช่ הִנֵּה`)
        for (const x of ได้) {
          if (!/dotted/.test(x.เส้น) || !/underline/.test(x.เส้น) || x.สี !== 'rgb(156, 116, 37)')
            ตก.push(`② ${x.ข้อ} จอ ${กว้าง} ⇒ หน้าตา ${x.เส้น} ${x.สี} ⛔ ต้องเป็นเส้นใต้จุดสีทอง rgb(156, 116, 37)`)
          if (![คำ.ส.ชื่อ, คำ.ซ.ชื่อ, คำ.ว.ชื่อ].includes(x.หู)) ตก.push(`④ ${x.ข้อ} จอ ${กว้าง} ⇒ หูได้ยิน "${x.หู}" ⛔ ไม่ใช่ชื่อป้าย`)
        }
      }
      for (const [เล่ม, c, v, t] of [['1SA', 3, 4, 'TCV,WLC'], ['MRK', 1, 1, 'TCV,SBLGNT']]) {
        await p.goto(หน้า(เล่ม, c, v, t))
        await p.waitForSelector(`[data-ข้อเดิม="${c}:${v}"] .pk-คำ`, { timeout: 45000 })
        await p.waitForTimeout(400)
        const ได้ = await คำที่ติด(p)
        const ผิด = เล่ม === '1SA' ? ได้.filter((x) => x.ข้อ === '3:4') : ได้
        if (ผิด.length) ตก.push(`① ${เล่ม} ${c}:${v} จอ ${กว้าง} ⇒ ติดป้ายที่ ${ผิด.map((x) => x.ตัว).join(' ')} ⛔ ต้องไม่ติด`)
      }
      if (กว้าง === 375) {
        await p.goto(หน้า('GEN', 2, 17))
        const w = p.locator('[data-ข้อเดิม="2:17"] .pk-คำ[data-ลค~="hb"]').first()
        try {
          await w.waitFor({ timeout: 45000 })
          await w.scrollIntoViewIfNeeded()
          await w.click()
          const แถว = p.locator('[data-ป้ายฮีบรูในการ์ด]')
          await แถว.waitFor({ timeout: 10000 })
          const ชื่อ = (await แถว.locator('.pk-ชื่อเน้นในการ์ด').allTextContents()).map((s) => s.trim())
          if (ชื่อ.join() !== คำ.ซ.ชื่อ) ตก.push(`③ การ์ด ปฐก. 2:17 ⇒ ชื่อป้าย [${ชื่อ}] ⛔ ต้องเป็น ${คำ.ซ.ชื่อ}`)
          const ท้าย = แถว.locator('[data-หมายเหตุป้ายฮีบรู]')
          if (!(await ท้าย.isVisible()) || (await ท้าย.textContent())?.trim() !== คำ.หมายเหตุ)
            ตก.push(`③ การ์ด ⇒ บรรทัดท้าย "${(await ท้าย.textContent().catch(() => ''))?.trim()}" ⛔ ต้องเห็นและเป็น "${คำ.หมายเหตุ}"`)
          if ((await แถว.innerText()).includes('LGNTDF')) ตก.push('③ การ์ด ⇒ แถวป้ายฮีบรูมีเครดิต LGNTDF ⛔ ป้ายนี้ระบบติดเอง')
          const ปุ่ม = แถว.locator('[data-ปุ่มอ่านต่อป้ายฮีบรู]')
          await ปุ่ม.click()
          if ((await ปุ่ม.getAttribute('aria-expanded')) !== 'true') ตก.push('③ การ์ด ⇒ กดอ่านต่อแล้ว aria-expanded ⛔ ไม่เป็น true')
          const เต็ม = แถว.locator('[data-ป้ายฮีบรูเต็ม]')
          await p.waitForTimeout(200)
          if (!(await เต็ม.isVisible()) || (await เต็ม.textContent())?.trim() !== คำ.ซ.ความหมาย)
            ตก.push(`③ การ์ด ⇒ คำอธิบาย "${(await เต็ม.textContent())?.trim()}" ⛔ ต้องเป็น "${คำ.ซ.ความหมาย}"`)
        } catch (e) {
          ตก.push(`③ การ์ด ปฐก. 2:17 ⇒ แตะคำแล้วไม่ได้แถวป้าย ⇒ ${String(e.message).split('\n')[0]}`)
        }
        // ⭐ การ์ดของป้ายบอกเวลาก่อน ⇒ ปฐก. 7:13 ⇒ ชื่อกับคำอธิบายตรงที่อนุมัติ
        const p2 = await ctx.newPage()
        const ว = p2.locator('[data-ข้อเดิม="7:13"] .pk-คำ[data-ลค~="hb"]').first()
        try {
          await p2.goto(หน้า('GEN', 7, 13))
          await ว.waitFor({ timeout: 45000 })
          await ว.scrollIntoViewIfNeeded()
          await ว.click()
          const แถว = p2.locator('[data-ป้ายฮีบรูในการ์ด]')
          await แถว.waitFor({ timeout: 10000 })
          const ชื่อ = (await แถว.locator('.pk-ชื่อเน้นในการ์ด').allTextContents()).map((s) => s.trim())
          if (ชื่อ.join() !== คำ.ว.ชื่อ) ตก.push(`③ การ์ด ปฐก. 7:13 ⇒ ชื่อป้าย [${ชื่อ}] ⛔ ต้องเป็น ${คำ.ว.ชื่อ}`)
          await แถว.locator('[data-ปุ่มอ่านต่อป้ายฮีบรู]').click()
          await p2.waitForTimeout(200)
          const เต็ม = (await แถว.locator('[data-ป้ายฮีบรูเต็ม]').textContent())?.trim()
          if (เต็ม !== คำ.ว.ความหมาย) ตก.push(`③ การ์ด ปฐก. 7:13 ⇒ คำอธิบาย "${เต็ม}" ⛔ ต้องเป็น "${คำ.ว.ความหมาย}"`)
        } catch (e) {
          ตก.push(`③ การ์ด ปฐก. 7:13 ⇒ แตะคำแล้วไม่ได้แถวป้าย ⇒ ${String(e.message).split('\n')[0]}`)
        }
      }
      await ctx.close()
    }
  } finally {
    await b.close()
  }
  return ตก
}

const ผลจริง = await ตรวจ()
if (ผลจริง.length) {
  console.error('⛔ ด่านป้ายฮีบรูแดง\n' + ผลจริง.map((x) => '  ' + x).join('\n'))
  process.exit(1)
}
console.log('✅ ป้ายบนคำฮีบรู ⇒ ติดถูกคำ · หน้าตาสีทอง · การ์ดบอกว่าระบบติดเอง · หูได้ยินชื่อป้าย')

if (ทดสอบตัวเอง) {
  const กรณี = [
    ['ป้ายหายทั้งบท ⇒ ปฐก. 22', ของพัง.ป้ายหาย, '①'],
    ['ติด הִנְנִי ⇒ 1 ซมอ. 3:4', ของพัง.ติดหินนี, '①'],
    ['ซ้ำคำย้ำความเลื่อนไปผิดข้อ ⇒ ปฐก. 2:18', ของพัง.ติดผิดข้อ, '①'],
    ['เส้นใต้ทึบสีแดง', ของพัง.เส้นทึบแดง, '②'],
    ['บรรทัดท้ายหาย', ของพัง.หมายเหตุหาย, '③'],
    ['คำอธิบายเพี้ยน 1 คำ', ของพัง.คำเพี้ยน, '③'],
    ['ใส่เครดิต LGNTDF', ของพัง.เครดิตเลวินโซน, '③'],
    ['ชื่อป้ายของหูหาย', ของพัง.หูไม่ได้ยิน, '④'],
    ['บอกเวลาก่อนหายทั้งบท ⇒ ปฐก. 7', ของพัง.บอกเวลาหาย, '①'],
    ['คำอธิบายบอกเวลาก่อนเพี้ยน ⇒ เมื่อไร เป็น ที่ไหน', ของพัง.คำเวลาเพี้ยน, '③'],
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
  console.log(`✅ โหมดพิสูจน์ ⇒ จับของพังได้ครบ ${กรณี.length} ชิ้น`)
}
