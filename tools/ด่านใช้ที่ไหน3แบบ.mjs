// ด่านตรวจ — **รายการ *คำนี้อยู่ตรงไหนบ้าง* แยก 3 แบบ** ⇒ ความหมายเดียวกัน · ทุกความหมาย · รูปผันเดียวกัน
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์
//
// พี่เอมสั่ง 27 ธ.ค. 2569 ⇒ *"ทำแยกรายการใช้ที่ไหนเป็น 3 แบบต่อ"* ⇒ บันทึก `docs/ผลปรึกษา/25-ใช้ที่ไหน3แบบ.md`
//
// ## ทำไมต้องมี
//
// คำเดียวมีหลายความหมาย ⇒ πνεῦμα 379 ครั้ง 14 ความหมาย ⇒ แบบตั้งต้นต้องเป็น *ความหมายเดียวกับข้อนี้*
//   ⇒ ถ้าตัวกรองพังเงียบ ๆ ผู้อ่านจะเห็นรายการรวมทุกความหมาย แต่ปุ่มบอกว่าเป็นความหมายเดียวกัน ⇒ ผิดแบบมองไม่เห็น
//
// ## ตรวจ 6 ข้อ ⇒ วัดของจริงบนหน้าเว็บ
//   ① 🔴 **ตัวเลขตรงกับที่ด่านนับเอง** ⇒ ด่านอ่าน `/api/card/` ทุกบทของพันธสัญญาใหม่ ⇒ นับ πνεῦμา ในมาระโก 1:10
//      ⇒ ความหมาย 4054001001 · ทุกความหมาย · รูป N-ASN ⇒ เทียบกับบรรทัดสรุปที่หน้าเว็บขึ้นทั้ง 3 แบบ
//   ② 🔴 **แถวปุ่ม** ⇒ ชื่อกลุ่ม · ตั้งต้นเห็น 2 ปุ่ม + ปุ่มเล็ก *ดูเพิ่ม* · กดแล้วปุ่มที่ 3 โผล่และได้โฟกัส · ตั้งต้นกด *ความหมายเดียวกัน* ปุ่มเดียว
//      ⇒ บรรทัดอธิบายขึ้นเฉพาะ *รูปผันเดียวกัน* ด้วยถ้อยคำที่อนุมัติ
//   ③ 🔴 **คำที่ไม่มีความหมาย UBS** ⇒ ปฐก. 1:1 בְּ ⇒ เปิดที่ *ทุกความหมาย* ⇒ กด *ความหมายเดียวกัน* ⇒ ขึ้นข้อความแจ้งตามถ้อยคำ
//   ④ 🔴 **แตะคำใหม่ ⇒ กลับไปความหมายเดียวกัน** ⇒ ⛔ ค้างแบบที่เลือกไว้กับคำก่อน
//   ⑤ 🔴 **โหลดเท่าที่กด** ⇒ ก่อนกดทุกความหมายหรือรูปผัน ⛔ มีคำขอไฟล์ของแบบนั้น
//   ⑥ 🔴 **เป้านิ้วพอ** ⇒ ปุ่มสูงอย่างน้อย 44 จุด
//   ⇒ จอ 375 ⇒ ⭐ **ด่านจดคำไทยไว้เองโดยเจตนา** ⛔ import ⇒ ใครแก้คำโดยไม่ผ่านพี่เอม ด่านแดง
//
// ## วิธีพิสูจน์ว่าด่านนี้แดงได้จริง
//
//   node tools/ด่านใช้ที่ไหน3แบบ.mjs <ที่อยู่เว็บ> --ทดสอบตัวเอง

import { chromium } from 'playwright'

const ฐาน = (process.argv[2] ?? '').replace(/\/$/, '')
if (!ฐาน) {
  console.error('⛔ ต้องบอกที่อยู่เว็บ ⇒ node tools/ด่านใช้ที่ไหน3แบบ.mjs http://127.0.0.1:5396/phrakham [--ทดสอบตัวเอง]')
  process.exit(2)
}
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')

const คำ = {
  กลุ่ม: 'เลือกว่าจะดูข้อไหนบ้าง',
  ปุ่ม: ['ความหมายเดียวกัน', 'ทุกความหมาย', 'เปลี่ยนรูปเหมือนกัน'],
  ดูเพิ่ม: 'ดูเพิ่ม',
  อธิบายรูปผัน: 'เช่น ถ้าคำนี้เปลี่ยนรูปเพื่อบอกว่ามีหลายอย่าง จะไม่รวมแบบที่มีอย่างเดียว คำอาจเขียนต่างกันเล็กน้อย',
  ไม่มีความหมาย: 'ยังไม่มีข้อมูลความหมายของคำนี้ในข้อที่อ่านอยู่ กด “ทุกความหมาย” เพื่อดูทุกข้อที่มีคำนี้',
  พบ: (ครั้ง, ข้อ) => `พบคำนี้ ${ครั้ง.toLocaleString('th-TH')} ครั้ง ใน ${ข้อ.toLocaleString('th-TH')} ข้อ`,
}
const ตัวอย่าง = { เล่ม: 'MRK', บท: 1, ข้อ: '10', ฉบับ: 'SBLGNT', กุญแจ: '4151', ความหมาย: '4054001001', รูป: 'N-ASN' }

const หยิบ = async (ทาง) => {
  const ตอบ = await fetch(`${ฐาน}/${ทาง}`)
  return ตอบ.ok ? ตอบ.json() : null
}

// ---------------------------------------------------------------- ① นับเองจาก api/card
async function นับเอง() {
  const ผล = { sense: [0, new Set()], ทุก: [0, new Set()], form: [0, new Set()] }
  const { เล่ม } = await หยิบ('api/books.json')
  const งาน = []
  for (const ล of เล่ม) for (let บท = 1; บท <= (ล.บทเดิม ?? ล.บท); บท++) งาน.push([ล.รหัส, บท])
  for (let i = 0; i < งาน.length; i += 16) {
    const ชุด = await Promise.all(งาน.slice(i, i + 16).map(([ร, บ]) => หยิบ(`api/card/${ร}/${บ}.json`).then((x) => [ร, บ, x])))
    for (const [ร, บ, การ์ด] of ชุด) {
      const ข้อทั้งหมด = การ์ด?.ชั้น?.คำกรีก
      if (!ข้อทั้งหมด) continue
      for (const [ข้อ, รายการ] of Object.entries(ข้อทั้งหมด)) {
        for (const แ of รายการ) {
          const [, รหัส = '', รูป = '', ความหมาย = ''] = แ.split('~')
          if (รหัส.replace(/^0+(?=\d)/, '') !== ตัวอย่าง.กุญแจ) continue
          const ที่ = `${ร} ${บ}:${ข้อ}`
          ผล.ทุก[0]++, ผล.ทุก[1].add(ที่)
          if (ความหมาย === ตัวอย่าง.ความหมาย) ผล.sense[0]++, ผล.sense[1].add(ที่)
          if (รูป === ตัวอย่าง.รูป) ผล.form[0]++, ผล.form[1].add(ที่)
        }
      }
    }
  }
  return Object.fromEntries(Object.entries(ผล).map(([k, [ครั้ง, ข้อ]]) => [k, คำ.พบ(ครั้ง, ข้อ.size)]))
}

// ---------------------------------------------------------------- ②–⑥ บนหน้าเว็บ
async function กดคำ(แท็บ, บท, ข้อ, หา) {
  const ปุ่ม = แท็บ.locator(`[data-ข้อเดิม="${บท}:${ข้อ}"] > .pk-คำ`).filter({ hasText: หา }).first()
  await ปุ่ม.scrollIntoViewIfNeeded()
  await ปุ่ม.click()
  await แท็บ.waitForSelector('[data-การ์ดคำ] [data-ปุ่มใช้ที่ไหน]', { timeout: 15000 })
  await แท็บ.waitForTimeout(300)
}
const สรุป = async (แท็บ) => (await แท็บ.locator('[data-สรุปใช้ที่ไหน]').textContent({ timeout: 8000 }).catch(() => ''))?.trim()
const กดอยู่ = (แท็บ) => แท็บ.locator('[data-แบบใช้ที่ไหน]').evaluateAll((xs) => xs.filter((x) => x.getAttribute('aria-pressed') === 'true').map((x) => x.dataset.แบบใช้ที่ไหน))

async function ตรวจ(ยัด = {}) {
  const ตก = []
  const คาด = await นับเอง()
  const b = await chromium.launch()
  try {
    const ctx = await b.newContext({ viewport: { width: 375, height: 900 }, serviceWorkers: 'block' })
    if (ยัด.เส้นทาง) await ctx.route(ยัด.เส้นทาง.ที่, ยัด.เส้นทาง.ทำ)
    if (ยัด.สคริปต์) await ctx.addInitScript(ยัด.สคริปต์)
    const แท็บ = await ctx.newPage()
    const ขอ = []
    แท็บ.on('request', (r) => ขอ.push(r.url()))
    const ต = ตัวอย่าง
    await แท็บ.goto(`${ฐาน}/read/${ต.เล่ม}?c=${ต.บท}&v=${ต.ข้อ}&t=TCV,${ต.ฉบับ}`)
    await แท็บ.waitForSelector('.pk-ข้อคำ .pk-คำ', { timeout: 45000 })
    if (ยัด.ซีเอสเอส) await แท็บ.addStyleTag({ content: ยัด.ซีเอสเอส })
    await กดคำ(แท็บ, ต.บท, ต.ข้อ, 'Πνεῦμα')
    await แท็บ.locator('[data-ปุ่มใช้ที่ไหน]').click()
    await แท็บ.waitForSelector('[data-แถวแบบใช้ที่ไหน]', { timeout: 10000 }).catch(() => {})
    await แท็บ.waitForTimeout(800)

    // ② แถวปุ่ม
    const แถว = แท็บ.locator('[data-แถวแบบใช้ที่ไหน]')
    if (!(await แถว.count())) {
      ตก.push('② ไม่มีแถวปุ่มเลือกแบบ')
    } else {
      const กลุ่ม = await แถว.getAttribute('aria-label')
      if (กลุ่ม !== คำ.กลุ่ม) ตก.push(`② ชื่อกลุ่ม "${กลุ่ม}" ⛔ ต้องเป็น "${คำ.กลุ่ม}"`)
      const ชื่อแรก = (await แถว.locator('[data-แบบใช้ที่ไหน]').allInnerTexts()).map((s) => s.trim())
      if (ชื่อแรก.join('|') !== คำ.ปุ่ม.slice(0, 2).join('|')) ตก.push(`② ตั้งต้นเห็นปุ่ม [${ชื่อแรก.join(' · ')}] ⛔ ต้องเห็นแค่ [${คำ.ปุ่ม.slice(0, 2).join(' · ')}] ปุ่มที่ 3 ซ่อนไว้`)
      const เพิ่ม = แถว.locator('[data-ปุ่มแบบเพิ่ม]')
      if (!(await เพิ่ม.count())) ตก.push('② ไม่มีปุ่มดูเพิ่ม')
      else {
        if ((await เพิ่ม.innerText()).trim() !== คำ.ดูเพิ่ม) ตก.push(`② ปุ่มเล็กขึ้นว่า "${(await เพิ่ม.innerText()).trim()}" ⛔ ต้องเป็น "${คำ.ดูเพิ่ม}"`)
        const hเพิ่ม = (await เพิ่ม.boundingBox())?.height ?? 0
        if (hเพิ่ม < 44) ตก.push(`⑥ ปุ่มดูเพิ่มสูง ${Math.round(hเพิ่ม)} จุด ⛔ ต้องอย่างน้อย 44`)
        await เพิ่ม.click({ timeout: 5000 }).catch(() => ตก.push('② กดปุ่มดูเพิ่มไม่ได้'))
        await แท็บ.waitForTimeout(300)
        const โฟกัส = await แท็บ.evaluate(() => document.activeElement?.dataset?.แบบใช้ที่ไหน ?? '')
        if (โฟกัส !== 'form') ตก.push(`② กดดูเพิ่มแล้วโฟกัสไปอยู่ «${โฟกัส || 'ที่อื่น'}» ⛔ ต้องอยู่ที่ปุ่มที่โผล่ขึ้นมา`)
      }
      const ชื่อ = (await แถว.locator('[data-แบบใช้ที่ไหน]').allInnerTexts()).map((s) => s.trim())
      if (ชื่อ.join('|') !== คำ.ปุ่ม.join('|')) ตก.push(`② กดดูเพิ่มแล้วเห็นปุ่ม [${ชื่อ.join(' · ')}] ⛔ ต้องเป็น [${คำ.ปุ่ม.join(' · ')}]`)
      const กด = await กดอยู่(แท็บ)
      if (กด.join() !== 'sense') ตก.push(`② ตั้งต้นกดอยู่ [${กด}] ⛔ ต้องเป็นความหมายเดียวกันปุ่มเดียว`)
      if (await แท็บ.locator('[data-อธิบายแบบใช้ที่ไหน]').count()) ตก.push('② แบบความหมายเดียวกัน ⇒ มีบรรทัดอธิบาย ⛔ ต้องขึ้นเฉพาะรูปผันเดียวกัน')
      for (const ป of await แถว.locator('[data-แบบใช้ที่ไหน]').all()) {
        const h = (await ป.boundingBox())?.height ?? 0
        if (h < 44) ตก.push(`⑥ ปุ่ม "${(await ป.innerText()).trim()}" สูง ${Math.round(h)} จุด ⛔ ต้องอย่างน้อย 44`)
      }
    }
    // ① แบบตั้งต้น
    const ส1 = await สรุป(แท็บ)
    if (ส1 !== คาด.sense) ตก.push(`① ความหมายเดียวกัน ⇒ หน้าเว็บ «${ส1}» ⇒ ด่านนับได้ «${คาด.sense}»`)
    // ⑤ ยังไม่กดทุกความหมายหรือรูปผัน ⇒ ⛔ มีคำขอไฟล์ของสองแบบนั้น
    const ขอก่อน = ขอ.filter((u) => /\/api\/use\/grc\/(form\/)?41\.json/.test(u))
    if (ขอก่อน.length) ตก.push(`⑤ ยังไม่ได้กด ⇒ โหลดไฟล์แบบอื่นไปแล้ว ${ขอก่อน.map((u) => u.split('/api/')[1]).join(' · ')}`)

    // ① ทุกความหมาย
    await แท็บ.locator('[data-แบบใช้ที่ไหน="ทุก"]').click({ timeout: 5000 }).catch(() => ตก.push('① กดทุกความหมายไม่ได้'))
    await แท็บ.waitForTimeout(800)
    const ส2 = await สรุป(แท็บ)
    if (ส2 !== คาด.ทุก) ตก.push(`① ทุกความหมาย ⇒ หน้าเว็บ «${ส2}» ⇒ ด่านนับได้ «${คาด.ทุก}»`)
    if (await แท็บ.locator('[data-อธิบายแบบใช้ที่ไหน]').count()) ตก.push('② แบบทุกความหมาย ⇒ มีบรรทัดอธิบาย ⛔ ต้องขึ้นเฉพาะรูปผันเดียวกัน')

    // ① รูปผันเดียวกัน ⇒ บรรทัดอธิบายขึ้น
    await แท็บ.locator('[data-แบบใช้ที่ไหน="form"]').click({ timeout: 5000 }).catch(() => ตก.push('① กดรูปผันเดียวกันไม่ได้'))
    await แท็บ.waitForTimeout(800)
    const ส3 = await สรุป(แท็บ)
    if (ส3 !== คาด.form) ตก.push(`① รูปผันเดียวกัน ⇒ หน้าเว็บ «${ส3}» ⇒ ด่านนับได้ «${คาด.form}»`)
    const อธิบาย = แท็บ.locator('[data-อธิบายแบบใช้ที่ไหน]')
    if (!(await อธิบาย.count()) || !(await อธิบาย.isVisible())) ตก.push('② รูปผันเดียวกัน ⇒ ไม่เห็นบรรทัดอธิบาย')
    else if ((await อธิบาย.innerText()).trim() !== คำ.อธิบายรูปผัน) ตก.push(`② บรรทัดอธิบาย "${(await อธิบาย.innerText()).trim()}" ⛔ ต้องเป็น "${คำ.อธิบายรูปผัน}"`)

    // ④ แตะคำใหม่ ⇒ กลับไปความหมายเดียวกัน
    await กดคำ(แท็บ, ต.บท, ต.ข้อ, 'οὐρανοὺς')
    await แท็บ.locator('[data-ปุ่มใช้ที่ไหน]').click()
    await แท็บ.waitForTimeout(800)
    const กดใหม่ = await กดอยู่(แท็บ)
    if (กดใหม่.join() !== 'sense') ตก.push(`④ แตะคำใหม่ ⇒ กดอยู่ [${กดใหม่}] ⛔ ต้องกลับไปความหมายเดียวกัน`)
    if (await แท็บ.locator('[data-แบบใช้ที่ไหน="form"]').count()) ตก.push('④ แตะคำใหม่ ⇒ ปุ่มที่ 3 ยังโผล่ค้าง ⛔ ต้องซ่อนกลับ')

    // ③ คำที่ไม่มีความหมาย UBS ⇒ ปฐก. 1:1 בְּ
    await แท็บ.goto(`${ฐาน}/read/GEN?c=1&v=1&t=TCV,WLC`)
    await แท็บ.waitForSelector('.pk-ข้อคำ .pk-คำ', { timeout: 45000 })
    if (ยัด.ซีเอสเอส) await แท็บ.addStyleTag({ content: ยัด.ซีเอสเอส })
    const แรก = แท็บ.locator('[data-ข้อเดิม="1:1"] > .pk-คำ').first()
    await แรก.click()
    await แท็บ.waitForSelector('[data-การ์ดคำ] [data-ปุ่มใช้ที่ไหน]', { timeout: 15000 })
    await แท็บ.locator('[data-ปุ่มใช้ที่ไหน]').click()
    await แท็บ.waitForTimeout(1200)
    const กดฮ = await กดอยู่(แท็บ)
    if (กดฮ.join() !== 'ทุก') ตก.push(`③ ปฐก. 1:1 בְּ ไม่มีความหมาย UBS ⇒ เปิดมากดอยู่ [${กดฮ}] ⛔ ต้องเป็นทุกความหมาย`)
    await แท็บ.locator('[data-แบบใช้ที่ไหน="sense"]').click({ timeout: 5000 }).catch(() => {})
    await แท็บ.waitForTimeout(500)
    const แจ้ง = (await แท็บ.locator('[data-ไม่มีความหมายใช้ที่ไหน]').textContent({ timeout: 3000 }).catch(() => ''))?.trim()
    if (แจ้ง !== คำ.ไม่มีความหมาย) ตก.push(`③ กดความหมายเดียวกันบนคำที่ไม่มีความหมาย ⇒ "${แจ้ง}" ⛔ ต้องเป็น "${คำ.ไม่มีความหมาย}"`)
    await ctx.close()
  } finally {
    await b.close()
  }
  return ตก
}

/** ของพังที่ยัดในโหมดพิสูจน์ ⇒ ⛔ ไม่ใช่ของในเว็บจริง */
const ของพัง = {
  // แบบความหมายเดียวกันได้ตัวเลขของทุกความหมาย ⇒ ตัวกรองพังเงียบ
  ตัวกรองพัง: {
    เส้นทาง: {
      ที่: '**/api/use/grc/sense/41.json',
      ทำ: async (route) => {
        const ทุก = await (await fetch(`${ฐาน}/api/use/grc/41.json`)).json()
        const ตอบ = await (await route.fetch()).json()
        for (const ย of Object.keys(ตอบ.คำ['4151'])) ตอบ.คำ['4151'][ย] = ทุก.คำ['4151']
        await route.fulfill({ json: ตอบ })
      },
    },
  },
  ตั้งต้นทุก: {
    สคริปต์: `new MutationObserver(() => { const b = document.querySelector('[data-แบบใช้ที่ไหน="ทุก"]'); if (b && !window.__กดแล้ว) { window.__กดแล้ว = 1; b.click() } }).observe(document, { subtree: true, childList: true })`,
  },
  ชื่อปุ่มเพี้ยน: {
    สคริปต์: `new MutationObserver(() => document.querySelectorAll('[data-แบบใช้ที่ไหน="form"]').forEach((e) => { if (e.textContent !== 'รูปผันเดียวกัน') e.textContent = 'รูปผันเดียวกัน' })).observe(document, { subtree: true, childList: true })`,
  },
  ไม่ซ่อน: {
    สคริปต์: `new MutationObserver(() => { const b = document.querySelector('[data-ปุ่มแบบเพิ่ม]'); if (b && !window.__เปิด) { window.__เปิด = 1; b.click() } }).observe(document, { subtree: true, childList: true })`,
  },
  โฟกัสหลง: {
    สคริปต์: `document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-ปุ่มแบบเพิ่ม]')) setTimeout(() => document.activeElement?.blur(), 60) }, true)`,
  },
  อธิบายหาย: { ซีเอสเอส: `[data-อธิบายแบบใช้ที่ไหน] { display: none !important }` },
  แจ้งเพี้ยน: {
    สคริปต์: `new MutationObserver(() => document.querySelectorAll('[data-ไม่มีความหมายใช้ที่ไหน]').forEach((e) => { if (e.textContent !== 'ไม่มีข้อมูล') e.textContent = 'ไม่มีข้อมูล' })).observe(document, { subtree: true, childList: true })`,
  },
  ค้างแบบเดิม: {
    สคริปต์: `document.addEventListener('click', (e) => { const p = e.target.closest && e.target.closest('[data-ปุ่มใช้ที่ไหน]'); if (p && window.__ครั้ง++ >= 1) setTimeout(() => { document.querySelector('[data-ปุ่มแบบเพิ่ม]')?.click(); setTimeout(() => document.querySelector('[data-แบบใช้ที่ไหน="form"]')?.click(), 150) }, 300) }, true); window.__ครั้ง = 0`,
  },
  โหลดล่วงหน้า: { สคริปต์: `addEventListener('load', () => fetch(location.pathname.split('/read')[0] + '/api/use/grc/41.json'))` },
  ปุ่มเตี้ย: { ซีเอสเอส: `[data-แบบใช้ที่ไหน] { min-height: 0 !important; height: 24px !important; padding: 0 !important }` },
}

const ผลจริง = await ตรวจ()
if (ผลจริง.length) {
  console.error('⛔ ด่านใช้ที่ไหน3แบบแดง\n' + ผลจริง.map((x) => '  ' + x).join('\n'))
  process.exit(1)
}
console.log('✅ ด่านใช้ที่ไหน3แบบเขียว ⇒ ตัวเลขตรงที่นับเอง · ตั้งต้นความหมายเดียวกัน · คำไม่มีความหมายเปิดทุกความหมาย · โหลดเท่าที่กด · เป้านิ้วพอ')

if (ทดสอบตัวเอง) {
  const กรณี = [
    ['ตัวกรองความหมายพังเงียบ', ของพัง.ตัวกรองพัง, '①'],
    ['ตั้งต้นเป็นทุกความหมาย', ของพัง.ตั้งต้นทุก, '②'],
    ['ชื่อปุ่ม 3 กลับไปเป็น รูปผันเดียวกัน', ของพัง.ชื่อปุ่มเพี้ยน, '②'],
    ['ปุ่มที่ 3 ไม่ซ่อน', ของพัง.ไม่ซ่อน, '②'],
    ['กดดูเพิ่มแล้วโฟกัสหลง', ของพัง.โฟกัสหลง, '②'],
    ['บรรทัดอธิบายรูปผันหาย', ของพัง.อธิบายหาย, '②'],
    ['ข้อความแจ้งไม่มีความหมายเพี้ยน', ของพัง.แจ้งเพี้ยน, '③'],
    ['แตะคำใหม่แล้วค้างแบบเดิม', ของพัง.ค้างแบบเดิม, '④'],
    ['โหลดไฟล์ทุกความหมายล่วงหน้า', ของพัง.โหลดล่วงหน้า, '⑤'],
    ['ปุ่มเตี้ยจนกดพลาด', ของพัง.ปุ่มเตี้ย, '⑥'],
  ]
  const ไม่แดง = []
  for (const [ชื่อ, พัง, ข้อ] of กรณี) {
    const ตก = await ตรวจ(พัง)
    const จับได้ = ตก.some((x) => x.startsWith(ข้อ))
    console.log(`${จับได้ ? '✅' : '⛔'} โหมดพิสูจน์ ${ชื่อ} ⇒ ${จับได้ ? `แดงที่ข้อ ${ข้อ}` : 'ไม่แดง'}${จับได้ ? '' : ` ⇒ ${ตก.join(' / ') || 'ไม่มีอะไรตก'}`}`)
    if (!จับได้) ไม่แดง.push(ชื่อ)
  }
  if (ไม่แดง.length) {
    console.error(`⛔ โหมดพิสูจน์ ⇒ ยัดของพังแล้วไม่แดง ${ไม่แดง.length} ชิ้น ⇒ ${ไม่แดง.join(' · ')}`)
    process.exit(1)
  }
  console.log(`✅ ด่านใช้ที่ไหน3แบบจับของพังได้ครบ ${กรณี.length} แบบ`)
}
