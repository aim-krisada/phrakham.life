// ด่านตรวจ — **ข้อพระคัมภีร์ในพจนานุกรมบนการ์ดคำ ⇒ ลิงก์ไปหน้าอ่าน** (พี่เอมสั่ง 16 ธ.ค. 2569)
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์ ⇒ ท่อ CI แดง
//
// ⭐ กติกาของลิงก์อยู่หัว `app/utils/ข้อในพจนานุกรม.ts` ⇒ ด่านนี้ **คิดลิงก์ที่ควรเป็นเองจากไฟล์ที่เว็บส่ง** ⛔ ไม่ใช้โค้ดของเว็บ
//   ⇒ ชื่อเล่ม OSIS ⇒ ลำดับสารบบ ⇒ รหัสเล่มจาก `api/books.json` ⇒ บทกับข้อต้องมีจริงตาม `ข้อสุดท้าย`
//
// **ตรวจ 4 ข้อ ⇒ กดคำจริงบนหน้าที่สร้างเสร็จ แล้วติ๊กแหล่ง Abbott-Smith หรือ Thayer (คำกรีก) หรือ BDB (คำฮีบรู)**
//   ⭐ Thayer (16 ธ.ค. 2569) ⇒ ต้นทางไม่ได้ทำเครื่องหมายข้อ ⇒ ตัวพ่นหาเองแล้วใส่ชิ้น `ไปข้อ` ⇒ ด่านนี้ตรวจจากชิ้นที่เว็บส่งเหมือนแหล่งอื่น
//     ⇒ ว่าตัวพ่นหาข้อครบและถูกไหม ⇒ ด่านความหมายตรงต้นทางตรวจกับต้นทางแล้ว
//   ① **ลิงก์ครบและตรงข้อ** ⇒ ลิงก์บนการ์ดเรียงตรงกับลิงก์ที่คิดเอง ⇒ ตัวหนังสือของลิงก์ตรงต้นทาง และไปเล่ม บท ข้อ ที่ถูก
//   ② **เลขที่ตามมาก็เป็นลิงก์** ⇒ *Mt 4:24, 14:1* ⇒ 14:1 เป็นลิงก์ ⇒ ⛔ แต่ *Ac 7:51, 2 Co* ⇒ เลข 2 ⛔ เป็นลิงก์
//   ③ **⛔ ลิงก์ไปที่ที่ไม่มี** ⇒ หนังสือนอกสารบบ · LXX เล่มที่เลขบทต่าง · ข้อที่ต้นทางพิมพ์ผิด (*Ja 22:25*) ⇒ ⛔ เป็นลิงก์
//   ④ **กดแล้วเปิดคอลัมน์ใหม่ที่ข้อนั้น ⛔ ไม่พาทั้งหน้าไป** (พี่เอมสั่ง 17 ธ.ค. 2569 *"อ่านไม่สะดุด"*)
//     ⇒ หน้ายังอยู่เล่มเดิม · ที่อยู่ได้คอลัมน์ `p` ของข้อนั้น · การ์ดยังเปิดอยู่ ⇒ กติกาคอลัมน์เต็มตรวจที่ `ด่านเปิดข้อคอลัมน์ใหม่.mjs`
//
// **วิธีพิสูจน์ว่าด่านนี้แดงได้จริง**
//   node tools/ด่านลิงก์ข้อในพจนานุกรม.mjs <ที่อยู่เว็บ> --ทดสอบตัวเอง ⇒ ยัดของพังทีละท่า (`ท่าพัง`) ⇒ ข้อที่คู่กันต้องแดง
//
//   node tools/ด่านลิงก์ข้อในพจนานุกรม.mjs <ที่อยู่เว็บ>
import { chromium } from 'playwright'
import { เส้นทางเว็บ, เปิดคำเดิม } from './หน้าที่ตรวจ.mjs'

const ฐาน = (process.argv[2] || `http://127.0.0.1:5396${เส้นทางเว็บ}`).replace(/\/$/, '')
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')
const รอนานสุด = 30000

/** คำที่กด ⇒ เลือกจากข้อมูลจริง 16 ธ.ค. 2569 ⇒ แต่ละคำมีกรณีพิเศษที่ต้องการ ⇒ ด่านตรวจซ้ำว่ายังมี (`ต้องมี`) */
const AS = { แหล่ง: 'abbott-smith', ชื่อแหล่ง: 'Abbott-Smith', ชั้น: 'คำกรีก', เล่ม: 'MRK' }
const BDB = { แหล่ง: 'bdb', ชื่อแหล่ง: 'BDB', ชั้น: 'คำฮีบรู' }
const TH = { แหล่ง: 'thayer', ชื่อแหล่ง: 'Thayer', ชั้น: 'คำกรีก', เล่ม: 'MRK' }
const คำที่กด = [
  { ...AS, บท: 1, ข้อ: 2, i: 10, ป้าย: 'มาระโก 1:2 ἄγγελος', ต้องมี: ['ไม่มีจริง'] },
  { ...AS, บท: 1, ข้อ: 4, i: 0, ป้าย: 'มาระโก 1:4 γίνομαι', ต้องมี: ['ตามมา'] },
  { ...AS, บท: 2, ข้อ: 26, i: 25, ป้าย: 'มาระโก 2:26 δίδωμι', ต้องมี: ['ตามมา'] },
  { ...AS, บท: 3, ข้อ: 28, i: 0, ป้าย: 'มาระโก 3:28 ἀμήν', ต้องมี: ['สดุดีLXX', 'นอกสารบบ'] },
  { ...TH, บท: 3, ข้อ: 28, i: 0, ป้าย: 'มาระโก 3:28 ἀμήν (Thayer)', ต้องมี: [] },
  { ...BDB, เล่ม: 'GEN', บท: 1, ข้อ: 2, i: 15, ป้าย: 'ปฐมกาล 1:2 רָחַף', ต้องมี: [] },
  { ...BDB, เล่ม: 'GEN', บท: 30, ข้อ: 20, i: 3, ป้าย: 'ปฐมกาล 30:20 זָבַד', ต้องมี: ['ครึ่งข้อ'] },
  { ...BDB, เล่ม: 'JOB', บท: 21, ข้อ: 18, i: 8, ป้าย: 'โยบ 21:18 מֹץ', ต้องมี: ['สะกดอื่น'] },
]

// ---------------------------------------------------------------- คิดลิงก์ที่ควรเป็นเอง
const เล่มOSIS =
  'Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev'.split(
    ' ',
  )
const สะกดอื่น = {
  '1Ki': '1Kgs', Jon: 'Jonah', 'LXX:Ps': 'Ps', Zec: 'Zech', Hosea: 'Hos', Ho: 'Hos', iKgs: '1Kgs', '1cHR': '1Chr',
  Jugd: 'Judg', Ez: 'Ezek', Is: 'Isa', Jb: 'Job', Zp: 'Zeph', Erz: 'Ezra',
}
const บัญชีเล่ม = (await (await fetch(`${ฐาน}/api/books.json`)).json()).เล่ม
if (บัญชีเล่ม.length !== 66) throw new Error(`api/books.json มี ${บัญชีเล่ม.length} เล่ม ⛔ ไม่ใช่ 66 ⇒ เทียบลำดับไม่ได้`)
const รหัสของ = new Map(เล่มOSIS.map((x, i) => [x, บัญชีเล่ม[i]]))

/** คืน { ที่, เหตุ } ⇒ ที่ = ทางที่ควรเป็น หรือ null ⇒ เหตุ = กรณีพิเศษที่เจอ */
function ที่ของosis(o) {
  const m = /^([^.]+)\.(\d+)(?:[.:](\d+))?(![a-z])?(?:-|$)/.exec(o)
  if (!m) return { ที่: null, เหตุ: 'อ่านไม่ออก' }
  const พิเศษ = m[4] ? 'ครึ่งข้อ' : m[1] === 'LXX:Ps' ? 'สดุดีLXX' : สะกดอื่น[m[1]] ? 'สะกดอื่น' : ''
  const ล = รหัสของ.get(สะกดอื่น[m[1]] ?? m[1])
  if (!ล) return { ที่: null, เหตุ: 'นอกสารบบ' }
  const บท = +m[2]
  const ข้อ = m[3] ? +m[3] : null
  const ท้าย = ล.ข้อสุดท้าย?.[บท - 1]
  if (!ท้าย || (ข้อ !== null && ข้อ > ท้าย)) return { ที่: null, เหตุ: 'ไม่มีจริง' }
  return { ที่: { เล่ม: ล, บท, ข้อ }, เหตุ: พิเศษ }
}
const ทาง = (x) => `/read/${x.เล่ม.รหัส}?c=${x.บท}${x.ข้อ ? `&v=${x.ข้อ}` : ''}`

/** ชิ้นของรายการ ⇒ [{ข้อความ, ทาง}] ตามลำดับ + ชุดกรณีพิเศษที่เจอ */
function ลิงก์ที่ควร(ชิ้น) {
  const ออก = []
  const เหตุ = new Set()
  for (let i = 0; i < ชิ้น.length; i++) {
    const c = ชิ้น[i]
    if (!Array.isArray(c) || c[0] !== 'ไปข้อ') continue
    const ข้อความ = Array.isArray(ชิ้น[i + 1]) && ชิ้น[i + 1][0] === 'อ้างข้อ' ? ชิ้น[i + 1][1] : null
    if (ข้อความ === null) continue
    const { ที่, เหตุ: ห } = ที่ของosis(c[1])
    if (ห) เหตุ.add(ห)
    if (!ที่) continue
    ออก.push({ ข้อความ, ทาง: ทาง(ที่) })
    // เลขที่ตามมา ⇒ `, 26` · `, 14:1` ⇒ ⛔ `, 2 Co`
    let หาง = typeof ชิ้น[i + 2] === 'string' ? ชิ้น[i + 2] : ''
    let บท = ที่.บท
    for (;;) {
      const m = /^(,\s*)(\d+)(?::(\d+))?(?![\w:])(?!\s+[A-Za-z])/.exec(หาง)
      if (!m || (!m[3] && ที่.ข้อ === null)) break
      const ใหม่ = m[3] ? { เล่ม: ที่.เล่ม, บท: +m[2], ข้อ: +m[3] } : { เล่ม: ที่.เล่ม, บท, ข้อ: +m[2] }
      const ท้าย = ใหม่.เล่ม.ข้อสุดท้าย?.[ใหม่.บท - 1]
      if (!ท้าย || ใหม่.ข้อ > ท้าย) break
      บท = ใหม่.บท
      เหตุ.add('ตามมา')
      ออก.push({ ข้อความ: m[0].slice(m[1].length), ทาง: ทาง(ใหม่) })
      หาง = หาง.slice(m[0].length)
    }
  }
  return { ออก, เหตุ }
}

// ---------------------------------------------------------------- ของพัง
const ลิงก์ทั้งหมด = '[data-การ์ดคำ] [data-แหล่ง] a[data-ข้อพจนานุกรม]'
const ท่าพัง = {
  ลิงก์กลายเป็นตัวหนังสือ: (ล) => document.querySelectorAll(ล).forEach((a) => a.replaceWith(a.textContent)),
  ลิงก์ผิดข้อ: (ล) => document.querySelectorAll(ล).forEach((a) => a.setAttribute('href', a.getAttribute('href') + '1')),
  เลขที่ตามมาไม่เป็นลิงก์: (ล) =>
    document.querySelectorAll(ล).forEach((a) => {
      // ⭐ Vue วางโหนดว่างคั่นระหว่างชิ้น ⇒ ข้ามโหนดว่างก่อนดูตัวหนังสือข้างหน้า
      let ก่อน = a.previousSibling
      while (ก่อน && !ก่อน.textContent) ก่อน = ก่อน.previousSibling
      if (!/[A-Za-z]/.test(a.textContent) && ก่อน?.nodeType === 3 && /,\s*$/.test(ก่อน.textContent)) a.replaceWith(a.textContent)
    }),
  ลิงก์ไปที่ไม่มี: (ล) => {
    const a = document.querySelector(ล)
    const ใหม่ = a.cloneNode(true)
    ใหม่.setAttribute('href', a.getAttribute('href').replace(/c=\d+/, 'c=22'))
    ใหม่.textContent = 'Ja 22:25'
    a.after(ใหม่)
  },
  พาทั้งหน้าไป: (ล) =>
    document.querySelectorAll(ล).forEach((a) =>
      a.addEventListener(
        'click',
        (e) => {
          e.preventDefault()
          e.stopImmediatePropagation()
          location.assign(a.href)
        },
        true,
      ),
    ),
}

const เบราว์เซอร์ = await chromium.launch()

async function ตรวจคำ(แท็บ, ค, พัง) {
  const ตก = []
  const ที่ = ค.ป้าย
  const การ์ด = await (await fetch(`${ฐาน}/api/card/${ค.เล่ม}/${ค.บท}.json`)).json()
  const กุญแจ = (การ์ด.ชั้น[ค.ชั้น]?.[String(ค.ข้อ)]?.[ค.i] ?? '').split('~')[1]?.replace(/^0+/, '')
  if (!กุญแจ) return [`${ที่} ⇒ ⛔ ไฟล์การ์ดไม่มีเลข Strong ของคำนี้ ⇒ เลือกคำผิด`]
  const ก้อน = await (await fetch(`${ฐาน}/api/lex/${ค.แหล่ง}/${Math.floor(parseInt(กุญแจ, 10) / 100)}.json`)).json()
  const ควร = []
  const เหตุ = new Set()
  for (const ร of ก้อน.คำ[กุญแจ] ?? []) {
    const ล = ลิงก์ที่ควร(ร.ชิ้น)
    ควร.push(...ล.ออก)
    ล.เหตุ.forEach((x) => เหตุ.add(x))
  }
  for (const x of ค.ต้องมี) if (!เหตุ.has(x)) ตก.push(`${ที่} ⇒ ข้อมูลของคำนี้ ⛔ ไม่มีกรณี ${x} แล้ว ⇒ เลือกคำผิด`)

  await แท็บ.goto(`${ฐาน}/read/${ค.เล่ม}?c=${ค.บท}`, { waitUntil: 'networkidle' })
  await เปิดคำเดิม(แท็บ)
  const ปุ่มคำ = แท็บ.locator(`.pk-ชั้นคำ[aria-label$=" ${ค.บท}"] .pk-ข้อคำ[data-ข้อเดิม="${ค.บท}:${ค.ข้อ}"] .pk-คำ`).nth(ค.i)
  await ปุ่มคำ.waitFor({ timeout: รอนานสุด })
  await ปุ่มคำ.scrollIntoViewIfNeeded()
  await ปุ่มคำ.click()
  // ⭐ 18 ธ.ค. 2569 ⇒ พจนานุกรมภาษาอังกฤษเป็นปุ่มกางรายเล่ม ⛔ ช่องติ๊ก ⇒ กดเฉพาะตอนยังพับอยู่
  const ช่อง = แท็บ.locator(`[data-การ์ดคำ] [data-ปุ่มแหล่ง="${ค.แหล่ง}"]`)
  await ช่อง.waitFor({ timeout: รอนานสุด })
  if ((await ช่อง.getAttribute('aria-expanded')) !== 'true') await ช่อง.click()
  await แท็บ.locator(`[data-การ์ดคำ] [data-แหล่ง="${ค.แหล่ง}"] [data-เนื้อ]`).first().waitFor({ timeout: รอนานสุด })
  // ลิงก์ขึ้นหลัง `api/books.json` โหลดเสร็จ ⇒ รอจนจำนวนนิ่ง
  await แท็บ.waitForFunction((ล) => document.querySelectorAll(ล).length > 0, ลิงก์ทั้งหมด, { timeout: รอนานสุด }).catch(() => {})
  if (พัง) await แท็บ.evaluate(ท่าพัง[พัง], ลิงก์ทั้งหมด)

  const ลิงก์ของแหล่ง = `[data-การ์ดคำ] [data-แหล่ง="${ค.แหล่ง}"] a[data-ข้อพจนานุกรม]`
  const จริง = await แท็บ.locator(ลิงก์ของแหล่ง).evaluateAll((xs) =>
    xs.map((a) => ({ ข้อความ: a.textContent, ทาง: new URL(a.href).pathname + new URL(a.href).search })),
  )
  const ปกติ = (t) => t.replace(/^.*?(\/read\/)/, '$1')
  // ① ② ③ ⇒ เทียบทีละตัวตามลำดับ
  const ยาว = Math.max(ควร.length, จริง.length)
  for (let k = 0; k < ยาว; k++) {
    const ค_ = ควร[k]
    const จ = จริง[k]
    if (!จ) {
      const ข้อ_ = /[A-Za-z]/.test(ค_.ข้อความ) ? '①' : '②'
      ตก.push(`${ที่} ⇒ ${ข้อ_} «${ค_.ข้อความ}» ควรเป็นลิงก์ไป ${ค_.ทาง} ⛔ แต่บนการ์ดไม่มีลิงก์ลำดับที่ ${k + 1}`)
      break
    }
    if (!ค_) {
      ตก.push(`${ที่} ⇒ ③ ลิงก์ «${จ.ข้อความ}» ไป ${ปกติ(จ.ทาง)} ⛔ ไม่ควรเป็นลิงก์ (นอกสารบบ · ไม่มีจริง · เกินที่ต้นทางทำเครื่องหมาย)`)
      break
    }
    if (จ.ข้อความ !== ค_.ข้อความ || ปกติ(จ.ทาง) !== ค_.ทาง) {
      const ข้อ_ = /[A-Za-z]/.test(ค_.ข้อความ) ? '①' : '②'
      const ข้อ3 = จ.ข้อความ !== ค_.ข้อความ && /22:25/.test(จ.ข้อความ) ? '③' : ข้อ_
      ตก.push(`${ที่} ⇒ ${ข้อ3} ลิงก์ลำดับ ${k + 1} เป็น «${จ.ข้อความ}» → ${ปกติ(จ.ทาง)} ⛔ ควรเป็น «${ค_.ข้อความ}» → ${ค_.ทาง}`)
      break
    }
  }
  if (!ควร.length) ตก.push(`${ที่} ⇒ ① คิดเองแล้วคำนี้ ⛔ ไม่มีลิงก์เลย ⇒ เลือกคำผิด`)

  // ④ กดแล้วเปิดคอลัมน์ใหม่ ⇒ หน้ายังอยู่ที่เดิม · การ์ดยังเปิด
  if (จริง.length) {
    const ก่อน = new URL(แท็บ.url())
    const [ทางไป, คำถามไป] = ปกติ(จริง[0].ทาง).split('?')
    const ไป = new URLSearchParams(คำถามไป)
    const เล่มไป = ทางไป.split('/').filter(Boolean).pop()
    const คอลัมน์ไป = new RegExp(`(^|,)${เล่มไป}\\.${ไป.get('c')}\\.[A-Z0-9]+\\.${ไป.get('v')}(,|$)`)
    await แท็บ.locator(ลิงก์ของแหล่ง).first().click()
    await แท็บ.waitForFunction((ก) => location.search !== ก, ก่อน.search, { timeout: 5000 }).catch(() => {})
    await แท็บ.waitForTimeout(500)
    const ถึง = new URL(แท็บ.url())
    if (ถึง.pathname !== ก่อน.pathname)
      ตก.push(`${ที่} ⇒ ④ กดลิงก์แรกแล้วทั้งหน้าไปที่ ${ถึง.pathname}${ถึง.search} ⛔ ควรอยู่หน้าเดิมแล้วเปิดคอลัมน์ใหม่`)
    else {
      const ที่เดียวกับหน้า = `/read/${เล่มไป}` === ก่อน.pathname.replace(/^.*?(\/read\/)/, '$1').replace(/\/$/, '') && ไป.get('c') === String(ค.บท)
      if (!ที่เดียวกับหน้า && !คอลัมน์ไป.test(ถึง.searchParams.get('p') || ''))
        ตก.push(`${ที่} ⇒ ④ กดลิงก์แรก (${จริง[0].ข้อความ}) แล้วไม่มีคอลัมน์ ${เล่มไป} ${ไป.get('c')}:${ไป.get('v')} ⇒ p=${ถึง.searchParams.get('p')}`)
      if (!(await แท็บ.locator('[data-การ์ดคำ]').count())) ตก.push(`${ที่} ⇒ ④ กดลิงก์แล้วการ์ดปิด ⛔ ควรเปิดค้างไว้`)
    }
  }
  return ตก
}

async function ตรวจทั้งหมด(พัง) {
  const บริบท = await เบราว์เซอร์.newContext({ viewport: { width: 1280, height: 900 } })
  const แท็บ = await บริบท.newPage()
  const ตก = []
  for (const ค of คำที่กด) {
    const ของ = await ตรวจคำ(แท็บ, ค, พัง).catch((e) => [`${ค.ป้าย} ⇒ ด่านล้มระหว่างตรวจ ⇒ ${String(e.message).split('\n')[0]}`])
    if (!พัง) {
      console.log(`${ของ.length ? '⛔' : '✅'} ${ค.ป้าย}`)
      for (const x of ของ) console.log(`   ${x}`)
    }
    ตก.push(...ของ)
  }
  await บริบท.close()
  return ตก
}

let ล้ม = false
if (ทดสอบตัวเอง) {
  const พิสูจน์ = [
    ['ลิงก์กลายเป็นตัวหนังสือ', '①'],
    ['ลิงก์ผิดข้อ', '①'],
    ['เลขที่ตามมาไม่เป็นลิงก์', '②'],
    ['ลิงก์ไปที่ไม่มี', '③'],
    ['พาทั้งหน้าไป', '④'],
  ]
  for (const [ท่า, ข้อ] of พิสูจน์) {
    const ตก = await ตรวจทั้งหมด(ท่า)
    const จับได้ = ตก.some((x) => x.includes(`⇒ ${ข้อ}`))
    console.log(`${จับได้ ? '✅' : '⛔'} โหมดพิสูจน์ ${ท่า} ⇒ ด่าน${จับได้ ? 'จับได้' : '⛔ จับไม่ได้'}ที่ข้อ ${ข้อ}`)
    if (!จับได้) {
      ล้ม = true
      for (const x of ตก.slice(0, 4)) console.log(`   ${x}`)
    }
  }
  console.log(ล้ม ? '\n⛔ ด่านลิงก์ข้อในพจนานุกรมตาบอดบางท่า' : '\n✅ ด่านลิงก์ข้อในพจนานุกรมยังจับของพังได้ครบทุกท่า')
} else {
  ล้ม = (await ตรวจทั้งหมด(null)).length > 0
  console.log(ล้ม ? '\n⛔ ด่านลิงก์ข้อในพจนานุกรมแดง' : '\n✅ ด่านลิงก์ข้อในพจนานุกรมเขียว')
}
await เบราว์เซอร์.close()
process.exit(ล้ม ? 1 : 0)
