// ด่านตรวจ — **จอคอมแคบวางคอลัมน์ด้วยกติกาเดียวกับมือถือ** (พี่เอมเคาะ 17 ธ.ค. 2569 *"เห็นด้วยกับใช้กติกาเดียวกับมือถือ"*)
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์ ⇒ ท่อ CI แดง
//
// ⭐ ที่มา ⇒ พี่เอม *"ผมอยากให้แม้ใน pc ก็เปิด 2 คอลัมภ์ได้แม้จอเล็กเหมือนในมือถือ"*
//   ⇒ ของเดิม ⇒ จอ 768 ขึ้นไปใช้พื้น 23em ต่อคอลัมน์ ⇒ จอคอมราว 768–950 เปิด 2 ฉบับ ⇒ ซ้อนกันหมด
//   ⇒ กติกาอยู่ที่ `คอมวางไม่ถึงสอง` ใน `app/components/หน้าอ่าน.vue` ⛔ ไม่จดซ้ำที่นี่
//
// **ตรวจ 5 ข้อ** (จอสูง 900)
//   ① จอ 860 TCV + THKJV ⇒ `<html>` มีคลาส `pk-จอคอมแคบ` ⇒ ข้อ 14:30 ของ 2 ฉบับอยู่แถวเดียวกัน ⇒ ⛔ ล้นจอ
//   ② จอ 860 ฉบับเดียว ⇒ ⛔ มีคลาส ⇒ คอลัมน์เดียวยังเป็นของจอกว้าง
//   ③ จอ 1000 TCV + THKJV ⇒ ⛔ มีคลาส ⇒ วางจอกว้างได้ 2 ช่องอยู่แล้ว ⇒ กติกาจอกว้างเดิม
//   ④ จอ 860 เปิด 3 ฉบับ + คอลัมน์คนละที่ ⇒ ⛔ มีคอลัมน์ถูกปิด ⇒ เพดานของมือถือ ⛔ ใช้กับจอคอม
//   ⑤ ลากหน้าต่าง 860 ⇒ 1000 ⇒ 860 ⇒ คลาสตามทุกครั้ง ⇒ และนิ่ง ⛔ สลับไปมาระหว่างรอ
//
// **วิธีพิสูจน์ว่าด่านนี้แดงได้จริง**
//   node tools/ด่านจอคอมแคบ.mjs <ที่อยู่เว็บ> --ทดสอบตัวเอง ⇒ ยัดของพังทีละท่า ⇒ ข้อที่คู่กันต้องแดง
//
//   node tools/ด่านจอคอมแคบ.mjs <ที่อยู่เว็บ>
import { chromium } from 'playwright'
import { เส้นทางเว็บ } from './หน้าที่ตรวจ.mjs'

const ฐาน = (process.argv[2] || `http://127.0.0.1:5396${เส้นทางเว็บ}`).replace(/\/+$/, '')
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')
const รอนานสุด = 30000

const ท่าพัง = {
  // ⇒ กฎจอแคบไม่ตามคลาสของจอคอม ⇒ ฉบับซ้อนกัน
  ซ้อนกัน: { ข้อ: '①', css: 'html.pk-จอคอมแคบ .pk-คอลัมน์ .pk-ช่องทั้งหมด { display: block !important; }' },
  // ⇒ เพดานของมือถือกลับมาใช้กับจอคอม
  ตัดคอลัมน์: {
    ข้อ: '④',
    สคริปต์: () => {
      const อยู่ = new URL(location.href)
      if (อยู่.searchParams.get('t') === 'TCV,THKJV,WEB') {
        อยู่.searchParams.set('t', 'TCV,THKJV')
        history.replaceState(history.state, '', อยู่)
      }
    },
  },
}

const เบราว์เซอร์ = await chromium.launch()

async function เปิด(กว้าง, ทาง, พัง) {
  const บริบท = await เบราว์เซอร์.newContext({ viewport: { width: กว้าง, height: 900 } })
  if (พัง?.css)
    await บริบท.addInitScript((css) => document.addEventListener('DOMContentLoaded', () => {
      const s = document.createElement('style')
      s.textContent = css
      document.head.append(s)
    }), พัง.css)
  const แท็บ = await บริบท.newPage()
  await แท็บ.goto(`${ฐาน}${ทาง}`, { waitUntil: 'domcontentloaded' })
  await แท็บ.locator('.pk-ตัวบท [data-ข้อ]').first().waitFor({ timeout: รอนานสุด })
  await แท็บ.waitForTimeout(2500)
  if (พัง?.สคริปต์) {
    await แท็บ.evaluate(พัง.สคริปต์)
    await แท็บ.waitForTimeout(300)
  }
  return { บริบท, แท็บ }
}

const มีคลาส = (แท็บ) => แท็บ.evaluate(() => document.documentElement.classList.contains('pk-จอคอมแคบ'))
const ช่องของข้อ = (แท็บ) =>
  แท็บ.evaluate(() =>
    [...document.querySelectorAll('.pk-ตัวบท .pk-ข้อ[data-ข้อ="14:30"] .pk-ช่องทั้งหมด > .pk-ช่องฉบับ')]
      .filter((x) => x.getClientRects().length)
      .map((x) => {
        const ก = x.getBoundingClientRect()
        return { ซ้าย: ก.left, บน: ก.top, ขวา: ก.right }
      }),
  )
const ล้นจอ = (แท็บ) => แท็บ.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)

async function ตรวจทั้งหมด(พัง) {
  const ตก = []
  const ทาง2 = '/read/MRK?c=14&v=29&t=TCV,THKJV'
  try {
    // ①
    {
      const { บริบท, แท็บ } = await เปิด(860, ทาง2, พัง)
      if (!(await มีคลาส(แท็บ))) ตก.push('① จอ 860 สองฉบับ ⇒ ⛔ ไม่ได้ใช้กติกาจอแคบ (ไม่มีคลาส pk-จอคอมแคบ)')
      const ช = await ช่องของข้อ(แท็บ)
      if (ช.length !== 2) ตก.push(`① จอ 860 ⇒ ข้อ 14:30 เห็น ${ช.length} ช่อง ⛔ ไม่ใช่ 2`)
      else if (Math.abs(ช[0].บน - ช[1].บน) > 2 || ช[1].ซ้าย < ช[0].ขวา - 1)
        ตก.push(`① จอ 860 ⇒ 2 ฉบับ ⛔ อยู่แถวเดียวกัน (บน ${Math.round(ช[0].บน)} กับ ${Math.round(ช[1].บน)})`)
      const ล้น = await ล้นจอ(แท็บ)
      if (ล้น > 1) ตก.push(`① จอ 860 ⇒ หน้าล้นจอแนวนอน ${ล้น} จุด`)
      await บริบท.close()
    }
    if (พัง) return ตก.concat(พัง.ข้อ === '④' ? await ตรวจข้อสี่(พัง) : [])
    // ②
    {
      const { บริบท, แท็บ } = await เปิด(860, '/read/MRK?c=14&v=29&t=TCV')
      if (await มีคลาส(แท็บ)) ตก.push('② จอ 860 ฉบับเดียว ⇒ ⛔ ไม่ควรเปลี่ยนเป็นกติกาจอแคบ')
      await บริบท.close()
    }
    // ③
    {
      const { บริบท, แท็บ } = await เปิด(1000, ทาง2)
      if (await มีคลาส(แท็บ)) ตก.push('③ จอ 1000 สองฉบับ ⇒ วางจอกว้างได้อยู่แล้ว ⛔ ไม่ควรเปลี่ยนเป็นกติกาจอแคบ')
      const ช = await ช่องของข้อ(แท็บ)
      if (ช.length !== 2 || Math.abs(ช[0].บน - ช[1].บน) > 2) ตก.push('③ จอ 1000 ⇒ 2 ฉบับ ⛔ อยู่แถวเดียวกัน')
      await บริบท.close()
    }
    ตก.push(...(await ตรวจข้อสี่()))
    // ⑤
    {
      const { บริบท, แท็บ } = await เปิด(860, ทาง2)
      const ลำดับ = []
      for (const ก of [1000, 860]) {
        await แท็บ.setViewportSize({ width: ก, height: 900 })
        await แท็บ.waitForTimeout(1500)
        const ค่า = []
        for (let i = 0; i < 10; i++) {
          ค่า.push(await มีคลาส(แท็บ))
          await แท็บ.waitForTimeout(100)
        }
        if (new Set(ค่า).size > 1) ตก.push(`⑤ จอ ${ก} ⇒ คลาสสลับไปมา (${ค่า.map((x) => (x ? 1 : 0)).join('')})`)
        ลำดับ.push(ค่า.at(-1))
      }
      if (ลำดับ[0] !== false || ลำดับ[1] !== true) ตก.push(`⑤ ลากหน้าต่าง 1000 ⇒ 860 ⇒ คลาส ${ลำดับ.join(' ⇒ ')} ⛔ ไม่ใช่ false ⇒ true`)
      await บริบท.close()
    }
  } catch (e) {
    ตก.push(`ด่านล้มระหว่างตรวจ ⇒ ${String(e.message).split('\n')[0]}`)
  }
  return ตก
}

// ④ ⇒ ⛔ มีคอลัมน์ถูกปิด
async function ตรวจข้อสี่(พัง) {
  const ตก = []
  const { บริบท, แท็บ } = await เปิด(860, '/read/MRK?c=14&v=29&p=LUK.22.TCV.31&t=TCV,THKJV,WEB', พัง)
  const อยู่ = new URL(แท็บ.url())
  if (อยู่.searchParams.get('t') !== 'TCV,THKJV,WEB') ตก.push(`④ จอ 860 เปิด 3 ฉบับ ⇒ เหลือ t=${อยู่.searchParams.get('t')} ⇒ ⛔ คอลัมน์ถูกปิด`)
  if (!อยู่.searchParams.get('p')) ตก.push('④ จอ 860 ⇒ คอลัมน์คนละที่ถูกปิด')
  await บริบท.close()
  return ตก
}

let ล้ม = false
if (ทดสอบตัวเอง) {
  for (const [ท่า, พัง] of Object.entries(ท่าพัง)) {
    const ตก = await ตรวจทั้งหมด(พัง)
    const จับได้ = ตก.some((x) => x.startsWith(พัง.ข้อ))
    console.log(`${จับได้ ? '✅' : '⛔'} โหมดพิสูจน์ ${ท่า} ⇒ ด่าน${จับได้ ? 'จับได้' : '⛔ จับไม่ได้'}ที่ข้อ ${พัง.ข้อ}`)
    if (!จับได้) ล้ม = true
  }
} else {
  const ตก = await ตรวจทั้งหมด()
  for (const x of ตก) console.log(`⛔ ${x}`)
  if (ตก.length) ล้ม = true
  else console.log('✅ จอคอมแคบใช้กติกาจอแคบ ⇒ 2 ฉบับข้างกัน · ฉบับเดียวกับจอ 1000 ไม่เปลี่ยน · ไม่ปิดคอลัมน์ · ลากหน้าต่างแล้วนิ่ง ครบ 5 ข้อ')
}
await เบราว์เซอร์.close()
process.exit(ล้ม ? 1 : 0)
