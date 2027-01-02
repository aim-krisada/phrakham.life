// ด่านตรวจ — **หน้าเก็บไว้ในเครื่อง** (รอบ 3 ของ `docs/ผลปรึกษา/28-เก็บไว้ในเครื่อง.md`)
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์ ⇒ ท่อ CI แดง
//
//   node tools/ด่านหน้าเก็บไว้ในเครื่อง.mjs http://127.0.0.1:5396/phrakham                 ⇒ ตรวจเว็บที่สร้างเสร็จ
//   node tools/ด่านหน้าเก็บไว้ในเครื่อง.mjs http://127.0.0.1:5396/phrakham --ทดสอบตัวเอง    ⇒ ยัดของพังแล้วด่านต้องจับได้
//
// ⭐ ของที่ด่านนี้เฝ้า ⇒ `app/pages/storage.vue` · `app/utils/เก็บตัวบท.ts` · ส่วน *ฉบับที่เลือก* ของ `public/sw.js`
//
// **ด่านนี้ตรวจ 9 ข้อ** ⇒ จำลองแอปที่ติดตั้งแล้ว (`display-mode: standalone`) บนเครื่องเปล่า
//   ① **ติดตั้งใหม่ ⇒ เก็บแค่ TCV** ⇒ หน้าเห็นครบ 5 ฉบับ ⇒ TCV *เก็บแล้ว* · ที่เหลือ *ไม่เลือก* ⇒ ⛔ มีไฟล์ WEB ในเครื่อง
//   ② **ติ๊ก WEB ⇒ เก็บทันที** ⇒ ⛔ มีปุ่มบันทึก ⇒ ไฟล์ WEB ในเครื่องครบทุกบท ⇒ แถวเป็น *เก็บแล้ว*
//   ③ **เอาติ๊ก WEB ออก ⇒ ถามก่อน ⇒ ตอบ *เอาออก* ⇒ ไฟล์ WEB หายจากเครื่อง** ⇒ พื้นที่คืนจริง
//   ④ **เอาฉบับสุดท้ายออก ⇒ ถามแรงกว่า ⇒ ตอบ *ยกเลิก* ⇒ TCV ยังอยู่ครบ**
//   ⑤ **บรรทัดใช้พื้นที่บอกเลข MB** ⇒ ⛔ ว่าง ⛔ 0
//   ⑥ **เสียง ⇒ เก็บฟีเลโมนจากรายการเล่มอื่นของกลุ่ม TCV ⇒ ขึ้นในรายการที่เก็บ ⇒ ลบ ⇒ ไฟล์เสียงหาย**
//   ⑦ **รายละเอียดที่พับไว้ ⇒ ⛔ มีชิ้นที่เป็น *0.0 MB*** (@krisada เจอ *เสียงประมาณ 0.0 MB* 2 ม.ค. 2570) ⇒ ยังไม่เก็บเสียง = ⛔ มีคำว่าเสียง
//   ⑧ **เสียงแยกกลุ่มตามฉบับ** (@krisada 2 ม.ค. 2570) ⇒ กลุ่มเรียงตามลำดับฉบับของเว็บ ตรงกับฉบับที่มีใน `api/audio.json`
//      ⇒ แถว *ทั้งหมด* ของ TCV ⇒ กด ⇒ กล่องถามบอกชื่อฉบับและจำนวนเล่ม ⇒ กดยกเลิก ⇒ ⛔ มีไฟล์เสียงเพิ่ม
//   ⑨ **คนเข้าครั้งแรกที่ยังไม่ได้เก็บอะไร ⇒ บรรทัดบนสุดบอกว่ายังไม่ได้เก็บ** ⇒ ⛔ *0.0 MB* (@krisada 2 ม.ค. 2570 *"ถูกแต่อ่านแล้วแปลก"*)
//      ⇒ แท็บเบราว์เซอร์เปล่า ปิดตัวช่วยออฟไลน์ ⇒ พื้นที่เป็น 0 จริง ⇒ ข้อความต้องตรงกับ `คำหน้าเก็บไว้ในเครื่อง.ยังไม่เก็บ`
//      ⇒ พิสูจน์ ⇒ `--ทดสอบตัวเอง` ⇒ เปลี่ยนข้อความในหน้ากลับเป็น *0.0 MB* แบบของเดิม ⇒ ข้อนี้ต้องแดง
//
// ⭐ **⛔ ไม่ออกเน็ตนอกเครื่อง** ⇒ ไฟล์เสียงบน GitHub Pages ⇒ ด่านตอบไบต์ปลอมแทน (ท่าเดียวกับ `tools/ด่านเก็บเสียง.mjs`)
// ⭐ **วิธีพิสูจน์ว่าด่านแดงได้จริง** ⇒ `--ทดสอบตัวเอง` ⇒ แก้ `sw.js` ที่ส่งให้เบราว์เซอร์ (ไฟล์จริงไม่แตะ) ⇒ ข้อของมันเองต้องแดง

import { chromium } from 'playwright'
import { createServer } from 'node:http'
import { เส้นทางเว็บ } from './หน้าที่ตรวจ.mjs'

const ฐาน = (process.argv[2] || `http://127.0.0.1:5396${เส้นทางเว็บ}`).replace(/\/+$/, '')
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')
const รอเก็บนานสุด = 10 * 60 * 1000
const จำนวนบททั้งเล่ม = 1189
const ไฟล์เสียงฟีเลโมน = 25

const ท่าพัง = [
  { ชื่อ: 'ติดตั้งใหม่เก็บครบทุกฉบับ', ข้อ: '①', จาก: "const ฉบับเริ่มต้น = ['TCV']", เป็น: "const ฉบับเริ่มต้น = ['TCV', 'THKJV', 'WEB', 'KJV', 'LSV']" },
  { ชื่อ: 'ติ๊กแล้วไม่เริ่มเก็บ', ข้อ: '②', จาก: '        if (!งานที่วิ่ง) return เริ่มรอบ()', เป็น: '        if (true) return' },
  { ชื่อ: 'เอาออกแล้วไฟล์ยังค้าง', ข้อ: '③', จาก: 'k.url === ที่ฉบับที่เก็บ) continue', เป็น: 'k.url === ที่ฉบับที่เก็บ || true) continue' },
]

const รอ = (ms) => new Promise((r) => setTimeout(r, ms))

/** ⭐ แทน `matchMedia` ⇒ ตอบ *ใช่* เฉพาะ `display-mode: standalone` ⇒ เหตุผลอยู่หัว `tools/ด่านปุ่มติดตั้งแอป.mjs` ข้อ ④ */
const จำลองเปิดเป็นแอป = () => {
  const เดิม = window.matchMedia.bind(window)
  const ปลอม = (q) => ({ matches: true, media: q, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false })
  window.matchMedia = (q) => (/display-mode:\s*standalone/.test(q) ? ปลอม(q) : เดิม(q))
}

async function วิ่ง(พัง) {
  const ผล = []
  // ⭐ ตอนพิสูจน์ ⇒ ข้อของท่าพังแดงแล้ว ⇒ หยุดเลย ⇒ ⛔ วิ่งข้อที่เหลือให้เสียเวลาท่อ (เดิมทั้งชุด 13 นาที)
  const พอแล้ว = new Error('พอแล้ว')
  const บันทึก = (ข้อ, ผ่าน, รายละเอียด) => {
    ผล.push({ ข้อ, ผ่าน, รายละเอียด })
    if (พัง && ข้อ === พัง.ข้อ) throw พอแล้ว
  }
  const browser = await chromium.launch()
  const ctx = await browser.newContext({ serviceWorkers: 'allow', viewport: { width: 375, height: 812 } })
  await ctx.addInitScript(จำลองเปิดเป็นแอป)
  await ctx.route(/aim-krisada\.github\.io\/phrakham-audio-/, (route) =>
    route.fulfill({ status: 200, headers: { 'content-type': 'audio/mp3', 'access-control-allow-origin': '*' }, body: Buffer.alloc(4000, 7) }),
  )
  // ⭐ ตัวกลางของด่าน ⇒ แก้ไบต์ของ `sw.js` ได้ (ท่าพัง) ⇒ ของอื่นส่งต่อตรงตัว ⇒ เหตุผลอยู่ใน `tools/ด่านเก็บเสียง.mjs`
  const ต้นทาง = new URL(ฐาน + '/')
  const ตัวกลาง = createServer(async (req, res) => {
    try {
      const r = await fetch(ต้นทาง.origin + req.url, { headers: { 'accept-encoding': 'identity' } })
      let body = Buffer.from(await r.arrayBuffer())
      const เป็นsw = /\/sw\.js(\?|$)/.test(req.url)
      if (เป็นsw && พัง) {
        const t = body.toString('utf8')
        if (!t.includes(พัง.จาก)) throw new Error(`หาคำของท่าพัง "${พัง.ชื่อ}" ใน sw.js ไม่เจอ`)
        body = Buffer.from(t.replace(พัง.จาก, พัง.เป็น))
      }
      const หัว = {}
      r.headers.forEach((v, k) => {
        if (!['content-encoding', 'content-length', 'transfer-encoding', 'connection'].includes(k)) หัว[k] = v
      })
      if (เป็นsw) หัว['cache-control'] = 'no-store'
      res.writeHead(r.status, หัว)
      res.end(body)
    } catch (e) {
      res.writeHead(500)
      res.end(String(e))
    }
  })
  await new Promise((r) => ตัวกลาง.listen(0, '127.0.0.1', r))
  const ราก = `http://127.0.0.1:${ตัวกลาง.address().port}${ต้นทาง.pathname}`
  const page = await ctx.newPage()
  const สถานะ = (ฉ) => page.locator(`li[data-ฉบับ="${ฉ}"]`).getAttribute('data-สถานะ').catch(() => null)
  const รอสถานะ = async (ฉ, ค่า, ms) => {
    const ถึง = Date.now() + ms
    while (Date.now() < ถึง) {
      if ((await สถานะ(ฉ)) === ค่า) return true
      await รอ(300)
    }
    return false
  }
  /** นับไฟล์ในแคชตัวบทของฉบับหนึ่ง */
  const นับฉบับ = (ฉ) =>
    page.evaluate(async (ฉ) => {
      const n = (await caches.keys()).find((x) => x.startsWith('phrakham-ตัวบท-'))
      if (!n) return 0
      return (await (await caches.open(n)).keys()).filter((r) => decodeURIComponent(r.url).includes(`/api/chapter-v/${ฉ}/`)).length
    }, ฉ)
  const รอนับ = async (ฉ, ตรง, ms) => {
    const ถึง = Date.now() + ms
    let n = -1
    while (Date.now() < ถึง) {
      n = await นับฉบับ(ฉ)
      if (ตรง(n)) return n
      await รอ(500)
    }
    return n
  }
  const นับเสียง = () =>
    page.evaluate(async () => {
      const n = (await caches.keys()).find((x) => x.startsWith('phrakham-เสียง-'))
      return n ? (await (await caches.open(n)).keys()).length : 0
    })
  const ติ๊ก = (ฉ) => page.locator(`li[data-ฉบับ="${ฉ}"] input[type=checkbox]`).click()
  const กล่องตัวบท = page.locator('[data-กล่องถาม="ตัวบท"]')
  const tcv = page.locator('[data-ฉบับเสียง="TCV"]')

  try {
    await page.goto(ราก)
    await page.evaluate(() => navigator.serviceWorker.ready)
    await page.reload()
    await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 30000 })
    await page.goto(ราก + 'storage')

    // ①
    const พร้อม = await รอสถานะ('TCV', 'เก็บแล้ว', รอเก็บนานสุด)
    const แถว = await page.$$eval('li[data-ฉบับ]', (ล) => ล.map((x) => `${x.dataset.ฉบับ}=${x.dataset.สถานะ}`))
    const อื่นไม่เลือก = ['THKJV', 'WEB', 'KJV', 'LSV'].every((ฉ) => แถว.includes(`${ฉ}=ไม่เลือก`))
    const webมี = await นับฉบับ('WEB')
    บันทึก('①', พร้อม && แถว.length === 5 && อื่นไม่เลือก && webมี === 0, `ติดตั้งใหม่ ⇒ ${แถว.join(' ')} · ไฟล์ WEB ในเครื่อง ${webมี} ⇒ ต้องเห็น 5 ฉบับ TCV เก็บแล้ว ที่เหลือไม่เลือก และ ⛔ มีไฟล์ WEB`)

    // ⑤
    const ใช้ = (await page.locator('[data-ใช้พื้นที่]').innerText().catch(() => '')).trim()
    const เลข = Number((ใช้.match(/([\d.,]+)\s*MB/) || [])[1]?.replace(/,/g, '') || 0)
    บันทึก('⑤', เลข > 0, `บรรทัดใช้พื้นที่ "${ใช้}" ⇒ ต้องมีเลข MB มากกว่า 0`)

    // ⑦
    const รายละเอียด = (await page.locator('[data-รายละเอียด]').textContent().catch(() => '')).replace(/\s+/g, ' ').trim()
    บันทึก('⑦', !!รายละเอียด && !/(^|[^\d.])0\.0 MB/.test(รายละเอียด) && !/เสียง/.test(รายละเอียด), `รายละเอียด "${รายละเอียด}" ⇒ ⛔ มีชิ้น 0.0 MB และยังไม่เก็บเสียง ⛔ มีคำว่าเสียง`)

    // ⑧
    const คาดฉบับ = await page.evaluate(async (ราก) => {
      const r = await (await fetch(ราก + 'api/audio.json')).json()
      const มี = Object.keys(r.ฉบับ || {})
      return ['TCV', 'THKJV', 'WEB', 'KJV', 'LSV'].filter((x) => มี.includes(x))
    }, ราก)
    const กลุ่ม = await page.$$eval('[data-ฉบับเสียง]', (ล) => ล.map((x) => x.dataset.ฉบับเสียง))
    let ถามหมด = ''
    const ก่อนถาม = await นับเสียง()
    try {
      await tcv.locator('[data-เล่มอื่น] > summary').click()
      await tcv.locator('[data-แถวทั้งหมด] [data-ปุ่ม="เก็บหมด"]').click({ timeout: 10000 })
      const กล่อง = page.locator('[data-กล่องถาม="เสียง"]')
      await กล่อง.waitFor({ timeout: 5000 })
      ถามหมด = (await กล่อง.innerText()).replace(/\s+/g, ' ')
      await กล่อง.locator('[data-ปุ่ม="ยกเลิก"]').click()
      await tcv.locator('[data-เล่มอื่น] > summary').click()
    } catch (e) {
      ถามหมด = `⛔ ${String(e.message).split('\n')[0]}`
    }
    await รอ(1500)
    const หลังถาม = await นับเสียง()
    const จำนวนเล่ม = Number((ถามหมด.match(/(\d+)\s*เล่ม/) || [])[1] || 0)
    บันทึก(
      '⑧',
      กลุ่ม.join() === คาดฉบับ.join() && /TCV/.test(ถามหมด) && จำนวนเล่ม >= 2 && หลังถาม === ก่อนถาม,
      `กลุ่มเสียง ${กลุ่ม.join(' ')} (คาด ${คาดฉบับ.join(' ')}) · กล่องเก็บทั้งหมด "${ถามหมด.slice(0, 90)}" · กดยกเลิกแล้วไฟล์เสียง ${ก่อนถาม} → ${หลังถาม}`,
    )

    // ②
    await ติ๊ก('WEB')
    // ⭐ ผ่านไป 1 นาทียังไม่มีไฟล์ WEB สักไฟล์ ⇒ ไม่ได้เริ่มเก็บแน่ ⇒ ⛔ รอจนครบ 10 นาที
    const เริ่มเก็บ = (await รอนับ('WEB', (n) => n > 0, 60000)) > 0
    const webเก็บ = เริ่มเก็บ && (await รอสถานะ('WEB', 'เก็บแล้ว', รอเก็บนานสุด))
    const webครบ = await นับฉบับ('WEB')
    บันทึก('②', webเก็บ && webครบ === จำนวนบททั้งเล่ม, `ติ๊ก WEB ⇒ แถวเป็น "${await สถานะ('WEB')}" · ไฟล์ WEB ${webครบ}/${จำนวนบททั้งเล่ม} ⇒ ต้องเก็บครบทันทีโดย ⛔ กดบันทึก`)

    // ③
    await ติ๊ก('WEB')
    const ถามขึ้น = await กล่องตัวบท.waitFor({ timeout: 5000 }).then(() => true, () => false)
    const คำถาม = ถามขึ้น ? (await กล่องตัวบท.innerText()).replace(/\s+/g, ' ') : ''
    const ยังไม่ลบก่อนตอบ = (await นับฉบับ('WEB')) === webครบ
    if (ถามขึ้น) await กล่องตัวบท.locator('[data-ปุ่ม="ตอบ"]').click()
    const เหลือ = await รอนับ('WEB', (n) => n === 0, 120000)
    const webไม่เลือก = await รอสถานะ('WEB', 'ไม่เลือก', 10000)
    บันทึก(
      '③',
      ถามขึ้น && /WEB/.test(คำถาม) && ยังไม่ลบก่อนตอบ && เหลือ === 0 && webไม่เลือก,
      `เอาติ๊ก WEB ออก ⇒ กล่องถาม "${คำถาม.slice(0, 80)}" · ก่อนตอบไฟล์ยังอยู่ ${ยังไม่ลบก่อนตอบ} · หลังตอบเหลือ ${เหลือ} ไฟล์ ⇒ ต้องถามก่อนแล้วไฟล์หายหมด`,
    )

    // ④
    const tcvก่อน = await นับฉบับ('TCV')
    await ติ๊ก('TCV')
    const ถามสุดท้าย = await กล่องตัวบท.waitFor({ timeout: 5000 }).then(() => true, () => false)
    const คำสุดท้าย = ถามสุดท้าย ? (await กล่องตัวบท.innerText()).replace(/\s+/g, ' ') : ''
    if (ถามสุดท้าย) await กล่องตัวบท.locator('[data-ปุ่ม="ยกเลิก"]').click()
    await รอ(3000)
    const tcvหลัง = await นับฉบับ('TCV')
    บันทึก(
      '④',
      ถามสุดท้าย && /ฉบับสุดท้าย/.test(คำสุดท้าย) && (await สถานะ('TCV')) === 'เก็บแล้ว' && tcvหลัง === tcvก่อน && tcvก่อน === จำนวนบททั้งเล่ม,
      `เอา TCV (ฉบับสุดท้าย) ออก ⇒ กล่องถาม "${คำสุดท้าย.slice(0, 80)}" ⇒ กดยกเลิก ⇒ ไฟล์ TCV ${tcvก่อน} → ${tcvหลัง} ⇒ ต้องเตือนว่าเป็นฉบับสุดท้ายและ ⛔ ลบ`,
    )

    // ⑥
    let ข้อหก = ''
    try {
      await tcv.locator('[data-เล่มอื่น] > summary').click()
      await tcv.locator('[data-เล่มอื่น] li[data-รหัส="PHM"] [data-ปุ่ม="เก็บเสียง"]').click({ timeout: 10000 })
      const เตือน = page.locator('[data-กล่องถาม="เสียง"] [data-ปุ่ม="ตอบ"]')
      if (await เตือน.isVisible().catch(() => false)) await เตือน.click()
      await tcv.locator('li[data-เล่มที่เก็บ][data-รหัส="PHM"]').waitFor({ timeout: 30000 })
      const ถึง = Date.now() + 30000
      while (Date.now() < ถึง && (await นับเสียง()) < ไฟล์เสียงฟีเลโมน) await รอ(300)
      const มีเสียง = await นับเสียง()
      await tcv.locator('li[data-เล่มที่เก็บ][data-รหัส="PHM"] [data-ปุ่ม="ลบเสียง"]').click({ timeout: 30000 })
      await page.locator('[data-กล่องถาม="เสียง"] [data-ปุ่ม="ตอบ"]').click({ timeout: 5000 })
      await tcv.locator('li[data-เล่มที่เก็บ][data-รหัส="PHM"]').waitFor({ state: 'detached', timeout: 15000 })
      const หลังลบ = await นับเสียง()
      บันทึก('⑥', มีเสียง === ไฟล์เสียงฟีเลโมน && หลังลบ === 0, `เก็บเสียงฟีเลโมน ⇒ ${มีเสียง}/${ไฟล์เสียงฟีเลโมน} ไฟล์ ⇒ ลบ ⇒ เหลือ ${หลังลบ}`)
    } catch (e) {
      if (e === พอแล้ว) throw e
      ข้อหก = String(e.message).split('\n')[0]
      บันทึก('⑥', false, `เก็บแล้วลบเสียงฟีเลโมนที่หน้านี้ไม่ได้ ⇒ ${ข้อหก}`)
    }
  } catch (e) {
    if (e === พอแล้ว) return ผล
    ผล.push({ ข้อ: '①', ผ่าน: false, รายละเอียด: `ด่านล้มกลางทาง ⇒ ${String(e.message).split('\n')[0]}` })
  } finally {
    await browser.close()
    ตัวกลาง.close()
  }
  return ผล
}

// ⑨ ⇒ แยกจากรอบหลัก เพราะรอบหลักจำลองแอปที่ติดตั้งแล้ว (ตัวช่วยออฟไลน์เก็บไฟล์แอปไว้ ⇒ พื้นที่ไม่เป็น 0)
async function ข้อเก้า(ทำพัง) {
  const browser = await chromium.launch()
  try {
    const ctx = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 375, height: 812 } })
    if (ทำพัง)
      await ctx.addInitScript(() =>
        new MutationObserver(() => {
          const p = document.querySelector('[data-ใช้พื้นที่]')
          if (p && p.textContent !== 'ใช้พื้นที่ไปประมาณ 0.0 MB') p.textContent = 'ใช้พื้นที่ไปประมาณ 0.0 MB'
        }).observe(document, { childList: true, subtree: true, characterData: true }),
      )
    const page = await ctx.newPage()
    await page.goto(ฐาน + '/storage')
    const บรรทัด = page.locator('[data-ใช้พื้นที่]')
    await บรรทัด.waitFor({ timeout: 30000 })
    await รอ(1500)
    const คำ = (await บรรทัด.innerText()).trim()
    const ผ่าน = คำ === 'ยังไม่ได้เก็บอะไรไว้ในเครื่อง'
    return { ข้อ: '⑨', ผ่าน, รายละเอียด: `เข้าครั้งแรกยังไม่เก็บอะไร ⇒ บรรทัดบนสุด "${คำ}" ⇒ ต้องเป็น "ยังไม่ได้เก็บอะไรไว้ในเครื่อง" ⛔ 0.0 MB` }
  } catch (e) {
    return { ข้อ: '⑨', ผ่าน: false, รายละเอียด: `เปิดหน้าเก็บบนแท็บเปล่าไม่ได้ ⇒ ${String(e.message).split('\n')[0]}` }
  } finally {
    await browser.close()
  }
}

const ของจริง = [...(await วิ่ง(null)), await ข้อเก้า(false)]
let ล้ม = false
for (const r of ของจริง) {
  console.log(`${r.ผ่าน ? '✅' : '⛔'} ${r.ข้อ} ${r.รายละเอียด}`)
  if (!r.ผ่าน) ล้ม = true
}
if (ล้ม || ของจริง.length < 9) {
  console.log('⛔ ด่านหน้าเก็บไว้ในเครื่องไม่ผ่าน')
  process.exit(1)
}
console.log('✅ ด่านหน้าเก็บไว้ในเครื่องผ่านครบ 9 ข้อ')

if (ทดสอบตัวเอง) {
  for (const พัง of ท่าพัง) {
    let จับได้ = false
    try {
      const ผล = await วิ่ง(พัง)
      จับได้ = ผล.some((r) => r.ข้อ === พัง.ข้อ && !r.ผ่าน)
    } catch (e) {
      console.log(`⛔ ท่าพัง "${พัง.ชื่อ}" วิ่งไม่ได้ ⇒ ${e.message}`)
    }
    console.log(`${จับได้ ? '✅' : '⛔'} ทดสอบตัวเอง ⇒ ${พัง.ชื่อ} ⇒ ข้อ ${พัง.ข้อ} ${จับได้ ? 'แดงตามคาด' : 'ไม่แดง'}`)
    if (!จับได้) ล้ม = true
  }
  const เก้าพัง = await ข้อเก้า(true)
  console.log(`${!เก้าพัง.ผ่าน ? '✅' : '⛔'} ทดสอบตัวเอง ⇒ ข้อความกลับเป็น 0.0 MB ⇒ ข้อ ⑨ ${!เก้าพัง.ผ่าน ? 'แดงตามคาด' : 'ไม่แดง'}`)
  if (เก้าพัง.ผ่าน) ล้ม = true
  if (ล้ม) process.exit(1)
  console.log('✅ ทดสอบตัวเองผ่าน ⇒ ด่านแดงได้จริงทุกท่า')
}
