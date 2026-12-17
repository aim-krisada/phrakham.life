// ด่านตรวจ — **คอลัมน์คำกรีกคนละที่ต้องหน้าตาเหมือนคอลัมน์คำกรีกของหน้า** (พี่เอมแจ้ง 17 ธ.ค. 2569 ⇒ ยน.10 ข้าง มก.14)
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์ ⇒ ท่อ CI แดง
//
// ⭐ หน้าที่ตรวจ ⇒ `/read/MRK?c=14&v=29&p=JHN.10.TCV.4,JHN.10.SBLGNT.4&t=TCV,SBLGNT` (ลิงก์ที่พี่เอมส่งมา) ⇒ จอ 2000
//   ⇒ ซ่อนตัวกรีก · เปิดจุดคั่น · เปิดสัญลักษณ์กาล ⇒ ค่าเดียวกับที่พี่เอมตั้งไว้ตอนเห็นปัญหา
//
// **ตรวจ 3 ข้อ**
//   ① คอลัมน์ ยน.10 มีเครื่องหมายของ Levinsohn (`data-ลค`) และสัญลักษณ์กาล (`.pk-กาล`) ⇒ ⚠️ ของเดิมมีแต่คำกับคำแปล
//   ② แผ่นเฟืองของคอลัมน์ ยน.10 ทึบ ⇒ จิ้มทั่วแผ่นแล้วของบนสุดต้องเป็นของในแผ่นทุกจุด ⇒ ⚠️ ของเดิมปุ่มคำทะลุขึ้นมา 58 จุด
//      ⇒ และแผ่นมีสวิตช์สัญลักษณ์กาลกับเครื่องหมายช่วยอ่าน
//   ③ ไฟล์คำของ ยน.10 มาช้า 1.5 วินาที ⇒ จุดคั่นคำยังขึ้น ⇒ ⚠️ ของเดิม 0 คำ
//
// **วิธีพิสูจน์ว่าด่านนี้แดงได้จริง**
//   node tools/ด่านคอลัมน์กรีกคนละที่.mjs <ที่อยู่เว็บ> --ทดสอบตัวเอง ⇒ ยัดของพังทีละท่า ⇒ ข้อที่คู่กันต้องแดง
//
//   node tools/ด่านคอลัมน์กรีกคนละที่.mjs <ที่อยู่เว็บ>
import { chromium } from 'playwright'
import { เส้นทางเว็บ } from './หน้าที่ตรวจ.mjs'

const ฐาน = (process.argv[2] || `http://127.0.0.1:5396${เส้นทางเว็บ}`).replace(/\/+$/, '')
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')
const ทาง = '/read/MRK?c=14&v=29&p=JHN.10.TCV.4,JHN.10.SBLGNT.4&t=TCV,SBLGNT'
const มุม = { ภาษาเดิม: true, แสดงตัวเดิม: false, จุดคั่นคำ: true, สัญลักษณ์กาล: true }
const รอนานสุด = 30000

const ท่าพัง = {
  ไม่มีเครื่องหมาย: `.pk-คำเดิมเทียบ .pk-กาล { display: none !important; }`,
  หัวไม่อยู่เหนือเนื้อ: `.pk-ตอนเทียบ .pk-หัวช่อง { z-index: auto !important; }`,
}

const เบราว์เซอร์ = await chromium.launch()

async function เปิด(พัง, หน่วง = 0) {
  const บริบท = await เบราว์เซอร์.newContext({ viewport: { width: 2000, height: 1100 } })
  await บริบท.addInitScript((v) => localStorage.setItem('phrakham.view', JSON.stringify(v)), มุม)
  if (พัง) await บริบท.addInitScript((css) => document.addEventListener('DOMContentLoaded', () => {
    const s = document.createElement('style')
    s.textContent = css
    document.head.append(s)
  }), ท่าพัง[พัง])
  const แท็บ = await บริบท.newPage()
  if (หน่วง) await แท็บ.route(/\/JHN\/10\.json/, async (r) => {
    await new Promise((ส) => setTimeout(ส, หน่วง))
    await r.continue()
  })
  await แท็บ.goto(`${ฐาน}${ทาง}`, { waitUntil: 'domcontentloaded' })
  await แท็บ.locator('.pk-คำเดิมเทียบ .pk-คำ').first().waitFor({ timeout: รอนานสุด })
  await แท็บ.waitForTimeout(2500)
  return { บริบท, แท็บ }
}

async function ตรวจทั้งหมด(พัง) {
  const ตก = []
  try {
    const { บริบท, แท็บ } = await เปิด(พัง)
    // ①
    const นับ = await แท็บ.evaluate(() => {
      const ส = document.querySelector('.pk-คำเดิมเทียบ')
      return {
        ลค: ส.querySelectorAll('.pk-คำ[data-ลค]').length,
        กาล: [...ส.querySelectorAll('.pk-กาล')].filter((x) => x.getClientRects().length).length,
      }
    })
    if (!นับ.ลค) ตก.push('① คอลัมน์ ยน.10 ⛔ ไม่มีเครื่องหมายของ Levinsohn เลย (data-ลค)')
    if (!นับ.กาล) ตก.push('① คอลัมน์ ยน.10 ⛔ ไม่มีสัญลักษณ์กาลที่ตาเห็นเลย ทั้งที่เปิดสวิตช์อยู่')
    // ②
    const เฟือง = แท็บ.locator('section.pk-ตอนเทียบ [data-ปุ่ม="เครื่องมือภาษาเดิม"]').first()
    await เฟือง.click()
    const แผ่น = แท็บ.locator('.pk-แผงคำเดิม')
    await แผ่น.waitFor({ timeout: รอนานสุด })
    await แท็บ.waitForTimeout(500)
    const ทะลุ = await แท็บ.evaluate(() => {
      const ผ = document.querySelector('.pk-แผงคำเดิม')
      const ก = ผ.getBoundingClientRect()
      let n = 0
      for (let y = ก.top + 10; y < ก.bottom; y += 20)
        for (let x = ก.left + 10; x < ก.right; x += 40) if (!ผ.contains(document.elementFromPoint(x, y))) n++
      return n
    })
    if (ทะลุ) ตก.push(`② แผ่นเฟืองของคอลัมน์ ยน.10 โปร่ง ⇒ ของข้างหลังทะลุขึ้นมา ${ทะลุ} จุด`)
    const ในแผ่น = await แผ่น.innerText()
    for (const x of ['สัญลักษณ์กาล', 'เครื่องหมายช่วยอ่าน'])
      if (!ในแผ่น.includes(x)) ตก.push(`② แผ่นเฟืองของคอลัมน์ ยน.10 ⛔ ไม่มี "${x}"`)
    await บริบท.close()
    // ③
    if (!พัง) {
      const ช้า = await เปิด(null, 1500)
      await ช้า.แท็บ.waitForTimeout(2000)
      const จุด = await ช้า.แท็บ.evaluate(() => {
        const ทั้งหมด = document.querySelectorAll('.pk-คำเดิมเทียบ .pk-คำ')
        return { มี: document.querySelectorAll('.pk-คำเดิมเทียบ .pk-คำ[data-จุด]').length, ทั้งหมด: ทั้งหมด.length }
      })
      if (จุด.มี < จุด.ทั้งหมด / 2) ตก.push(`③ ไฟล์ ยน.10 มาช้า ⇒ จุดคั่นขึ้นแค่ ${จุด.มี} จาก ${จุด.ทั้งหมด} คำ`)
      await ช้า.บริบท.close()
    }
  } catch (e) {
    ตก.push(`ด่านล้มระหว่างตรวจ ⇒ ${String(e.message).split('\n')[0]}`)
  }
  return ตก
}

let ล้ม = false
if (ทดสอบตัวเอง) {
  for (const [ท่า, ข้อ] of [
    ['ไม่มีเครื่องหมาย', '①'],
    ['หัวไม่อยู่เหนือเนื้อ', '②'],
  ]) {
    const ตก = await ตรวจทั้งหมด(ท่า)
    const จับได้ = ตก.some((x) => x.startsWith(ข้อ))
    console.log(`${จับได้ ? '✅' : '⛔'} โหมดพิสูจน์ ${ท่า} ⇒ ด่าน${จับได้ ? 'จับได้' : '⛔ จับไม่ได้'}ที่ข้อ ${ข้อ}`)
    if (!จับได้) ล้ม = true
  }
} else {
  const ตก = await ตรวจทั้งหมด()
  for (const x of ตก) console.log(`⛔ ${x}`)
  if (ตก.length) ล้ม = true
  else console.log('✅ คอลัมน์คำกรีกคนละที่ ⇒ มีเครื่องหมายและกาล · แผ่นเฟืองทึบ · จุดคั่นขึ้นแม้ไฟล์มาช้า ครบ 3 ข้อ')
}
await เบราว์เซอร์.close()
process.exit(ล้ม ? 1 : 0)
