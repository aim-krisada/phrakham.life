// ด่านตรวจ — **ข้อพระคัมภีร์ในเรื่องเล่าเป็นลิงก์ ⇒ กดแล้วของที่อ่านอยู่ ⛔ หาย** (พี่เอมสั่ง 17 ธ.ค. 2569 *"ทำที่เหลือ"*)
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์ ⇒ ท่อ CI แดง
//
// ⭐ กติกาว่าอะไรเป็นลิงก์อยู่หัวไฟล์ `app/utils/ข้อในเรื่องเล่า.ts` ⛔ ไม่จดซ้ำที่นี่ ⇒ ด่านนี้ดูของบนหน้าจริงเท่านั้น
//
// **ตรวจ 4 ข้อ**
//   ① หน้าบทความ มก.12:28-37 ⇒ เชิงอรรถมีลิงก์ครบตามรายการ `ควรมี` ⇒ เปิดแท็บใหม่ (`target=_blank` · `rel=noopener`)
//   ② ⛔ ลิงก์ผิดข้อ ⇒ *"นับเป็นสดุดี 109:1"* (เลขของฉบับกรีก) ⛔ เป็นลิงก์ ⇒ ตัวหนังสือของเชิงอรรถทุกอันตรงกับไฟล์เรื่องทุกตัว
//   ③ หน้าบทความ มก.12:38-44 ⇒ *1 ซามูเอล 16:7* เป็นลิงก์ ⇒ ชื่อเล่มที่ขึ้นต้นด้วยเลข
//   ④ หน้าอ่าน มก.12 ⇒ เปิดแผ่นเรื่องเล่า ⇒ กด *เฉลยธรรมบัญญัติ 6:4-5* ⇒ เปิดคอลัมน์ใหม่ที่ DEU 6:4 ⇒ ฉบับในตารางยังอยู่ · แผ่นยังเปิด
//
// **วิธีพิสูจน์ว่าด่านนี้แดงได้จริง**
//   node tools/ด่านข้อในเรื่องเล่า.mjs <ที่อยู่เว็บ> --ทดสอบตัวเอง ⇒ ยัดของพังทีละท่า ⇒ ข้อที่คู่กันต้องแดง
//
//   node tools/ด่านข้อในเรื่องเล่า.mjs <ที่อยู่เว็บ>
import { chromium } from 'playwright'
import { เส้นทางเว็บ } from './หน้าที่ตรวจ.mjs'

const ฐาน = (process.argv[2] || `http://127.0.0.1:5396${เส้นทางเว็บ}`).replace(/\/+$/, '')
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')
const รอนานสุด = 30000

/** ⭐ ลิงก์ที่ต้องมีในเชิงอรรถของ มก.12:28-37 ⇒ ตัวหนังสือ ⇒ เล่ม บท ข้อ ที่ต้องพาไป */
const ควรมี = [
  ['เฉลยธรรมบัญญัติ 6:4-5', 'DEU', 6, 4],
  ['เลวีนิติ 19:18', 'LEV', 19, 18],
  ['สดุดี 110:1', 'PSA', 110, 1],
  ['มาระโก 12:36', 'MRK', 12, 36],
]

// ⭐ ของพังทำที่หน้า ⇒ ⛔ แก้โค้ดของเว็บ ⇒ เฝ้าหน้าแล้วเปลี่ยนสภาพของลิงก์ให้เหมือนโค้ดพัง
const เฝ้า = (ทำ) => `new MutationObserver(() => { ${ทำ} }).observe(document, { subtree: true, childList: true })`
const ท่าพัง = {
  // ⇒ ลิงก์พาไปแท็บเดิม ⇒ บทความหาย
  แท็บเดิม: { ข้อ: '①', สคริปต์: เฝ้า(`document.querySelectorAll('a[data-ข้อในเรื่อง][target]').forEach((a) => a.removeAttribute('target'))`) },
  // ⇒ เลขของฉบับกรีกกลายเป็นลิงก์ ⇒ ผิดข้อ
  ลิงก์ผิดข้อ: {
    ข้อ: '②',
    สคริปต์: เฝ้า(`for (const li of document.querySelectorAll('[data-เชิงอรรถ]')) for (const n of li.childNodes) if (n.nodeType === 3 && n.textContent.includes('สดุดี 109:1')) { const i = n.textContent.indexOf('สดุดี 109:1'); const ข = n.splitText(i); ข.splitText(11); const a = document.createElement('a'); a.href = '/read/PSA?c=109&v=1'; a.setAttribute('data-ข้อในเรื่อง', ''); ข.replaceWith(a); a.append(ข) }`),
  },
  // ⇒ ชื่อเล่มที่ขึ้นต้นด้วยเลขไม่ถูกจับ
  เล่มมีเลข: { ข้อ: '③', สคริปต์: เฝ้า(`document.querySelectorAll('a[data-ข้อในเรื่อง]').forEach((a) => { if (/^\\d/.test(a.textContent)) a.replaceWith(a.textContent) })`) },
  // ⇒ แผ่นเรื่องเล่ากดแล้วพาไปทั้งหน้า ⛔ ไม่เปิดคอลัมน์
  ไม่เปิดคอลัมน์: {
    ข้อ: '④',
    สคริปต์: `document.addEventListener('click', (e) => { const a = e.target instanceof Element && e.target.closest('dialog a[data-ข้อในเรื่อง]'); if (a) { e.stopImmediatePropagation(); e.preventDefault() } }, true)`,
  },
}

const เบราว์เซอร์ = await chromium.launch()

async function เปิด(ทาง, พัง, กว้าง = 1280) {
  const บริบท = await เบราว์เซอร์.newContext({ viewport: { width: กว้าง, height: 900 } })
  if (พัง?.สคริปต์) await บริบท.addInitScript({ content: พัง.สคริปต์ })
  const แท็บ = await บริบท.newPage()
  await แท็บ.goto(`${ฐาน}${ทาง}`, { waitUntil: 'domcontentloaded' })
  await แท็บ.waitForFunction(() => document.getElementById('__nuxt')?.__vue_app__, null, { timeout: รอนานสุด })
  return { บริบท, แท็บ }
}

/** ลิงก์ข้อในเชิงอรรถทั้งหมด ⇒ รอจนรายชื่อเล่มโหลดเสร็จ (ลิงก์ขึ้นหลังหน้า) */
async function อ่านลิงก์(แท็บ, ต้องมีอย่างน้อย) {
  await แท็บ
    .waitForFunction((n) => document.querySelectorAll('[data-เชิงอรรถ] a[data-ข้อในเรื่อง]').length >= n, ต้องมีอย่างน้อย, { timeout: 10000 })
    .catch(() => {})
  await แท็บ.waitForTimeout(300)
  return แท็บ.evaluate(() =>
    [...document.querySelectorAll('[data-เชิงอรรถ] a[data-ข้อในเรื่อง]')].map((a) => {
      const u = new URL(a.href)
      return {
        ข้อความ: a.textContent,
        เล่ม: u.pathname.replace(/\/+$/, '').split('/').pop(),
        บท: Number(u.searchParams.get('c')),
        ข้อ: Number(u.searchParams.get('v')),
        target: a.getAttribute('target'),
        rel: a.getAttribute('rel') || '',
      }
    }),
  )
}

async function ตรวจทั้งหมด(พัง) {
  const ตก = []
  try {
    // ① ②
    {
      const { บริบท, แท็บ } = await เปิด('/reflections/mrk-12-28-37', พัง)
      const ลิงก์ = await อ่านลิงก์(แท็บ, 5)
      for (const [ข้อความ, เล่ม, บท, ข้อ] of ควรมี) {
        const เจอ = ลิงก์.filter((x) => x.ข้อความ === ข้อความ)
        if (!เจอ.length) ตก.push(`① มก.12:28-37 ⇒ «${ข้อความ}» ⛔ เป็นลิงก์`)
        for (const x of เจอ) {
          if (x.เล่ม !== เล่ม || x.บท !== บท || x.ข้อ !== ข้อ) ตก.push(`① «${ข้อความ}» ⇒ พาไป ${x.เล่ม} ${x.บท}:${x.ข้อ} ⛔ ไม่ใช่ ${เล่ม} ${บท}:${ข้อ}`)
          if (x.target !== '_blank' || !x.rel.includes('noopener')) ตก.push(`① «${ข้อความ}» ⇒ ⛔ เปิดแท็บใหม่ (target=${x.target} rel=${x.rel}) ⇒ กดแล้วบทความหาย`)
        }
      }
      if (ลิงก์.length !== 5) ตก.push(`① มก.12:28-37 ⇒ ลิงก์ในเชิงอรรถ ${ลิงก์.length} อัน ⛔ ไม่ใช่ 5 (สดุดี 110:1 อยู่ 2 ที่) ⇒ ${ลิงก์.map((x) => x.ข้อความ).join(' · ')}`)
      if (ลิงก์.some((x) => x.ข้อความ.includes('109:1'))) ตก.push('② «นับเป็นสดุดี 109:1» เป็นลิงก์ ⛔ ⇒ เลขของฉบับกรีก ⇒ เปิดไปผิดข้อ')
      const ไฟล์ = await แท็บ.evaluate(async (ฐาน) => (await (await fetch(`${ฐาน}/api/story/MRK.12.28-12.37.json`)).json()).เชิงอรรถ.map((x) => x.ข้อความ), ฐาน)
      const บนจอ = await แท็บ.evaluate(() =>
        [...document.querySelectorAll('[data-เชิงอรรถ]')].map((li) => {
          const ก = li.cloneNode(true)
          ก.querySelector('.pk-กลับจากเชิงอรรถ')?.remove()
          return ก.textContent.trim()
        }),
      )
      ไฟล์.forEach((x, i) => {
        if (บนจอ[i] !== x.trim()) ตก.push(`② เชิงอรรถที่ ${i + 1} ⇒ ตัวหนังสือบนจอ ⛔ ตรงกับไฟล์เรื่อง`)
      })
      await บริบท.close()
    }
    // ③
    {
      const { บริบท, แท็บ } = await เปิด('/reflections/mrk-12-38-44', พัง)
      const ลิงก์ = await อ่านลิงก์(แท็บ, 1)
      const x = ลิงก์.find((x) => x.ข้อความ === '1 ซามูเอล 16:7')
      if (!x) ตก.push('③ มก.12:38-44 ⇒ «1 ซามูเอล 16:7» ⛔ เป็นลิงก์')
      else if (x.เล่ม !== '1SA' || x.บท !== 16 || x.ข้อ !== 7) ตก.push(`③ «1 ซามูเอล 16:7» ⇒ พาไป ${x.เล่ม} ${x.บท}:${x.ข้อ} ⛔ ไม่ใช่ 1SA 16:7`)
      await บริบท.close()
    }
    // ④
    {
      const { บริบท, แท็บ } = await เปิด('/read/MRK?c=12&v=28&t=TCV', พัง)
      await แท็บ.locator('#บท-12').waitFor({ timeout: รอนานสุด })
      await แท็บ.locator('.pk-แถบล่าง [data-ปุ่ม="เรื่องเล่า"]').first().click()
      const ลิงก์ = แท็บ.locator('dialog[data-แผ่นเรื่องเล่า] [data-เชิงอรรถ] a[data-ข้อในเรื่อง]', { hasText: 'เฉลยธรรมบัญญัติ 6:4-5' })
      await ลิงก์.waitFor({ timeout: 15000 })
      await ลิงก์.click()
      await แท็บ.waitForTimeout(1200)
      const u = new URL(แท็บ.url())
      if (!/DEU\.6\.[A-Z]+\.4/.test(u.searchParams.get('p') || '')) ตก.push(`④ แผ่นเรื่องเล่า ⇒ กด «เฉลยธรรมบัญญัติ 6:4-5» ⇒ ⛔ เปิดคอลัมน์ DEU 6:4 (p=${u.searchParams.get('p')})`)
      if (!u.pathname.includes('/read/MRK') || u.searchParams.get('c') !== '12') ตก.push(`④ ⇒ หน้าที่อ่านอยู่เปลี่ยนไป ${u.pathname}?c=${u.searchParams.get('c')} ⛔ ต้องยังเป็น มก.12`)
      if (!(await แท็บ.evaluate(() => document.querySelector('dialog[data-แผ่นเรื่องเล่า]')?.open))) ตก.push('④ ⇒ แผ่นเรื่องเล่าปิดเอง ⛔ ต้องยังเปิดอยู่')
      await บริบท.close()
    }
  } catch (e) {
    ตก.push(`ด่านล้มระหว่างตรวจ ⇒ ${String(e.message).split('\n')[0]}`)
  }
  return ตก
}

let ล้ม = false
if (ทดสอบตัวเอง) {
  for (const [ท่า, พัง] of Object.entries(ท่าพัง)) {
    const ตก = await ตรวจทั้งหมด(พัง)
    const จับได้ = ตก.some((x) => x.startsWith(พัง.ข้อ))
    console.log(`${จับได้ ? '✅' : '⛔'} โหมดพิสูจน์ ${ท่า} ⇒ ด่าน${จับได้ ? 'จับได้' : '⛔ จับไม่ได้'}ที่ข้อ ${พัง.ข้อ}`)
    if (!จับได้) {
      ล้ม = true
      for (const x of ตก) console.log(`   ${x}`)
    }
  }
} else {
  const ตก = await ตรวจทั้งหมด()
  for (const x of ตก) console.log(`⛔ ${x}`)
  if (ตก.length) ล้ม = true
  else console.log('✅ ข้อในเรื่องเล่า ⇒ ลิงก์ครบ · เปิดแท็บใหม่ · เลขฉบับกรีก ⛔ เป็นลิงก์ · ตัวหนังสือตรงไฟล์ · แผ่นเรื่องเล่าเปิดคอลัมน์ ครบ 4 ข้อ')
}
await เบราว์เซอร์.close()
process.exit(ล้ม ? 1 : 0)
