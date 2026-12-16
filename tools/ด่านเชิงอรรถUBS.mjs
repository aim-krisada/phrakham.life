// ด่านตรวจ — **รหัสในตัวหนังสือของ UBS บนการ์ดคำ** ⇒ เชิงอรรถกดดูได้ · ⛔ รหัสดิบค้างบนจอ (พี่เอมสั่ง 16 ธ.ค. 2569)
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์ ⇒ ท่อ CI แดง
//
// ⭐ ที่มา ⇒ พี่เอมเห็น *"to believe something to be true … trusted{N:001}"* บนการ์ด ⇒ ถามว่า *"ทำไมมี {N:001}"*
//   ⇒ `{N:001}` คือเชิงอรรถของ UBS ⇒ ยังมี `{L:…}` `{D:…}` `{S:…}` `{A:…}` ค้างแบบเดียวกัน ⇒ เหตุผลของแต่ละรหัสอยู่หัว `app/utils/ข้อความUBS.ts`
//
// **ด่านนี้ตรวจ 5 ข้อ ⇒ กดคำจริงบนหน้าที่สร้างเสร็จ** ⇒ คำที่กดเลือกจากข้อมูลจริงที่มีรหัสแต่ละแบบ (`คำที่กด`)
//   ① **⛔ รหัสดิบค้างบนการ์ด** ⇒ ตัวหนังสือในส่วน UBS ⛔ มี `{X:` สักตัว
//   ② **ตัวหนังสือครบตามไฟล์ที่เว็บส่ง** ⇒ ท่อนระหว่างรหัสทุกท่อนของคำนิยามอยู่บนการ์ดตามลำดับ ⇒ แปลงรหัสแล้ว ⛔ ทำเนื้อหาหาย
//   ③ **เชิงอรรถเป็นปุ่มจริง** ⇒ `<button>` ชื่อที่หูได้ยิน *เชิงอรรถ n* · `aria-expanded` · `aria-controls` ชี้ที่กาง
//      ⇒ การ์ดเพิ่งขึ้น ⇒ ข้อความเชิงอรรถซ่อน ⇒ กด ⇒ เห็น และตัวหนังสือครบตามไฟล์ ⇒ กดซ้ำ ⇒ พับ
//   ④ **ข้อพระคัมภีร์เป็นลิงก์ไปข้อนั้น** ⇒ `{S:04100100900001}` ⇒ `/read/MRK?c=1&v=9` ⇒ เล่มคิดจากลำดับใน `api/books.json` เอง ⛔ ไม่ใช้โค้ดของเว็บ
//   ⑤ **ฝั่งฮีบรูด้วย** ⇒ ปฐมกาล 9:21 ⇒ เชิงอรรถที่มี `{A:…}`
//
// **วิธีพิสูจน์ว่าด่านนี้แดงได้จริง**
//   node tools/ด่านเชิงอรรถUBS.mjs <ที่อยู่เว็บ> --ทดสอบตัวเอง
//   ⇒ ยัดของพังทีละท่า ⇒ ข้อที่คู่กันต้องแดงทุกท่า (รายชื่ออยู่ที่ `ท่าพัง`)
//
//   node tools/ด่านเชิงอรรถUBS.mjs <ที่อยู่เว็บ>
import { chromium } from 'playwright'
import { เส้นทางเว็บ, เปิดคำเดิม } from './หน้าที่ตรวจ.mjs'

const ฐาน = (process.argv[2] || `http://127.0.0.1:5396${เส้นทางเว็บ}`).replace(/\/$/, '')
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')
const รอนานสุด = 30000

/** คำที่กด ⇒ เลือกจากข้อมูลจริง 16 ธ.ค. 2569 ⇒ ด่านตรวจซ้ำว่าคำนั้นยังมีรหัสแบบที่ต้องการ ⇒ ⛔ มี ⇒ แดงว่าเลือกคำผิด */
const คำที่กด = [
  { เล่ม: 'MRK', บท: 1, ข้อ: 2, i: 10, แหล่ง: 'ubs-grc', ต้องมี: ['N', 'L', 'D'], ป้าย: 'มาระโก 1:2 ἄγγελος' },
  { เล่ม: 'MRK', บท: 1, ข้อ: 9, i: 1, แหล่ง: 'ubs-grc', ต้องมี: ['N', 'S'], ป้าย: 'มาระโก 1:9 γίνομαι' },
  { เล่ม: 'GEN', บท: 9, ข้อ: 21, i: 4, แหล่ง: 'ubs-hbo', ต้องมี: ['N', 'A'], ป้าย: 'ปฐมกาล 9:21 יַיִן' },
]

const ท่าพัง = {
  รหัสดิบกลับมา: () => {
    const p = document.querySelector('[data-การ์ดคำ] [data-ความหมายในข้อนี้] [data-เนื้อ] p:nth-of-type(2)')
    p?.append(document.createTextNode('{N:001}'))
  },
  ตัวหนังสือหาย: () => {
    const p = document.querySelector('[data-การ์ดคำ] [data-ความหมายในข้อนี้] [data-เนื้อ] p:nth-of-type(2)')
    if (p) p.textContent = p.textContent.slice(0, 10)
  },
  ปุ่มกลายเป็นตัวหนังสือ: () =>
    document.querySelectorAll('[data-การ์ดคำ] [data-ปุ่มเชิงอรรถUBS]').forEach((x) => {
      const s = document.createElement('sup')
      s.textContent = x.textContent
      x.replaceWith(s)
    }),
  เชิงอรรถกางแต่แรก: () => {
    const s = document.createElement('style')
    s.textContent = '[data-เชิงอรรถUBS] { display: block !important }'
    document.head.append(s)
  },
  ลิงก์ผิดข้อ: () =>
    document.querySelectorAll('[data-การ์ดคำ] [data-ข้อUBS]').forEach((a) => a.setAttribute('href', a.getAttribute('href').replace(/v=\d+/, 'v=99'))),
}

const เบราว์เซอร์ = await chromium.launch()
const บัญชีเล่ม = await (await fetch(`${ฐาน}/api/books.json`)).json()
const รหัสเล่ม = บัญชีเล่ม.เล่ม.map((x) => x.รหัส)

/** ท่อนระหว่างรหัส ⇒ ตัวหนังสือที่ต้องอยู่บนการ์ดตามลำดับ ⇒ ตัดช่องว่างหัวท้ายแต่ละท่อน */
const ท่อนนอกรหัส = (t) =>
  t
    .split(/\{[A-Z]:[^{}]*\}/)
    .map((x) => x.trim())
    .filter(Boolean)
const เรียงอยู่ = (ข้อความ, ท่อน) => {
  let ที่ = 0
  for (const x of ท่อน) {
    const j = ข้อความ.indexOf(x, ที่)
    if (j < 0) return x
    ที่ = j + x.length
  }
  return null
}
/** `{S:04100100900001}` ⇒ ที่อยู่ที่ต้องเป็น ⇒ คิดเองจากลำดับเล่มของเว็บ */
const ที่อยู่ของS = (ค่า) => {
  const m = /^(\d{3})(\d{3})(\d{3})/.exec(ค่า)
  return m ? `/read/${รหัสเล่ม[Number(m[1]) - 1]}?c=${Number(m[2])}&v=${Number(m[3])}` : null
}

async function ตรวจคำ(แท็บ, ค, พัง) {
  const ตก = []
  const ที่ = ค.ป้าย
  // ข้อมูลที่เว็บส่ง ⇒ ไฟล์การ์ดของบท ⇒ รหัส UBS ของคำ ⇒ ก้อนความหมาย
  const การ์ด = await (await fetch(`${ฐาน}/api/card/${ค.เล่ม}/${ค.บท}.json`)).json()
  const ชั้น = ค.แหล่ง === 'ubs-grc' ? 'คำกรีก' : 'คำฮีบรู'
  const ช่อง = (การ์ด.ชั้น[ชั้น]?.[String(ค.ข้อ)]?.[ค.i] ?? '').split('~')
  const รหัส = ช่อง[3]
  if (!รหัส) return [`${ที่} ⇒ ⛔ ไฟล์การ์ดไม่มีรหัส UBS ของคำนี้ ⇒ เลือกคำผิด`]
  const ก้อน = await (await fetch(`${ฐาน}/api/lex/${ค.แหล่ง}/${Math.floor(Number(รหัส) / 1e8)}.json`)).json()
  const ของ = ก้อน.คำ[รหัส]
  const ทั้งหมด = [ของ.น, ...ของ.ก, ...Object.values(ของ.ช ?? {})].join(' ')
  for (const x of ค.ต้องมี) if (!new RegExp(`\\{${x}:`).test(ทั้งหมด)) ตก.push(`${ที่} ⇒ ข้อมูลของคำนี้ ⛔ ไม่มีรหัส {${x}:} แล้ว ⇒ เลือกคำผิด`)

  await แท็บ.goto(`${ฐาน}/read/${ค.เล่ม}?c=${ค.บท}`, { waitUntil: 'networkidle' })
  await เปิดคำเดิม(แท็บ)
  const ก้อนของบท = `.pk-ชั้นคำ[aria-label$=" ${ค.บท}"]`
  const ปุ่มคำ = แท็บ.locator(`${ก้อนของบท} .pk-ข้อคำ[data-ข้อเดิม="${ค.บท}:${ค.ข้อ}"] .pk-คำ`).nth(ค.i)
  await ปุ่มคำ.waitFor({ timeout: รอนานสุด })
  await ปุ่มคำ.scrollIntoViewIfNeeded()
  await ปุ่มคำ.click()
  const ส่วน = แท็บ.locator('[data-การ์ดคำ] [data-ความหมายในข้อนี้]')
  const ขึ้น = await ส่วน
    .locator('[data-เนื้อ]')
    .waitFor({ timeout: รอนานสุด })
    .then(() => true)
    .catch(() => false)
  if (!ขึ้น) return [...ตก, `${ที่} ⇒ กดแล้วความหมาย UBS ⛔ ไม่ขึ้นภายใน ${รอนานสุด / 1000} วินาที`]
  if (พัง) await แท็บ.evaluate(ท่าพัง[พัง])

  // ① ⛔ รหัสดิบ
  const ตาเห็น = await ส่วน.locator('[data-เนื้อ]').innerText()
  const ดิบ = /\{[A-Z]:[^}]*\}?/.exec(ตาเห็น)
  if (ดิบ) ตก.push(`${ที่} ⇒ ① รหัสดิบ «${ดิบ[0].slice(0, 30)}» ค้างบนการ์ด`)
  // ② ตัวหนังสือครบ
  const หาย = เรียงอยู่(ตาเห็น, [...ท่อนนอกรหัส(ของ.ก.join('; ')), ...ท่อนนอกรหัส(ของ.น)])
  if (หาย) ตก.push(`${ที่} ⇒ ② ตัวหนังสือบนการ์ดไม่ครบตามไฟล์ ⇒ หา «${หาย.slice(0, 40)}» ไม่เจอ`)

  // ③ เชิงอรรถ
  const อ้าง = [...new Set([...`${ของ.น} ${ของ.ก.join(' ')}`.matchAll(/\{N:(\d+)\}/g)].map((m) => String(Number(m[1]))))].filter(
    (n) => ของ.ช?.[n] !== undefined,
  )
  if (!อ้าง.length) ตก.push(`${ที่} ⇒ ③ ข้อมูล ⛔ ไม่มีเชิงอรรถที่คำนิยามอ้าง ⇒ เลือกคำผิด`)
  for (const n of อ้าง) {
    const ปุ่ม = ส่วน.locator(`button[data-ปุ่มเชิงอรรถUBS="${n}"]`).first()
    if (!(await ปุ่ม.count())) {
      ตก.push(`${ที่} ⇒ ③ เชิงอรรถ ${n} ⛔ ไม่มีปุ่มให้กด`)
      continue
    }
    const ชื่อ = await ปุ่ม.evaluate((b) => b.getAttribute('aria-label'))
    if (ชื่อ !== `เชิงอรรถ ${n}`) ตก.push(`${ที่} ⇒ ③ ชื่อที่หูได้ยินของปุ่ม «${ชื่อ}» ⛔ ควรเป็น «เชิงอรรถ ${n}»`)
    const ชี้ = await ปุ่ม.getAttribute('aria-controls')
    const กาง = แท็บ.locator(`[id="${ชี้}"]`)
    if (!ชี้ || !(await กาง.count())) {
      ตก.push(`${ที่} ⇒ ③ ปุ่มเชิงอรรถ ${n} ⛔ ไม่ชี้ไปที่กาง (aria-controls)`)
      continue
    }
    if ((await ปุ่ม.getAttribute('aria-expanded')) !== 'false' || (await กาง.isVisible()))
      ตก.push(`${ที่} ⇒ ③ เชิงอรรถ ${n} กางอยู่ตั้งแต่การ์ดขึ้น ⛔ ควรซ่อนไว้ก่อน`)
    await ปุ่ม.click()
    if ((await ปุ่ม.getAttribute('aria-expanded')) !== 'true' || !(await กาง.isVisible()))
      ตก.push(`${ที่} ⇒ ③ กดเชิงอรรถ ${n} แล้ว ⛔ ไม่กาง`)
    const ในเชิงอรรถ = await กาง.innerText()
    const หายใน = เรียงอยู่(ในเชิงอรรถ, ท่อนนอกรหัส(ของ.ช[n]))
    if (หายใน) ตก.push(`${ที่} ⇒ ③ ข้อความเชิงอรรถ ${n} ไม่ครบตามไฟล์ ⇒ หา «${หายใน.slice(0, 40)}» ไม่เจอ`)
    if (/\{[A-Z]:/.test(ในเชิงอรรถ)) ตก.push(`${ที่} ⇒ ① รหัสดิบค้างในเชิงอรรถ ${n}`)
    // ④ ข้อพระคัมภีร์ในเชิงอรรถ
    const ควรเป็น = [...ของ.ช[n].matchAll(/\{S:(\d+)\}/g)].map((m) => ที่อยู่ของS(m[1]))
    const ลิงก์ = await กาง.locator('a[data-ข้อUBS]').evaluateAll((xs) => xs.map((a) => new URL(a.href).pathname + new URL(a.href).search))
    for (const [k, ควร] of ควรเป็น.entries())
      if (!ลิงก์[k]?.endsWith(ควร)) ตก.push(`${ที่} ⇒ ④ ลิงก์ข้อพระคัมภีร์ลำดับ ${k + 1} เป็น «${ลิงก์[k] ?? 'ไม่มี'}» ⛔ ควรลงท้าย «${ควร}»`)
    await ปุ่ม.click()
    if (await กาง.isVisible()) ตก.push(`${ที่} ⇒ ③ กดเชิงอรรถ ${n} ซ้ำแล้ว ⛔ ไม่พับ`)
  }
  return ตก
}

async function ตรวจทั้งหมด(พัง) {
  const บริบท = await เบราว์เซอร์.newContext({ viewport: { width: 1280, height: 900 } })
  const แท็บ = await บริบท.newPage()
  const ตก = []
  for (const ค of คำที่กด) {
    const ของ = await ตรวจคำ(แท็บ, ค, พัง).catch((e) => [`${ค.ป้าย} ⇒ ด่านล้มระหว่างตรวจ ⇒ ${String(e.message).split('\n')[0]}`])
    if (!พัง) console.log(`${ของ.length ? '⛔' : '✅'} ${ค.ป้าย}`)
    if (!พัง) for (const x of ของ) console.log(`   ${x}`)
    ตก.push(...ของ)
  }
  await บริบท.close()
  return ตก
}

let ล้ม = false
if (ทดสอบตัวเอง) {
  const พิสูจน์ = [
    ['รหัสดิบกลับมา', '① รหัสดิบ'],
    ['ตัวหนังสือหาย', '② ตัวหนังสือบนการ์ดไม่ครบ'],
    ['ปุ่มกลายเป็นตัวหนังสือ', '③ เชิงอรรถ 1 ⛔ ไม่มีปุ่ม'],
    ['เชิงอรรถกางแต่แรก', 'กางอยู่ตั้งแต่การ์ดขึ้น'],
    ['ลิงก์ผิดข้อ', '④ ลิงก์ข้อพระคัมภีร์'],
  ]
  for (const [ท่า, คำ] of พิสูจน์) {
    const ตก = await ตรวจทั้งหมด(ท่า)
    const จับได้ = ตก.some((x) => x.includes(คำ))
    console.log(`${จับได้ ? '✅' : '⛔'} โหมดพิสูจน์ ${ท่า} ⇒ ด่าน${จับได้ ? 'จับได้' : '⛔ จับไม่ได้'}`)
    if (!จับได้) {
      ล้ม = true
      for (const x of ตก.slice(0, 4)) console.log(`   ${x}`)
    }
  }
  console.log(ล้ม ? '\n⛔ ด่านเชิงอรรถ UBS ตาบอดบางท่า' : '\n✅ ด่านเชิงอรรถ UBS ยังจับของพังได้ครบทุกท่า')
} else {
  ล้ม = (await ตรวจทั้งหมด(null)).length > 0
  console.log(ล้ม ? '\n⛔ ด่านเชิงอรรถ UBS แดง' : '\n✅ ด่านเชิงอรรถ UBS เขียว')
}
await เบราว์เซอร์.close()
process.exit(ล้ม ? 1 : 0)
