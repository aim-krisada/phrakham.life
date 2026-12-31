// ด่านตรวจ — **เก็บเสียงเล่มนี้ไว้ในเครื่อง** (รอบ 1 ของ `docs/ผลปรึกษา/28-เก็บไว้ในเครื่อง.md`)
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์ ⇒ ท่อ CI แดง
//
//   node tools/ด่านเก็บเสียง.mjs http://127.0.0.1:5396/phrakham                 ⇒ ตรวจเว็บที่สร้างเสร็จ
//   node tools/ด่านเก็บเสียง.mjs http://127.0.0.1:5396/phrakham --ทดสอบตัวเอง    ⇒ ยัดของพังแล้วด่านต้องจับ
//
// ⭐ ของที่ด่านนี้เฝ้า ⇒ `app/components/เก็บเสียงเล่ม.vue` · `app/utils/เก็บเสียง.ts` · ส่วน *เสียงที่เก็บไว้* ใน `public/sw.js`
//
// **ด่านนี้ตรวจ 8 ข้อ** ⇒ ฟีเลโมน 1 ฉบับ TCV (25 ข้อ ⇒ 25 ไฟล์)
//   ① **ยังไม่เก็บ ⇒ มีปุ่มเก็บ ⇒ ⛔ ไม่ขอไฟล์เสียงสักไฟล์** ⇒ คนที่ไม่กด ⛔ จ่ายไบต์
//   ② **กดเก็บ ⇒ ถามก่อน** ⇒ บอกเวลาฟังกับขนาด (`MB`) ⇒ ยังไม่ขอไฟล์เสียงจนกว่าจะกด *เก็บเลย*
//   ③ **เก็บครบ** ⇒ ไฟล์ในที่เก็บ = 25 ⇒ บรรทัด *✓ เก็บเสียงเล่มนี้แล้ว*
//   ④ **โหลดหน้าใหม่ ⇒ ยัง *เก็บแล้ว*** ⇒ ตรวจจากไฟล์จริง
//   ⑤ **⛔ เน็ต ⇒ ตัวช่วยตอบเสียงจากเครื่อง** ⇒ ขอทั้งไฟล์ได้ 200 · ขอช่วงไบต์ได้ 206 ยาวตรง (Safari บน iPhone ต้องใช้)
//   ⑥ **ไฟล์หายไป 1 ไฟล์ ⇒ บอก *เก็บไว้ …%* ⇒ เก็บต่อ ⇒ ขอแค่ไฟล์ที่ขาด** ⇒ ⛔ ขอใหม่ทั้งเล่ม
//   ⑦ **เว็บขึ้นรุ่นใหม่ ⇒ เสียงที่เก็บไว้ยังอยู่** ⇒ ตัวช่วยรุ่นใหม่ล้างแคชเก่า ⛔ ห้ามลบของที่คนกดเก็บ
//   ⑧ **พื้นที่อาจไม่พอ ⇒ เตือน แต่ยังเก็บได้** (พี่เอมเคาะ 31 ธ.ค. 2569) ⇒ ลบแล้วกลับเป็น *ยังไม่เก็บ* และแคชหายทั้งก้อน
//
// ⭐ **⛔ ไม่ออกเน็ตนอกเครื่อง** ⇒ ไฟล์เสียงบน GitHub Pages ⇒ ด่านตอบไบต์ปลอมแทน (`context.route`)
// ⭐ **วิธีพิสูจน์ว่าด่านแดงได้จริง** ⇒ `--ทดสอบตัวเอง` ⇒ แก้ `sw.js` ที่ส่งให้เบราว์เซอร์ (ไฟล์จริงไม่แตะ) ⇒ ข้อของมันเองต้องแดง

import { chromium } from 'playwright'
import { createServer } from 'node:http'
import { เส้นทางเว็บ } from './หน้าที่ตรวจ.mjs'

const ฐาน = (process.argv[2] || `http://127.0.0.1:5396${เส้นทางเว็บ}`).replace(/\/+$/, '')
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')
const จำนวนไฟล์ = 25
const ขนาดปลอม = 4000

// ⭐ ท่าพังของ `--ทดสอบตัวเอง` ⇒ แทนคำใน `sw.js` ที่ส่งให้เบราว์เซอร์ ⇒ ข้อที่ต้องแดง
const ท่าพัง = [
  { ชื่อ: 'ตอบช่วงไบต์ไม่ได้', ข้อ: '⑤', จาก: "if (!ช่วง) return ได้", เป็น: 'return ได้' },
  { ชื่อ: 'รุ่นใหม่ลบเสียง', ข้อ: '⑦', จาก: ' && n !== แคชเสียง', เป็น: '' },
  { ชื่อ: 'ไม่ดักเสียง', ข้อ: '⑤', จาก: 'if (เป็นเสียงข้อ(u)) return', เป็น: 'if (false) return' },
]

const รอ = (ms) => new Promise((r) => setTimeout(r, ms))

async function วิ่ง(พัง) {
  const ผล = []
  const บันทึก = (ข้อ, ผ่าน, รายละเอียด) => ผล.push({ ข้อ, ผ่าน, รายละเอียด })
  const browser = await chromium.launch()
  const ctx = await browser.newContext({ serviceWorkers: 'allow' })
  let ขอเสียง = []
  let รุ่นsw = ''
  let ตัดเน็ต = false
  await ctx.route(/aim-krisada\.github\.io\/phrakham-audio-/, (route) => {
    if (ตัดเน็ต) return route.abort('internetdisconnected')
    ขอเสียง.push(route.request().url())
    return route.fulfill({
      status: 200,
      headers: { 'content-type': 'audio/mp3', 'access-control-allow-origin': '*' },
      body: Buffer.alloc(ขนาดปลอม, 7),
    })
  })
  // ⭐ **ตัวกลางของด่าน** ⇒ `context.route` ⛔ ดักคำขอ `sw.js` ตอนตัวช่วยอัปเดตตัวเอง ⇒ จึงส่งเว็บผ่านเซิร์ฟเวอร์ตัวเล็กนี้
  //   ⇒ แก้ไบต์ของ `sw.js` ได้ทุกครั้ง (ท่าพัง · รุ่นใหม่) ⇒ ของอื่นส่งต่อตรงตัว
  const ต้นทาง = new URL(ฐาน + '/')
  const ตัวกลาง = createServer(async (req, res) => {
    try {
      const r = await fetch(ต้นทาง.origin + req.url, { headers: { 'accept-encoding': 'identity' } })
      let body = Buffer.from(await r.arrayBuffer())
      if (/\/sw\.js(\?|$)/.test(req.url)) {
        let t = body.toString('utf8')
        if (พัง) {
          if (!t.includes(พัง.จาก)) throw new Error(`หาคำของท่าพัง "${พัง.ชื่อ}" ใน sw.js ไม่เจอ`)
          t = t.replace(พัง.จาก, พัง.เป็น)
        }
        body = Buffer.from(t + รุ่นsw)
      }
      const หัว = {}
      r.headers.forEach((v, k) => {
        if (!['content-encoding', 'content-length', 'transfer-encoding', 'connection'].includes(k)) หัว[k] = v
      })
      if (/\/sw\.js(\?|$)/.test(req.url)) หัว['cache-control'] = 'no-store'
      res.writeHead(r.status, หัว)
      res.end(body)
    } catch (e) {
      res.writeHead(500)
      res.end(String(e))
    }
  })
  await new Promise((r) => ตัวกลาง.listen(0, '127.0.0.1', r))
  const หน้า = `http://127.0.0.1:${ตัวกลาง.address().port}${ต้นทาง.pathname}read/PHM?c=1&t=TCV`
  const page = await ctx.newPage()
  const สถานะ = () => page.locator('[data-เก็บเสียง]').getAttribute('data-สถานะ')
  const รอสถานะ = async (ค่า, ms = 15000) => {
    const ถึง = Date.now() + ms
    while (Date.now() < ถึง) {
      if ((await สถานะ().catch(() => null)) === ค่า) return true
      await รอ(150)
    }
    return false
  }
  const นับแคช = () =>
    page.evaluate(async () => {
      const n = (await caches.keys()).find((x) => x.startsWith('phrakham-เสียง-'))
      return n ? (await (await caches.open(n)).keys()).length : 0
    })

  try {
    await page.goto(หน้า)
    await page.evaluate(() => navigator.serviceWorker.ready)
    await page.reload()
    await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 15000 })

    // ①
    const ข1ได้ = await รอสถานะ('ยังไม่เก็บ')
    บันทึก('①', ข1ได้ && ขอเสียง.length === 0, `สถานะ ${await สถานะ()} · ขอไฟล์เสียง ${ขอเสียง.length}`)

    // ②
    await page.click('[data-ปุ่ม="เก็บเสียง"]')
    await page.waitForSelector('[data-ขนาด]', { timeout: 15000 }).catch(() => {})
    const ข้อความขนาด = (await page.locator('[data-ขนาด]').textContent().catch(() => '')) || ''
    บันทึก('②', (await สถานะ()) === 'ถาม' && /MB/.test(ข้อความขนาด) && ขอเสียง.length === 0, `"${ข้อความขนาด}" · ขอไฟล์เสียง ${ขอเสียง.length}`)

    // ③
    await page.click('[data-ปุ่ม="เก็บเลย"]')
    const ข3ได้ = await รอสถานะ('ครบ')
    บันทึก('③', ข3ได้ && (await นับแคช()) === จำนวนไฟล์, `สถานะ ${await สถานะ()} · ในแคช ${await นับแคช()}`)

    // ④
    await page.reload()
    บันทึก('④', await รอสถานะ('ครบ'), `สถานะ ${await สถานะ()}`)

    // ⑤
    ตัดเน็ต = true
    await ctx.setOffline(true)
    const ข5 = await page.evaluate(async () => {
      const u = 'https://aim-krisada.github.io/phrakham-audio-tcv-nt/Phlm.1.3.puck.mp3'
      try {
        const ทั้ง = await fetch(u)
        const ช่วง = await fetch(u, { headers: { range: 'bytes=10-19' } })
        return { ทั้ง: ทั้ง.status, ยาว: (await ทั้ง.arrayBuffer()).byteLength, ช่วง: ช่วง.status, ยาวช่วง: (await ช่วง.arrayBuffer()).byteLength, หัว: ช่วง.headers.get('content-range') }
      } catch (e) {
        return { พัง: String(e) }
      }
    })
    บันทึก('⑤', ข5.ทั้ง === 200 && ข5.ยาว === ขนาดปลอม && ข5.ช่วง === 206 && ข5.ยาวช่วง === 10 && ข5.หัว === `bytes 10-19/${ขนาดปลอม}`, JSON.stringify(ข5))
    await ctx.setOffline(false)
    ตัดเน็ต = false

    // ⑥
    await page.evaluate(async () => {
      const n = (await caches.keys()).find((x) => x.startsWith('phrakham-เสียง-'))
      const c = await caches.open(n)
      await c.delete((await c.keys())[0])
    })
    await page.reload()
    const ข6ค้าง = await รอสถานะ('ค้าง')
    ขอเสียง = []
    await page.click('[data-ปุ่ม="เก็บต่อ"]')
    await page.waitForSelector('[data-ขนาด]', { timeout: 15000 }).catch(() => {})
    await page.click('[data-ปุ่ม="เก็บเลย"]')
    const ข6ครบ = await รอสถานะ('ครบ')
    บันทึก('⑥', ข6ค้าง && ข6ครบ && ขอเสียง.length === 1, `ค้าง ${ข6ค้าง} · ครบ ${ข6ครบ} · ขอไฟล์ ${ขอเสียง.length}`)

    // ⑦ ⇒ sw.js เปลี่ยนไบต์ ⇒ ตัวช่วยรุ่นใหม่เข้าแทน ⇒ ล้างแคชเก่า ⇒ เสียงต้องยังอยู่
    รุ่นsw = '\n// รุ่นใหม่ของด่าน ' + Date.now()
    const เปลี่ยน = await page.evaluate(async () => {
      const reg = await navigator.serviceWorker.getRegistration()
      const เดิม = reg.active
      await reg.update()
      const ถึง = Date.now() + 15000
      while (Date.now() < ถึง) {
        if (reg.active && reg.active !== เดิม && reg.active.state === 'activated') return true
        await new Promise((r) => setTimeout(r, 200))
      }
      return false
    })
    await รอ(1500)
    const ข7แคช = await นับแคช()
    บันทึก('⑦', เปลี่ยน && ข7แคช === จำนวนไฟล์, `ตัวช่วยรุ่นใหม่เข้าแทน ${เปลี่ยน} · ในแคช ${ข7แคช}`)

    // ⑧ ⇒ ลบ ⇒ แล้วทำให้พื้นที่เหลือน้อย ⇒ ต้องเตือน แต่ปุ่มยังเก็บได้
    await page.click('[data-ปุ่ม="ลบเสียง"]')
    await page.click('[data-ปุ่ม="ลบเลย"]')
    const ข8ลบ = (await รอสถานะ('ยังไม่เก็บ')) && (await page.evaluate(async () => !(await caches.keys()).some((x) => x.startsWith('phrakham-เสียง-'))))
    await page.evaluate(() => {
      navigator.storage.estimate = async () => ({ quota: 30 * 1024 * 1024, usage: 29 * 1024 * 1024 })
    })
    await page.click('[data-ปุ่ม="เก็บเสียง"]')
    await page.waitForSelector('[data-เตือนพื้นที่]', { timeout: 15000 }).catch(() => {})
    const เตือน = await page.locator('[data-เตือนพื้นที่]').count()
    const ปุ่ม = ((await page.locator('[data-ปุ่ม="เก็บเลย"]').textContent().catch(() => '')) || '').trim()
    const ใช้ได้ = await page.locator('[data-ปุ่ม="เก็บเลย"]').isEnabled().catch(() => false)
    บันทึก('⑧', ข8ลบ && เตือน === 1 && ปุ่ม === 'ลองเก็บดู' && ใช้ได้, `ลบหมด ${ข8ลบ} · เตือน ${เตือน} · ปุ่ม "${ปุ่ม}" กดได้ ${ใช้ได้}`)
  } finally {
    await browser.close()
    ตัวกลาง.close()
  }
  return ผล
}

const ของจริง = await วิ่ง(null)
let ล้ม = false
for (const r of ของจริง) {
  console.log(`${r.ผ่าน ? '✅' : '⛔'} ${r.ข้อ} ${r.รายละเอียด}`)
  if (!r.ผ่าน) ล้ม = true
}
if (ล้ม) {
  console.log('⛔ ด่านเก็บเสียงไม่ผ่าน')
  process.exit(1)
}
console.log('✅ ด่านเก็บเสียงผ่านครบ 8 ข้อ')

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
  if (ล้ม) process.exit(1)
  console.log('✅ ทดสอบตัวเองผ่าน ⇒ ด่านแดงได้จริงทุกท่า')
}
