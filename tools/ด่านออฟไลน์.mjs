// ด่านตรวจ — **ติดตั้งเป็นแอปแล้ว อ่านพระคัมภีร์ได้ทุกเล่มทุกฉบับแม้ไม่มีเน็ต ⇒ และ ⛔ ขังผู้อ่านไว้กับรุ่นเก่า**
//   (@krisada เคาะ 19 พ.ย. 2569 ⇒ ขอบเขต *ตัวบททั้งเล่ม* ⇒ ภาษาเดิมเฉพาะบทที่เปิดแล้ว ⇒ เสียง ⛔ ออฟไลน์)
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์ ⇒ ท่อ CI แดง
//
//   node tools/ด่านออฟไลน์.mjs http://127.0.0.1:5396/phrakham                 ⇒ ตรวจเว็บที่สร้างเสร็จ
//   node tools/ด่านออฟไลน์.mjs http://127.0.0.1:5396/phrakham --ทดสอบตัวเอง    ⇒ ยัดของพังแล้วด่านต้องจับได้ทีละข้อ
//
// ⭐ ของที่ด่านนี้เฝ้า ⇒ ตัวช่วยออฟไลน์ `public/sw.js` · รายการ `offline.json` (`tools/สร้างรายการออฟไลน์.mjs`)
//   · ฝั่งหน้าเว็บ `app/composables/ออฟไลน์.ts` · บรรทัดสถานะ `app/utils/สถานะออฟไลน์.ts` + `การ์ดติดตั้งแอป.vue`
//   ⇒ ส่วนที่ Chrome ดูว่าติดตั้งได้ (manifest · ตัวช่วยลงทะเบียน) ⇒ `tools/ด่านติดตั้งเป็นแอป.mjs` · ปุ่ม ⇒ `tools/ด่านปุ่มติดตั้งแอป.mjs`
//
// **ด่านนี้ตรวจ 14 ข้อ** ⇒ 5 ฉาก ⇒ แต่ละฉากบริบทใหม่ ⇒ ที่เก็บในเครื่องว่าง
//   *ฉากแท็บธรรมดา*
//   ① **ลงทะเบียน** ⇒ ขอบเขต = ฐานของเว็บพอดี · ไฟล์ `sw.js` ใต้ฐาน · โหลดใหม่แล้วตัวช่วยคุมหน้า
//   ⑫ **แท็บธรรมดาที่ยังไม่ติดตั้ง ⇒ บรรทัดเหลืองบอกว่ายังไม่ได้เก็บ** (ใบ #186) ⇒ คำตรงตัว · ⛔ × · ⛔ ปุ่มติดตั้งซ้ำ
//      ⇒ กด × การ์ดชวนติดตั้ง ⇒ บรรทัดหายด้วย ⇒ โหลดใหม่ก็ยังหาย (@krisada 25 พ.ย. 2569 ⇒ คนไม่อยากติดตั้งต้องไม่ถูกกวน)
//   ② **แท็บธรรมดา ⛔ เก็บทั้งเล่ม** ⇒ เปิดหน้าแรก + มาระโก 14 ⇒ ขอไฟล์บทไม่เกิน 3 ไฟล์ · ⛔ มีแคชตัวบท · บทที่เปิดอยู่ในแคชที่เปิด
//   *ฉากแอปที่ติดตั้งแล้ว* (จำลอง `display-mode: standalone` ท่าเดียวกับ `tools/ด่านปุ่มติดตั้งแอป.mjs` ข้อ ④)
//   ⑪ **ระหว่างเก็บ ⇒ บรรทัดเหลืองบอกร้อยละที่ขยับเอง** (@krisada สั่ง 20 พ.ย. 2569) ⇒ คำตรงแบบ *กำลังเก็บพระคัมภีร์ไว้ในเครื่อง… N%*
//      ⇒ เห็นเลขอย่างน้อย 3 ค่าที่เพิ่มขึ้นเรื่อย ๆ ⇒ ⛔ ค้างเลขเดียวจนพร้อม · ⛔ ถอยหลัง
//   ③ **เก็บทั้งเล่มครบ** ⇒ รายการมีทุกบททุกเล่ม (จาก `api/books.json`) · หน้าของเล่ม · ไฟล์ `_nuxt` ที่หน้าแรกกับหน้าอ่านอ้าง
//      ⇒ บรรทัด *✓ พร้อมใช้แบบไม่มีเน็ตแล้ว* ขึ้น (คำตรงตัว) ⇒ ทุกไฟล์ในรายการอยู่ในแคชจริง
//   ④ **⛔ เน็ต ⇒ เปิดบทที่ไม่เคยเปิด อ่านได้** ⇒ 2 พงศ์กษัตริย์ 3 ฉบับ WEB · โรม 8 ฉบับ KJV ⇒ เห็นตัวบทตรงไฟล์ของบท
//   ⑤ **⛔ เน็ต ⇒ การ์ดคำเดิมของบทที่เปิดแล้วใช้ได้** ⇒ มาระโก 10 ภาษาเดิม ⇒ กดคำตอนมีเน็ต ⇒ ปิดเน็ต ⇒ กดคำเดิม ⇒ การ์ดเดิมขึ้น
//   ⑥ **⛔ เน็ต ⇒ บทที่ไม่เคยเปิด ภาษาเดิม ⇒ ⛔ พังทั้งหน้า** ⇒ 2 พงศ์กษัตริย์ 4 ⇒ ตัวบท TCV ยังขึ้น · ⛔ มีข้อผิดพลาดหลุดในหน้า
//   ⑦ **⛔ ขังรุ่นเก่า** ⇒ เน็ตกลับมา + เว็บขึ้นรุ่นใหม่ (ตัวกลางแก้ HTML กับไฟล์บท) ⇒ หน้าแรกเป็น HTML รุ่นใหม่ · ตัวบทรุ่นใหม่
//   ⑧ **ดึงเฉพาะที่เปลี่ยน** ⇒ รอบเก็บหลังเว็บขึ้นรุ่นใหม่ ⇒ ไฟล์บทถูกขอไม่เกิน 2 ครั้ง (บทที่เปลี่ยน 1 + หน้าอ่านเอง 1) ⇒ ของในแคชเป็นรุ่นใหม่
//      ⇒ ⭐ ใบ #187 ⇒ เก็บรุ่นใหม่ครบแล้วบรรทัดเขียวเป็น *✓ อัปเดตแล้ว · พร้อมใช้แบบไม่มีเน็ตแล้ว* (รุ่นนี้ ⛔ มีเสียงใหม่)
//   ⑩ **ขอที่เก็บถาวร** ⇒ เปิดเป็นแอป ⇒ `navigator.storage.persist()` ถูกเรียก · แท็บธรรมดา ⇒ ⛔ เรียก
//   *ฉากที่เก็บเต็ม*
//   ⑨ **ที่เก็บเต็ม ⇒ หยุด ⛔ วน** ⇒ ตัวกลางยัดของที่ทำให้ `Cache.put` เต็มหลังบทที่ 30 ⇒ บรรทัดเหลือง *ที่เก็บในเครื่องเต็ม…* ขึ้น (คำตรงตัว)
//      ⇒ ไฟล์บทถูกขอไม่เกิน 60 ⇒ รอต่ออีก 5 วินาที ⇒ ⛔ มีคำขอเพิ่ม
//   *ฉากเก็บต่อแม้ปิดแอป* (@krisada 25 พ.ย. 2569 ⇒ บรรทัด *กำลังเก็บ… N%* ค้างเป็นชั่วโมงเพราะต้องเปิดแอปค้างไว้)
//   ⑬ **ส่งให้เบราว์เซอร์ดาวน์โหลดเอง** (Background Fetch) ⇒ Chrome ในท่อ ⛔ ดาวน์โหลดพื้นหลังจริง ⇒ ตัวกลางยัด *ของแทน* หน้า `sw.js`
//      ⇒ ของแทนรับรายการไฟล์ ⇒ ดึงเอง ⇒ เรียกตัวรับ `backgroundfetchsuccess` ของเว็บ ⇒ ท่าเดียวกับ Chrome บน Android
//      ⇒ ตัวช่วยต้องส่งไฟล์ที่ขาด ≥ 30 ให้ ⇒ หัวแจ้งเตือน = *กำลังเก็บพระคัมภีร์ไว้ในเครื่อง* (คำที่อนุมัติแล้ว ⇒ ⛔ คำใหม่)
//      ⇒ จบแล้วหัวแจ้งเตือน = *พร้อมใช้แบบไม่มีเน็ตแล้ว* ⇒ บรรทัด *✓ พร้อมใช้…* ขึ้น ⇒ ทุกไฟล์ในรายการอยู่ในแคชจริง
//   *ฉากย้ายคนเก่า* (1 ม.ค. 2570 ⇒ รอบ 2 ของ `docs/ผลปรึกษา/28-เก็บไว้ในเครื่อง.md` ⇒ ตัวบทเก็บเป็นไฟล์รายฉบับ)
//   ⑮ **คนเก่าแยกเองในเครื่อง** ⇒ ตัวกลางส่งรายการรูปเก่า (ไฟล์บทรวม) ⇒ เก็บจนพร้อม ⇒ สลับเป็นรายการจริง
//      ⇒ ขอไฟล์รายฉบับจากเน็ตไม่เกิน 20 · แยกครบ ⛔ เหลือไฟล์บทรวมในแคชตัวบท · บรรทัดพร้อม · ปิดเน็ตแล้วเปิดยอห์น 3 THKJV ได้
//   ⑭ **กลับมาเห็นจอ ⇒ ขอเก็บต่อทันที** ⇒ หน้าถูกพับแล้วกลับมา (`visibilitychange`) ⇒ หน้าเว็บส่งคำขอเก็บรอบใหม่ให้ตัวช่วย
//
// ⭐ **ตัวกลางของด่าน (proxy)** ⇒ ด่านเปิดเว็บผ่านเซิร์ฟเวอร์ตัวเล็กของตัวเองที่ส่งต่อไปเว็บที่ตรวจ
//   ⇒ ① **⛔ เน็ตจริง** ⇒ ตัวกลางตัดสายทุกคำขอ + `ctx.setOffline(true)` ⇒ ตัวช่วยออฟไลน์ ⛔ แอบได้ของจากเน็ต
//   ⇒ ② **นับคำขอจริง** รวมคำขอของตัวช่วยเอง ⇒ ③ **ยัดของพัง / รุ่นใหม่** ⇒ แก้ไบต์ระหว่างทาง ⛔ แตะไฟล์ที่สร้างเสร็จ
//
// **วิธีพิสูจน์ว่าด่านนี้แดงได้จริง** ⇒ `--ทดสอบตัวเอง` ⇒ ของจริงต้องผ่านก่อน ⇒ แล้วยัดของพังทีละท่า (รายชื่ออยู่ที่ `ของพัง`)
//   ⇒ แต่ละท่าวิ่งฉากของข้อนั้น ⇒ **ข้อของมันเอง** ต้องแดง ⇒ จับไม่ได้ = ด่านตาย ⇒ คืนรหัสไม่เป็นศูนย์
//   ⇒ ท่าที่แก้ `sw.js` แทนคำที่จุดที่ `public/sw.js` จดไว้ ⇒ หาคำที่จะแทนไม่เจอ ⇒ นับเป็นด่านตาย (⛔ ผ่านเงียบ)
//
// ⛔ **ไม่ออกเน็ตนอกเครื่อง** ⇒ เสียงข้อ (ต่างโดเมน) ⛔ ถูกขอ ⇒ ด่านเปิดแต่เว็บที่สร้างเสร็จ

import { chromium } from 'playwright'
import { createServer, request as ขอhttp } from 'node:http'
import { createHash } from 'node:crypto'
import { เส้นทางเว็บ, สภาพตอนค้าง } from './หน้าที่ตรวจ.mjs'

const ฐาน = (process.argv[2] || `http://127.0.0.1:5396${เส้นทางเว็บ}`).replace(/\/+$/, '')
const ทดสอบตัวเอง = process.argv.includes('--ทดสอบตัวเอง')
const ต้นทาง = new URL(ฐาน + '/')

// ⭐ คำที่ด่านอ่านบนจอ ⇒ ลอกจากเว็บเพลง ⇒ จดซ้ำที่นี่โดยเจตนา ⇒ เจ้าของคือ `app/utils/ถ้อยคำติดตั้งแอป.ts`
const คำ = {
  พร้อมใช้: '✓ พร้อมใช้แบบไม่มีเน็ตแล้ว',
  // ⭐ ใบ #187 ⇒ @krisada เคาะ 24 พ.ย. 2569 ⇒ เจ้าของคือ `app/utils/ถ้อยคำติดตั้งแอป.ts` ⇒ คำเปลี่ยน ⇒ แก้ที่นี่ตาม
  อัปเดตไม่มีของใหม่: '✓ อัปเดตแล้ว · พร้อมใช้แบบไม่มีเน็ตแล้ว',
  // ⭐ ใบ #186 ⇒ @krisada เคาะ 25 พ.ย. 2569 ⇒ เจ้าของคือ `app/utils/ถ้อยคำติดตั้งแอป.ts` ⇒ คำเปลี่ยน ⇒ แก้ที่นี่ตาม
  แท็บยังไม่เก็บ: 'ยังอ่านแบบไม่มีเน็ตไม่ได้ · ติดตั้งแอปเลย',
  // ⭐ @krisada อนุมัติ 20 พ.ย. 2569 (G เขียน ⇒ N ตรวจ) ⇒ เจ้าของคือ `app/utils/ถ้อยคำติดตั้งแอป.ts` ⇒ คำเปลี่ยน ⇒ แก้ที่นี่ตาม
  กำลังเก็บ: /^กำลังเก็บพระคัมภีร์ไว้ในเครื่อง… (\d{1,2})%$/,
  ที่เก็บเต็ม: 'ยังไม่พร้อมใช้แบบไม่มีเน็ต · ที่เก็บในเครื่องเต็ม ลบรูปหรือแอปที่ไม่ใช้ แล้วเปิดเว็บนี้อีกครั้งตอนมีเน็ต',
}
const รอเก็บนานสุด = 10 * 60 * 1000
const รอพื้นหลังนานสุด = 2 * 60 * 1000
const ปกติ = (s) => String(s || '').replace(/[​\s]+/g, ' ').trim()
const ลายของ = (ไบต์) => createHash('sha256').update(ไบต์).digest('hex').slice(0, 16)
const บรรทัดสถานะ = '[data-การ์ด="สถานะออฟไลน์"]'
const คำในชั้นคำ = '.pk-ชั้นคำ .pk-คำ'
const การ์ดคำ = '[data-การ์ดคำ]'

// ---- ตัวกลาง ---------------------------------------------------------------------------------
/** ไบต์ของไฟล์ต้นทาง ⇒ จำไว้ ⇒ ⛔ ดึงซ้ำ (รายการ · หน้า HTML ตอนคิดลายรุ่นใหม่) */
const จำต้นทาง = new Map()
async function ดึงต้นทาง(ทางเต็ม) {
  if (!จำต้นทาง.has(ทางเต็ม)) {
    const r = await fetch(ต้นทาง.origin + ทางเต็ม)
    จำต้นทาง.set(ทางเต็ม, { status: r.status, ชนิด: r.headers.get('content-type') || '', ไบต์: Buffer.from(await r.arrayBuffer()) })
  }
  return จำต้นทาง.get(ทางเต็ม)
}

/** ⭐ *เว็บขึ้นรุ่นใหม่* ⇒ HTML ทุกหน้าได้ป้าย `pk-ด่านรุ่น` · มาระโก 2 ฉบับ WEB ข้อ 1 ขึ้นต้นด้วย `ด่านรุ่นใหม่` ⇒ รายการคิดลายใหม่ให้ตรง */
const ป้ายรุ่นใหม่ = '<meta name="pk-ด่านรุ่น" content="ใหม่">'
// ⭐ ⛔ บทที่ 1 ⇒ หน้าของเล่มฝังบทแรกมาใน HTML แล้ว ⇒ หน้า ⛔ ขอไฟล์บท 1 ⇒ ใช้บทที่ 2
//   ⇒ ⭐ ตัวบทเก็บเป็นไฟล์รายฉบับ (รอบ 2 ของ `docs/ผลปรึกษา/28-เก็บไว้ในเครื่อง.md`) ⇒ แก้ทั้งไฟล์รวมที่หน้าขอ และไฟล์ WEB ที่แอปเก็บ
const บทรวมที่เปลี่ยน = 'api/chapter/MRK/2.json'
const บทที่เปลี่ยน = 'api/chapter-v/WEB/MRK/2.json'
function แก้เป็นรุ่นใหม่(ทาง, ชนิด, ไบต์) {
  if (/text\/html/.test(ชนิด)) return Buffer.from(ไบต์.toString('utf8').replace('<head>', '<head>' + ป้ายรุ่นใหม่))
  if (ทาง === บทรวมที่เปลี่ยน) {
    const j = JSON.parse(ไบต์.toString('utf8'))
    j.ชั้น.WEB['1'] = 'ด่านรุ่นใหม่ ' + j.ชั้น.WEB['1']
    return Buffer.from(JSON.stringify(j))
  }
  if (ทาง === บทที่เปลี่ยน) {
    const j = JSON.parse(ไบต์.toString('utf8'))
    j.ชั้น['1'] = 'ด่านรุ่นใหม่ ' + j.ชั้น['1']
    return Buffer.from(JSON.stringify(j))
  }
  return ไบต์
}
/** ⭐ ⑮ *เครื่องคนเก่า* ⇒ รายการรูปก่อนรอบ 2 ⇒ ตัวบทเป็นไฟล์บทรวม `api/chapter/<เล่ม>/<บท>.json` ⛔ มีไฟล์รายฉบับ ⛔ มีช่อง `ฉบับ` */
async function รายการแบบเก่า(ไบต์) {
  const m = JSON.parse(ไบต์.toString('utf8'))
  const บท = new Set()
  m.ไฟล์ = m.ไฟล์.filter(([ทาง]) => {
    const ต = ทาง.match(/^api\/chapter-v\/[^/]+\/([^/]+\/[^/]+\.json)$/)
    if (ต) บท.add(ต[1])
    return !ต
  })
  for (const ท of [...บท].sort()) {
    const ต = await ดึงต้นทาง(`${ต้นทาง.pathname}api/chapter/${ท}`)
    m.ไฟล์.push([`api/chapter/${ท}`, ลายของ(ต.ไบต์), ต.ไบต์.length])
  }
  delete m.ฉบับ
  m.ขนาดรวม = m.ไฟล์.reduce((s, [, , n]) => s + n, 0)
  m.รุ่น = ลายของ(Buffer.from(JSON.stringify(m.ไฟล์)))
  return Buffer.from(JSON.stringify(m))
}
const เป็นHTMLในรายการ = (ทาง) => ทาง === '' || ทาง.endsWith('/') || ทาง.endsWith('.html')
async function รายการรุ่นใหม่(ไบต์) {
  const m = JSON.parse(ไบต์.toString('utf8'))
  for (const แถว of m.ไฟล์) {
    if (!เป็นHTMLในรายการ(แถว[0]) && แถว[0] !== บทที่เปลี่ยน) continue
    const ต = await ดึงต้นทาง(ต้นทาง.pathname + แถว[0])
    const ใหม่ = แก้เป็นรุ่นใหม่(แถว[0], เป็นHTMLในรายการ(แถว[0]) ? 'text/html' : ต.ชนิด, ต.ไบต์)
    แถว[1] = ลายของ(ใหม่)
    แถว[2] = ใหม่.length
  }
  // ⭐ ใบ #187 ⇒ รุ่นของรายการต้องเปลี่ยนตามไฟล์ ⇒ ท่าเดียวกับ `tools/สร้างรายการออฟไลน์.mjs` ⇒ แอปใช้ช่องนี้บอกว่าอัปเดตแล้ว
  m.รุ่น = ลายของ(Buffer.from(JSON.stringify(m.ไฟล์)))
  return Buffer.from(JSON.stringify(m))
}

// ⭐ ส่งต่อด้วย `http.request` แบบ ⛔ เก็บสายไว้ใช้ซ้ำ (`agent: false`) ⛔ ไม่ใช่ `fetch`
//   ⇒ `fetch` ของ node เก็บสายไว้ใช้ซ้ำ ⇒ เซิร์ฟเวอร์ปิดสายที่ว่างไปแล้ว ⇒ คำขอถัดไปที่หยิบสายนั้นล้มทันที
//   ⇒ ท่อ 44588701611 ⇒ โหมดพิสูจน์เช็กของจริงไม่ผ่าน ทั้งที่ด่านปกติในท่อเดียวกันผ่าน และในเครื่องผ่าน 3/3
//     ⇒ หน้าขาด `pk-fontsize.js` (*PKFontSize is not defined*) ⇒ ตัวเสริมไม่วิ่ง ⇒ ⛔ เริ่มเก็บทั้งเล่ม
//   ⇒ ⛔ ไม่ใช่การลองซ้ำ ⇒ ตัดต้นเหตุที่สายถูกใช้ซ้ำ
function ส่งต่อ(ทาง) {
  return new Promise((ok, ไม่) => {
    const r = ขอhttp(ต้นทาง.origin + ทาง, { agent: false, headers: { connection: 'close' } }, (ตอบ) => {
      const ก้อน = []
      ตอบ.on('data', (c) => ก้อน.push(c))
      ตอบ.on('end', () =>
        ok({ status: ตอบ.statusCode, headers: { get: (k) => ตอบ.headers[k.toLowerCase()] ?? null }, ไบต์: Buffer.concat(ก้อน) }),
      )
      ตอบ.on('error', ไม่)
    })
    r.on('error', ไม่)
    r.end()
  })
}

async function เปิดตัวกลาง() {
  const สภาพ = { ปิดเน็ต: false, รุ่นใหม่: false, รายการเก่า: false, พัง: null, บันทึก: [] }
  const เซิร์ฟ = createServer(async (req, res) => {
    if (สภาพ.ปิดเน็ต) {
      req.socket.destroy()
      return
    }
    let ทาง = req.url.split('?')[0]
    try {
      ทาง = decodeURIComponent(ทาง)
    } catch {}
    สภาพ.บันทึก.push(ทาง)
    try {
      const ตอบ = await ส่งต่อ(req.url)
      let status = ตอบ.status
      const ชนิด = ตอบ.headers.get('content-type') || 'application/octet-stream'
      let ไบต์ = ตอบ.ไบต์
      const ทางในเว็บ = ทาง.startsWith(ต้นทาง.pathname) ? ทาง.slice(ต้นทาง.pathname.length) : null
      if (สภาพ.รายการเก่า && ทางในเว็บ === 'offline.json') ไบต์ = await รายการแบบเก่า(ไบต์)
      if (สภาพ.รุ่นใหม่ && ทางในเว็บ !== null) {
        ไบต์ = ทางในเว็บ === 'offline.json' ? await รายการรุ่นใหม่(ไบต์) : แก้เป็นรุ่นใหม่(ทางในเว็บ, ชนิด, ไบต์)
      }
      if (สภาพ.พัง?.แก้ && ทางในเว็บ !== null) {
        const ผล = สภาพ.พัง.แก้(ทางในเว็บ, ไบต์, ชนิด)
        if (ผล?.status) status = ผล.status
        if (ผล?.ไบต์) ไบต์ = ผล.ไบต์
      }
      const หัว = { 'content-type': ชนิด, 'cache-control': 'no-cache' }
      if (ตอบ.headers.get('location')) หัว.location = ตอบ.headers.get('location')
      res.writeHead(status, หัว)
      res.end(ไบต์)
    } catch (e) {
      // ⭐ ต้องพูดออกมา ⇒ 502 เงียบ ๆ ทำให้หน้าขาดไฟล์แล้วด่านแดงข้อที่ไม่เกี่ยว (ท่อ 44588701611)
      console.error(`⚠️ ตัวกลางส่งต่อ ${ทาง} ไม่ได้ ⇒ ${e?.code || ''} ${e?.message || e}`)
      res.writeHead(502).end()
    }
  })
  await new Promise((ok) => เซิร์ฟ.listen(0, '127.0.0.1', ok))
  const ที่ = `http://127.0.0.1:${เซิร์ฟ.address().port}${ต้นทาง.pathname.replace(/\/$/, '')}`
  return { สภาพ, ที่, ปิด: () => new Promise((ok) => เซิร์ฟ.close(ok)) }
}

// ---- เบราว์เซอร์ ------------------------------------------------------------------------------
const เบราว์เซอร์ = await chromium.launch()

/** ⭐ แทน `matchMedia` ⇒ ตอบ *ใช่* เฉพาะ `display-mode: standalone` ⇒ เหตุผลอยู่หัว `tools/ด่านปุ่มติดตั้งแอป.mjs` ข้อ ④ */
const จำลองเปิดเป็นแอป = () => {
  const เดิม = window.matchMedia.bind(window)
  const ปลอม = (q) => ({ matches: true, media: q, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false })
  window.matchMedia = (q) => (/display-mode:\s*standalone/.test(q) ? ปลอม(q) : เดิม(q))
}
/**
 * ⭐ จดการลงทะเบียนตัวช่วย ⇒ หน้าเรียก `register` เมื่อไร · ได้หรือพังเพราะอะไร (16 ธ.ค. 2569)
 *   **ทำไม** ⇒ ข้อ ① เคยรอ 20 วินาทีนับจากเปิดหน้า ⇒ ใน CI ล้มสุ่ม 3 ครั้งในวันเดียว ทุกครั้งเป็นฉากแรกหลังเปิดเบราว์เซอร์เย็น ๆ
 *     ⇒ ฉากถัดไปในเครื่องเดียวกันผ่านหมด ⇒ ในเครื่องลงทะเบียนเสร็จใน 0.2 วินาที ⇒ กดรันซ้ำผ่านทุกครั้ง
 *   ⇒ เว็บเรียก `register` หลังหน้าพร้อม (`onNuxtReady` ⇒ รอเบราว์เซอร์ว่าง) ⇒ เบราว์เซอร์เย็นใน CI ว่างช้า ⇒ เวลาไปหมดก่อนตัวช่วยได้เริ่ม
 *   ⇒ จึงแยก 2 ช่วง ⇒ รอหน้าเรียก `register` (นานได้) ⇒ แล้วนับ 20 วินาทีจากตอนเรียก ⇒ `register` พัง ⇒ แดงทันทีพร้อมเหตุ ⛔ ต้องรอหมดเวลา
 */
const จดลงทะเบียน = () => {
  window.__ด่านลงทะเบียน = {}
  const sw = navigator.serviceWorker
  if (!sw) return
  const จริง = sw.register.bind(sw)
  sw.register = (...ก) => {
    const จด = window.__ด่านลงทะเบียน
    จด.เรียก = performance.now()
    const ส = จริง(...ก)
    ส.then(
      () => (จด.ได้ = performance.now()),
      (e) => (จด.พัง = String(e?.message || e)),
    )
    return ส
  }
}
/** ⭐ นับการขอที่เก็บถาวร ⇒ ตอบ *ยอม* แบบ Chrome กับแอปที่ติดตั้งแล้ว (บริบทของ Playwright ตอบ *ไม่ยอม* เสมอ) */
const นับขอถาวร = () => {
  window.__นับขอถาวร = 0
  if (navigator.storage) {
    navigator.storage.persist = async () => {
      window.__นับขอถาวร++
      return true
    }
    navigator.storage.persisted = async () => false
  }
}

async function บริบท(ตัวกลาง, { แอป, พัง }) {
  const ctx = await เบราว์เซอร์.newContext({ viewport: { width: 412, height: 900 }, hasTouch: true })
  await ctx.addInitScript(นับขอถาวร)
  await ctx.addInitScript(จดลงทะเบียน)
  if (แอป) await ctx.addInitScript(จำลองเปิดเป็นแอป)
  if (พัง?.ก่อนโหลด) await ctx.addInitScript(พัง.ก่อนโหลด)
  ตัวกลาง.สภาพ.พัง = พัง || null
  const ผิดในหน้า = []
  ctx.on('page', (p) => p.on('pageerror', (e) => ผิดในหน้า.push(String(e?.message || e))))
  return { ctx, ผิดในหน้า }
}
const นับคำขอบท = (ตัวกลาง, ตั้งแต่ = 0) => ตัวกลาง.สภาพ.บันทึก.slice(ตั้งแต่).filter((x) => /\/api\/chapter(-v)?\//.test(x)).length

async function รอตัวช่วยคุมหน้า(แท็บ) {
  await แท็บ.waitForFunction(() => navigator.serviceWorker?.controller, null, { timeout: 30000 })
}
/** ตัวบทของบท ⇒ ข้อที่ 2 ของฉบับนั้น ⇒ 40 ตัวอักษรกลางข้อ ⇒ อ่านจากเว็บที่ตรวจตรง ๆ (⛔ ผ่านตัวกลาง ⇒ ⛔ นับ · ⛔ โดนปิดเน็ต) */
async function ตัวบทที่ต้องเห็น(เล่ม, บท, ฉบับ) {
  const ต = await ดึงต้นทาง(`${ต้นทาง.pathname}api/chapter/${เล่ม}/${บท}.json`)
  const ข้อ = ปกติ(JSON.parse(ต.ไบต์.toString('utf8')).ชั้น[ฉบับ]['2'])
  return ข้อ.slice(5, 45)
}
async function เห็นข้อความ(แท็บ, ข้อความ, รอ = 20000) {
  return แท็บ
    .waitForFunction((x) => document.body.innerText.replace(/[​\s]+/g, ' ').includes(x), ข้อความ, { timeout: รอ })
    .then(() => true, () => false)
}
/**
 * รอจนบรรทัดสถานะถึงปลายทาง (⛔ ใช่ `กำลังเก็บ`) ⇒ ระหว่างรอจดทุกบรรทัด `กำลังเก็บ` ที่เห็น (ข้อ ⑪) ลง `ระหว่างทาง`
 *   ⇒ ⭐ อ่านในหน้าทุกครั้งที่บรรทัดเปลี่ยน (`MutationObserver`) ⇒ ⛔ พลาดเลขที่ขึ้นแล้วหายไปก่อนรอบถามถัดไป
 */
async function รอบรรทัด(แท็บ, รอ, ระหว่างทาง = []) {
  await แท็บ
    .evaluate((ต) => {
      if (window.__ด่านเห็นบรรทัด) return
      window.__ด่านเห็นบรรทัด = []
      const จด = () => {
        const ก = document.querySelector(ต)
        if (!ก) return
        const x = { สถานะ: ก.dataset.สถานะ, คำ: ก.querySelector('p')?.textContent?.trim() }
        const ก่อน = window.__ด่านเห็นบรรทัด.at(-1)
        if (!ก่อน || ก่อน.สถานะ !== x.สถานะ || ก่อน.คำ !== x.คำ) window.__ด่านเห็นบรรทัด.push(x)
      }
      new MutationObserver(จด).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true })
      จด()
    }, บรรทัดสถานะ)
    .catch(() => {})
  const ได้ = await แท็บ
    // ⭐ 2 ม.ค. 2570 ⇒ `กำลังอัปเดต` (เคยครบแล้ว ขาดแค่ของแอปรุ่นใหม่) ⇒ ยังเก็บอยู่เหมือนกัน ⇒ ⛔ นับเป็นปลายทาง
    .waitForFunction((ต) => { const x = document.querySelector(ต)?.dataset.สถานะ; return x && x !== 'กำลังเก็บ' && x !== 'กำลังอัปเดต' }, บรรทัดสถานะ, { timeout: รอ, polling: 500 })
    .then(() => แท็บ.evaluate((ต) => ({ สถานะ: document.querySelector(ต).dataset.สถานะ, คำ: document.querySelector(`${ต} p`)?.textContent?.trim() }), บรรทัดสถานะ))
    .catch(() => null)
  ระหว่างทาง.push(...((await แท็บ.evaluate(() => window.__ด่านเห็นบรรทัด || []).catch(() => [])).filter((x) => x.สถานะ === 'กำลังเก็บ')))
  return ได้
}
/** ⑪ ⇒ บรรทัดกำลังเก็บที่เห็นระหว่างทาง ⇒ คำตรงแบบ · เลขเพิ่มขึ้นอย่างน้อย 3 ค่า ⇒ คืนรายการที่ตก */
function ตรวจระหว่างเก็บ(ระหว่างทาง) {
  const ตก = []
  const เลข = []
  for (const x of ระหว่างทาง) {
    const ม = คำ.กำลังเก็บ.exec(x.คำ || '')
    if (!ม) {
      ตก.push(`⑪ บรรทัดกำลังเก็บเป็น "${x.คำ}" ⇒ ต้องเป็น "กำลังเก็บพระคัมภีร์ไว้ในเครื่อง… N%"`)
      break
    }
    เลข.push(Number(ม[1]))
  }
  const ถอย = เลข.findIndex((n, i) => i && n < เลข[i - 1])
  if (ถอย > 0) ตก.push(`⑪ ร้อยละถอยหลัง ${เลข[ถอย - 1]}% ⇒ ${เลข[ถอย]}% ⇒ ต้องเพิ่มขึ้นเรื่อย ๆ`)
  const ต่างกัน = [...new Set(เลข)]
  if (ต่างกัน.length < 3)
    ตก.push(`⑪ ระหว่างเก็บเห็นร้อยละ ${ต่างกัน.length} ค่า (${ต่างกัน.join(' · ') || 'ไม่มีบรรทัดกำลังเก็บเลย'}) ⇒ ต้องขยับให้เห็นอย่างน้อย 3 ค่า`)
  return { ตก, เลข: ต่างกัน }
}
/** ในหน้า ⇒ แคชของเรา ⇒ จำนวนไฟล์ในรายการที่อยู่ในแคชตัวบท · ชื่อแคช */
const อ่านแคช = (แท็บ) =>
  แท็บ.evaluate(async () => {
    const ชื่อ = await caches.keys()
    const ตัวบท = ชื่อ.find((n) => n.startsWith('phrakham-ตัวบท-'))
    const ที่เปิด = ชื่อ.find((n) => n.startsWith('phrakham-ที่เปิด-'))
    const ฐานเว็บ = new URL((await navigator.serviceWorker.getRegistration())?.scope || location.href).pathname
    const ผล = { ชื่อ, ในตัวบท: 0, ทั้งหมด: 0, ขาด: [], ที่เปิด: [] }
    if (ที่เปิด) ผล.ที่เปิด = (await (await caches.open(ที่เปิด)).keys()).map((r) => decodeURIComponent(new URL(r.url).pathname))
    if (!ตัวบท) return ผล
    const c = await caches.open(ตัวบท)
    const มี = new Set((await c.keys()).map((r) => r.url))
    ผล.ในตัวบท = มี.size
    const r = await c.match(new URL(ฐานเว็บ + 'offline.json', location.origin).href)
    const รายการ = r ? await r.json() : { ไฟล์: [] }
    ผล.ทั้งหมด = รายการ.ไฟล์.length
    for (const [ทาง] of รายการ.ไฟล์) if (!มี.has(new URL(ฐานเว็บ + ทาง, location.origin).href)) ผล.ขาด.push(ทาง)
    return ผล
  })

// ---- ฉาก ⇒ แต่ละฉากคืนรายการที่ตก (ขึ้นต้นด้วยเลขข้อ) -------------------------------------------
async function ฉากแท็บ(พัง) {
  const ตก = []
  const ตัวกลาง = await เปิดตัวกลาง()
  const { ctx } = await บริบท(ตัวกลาง, { พัง })
  try {
    const แท็บ = await ctx.newPage()
    await แท็บ.goto(ตัวกลาง.ที่ + '/')
    // ① ลงทะเบียน
    // ⭐ 2 ช่วง (เหตุผลอยู่ที่ `จดลงทะเบียน`) ⇒ รอหน้าเรียก register ไม่เกิน 60 วินาที ⇒ แล้วตัวช่วยต้องทำงานภายใน 20 วินาทีจากตอนเรียก
    const ผลรอ = await แท็บ
      .evaluate(async () => {
        const จด = window.__ด่านลงทะเบียน || {}
        const เริ่ม = performance.now()
        while (true) {
          const r = (await navigator.serviceWorker.getRegistrations()).find((x) => x.active)
          if (r) return { ทะเบียน: { ขอบเขต: r.scope, ไฟล์: r.active.scriptURL }, จด }
          if (จด.พัง) return { จด }
          if (จด.เรียก === undefined ? performance.now() - เริ่ม > 60000 : performance.now() - จด.เรียก > 20000) return { จด }
          await new Promise((ok) => setTimeout(ok, 250))
        }
      })
      .catch((e) => ({ ล้ม: String(e?.message || e).split('\n')[0] }))
    const ทะเบียน = ผลรอ.ทะเบียน
    const ฐานตัวกลาง = ตัวกลาง.ที่ + '/'
    if (!ทะเบียน) {
      const จด = ผลรอ.จด || {}
      const ขอsw = ตัวกลาง.สภาพ.บันทึก.filter((x) => x.includes('/sw.js')).length
      const เหตุ = ผลรอ.ล้ม
        ? `ด่านอ่านหน้าไม่ได้ ⇒ ${ผลรอ.ล้ม}`
        : จด.พัง
          ? `register พัง ⇒ ${จด.พัง}`
          : จด.เรียก === undefined
            ? 'หน้า ⛔ เรียก register ภายใน 60 วินาที'
            : `เรียก register ที่ ${(จด.เรียก / 1000).toFixed(1)} วินาที แต่ตัวช่วย ⛔ ทำงานภายใน 20 วินาทีจากนั้น`
      // ⭐ แนบสภาพหน้า ⇒ แยกได้ว่าหน้าช้าเฉย ๆ หรือค้างแบบ `docs/ด่านค้างแบบสุ่ม.md` (Vue ไม่ติด ⇒ ไม่มีใครเรียก register)
      ตก.push(`① ⛔ ตัวช่วยออฟไลน์ ${ฐานตัวกลาง}sw.js ลงทะเบียนไม่ได้ ⇒ ${เหตุ} · ตัวกลางเห็นคำขอ sw.js ${ขอsw} ครั้ง\n   ⇒ สภาพหน้า: ${await สภาพตอนค้าง(แท็บ)}`)
    } else {
      if (ทะเบียน.ขอบเขต !== ฐานตัวกลาง) ตก.push(`① ขอบเขต ${ทะเบียน.ขอบเขต} ⇒ ต้องเป็นฐานของเว็บ ${ฐานตัวกลาง}`)
      if (!ทะเบียน.ไฟล์.startsWith(ฐานตัวกลาง + 'sw.js')) ตก.push(`① ไฟล์ตัวช่วย ${ทะเบียน.ไฟล์} ⛔ อยู่ใต้ฐาน`)
      await แท็บ.reload()
      const คุม = await รอตัวช่วยคุมหน้า(แท็บ).then(() => true, () => false)
      if (!คุม) ตก.push('① โหลดหน้าใหม่แล้วตัวช่วยออฟไลน์ ⛔ คุมหน้า')
    }
    // ⑫ ใบ #186 ⇒ แท็บธรรมดาที่ยังไม่ติดตั้ง ⇒ บรรทัดเหลืองบอกว่ายังไม่ได้เก็บ ⇒ ⛔ × ⇒ กด × การ์ดแล้วบรรทัดหายด้วย (@krisada 25 พ.ย. 2569)
    await แท็บ.goto(ตัวกลาง.ที่ + '/')
    const บรรทัดแท็บ = `${บรรทัดสถานะ}[data-สถานะ="แท็บยังไม่ติดตั้ง"]`
    const เห็นบรรทัดแท็บ = await แท็บ.locator(บรรทัดแท็บ).first().waitFor({ state: 'visible', timeout: 20000 }).then(() => true, () => false)
    if (!เห็นบรรทัดแท็บ) ตก.push('⑫ แท็บธรรมดาที่ยังไม่ติดตั้ง ⇒ บรรทัด *ยังไม่ได้เก็บ…* ⛔ ขึ้นภายใน 20 วินาที (ใบ #186)')
    else {
      const ได้ = (await แท็บ.locator(`${บรรทัดแท็บ} p`).first().innerText()).trim()
      if (ได้ !== คำ.แท็บยังไม่เก็บ) ตก.push(`⑫ บรรทัดแท็บเป็น "${ได้}" ⇒ ต้องเป็น "${คำ.แท็บยังไม่เก็บ}"`)
      if (!(await แท็บ.locator(บรรทัดแท็บ).first().evaluate((e) => e.classList.contains('pk-บรรทัดออฟไลน์-wait')))) ตก.push('⑫ บรรทัดแท็บ ⛔ เป็นโทนเหลือง')
      if (await แท็บ.locator(`${บรรทัดแท็บ} [data-ปุ่ม="ปิดบรรทัดพร้อมใช้"]`).count()) ตก.push('⑫ บรรทัดแท็บมี × ⇒ บรรทัดเหลืองต้อง ⛔ มี ×')
      if (await แท็บ.locator(`${บรรทัดแท็บ} button:visible`).count()) ตก.push('⑫ บรรทัดแท็บมีปุ่ม ⇒ ปุ่มติดตั้งต้องอยู่ที่การ์ดที่เดียว')
      await แท็บ.locator('[data-ปุ่ม="ปิดการ์ดติดตั้งแอป"]:visible').first().click({ timeout: 5000 }).catch(() => {})
      const หาย = await แท็บ.locator(บรรทัดแท็บ).first().waitFor({ state: 'hidden', timeout: 5000 }).then(() => true, () => false)
      if (!หาย) ตก.push('⑫ กด × การ์ดชวนติดตั้งแล้ว บรรทัด *ยังอ่านแบบไม่มีเน็ตไม่ได้…* ยังอยู่ ⇒ คนไม่อยากติดตั้งยังถูกกวน')
      await แท็บ.reload()
      // ⭐ ตอนแรกบรรทัดขึ้นภายใน 20 วินาที ⇒ รอบนี้ให้โอกาสมันกลับมา 10 วินาที ⇒ ⛔ มา = ผ่าน
      const กลับมา = await แท็บ.locator(บรรทัดแท็บ).first().waitFor({ state: 'visible', timeout: 10000 }).then(() => true, () => false)
      if (กลับมา) ตก.push('⑫ กด × การ์ดแล้วโหลดใหม่ ⇒ บรรทัด *ยังอ่านแบบไม่มีเน็ตไม่ได้…* กลับมา')
    }
    // ② แท็บธรรมดา ⛔ เก็บทั้งเล่ม
    const ก่อน = ตัวกลาง.สภาพ.บันทึก.length
    await แท็บ.goto(ตัวกลาง.ที่ + '/read/MRK?c=14')
    await เห็นข้อความ(แท็บ, await ตัวบทที่ต้องเห็น('MRK', 14, 'TCV'))
    await แท็บ.waitForTimeout(6000)
    const n = นับคำขอบท(ตัวกลาง, ก่อน)
    if (n > 3) ตก.push(`② แท็บธรรมดาขอไฟล์บท ${n} ไฟล์ ⇒ ต้องไม่เกิน 3 (เก็บแค่ที่เปิด ⛔ เก็บทั้งเล่ม)`)
    const แคช = await อ่านแคช(แท็บ)
    if (แคช.ในตัวบท > 0) ตก.push(`② แท็บธรรมดามีแคชตัวบท ${แคช.ในตัวบท} ไฟล์ ⇒ ต้องว่าง`)
    if (ทะเบียน && !แคช.ที่เปิด.some((x) => x.endsWith('/api/chapter/MRK/14.json'))) ตก.push('② บทที่เปิด (มาระโก 14) ⛔ อยู่ในแคชที่เปิด ⇒ ไม่มีเน็ตจะเปิดซ้ำไม่ได้')
    // ⑩ แท็บธรรมดา ⛔ ขอที่ถาวร
    const ขอ = await แท็บ.evaluate(() => window.__นับขอถาวร)
    if (ขอ) ตก.push(`⑩ แท็บธรรมดาขอที่เก็บถาวร ${ขอ} ครั้ง ⇒ ต้องขอเฉพาะเปิดเป็นแอป`)
  } finally {
    await ctx.close()
    await ตัวกลาง.ปิด()
  }
  return ตก
}

/** ③ ส่วนที่ไม่ต้องเปิดเบราว์เซอร์ ⇒ รายการครบทุกบททุกเล่ม · หน้าเล่ม · ไฟล์ที่หน้าอ้าง */
async function ตรวจรายการ(ตัวกลาง) {
  const ตก = []
  const ดึงผ่าน = async (ทาง) => {
    const r = await fetch(ตัวกลาง.ที่ + '/' + ทาง)
    return { ok: r.ok, status: r.status, text: await r.text() }
  }
  const ร = await ดึงผ่าน('offline.json')
  if (!ร.ok) return [`③ ${ตัวกลาง.ที่}/offline.json ตอบ ${ร.status} ⇒ ⛔ มีรายการไฟล์ที่ต้องเก็บ`]
  let รายการ
  try {
    รายการ = JSON.parse(ร.text)
  } catch {
    return ['③ offline.json อ่านไม่ออก']
  }
  const มี = new Set(รายการ.ไฟล์.map(([ทาง]) => ทาง))
  const เล่ม = JSON.parse((await ดึงผ่าน('api/books.json')).text).เล่ม
  const ขาด = []
  // ⭐ ตัวบทรายฉบับ ⇒ ต้องครบ 5 ฉบับแปลทุกบท ⇒ ตัวช่วยใช้ช่อง `ฉบับ` ประกอบไฟล์รวมตอนไม่มีเน็ต
  const ฉบับ = Array.isArray(รายการ.ฉบับ) ? รายการ.ฉบับ : []
  for (const ต้อง of ['TCV', 'THKJV', 'WEB', 'LSV', 'KJV']) if (!ฉบับ.includes(ต้อง)) ขาด.push(`ช่อง ฉบับ ขาด ${ต้อง}`)
  for (const ต้อง of ['', 'read/', '404.html', '200.html', 'api/books.json', 'api/paragraphs.json', 'api/audio.json', 'manifest.webmanifest'])
    if (!มี.has(ต้อง)) ขาด.push(ต้อง || '(หน้าแรก)')
  let บท = 0
  for (const ล of เล่ม) {
    for (const ต้อง of [`read/${ล.รหัส}/`, `read/${ล.รหัส}/_payload.json`, `api/book/${ล.รหัส}.json`]) if (!มี.has(ต้อง)) ขาด.push(ต้อง)
    for (const ข of ล.บทที่มี) {
      บท++
      for (const ฉ of ฉบับ) if (!มี.has(`api/chapter-v/${ฉ}/${ล.รหัส}/${ข}.json`)) ขาด.push(`api/chapter-v/${ฉ}/${ล.รหัส}/${ข}.json`)
    }
  }
  // ไฟล์ที่หน้าแรกกับหน้าอ่านอ้างในไฟล์ HTML (`_nuxt` · ฟอนต์ · ไอคอน) ⇒ ต้องอยู่ในรายการทุกตัว
  for (const หน้า of ['', 'read/MRK/']) {
    const html = (await ดึงผ่าน(หน้า)).text
    for (const [, ที่] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      let ทาง
      try {
        ทาง = decodeURIComponent(new URL(ที่, ตัวกลาง.ที่ + '/' + หน้า).pathname)
      } catch {
        continue
      }
      if (!ทาง.startsWith(ต้นทาง.pathname)) continue
      ทาง = ทาง.slice(ต้นทาง.pathname.length)
      if (/^(_nuxt|fonts|icons)\//.test(ทาง) && !มี.has(ทาง)) ขาด.push(ทาง)
    }
  }
  if (ขาด.length) ตก.push(`③ รายการ offline.json ขาด ${ขาด.length} ไฟล์ เช่น ${ขาด.slice(0, 4).join(' · ')}`)
  // ⭐ ไฟล์บทรวม `api/chapter/` ⛔ อยู่ในรายการ ⇒ ตัวบทจะถูกเก็บซ้ำสองชุด
  const ไม่ควร = [...มี].filter((ทาง) => /^(api\/(card|words|lex|story|chapter)|story-audio|audio)\//.test(ทาง))
  if (ไม่ควร.length) ตก.push(`③ รายการมีของที่ ⛔ เก็บล่วงหน้า ${ไม่ควร.length} ไฟล์ เช่น ${ไม่ควร.slice(0, 3).join(' · ')}`)
  return { ตก, บท, เล่ม: เล่ม.length, ไฟล์: รายการ.ไฟล์.length, MB: (รายการ.ขนาดรวม / 1e6).toFixed(1) }
}

let สรุปรายการ = null
async function ฉากแอป(พัง) {
  const ตก = []
  const ตัวกลาง = await เปิดตัวกลาง()
  const { ctx, ผิดในหน้า } = await บริบท(ตัวกลาง, { แอป: true, พัง })
  try {
    const ร = await ตรวจรายการ(ตัวกลาง)
    if (Array.isArray(ร)) ตก.push(...ร)
    else {
      ตก.push(...ร.ตก)
      สรุปรายการ = ร
    }
    // ③ เก็บทั้งเล่ม ⇒ รอบรรทัดสถานะ
    const แท็บ = await ctx.newPage()
    await แท็บ.goto(ตัวกลาง.ที่ + '/')
    const เริ่ม = Date.now()
    const ระหว่างทาง = []
    let บรรทัด = await รอบรรทัด(แท็บ, รอเก็บนานสุด, ระหว่างทาง)
    const วินาที = Math.round((Date.now() - เริ่ม) / 1000)
    const ระหว่างเก็บ = ตรวจระหว่างเก็บ(ระหว่างทาง)
    ตก.push(...ระหว่างเก็บ.ตก)
    if (!บรรทัด) ตก.push(`③ รอ ${วินาที} วินาทีแล้ว บรรทัดสถานะออฟไลน์ ⛔ ขึ้น ⇒ เก็บทั้งเล่มไม่จบ`)
    else if (บรรทัด.สถานะ !== 'พร้อม') ตก.push(`③ บรรทัดสถานะเป็น "${บรรทัด.สถานะ}" (${บรรทัด.คำ}) ⇒ ต้องเป็น พร้อม`)
    else if (บรรทัด.คำ !== คำ.พร้อมใช้) ตก.push(`③ บรรทัดพร้อมใช้เป็น "${บรรทัด.คำ}" ⇒ ต้องเป็น "${คำ.พร้อมใช้}"`)
    const แคช = await อ่านแคช(แท็บ)
    if (!แคช.ทั้งหมด || แคช.ขาด.length) ตก.push(`③ แคชตัวบทขาด ${แคช.ขาด.length} จาก ${แคช.ทั้งหมด} ไฟล์ เช่น ${แคช.ขาด.slice(0, 3).join(' · ')}`)
    if (สรุปรายการ) {
      สรุปรายการ.วินาที = วินาที
      สรุปรายการ.ร้อยละ = ระหว่างเก็บ.เลข
    }
    // ⑩ ขอที่ถาวร
    const ขอ = await แท็บ.evaluate(() => window.__นับขอถาวร)
    if (!ขอ) ตก.push('⑩ เปิดเป็นแอปแล้ว ⛔ ขอที่เก็บถาวร (navigator.storage.persist) ⇒ เครื่องลบตัวบทที่เก็บไว้ทิ้งได้เอง')

    // ⭐ รอบ 3 ของ `docs/ผลปรึกษา/28-เก็บไว้ในเครื่อง.md` ⇒ ติดตั้งใหม่เก็บแค่ TCV ⇒ ข้อ ④ ⑧ ต้องการฉบับอื่นด้วย
    //   ⇒ ติ๊กครบ 5 ฉบับที่หน้าเก็บไว้ในเครื่อง **ผ่านหน้าจอจริง** ⇒ ได้ตรวจทางที่คนใช้ไปในตัว
    //   ⇒ ตรวจหน้านั้นละเอียดที่ `tools/ด่านหน้าเก็บไว้ในเครื่อง.mjs`
    {
      await แท็บ.goto(ตัวกลาง.ที่ + '/storage')
      const ฉบับอื่น = ['THKJV', 'WEB', 'KJV', 'LSV']
      try {
        for (const ฉ of ฉบับอื่น) {
          const ช่อง = แท็บ.locator(`li[data-ฉบับ="${ฉ}"] input[type=checkbox]`)
          await ช่อง.waitFor({ timeout: 20000 })
          // ⭐ ⛔ `check()` ⇒ หน้าคืนติ๊กก่อนแล้วค่อยติ๊กตามสถานะ ⇒ playwright นึกว่ากดไม่ติด ⇒ กดแล้วรอแถวเปลี่ยนสถานะแทน
          if (!(await ช่อง.isChecked())) await ช่อง.click()
          await แท็บ.waitForFunction((ฉ) => document.querySelector(`li[data-ฉบับ="${ฉ}"]`)?.dataset.สถานะ !== 'ไม่เลือก', ฉ, { timeout: 20000 })
        }
        await แท็บ.waitForFunction(
          () => document.querySelectorAll('li[data-ฉบับ][data-สถานะ="เก็บแล้ว"]').length === 5,
          null,
          { timeout: รอเก็บนานสุด },
        )
      } catch (เหตุ) {
        const สถานะ = await แท็บ
          .$$eval('li[data-ฉบับ]', (ล) => ล.map((x) => `${x.dataset.ฉบับ}=${x.dataset.สถานะ}`).join(' '))
          .catch(() => '?')
        ตก.push(`③ ติ๊กครบ 5 ฉบับที่หน้าเก็บไว้ในเครื่องแล้ว ⛔ เก็บครบ ⇒ ${สถานะ} ⇒ ${String(เหตุ.message).split('\n')[0]}`)
      }
    }

    // ⑤ ตอนมีเน็ต ⇒ เปิดมาระโก 10 ภาษาเดิม ⇒ กดคำแรก
    const ที่ภาษาเดิม = ตัวกลาง.ที่ + '/read/MRK?c=10&t=TCV,SBLGNT'
    await แท็บ.goto(ที่ภาษาเดิม)
    let การ์ดตอนมีเน็ต = ''
    try {
      await แท็บ.locator(คำในชั้นคำ).first().click({ timeout: 20000 })
      await แท็บ.locator(การ์ดคำ).first().waitFor({ timeout: 20000 })
      await แท็บ.waitForTimeout(800)
      การ์ดตอนมีเน็ต = ปกติ(await แท็บ.locator(การ์ดคำ).first().innerText()).slice(0, 80)
    } catch (เหตุ) {
      ตก.push(`⑤ ตอนมีเน็ตยังเปิดการ์ดคำเดิมของมาระโก 10 ไม่ได้ ⇒ ${String(เหตุ.message).split('\n')[0]}`)
    }
    await แท็บ.waitForTimeout(1500) // ⭐ ให้ตัวช่วยเก็บไฟล์ที่เพิ่งเปิดลงแคชให้เสร็จ (`waitUntil`)

    // ---- ปิดเน็ต ----
    ตัวกลาง.สภาพ.ปิดเน็ต = true
    await ctx.setOffline(true)
    // ④ บทที่ไม่เคยเปิด ทุกฉบับ
    for (const [เล่ม, บท, ฉบับ] of [
      ['2KI', 3, 'WEB'],
      ['ROM', 8, 'KJV'],
    ]) {
      const ต้องเห็น = await ตัวบทที่ต้องเห็น(เล่ม, บท, ฉบับ)
      const ไป = await แท็บ.goto(`${ตัวกลาง.ที่}/read/${เล่ม}?c=${บท}&t=${ฉบับ}`).then(() => true, (e) => String(e.message).split('\n')[0])
      if (ไป !== true) ตก.push(`④ ⛔ เน็ต ⇒ เปิด ${เล่ม} ${บท} (${ฉบับ}) ไม่ได้ ⇒ ${ไป}`)
      else if (!(await เห็นข้อความ(แท็บ, ต้องเห็น))) ตก.push(`④ ⛔ เน็ต ⇒ ${เล่ม} ${บท} (${ฉบับ}) ⛔ เห็นตัวบท "${ต้องเห็น}"`)
    }
    // ⑤ ⛔ เน็ต ⇒ การ์ดของบทที่เปิดแล้ว
    if (การ์ดตอนมีเน็ต) {
      try {
        await แท็บ.goto(ที่ภาษาเดิม)
        await แท็บ.locator(คำในชั้นคำ).first().click({ timeout: 20000 })
        await แท็บ.locator(การ์ดคำ).first().waitFor({ timeout: 15000 })
        await แท็บ.waitForTimeout(800)
        const ได้ = ปกติ(await แท็บ.locator(การ์ดคำ).first().innerText()).slice(0, 80)
        if (ได้ !== การ์ดตอนมีเน็ต) ตก.push(`⑤ ⛔ เน็ต ⇒ การ์ดคำเดิมของมาระโก 10 เป็น "${ได้}" ⇒ ต้องเหมือนตอนมีเน็ต "${การ์ดตอนมีเน็ต}"`)
      } catch (เหตุ) {
        // ⭐ 23 พ.ย. 2569 ⇒ ท่อ 45026823694 ล้มข้อนี้แบบสุ่ม ⇒ จดสภาพหน้าด้วย (สงสัยเรื่องเดียวกับหน้าค้างใน `รอโค้ดของเว็บติด`)
        ตก.push(
          `⑤ ⛔ เน็ต ⇒ การ์ดคำเดิมของมาระโก 10 (เปิดแล้วตอนมีเน็ต) ⛔ ขึ้น ⇒ ${String(เหตุ.message).split('\n')[0]}` +
            `\n   ⇒ สภาพหน้า: ${await สภาพตอนค้าง(แท็บ)}`,
        )
      }
    }
    // ⑥ ⛔ เน็ต ⇒ บทที่ไม่เคยเปิด + ภาษาเดิม ⇒ ⛔ พังทั้งหน้า
    ผิดในหน้า.length = 0
    const ต้องเห็นTCV = await ตัวบทที่ต้องเห็น('2KI', 4, 'TCV')
    await แท็บ.goto(`${ตัวกลาง.ที่}/read/2KI?c=4&t=TCV,WLC`).catch(() => {})
    if (!(await เห็นข้อความ(แท็บ, ต้องเห็นTCV))) ตก.push('⑥ ⛔ เน็ต ⇒ 2 พงศ์กษัตริย์ 4 พร้อมภาษาเดิม ⇒ ตัวบท TCV ⛔ ขึ้น ⇒ หน้าพังทั้งหน้า')
    await แท็บ.waitForTimeout(3000)
    if (await แท็บ.locator(คำในชั้นคำ).count()) {
      await แท็บ.locator(คำในชั้นคำ).first().click({ timeout: 5000 }).catch(() => {})
      await แท็บ.waitForTimeout(2000)
    }
    if (!(await เห็นข้อความ(แท็บ, ต้องเห็นTCV, 3000))) ตก.push('⑥ ⛔ เน็ต ⇒ กดคำภาษาเดิมที่ไม่มีในเครื่องแล้วตัวบทหายจากหน้า')
    if (ผิดในหน้า.length) ตก.push(`⑥ ⛔ เน็ต ⇒ ภาษาเดิมที่ไม่มีในเครื่องทำให้มีข้อผิดพลาดหลุดในหน้า ⇒ ${ผิดในหน้า[0].slice(0, 120)}`)

    // ---- เน็ตกลับมา + เว็บขึ้นรุ่นใหม่ ----
    ตัวกลาง.สภาพ.ปิดเน็ต = false
    await ctx.setOffline(false)
    ตัวกลาง.สภาพ.รุ่นใหม่ = true
    const ก่อนเก็บใหม่ = ตัวกลาง.สภาพ.บันทึก.length
    // ⑦ HTML ⇒ เน็ตก่อน
    await แท็บ.goto(ตัวกลาง.ที่ + '/')
    const มีป้าย = await แท็บ.evaluate(() => !!document.querySelector('meta[name="pk-ด่านรุ่น"]'))
    if (!มีป้าย) ตก.push('⑦ เน็ตกลับมาแล้วหน้าแรกยังเป็น HTML รุ่นเก่าจากที่เก็บ ⇒ ผู้อ่านติดอยู่กับรุ่นเก่า')
    // ⑦ JSON ⇒ เน็ตก่อน
    await แท็บ.goto(ตัวกลาง.ที่ + '/read/MRK?c=2&t=WEB')
    if (!(await เห็นข้อความ(แท็บ, 'ด่านรุ่นใหม่'))) ตก.push('⑦ เน็ตกลับมาแล้วมาระโก 2 ยังเป็นตัวบทรุ่นเก่าจากที่เก็บ ⇒ ผู้อ่านติดอยู่กับรุ่นเก่า')
    // ⑧ เปิดแอปใหม่ ⇒ รอบเก็บดึงเฉพาะที่เปลี่ยน
    await แท็บ.goto(ตัวกลาง.ที่ + '/')
    const ได้รุ่นใหม่ = await แท็บ
      .evaluate(async (ทาง) => {
        for (let i = 0; i < 120; i++) {
          const n = (await caches.keys()).find((x) => x.startsWith('phrakham-ตัวบท-'))
          const reg = await navigator.serviceWorker.getRegistration()
          if (n && reg) {
            const r = await (await caches.open(n)).match(new URL(new URL(reg.scope).pathname + ทาง, location.origin).href)
            if (r && (await r.text()).includes('ด่านรุ่นใหม่')) return true
          }
          await new Promise((ok) => setTimeout(ok, 1000))
        }
        return false
      }, บทที่เปลี่ยน)
      .catch(() => false)
    บรรทัด = await รอบรรทัด(แท็บ, 60000)
    await แท็บ.waitForTimeout(2000)
    const n = นับคำขอบท(ตัวกลาง, ก่อนเก็บใหม่)
    if (!ได้รุ่นใหม่) ตก.push(`⑧ เว็บขึ้นรุ่นใหม่แล้ว แคชตัวบทยังมี ${บทที่เปลี่ยน} รุ่นเก่า ⇒ รอบเก็บ ⛔ ดึงไฟล์ที่ลายเปลี่ยน`)
    if (n > 2) ตก.push(`⑧ เว็บขึ้นรุ่นใหม่ (บทเปลี่ยน 1 บท) ⇒ ขอไฟล์บท ${n} ครั้ง ⇒ ต้องไม่เกิน 2 (ดึงเฉพาะที่เปลี่ยน)`)
    // ⭐ 2 ม.ค. 2570 ⇒ ระหว่างอัปเดตถ้าเห็นบรรทัด `กำลังอัปเดต` ⇒ คำต้องตรงแบบ (คำตัดสินละเอียดอยู่ที่ `tools/ด่านของใหม่.mjs` ข้อ ⑧)
    for (const x of (await แท็บ.evaluate(() => window.__ด่านเห็นบรรทัด || []).catch(() => [])).filter((x) => x.สถานะ === 'กำลังอัปเดต'))
      if (!/^กำลังอัปเดตแอป… \d{1,2}%$/.test(x.คำ || '')) {
        ตก.push(`⑧ ระหว่างอัปเดตบรรทัดเป็น "${x.คำ}" ⇒ ต้องเป็น "กำลังอัปเดตแอป… N%"`)
        break
      }
    if (บรรทัด?.สถานะ !== 'พร้อม') ตก.push(`⑧ เก็บรุ่นใหม่แล้วบรรทัดสถานะเป็น "${บรรทัด?.สถานะ}" ⇒ ต้องกลับมาเป็น พร้อม`)
    // ⭐ ใบ #187 เกณฑ์ข้อ 1 · 3 ⇒ รุ่นใหม่ที่เปลี่ยนแค่ตัวบท 1 บท (⛔ มีเสียงใหม่) ⇒ บรรทัดเขียวบอกแค่ว่าอัปเดตแล้ว
    //   ⇒ คำตัดสินละเอียดอยู่ที่ `tools/ด่านของใหม่.mjs` ⇒ ที่นี่พิสูจน์ว่าต่อสายครบบนเบราว์เซอร์จริง
    //   ⇒ ⚠️ ตอนเปิดหน้า แคชยังถือรายการรุ่นเก่าที่ครบ ⇒ บรรทัดเป็น *พร้อม* คำเดิมได้ชั่วครู่ ⇒ รอคำจนรอบเก็บรุ่นใหม่จบ ⛔ ดูครั้งเดียว
    else {
      const ได้คำ = await แท็บ
        .waitForFunction(([ต, หวัง]) => document.querySelector(`${ต} p`)?.textContent?.trim() === หวัง, [บรรทัดสถานะ, คำ.อัปเดตไม่มีของใหม่], { timeout: 90000, polling: 500 })
        .then(() => true)
        .catch(() => false)
      if (!ได้คำ) {
        const เห็น = await แท็บ.evaluate((ต) => document.querySelector(`${ต} p`)?.textContent?.trim(), บรรทัดสถานะ).catch(() => null)
        ตก.push(`⑧ เก็บรุ่นใหม่ครบแล้วบรรทัดเขียวเป็น "${เห็น}" ⇒ ต้องเป็น "${คำ.อัปเดตไม่มีของใหม่}" (ใบ #187)`)
      }
    }
  } finally {
    await ctx.close()
    await ตัวกลาง.ปิด()
  }
  return ตก
}

/** ⭐ ของยัดใน `sw.js` ⇒ `Cache.put` ของไฟล์บทเต็มหลังบทที่ 30 ⇒ ท่าเดียวกับเครื่องที่ที่เก็บหมดกลางทาง */
const ยัดที่เก็บเต็ม = `;(() => { const เดิม = Cache.prototype.put; let n = 0
  Cache.prototype.put = function (k, r) {
    const u = typeof k === 'string' ? k : k.url
    if (/\\/api\\/chapter(-v)?\\//.test(decodeURIComponent(u)) && ++n > 30) return Promise.reject(new DOMException('ด่าน: ที่เก็บเต็ม', 'QuotaExceededError'))
    return เดิม.call(this, k, r)
  } })();\n`

async function ฉากเต็ม(พัง) {
  const ตก = []
  const ตัวกลาง = await เปิดตัวกลาง()
  const แก้ของพัง = พัง?.แก้
  const พังรวม = {
    ...(พัง || {}),
    แก้: (ทาง, ไบต์, ชนิด) => {
      let ผล = แก้ของพัง ? แก้ของพัง(ทาง, ไบต์, ชนิด) : null
      if (ทาง === 'sw.js') ผล = { ...(ผล || {}), ไบต์: Buffer.from(ยัดที่เก็บเต็ม + (ผล?.ไบต์ || ไบต์).toString('utf8')) }
      return ผล
    },
  }
  const { ctx } = await บริบท(ตัวกลาง, { แอป: true, พัง: พังรวม })
  try {
    const แท็บ = await ctx.newPage()
    await แท็บ.goto(ตัวกลาง.ที่ + '/')
    const บรรทัด = await รอบรรทัด(แท็บ, 180000)
    if (!บรรทัด) ตก.push('⑨ ที่เก็บเต็มกลางทาง ⇒ บรรทัดสถานะ ⛔ ขึ้นภายใน 3 นาที')
    else if (บรรทัด.สถานะ !== 'เต็ม') ตก.push(`⑨ ที่เก็บเต็มกลางทาง ⇒ บรรทัดสถานะเป็น "${บรรทัด.สถานะ}" (${บรรทัด.คำ}) ⇒ ต้องเป็น เต็ม`)
    else if (บรรทัด.คำ !== คำ.ที่เก็บเต็ม) ตก.push(`⑨ บรรทัดที่เก็บเต็มเป็น "${บรรทัด.คำ}" ⇒ ต้องเป็น "${คำ.ที่เก็บเต็ม}"`)
    const ตอนขึ้น = นับคำขอบท(ตัวกลาง)
    await แท็บ.waitForTimeout(5000)
    const หลัง = นับคำขอบท(ตัวกลาง)
    if (ตอนขึ้น > 60) ตก.push(`⑨ ที่เก็บเต็มหลังบทที่ 30 แต่ขอไฟล์บทไป ${ตอนขึ้น} ไฟล์ ⇒ ต้องหยุดทันที (ไม่เกิน 60)`)
    if (หลัง > ตอนขึ้น) ตก.push(`⑨ ที่เก็บเต็มแล้วยังขอไฟล์บทต่อ ${หลัง - ตอนขึ้น} ไฟล์ใน 5 วินาที ⇒ วนไม่จบ`)
  } finally {
    await ctx.close()
    await ตัวกลาง.ปิด()
  }
  return ตก
}

// ⭐ ⑬ ⇒ ของแทน Background Fetch ⇒ ยัดหน้า `sw.js` ⇒ Chrome ในท่อมี `backgroundFetch` แต่ ⛔ ดาวน์โหลดจริง (ลองเอง 25 พ.ย. 2569 ⇒ เริ่มได้ แต่ค้าง 0 ไบต์)
//   ⇒ ของแทนทำ 3 อย่างที่ Chrome บน Android ทำ ⇒ บอกว่าเป็น Android · รับรายการแล้วดึงเอง · เรียกตัวรับ `backgroundfetchsuccess` พร้อม `matchAll` · `updateUI`
const ยัดพื้นหลัง = `;(() => {
  const จับ = {}
  const เดิม = self.addEventListener.bind(self)
  self.addEventListener = (t, f, o) => (/^backgroundfetch/.test(t) ? (จับ[t] = f) : เดิม(t, f, o))
  try { Object.defineProperty(Object.getPrototypeOf(self.navigator), 'userAgent', { get: () => 'Mozilla/5.0 (Linux; Android 14) Chrome/129.0 Mobile', configurable: true }) } catch {}
  const งาน = new Map()
  self.__ด่านพื้นหลัง = { เริ่ม: [], จบ: null }
  const bf = {
    async get(id) { return งาน.get(id) },
    async getIds() { return [...งาน.keys()] },
    async fetch(id, ที่, ตั้ง) {
      self.__ด่านพื้นหลัง.เริ่ม.push({ id, n: ที่.length, title: ตั้ง && ตั้ง.title })
      const recs = ที่.map((u) => ({ request: new Request(u), responseReady: fetch(u) }))
      const g = new EventTarget()
      g.id = id
      g.matchAll = async () => recs
      งาน.set(id, g)
      Promise.allSettled(recs.map((r) => r.responseReady)).then(async () => {
        งาน.delete(id)
        const รอ = []
        if (จับ.backgroundfetchsuccess) await จับ.backgroundfetchsuccess({ registration: g, waitUntil: (p) => รอ.push(p), updateUI: async (x) => { self.__ด่านพื้นหลัง.จบ = x && x.title } })
        await Promise.all(รอ)
      })
      return g
    },
  }
  Object.defineProperty(self.registration, 'backgroundFetch', { value: bf, configurable: true })
})();
`
/** ⑭ ⇒ นับคำขอเก็บที่หน้าเว็บส่งให้ตัวช่วย */
const นับขอเก็บ = () => {
  window.__นับขอเก็บ = 0
  const เดิม = ServiceWorker.prototype.postMessage
  ServiceWorker.prototype.postMessage = function (ข่าว, ...r) {
    if (ข่าว && ข่าว.type === 'phrakham-เก็บทั้งเล่ม') window.__นับขอเก็บ++
    return เดิม.call(this, ข่าว, ...r)
  }
}

async function ฉากพื้นหลัง(พัง) {
  const ตก = []
  const ตัวกลาง = await เปิดตัวกลาง()
  const แก้ของพัง = พัง?.แก้
  const พังรวม = {
    ...(พัง || {}),
    แก้: (ทาง, ไบต์, ชนิด) => {
      let ผล = แก้ของพัง ? แก้ของพัง(ทาง, ไบต์, ชนิด) : null
      if (ทาง === 'sw.js') ผล = { ...(ผล || {}), ไบต์: Buffer.from(ยัดพื้นหลัง + (ผล?.ไบต์ || ไบต์).toString('utf8')) }
      return ผล
    },
  }
  const { ctx } = await บริบท(ตัวกลาง, { แอป: true, พัง: พังรวม })
  await ctx.addInitScript(นับขอเก็บ)
  try {
    const แท็บ = await ctx.newPage()
    await แท็บ.goto(ตัวกลาง.ที่ + '/')
    // ⭐ ฉากนี้ใช้ดาวน์โหลดพื้นหลังของปลอม ⇒ ส่งไฟล์ครบทันที ⇒ ของจริงพร้อมใน ~3 วินาที (วัด 7 ธ.ค. 2569)
    //   ⇒ รอแค่ `รอพื้นหลังนานสุด` ⛔ 10 นาทีของการดึงจริงทั้งเล่ม ⇒ ท่าพังที่ไม่มีวันพร้อม (*พื้นหลังจบแล้วไม่เก็บลงเครื่อง*)
    //     เคยรอจนหมด 10 นาทีเต็ม ⇒ เป็นเพดานของด่านนี้ทั้งตัว และของท่อตรวจทั้งรอบ
    const บรรทัด = await รอบรรทัด(แท็บ, รอพื้นหลังนานสุด)
    const ตัวช่วย = ctx.serviceWorkers().find((w) => w.url().includes('/sw.js'))
    const ผล = ตัวช่วย ? await ตัวช่วย.evaluate(() => self.__ด่านพื้นหลัง).catch(() => null) : null
    const หัวเก็บ = 'กำลังเก็บพระคัมภีร์ไว้ในเครื่อง'
    const หัวพร้อม = คำ.พร้อมใช้.replace(/^✓\s*/, '')
    if (!ผล) ตก.push('⑬ อ่านของแทน Background Fetch ในตัวช่วยไม่ได้ ⇒ ตัวช่วยไม่ได้โหลดของแทน')
    else if (!ผล.เริ่ม.length) ตก.push('⑬ Android ที่มี Background Fetch ⇒ ตัวช่วย ⛔ ส่งไฟล์ให้เบราว์เซอร์ดาวน์โหลดเอง ⇒ ปิดแอปแล้วหยุดเก็บ')
    else {
      const ก = ผล.เริ่ม[0]
      if (ก.n < 30) ตก.push(`⑬ ส่งให้ดาวน์โหลดพื้นหลังแค่ ${ก.n} ไฟล์ ⇒ ต้องเป็นไฟล์ที่ขาดทั้งหมด`)
      if (ก.title !== หัวเก็บ) ตก.push(`⑬ หัวแจ้งเตือนเป็น "${ก.title}" ⇒ ต้องเป็น "${หัวเก็บ}" (คำที่อนุมัติแล้ว)`)
      if (ผล.จบ !== หัวพร้อม) ตก.push(`⑬ ดาวน์โหลดพื้นหลังจบ หัวแจ้งเตือนเป็น "${ผล.จบ}" ⇒ ต้องเป็น "${หัวพร้อม}"`)
    }
    if (!บรรทัด || บรรทัด.สถานะ !== 'พร้อม') ตก.push(`⑬ ดาวน์โหลดพื้นหลังแล้วบรรทัดสถานะเป็น "${บรรทัด?.สถานะ ?? 'ไม่ขึ้น'}" ⇒ ต้องเป็น พร้อม`)
    const แคช = await อ่านแคช(แท็บ)
    if (!แคช.ทั้งหมด || แคช.ขาด.length) ตก.push(`⑬ ดาวน์โหลดพื้นหลังแล้วแคชตัวบทขาด ${แคช.ขาด.length} จาก ${แคช.ทั้งหมด} ไฟล์`)

    // ⑭ พับหน้าแล้วกลับมา ⇒ ต้องขอเก็บรอบใหม่
    const ก่อน = await แท็บ.evaluate(() => window.__นับขอเก็บ)
    await แท็บ.evaluate(() => {
      for (const ค่า of ['hidden', 'visible']) {
        Object.defineProperty(document, 'visibilityState', { value: ค่า, configurable: true })
        document.dispatchEvent(new Event('visibilitychange'))
      }
    })
    const ขอใหม่ = await แท็บ.waitForFunction((n) => window.__นับขอเก็บ > n, ก่อน, { timeout: 5000 }).then(() => true, () => false)
    if (!ขอใหม่) ตก.push('⑭ พับแอปแล้วกลับมาเปิด ⇒ หน้าเว็บ ⛔ ขอเก็บต่อ ⇒ ต้องรอ 3 นาทีหรือค้างจนเปิดแอปใหม่')
  } finally {
    await ctx.close()
    await ตัวกลาง.ปิด()
  }
  return ตก
}

// ⭐ ⑮ ⇒ คนที่ติดตั้งแอปก่อนรอบ 2 ⇒ ในเครื่องมีไฟล์บทรวม 1,189 ไฟล์ ⇒ เว็บขึ้นรุ่นที่เก็บรายฉบับ
//   ⇒ ตัวช่วยต้องแยกเองในเครื่อง ⛔ โหลดไฟล์รายฉบับ 5,945 ไฟล์ใหม่ (ข้อ 2.3 ของ `docs/ผลปรึกษา/28-เก็บไว้ในเครื่อง.md`)
//   ⇒ แยกครบแล้ว ⛔ เหลือไฟล์บทรวมในแคชตัวบท (⛔ เก็บซ้ำสองชุด) ⇒ บรรทัดกลับมาพร้อม ⇒ ปิดเน็ตแล้วเปิดบทที่ไม่เคยเปิดได้
async function ฉากย้าย(พัง) {
  const ตก = []
  const ตัวกลาง = await เปิดตัวกลาง()
  ตัวกลาง.สภาพ.รายการเก่า = true
  const { ctx } = await บริบท(ตัวกลาง, { แอป: true, พัง })
  try {
    const แท็บ = await ctx.newPage()
    await แท็บ.goto(ตัวกลาง.ที่ + '/')
    let บรรทัด = await รอบรรทัด(แท็บ, รอเก็บนานสุด)
    if (บรรทัด?.สถานะ !== 'พร้อม') {
      ตก.push(`⑮ เตรียมเครื่องคนเก่า (รายการแบบไฟล์บทรวม) ⇒ บรรทัดเป็น "${บรรทัด?.สถานะ}" ⇒ ต้องพร้อมก่อนเริ่มย้าย`)
      return ตก
    }
    ตัวกลาง.สภาพ.รายการเก่า = false
    const ก่อน = ตัวกลาง.สภาพ.บันทึก.length
    await แท็บ.goto(ตัวกลาง.ที่ + '/')
    const ผล = await แท็บ
      .evaluate(async () => {
        const ฐานเว็บ = new URL((await navigator.serviceWorker.getRegistration())?.scope || location.href).pathname
        let x = null
        for (let i = 0; i < 240; i++) {
          const ชื่อ = (await caches.keys()).find((n) => n.startsWith('phrakham-ตัวบท-'))
          if (ชื่อ) {
            const c = await caches.open(ชื่อ)
            const ทาง = (await c.keys()).map((r) => decodeURIComponent(new URL(r.url).pathname.slice(ฐานเว็บ.length)))
            const มี = new Set(ทาง)
            const r = await c.match(new URL(ฐานเว็บ + 'offline.json', location.origin).href)
            const รายการ = r ? await r.json() : null
            x = {
              ใหม่: !!รายการ?.ฉบับ,
              ขาด: รายการ ? รายการ.ไฟล์.filter(([t]) => !มี.has(t)).length : -1,
              รวมเหลือ: ทาง.filter((t) => /^api\/chapter\//.test(t)).length,
            }
            if (x.ใหม่ && x.ขาด === 0 && x.รวมเหลือ === 0) return x
          }
          await new Promise((ok) => setTimeout(ok, 1000))
        }
        return x
      })
      .catch((e) => ({ พัง: String(e?.message || e) }))
    const ดึงรายฉบับ = ตัวกลาง.สภาพ.บันทึก.slice(ก่อน).filter((x) => x.includes('/api/chapter-v/')).length
    if (ดึงรายฉบับ > 20) ตก.push(`⑮ คนเก่ามีไฟล์บทรวมในเครื่องแล้ว แต่โหลดไฟล์รายฉบับจากเน็ตใหม่ ${ดึงรายฉบับ} ไฟล์ ⇒ ต้องแยกเองในเครื่อง (ไม่เกิน 20)`)
    if (!ผล || ผล.พัง || !ผล.ใหม่ || ผล.ขาด !== 0) ตก.push(`⑮ รอ 4 นาทีแล้ว ไฟล์รายฉบับในแคชตัวบทยังไม่ครบ ⇒ ${JSON.stringify(ผล)}`)
    else if (ผล.รวมเหลือ) ตก.push(`⑮ แยกครบแล้วยังเหลือไฟล์บทรวม ${ผล.รวมเหลือ} ไฟล์ในแคชตัวบท ⇒ ตัวบทเก็บซ้ำสองชุด`)
    บรรทัด = await รอบรรทัด(แท็บ, 60000)
    if (บรรทัด?.สถานะ !== 'พร้อม') ตก.push(`⑮ ย้ายแล้วบรรทัดสถานะเป็น "${บรรทัด?.สถานะ}" (${บรรทัด?.คำ}) ⇒ ต้องพร้อม`)
    // ⭐ ปิดเน็ต ⇒ บทที่ไม่เคยเปิด ⇒ ตัวช่วยต้องประกอบไฟล์รวมจากไฟล์รายฉบับที่เพิ่งแยก
    const ต้องเห็น = await ตัวบทที่ต้องเห็น('JHN', 3, 'THKJV')
    ตัวกลาง.สภาพ.ปิดเน็ต = true
    await ctx.setOffline(true)
    await แท็บ.goto(`${ตัวกลาง.ที่}/read/JHN?c=3&t=THKJV`).catch(() => {})
    if (!(await เห็นข้อความ(แท็บ, ต้องเห็น))) ตก.push('⑮ ย้ายแล้วปิดเน็ต ⇒ ยอห์น 3 ฉบับ THKJV (ไม่เคยเปิด) ⛔ ขึ้น ⇒ ประกอบจากไฟล์รายฉบับไม่ได้')
  } finally {
    await ctx.close()
    await ตัวกลาง.ปิด()
  }
  return ตก
}

const ฉาก = { แท็บ: ฉากแท็บ, แอป: ฉากแอป, เต็ม: ฉากเต็ม, พื้นหลัง: ฉากพื้นหลัง, ย้าย: ฉากย้าย }
const ข้อของฉาก = { แท็บ: ['①', '⑫', '②', '⑩'], แอป: ['③', '④', '⑤', '⑥', '⑦', '⑧', '⑩', '⑪'], เต็ม: ['⑨'], พื้นหลัง: ['⑬', '⑭'], ย้าย: ['⑮'] }

async function วิ่งฉาก(ชื่อ, พัง) {
  try {
    return await ฉาก[ชื่อ](พัง)
  } catch (เหตุ) {
    // ⭐ ล้มกลางฉาก ⇒ นับเป็นข้อแรกของฉากตก ⇒ ⛔ ด่านทั้งตัวล้มเงียบ
    return [`${ข้อของฉาก[ชื่อ][0]} ฉาก${ชื่อ}ล้มกลางทาง ⇒ ${String(เหตุ?.message || เหตุ).split('\n')[0]}`]
  }
}

// ---- ของพัง ⇒ แต่ละท่าต้องทำให้ข้อของมันแดง -----------------------------------------------------
/** แทนคำใน `sw.js` ⇒ หาไม่เจอ ⇒ ส่ง `sw.js` ที่โยนข้อผิดพลาด ⇒ ⛔ ผ่านเงียบ (ด่านจะแดงข้อแรกของฉากแทน ⇒ ท่านั้นนับว่าจับไม่ได้) */
const แทนในตัวช่วย = (เดิม, ใหม่) => (ทาง, ไบต์) => {
  if (ทาง !== 'sw.js') return null
  const s = ไบต์.toString('utf8')
  if (!s.includes(เดิม)) return { ไบต์: Buffer.from(`throw new Error('ด่าน: หาคำที่จะแทนใน sw.js ไม่เจอ ${JSON.stringify(เดิม).slice(0, 60)}')`) }
  return { ไบต์: Buffer.from(s.replace(เดิม, ใหม่)) }
}
const ของพัง = {
  'แท็บธรรมดาไม่บอกว่ายังไม่เก็บ': {
    ฉาก: 'แท็บ',
    ข้อ: '⑫',
    ก่อนโหลด: () => document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '[data-สถานะ="แท็บยังไม่ติดตั้ง"]{display:none!important}'; document.head.append(s) }),
  },
  // ⭐ โค้ดของเว็บจำ × ของการ์ดไม่ได้ ⇒ โหลดใหม่ ⇒ บรรทัดเหลืองกลับมากวน
  'ปิดการ์ดแล้วบรรทัดเหลืองกลับมา': {
    ฉาก: 'แท็บ',
    ข้อ: '⑫',
    ก่อนโหลด: () => {
      const เดิม = Storage.prototype.setItem
      Storage.prototype.setItem = function (k, v) {
        if (k === 'phrakham.install-card-dismissed') return
        return เดิม.call(this, k, v)
      }
    },
  },
  'ไฟล์ sw.js หาย': { ฉาก: 'แท็บ', ข้อ: '①', แก้: (ทาง) => (ทาง === 'sw.js' ? { status: 404, ไบต์: Buffer.from('') } : null) },
  'แท็บธรรมดาเก็บทั้งเล่มเอง': {
    ฉาก: 'แท็บ',
    ข้อ: '②',
    แก้: แทนในตัวช่วย("self.addEventListener('install', () => self.skipWaiting())", "self.addEventListener('install', () => self.skipWaiting())\nself.addEventListener('activate', (e) => e.waitUntil(เก็บรอบหนึ่ง()))"),
  },
  'แท็บธรรมดาขอที่เก็บถาวร': {
    ฉาก: 'แท็บ',
    ข้อ: '⑩',
    ก่อนโหลด: () => window.addEventListener('load', () => setTimeout(() => navigator.storage.persist(), 500)),
  },
  'รายการขาดบท': {
    ฉาก: 'แอป',
    ข้อ: '③',
    แก้: (ทาง, ไบต์) => {
      if (ทาง !== 'offline.json') return null
      const m = JSON.parse(ไบต์.toString('utf8'))
      m.ไฟล์ = m.ไฟล์.filter(([t]) => t !== 'api/chapter-v/TCV/OBA/1.json')
      return { ไบต์: Buffer.from(JSON.stringify(m)) }
    },
  },
  'ไฟล์บทหนึ่งดึงไม่ได้ แต่บอกว่าพร้อม': { ฉาก: 'แอป', ข้อ: '③', แก้: (ทาง) => (ทาง === 'api/chapter-v/TCV/JUD/1.json' ? { status: 404, ไบต์: Buffer.from('') } : null) },
  'ไม่มีเน็ตแล้วไม่ใช้ตัวบทที่เก็บไว้': {
    ฉาก: 'แอป',
    ข้อ: '④',
    แก้: แทนในตัวช่วย('async function หาในแคช(กุญแจ) {', "async function หาในแคช(กุญแจ) {\n  if (/\\/api\\/chapter\\/(2KI|ROM)\\//.test(decodeURIComponent(กุญแจ))) return null"),
  },
  // ⭐ รอบ 2 ⇒ ไม่มีเน็ต + ไม่มีไฟล์รวม ⇒ ตัวช่วยต้องประกอบจากไฟล์รายฉบับ ⇒ ลืมประกอบ ⇒ บทที่ไม่เคยเปิดอ่านไม่ได้
  'ไม่ประกอบบทจากไฟล์รายฉบับ': { ฉาก: 'แอป', ข้อ: '④', แก้: แทนในตัวช่วย('  return ประกอบบทจากฉบับ(กุญแจ)', '  return null') },
  'ไม่เก็บภาษาเดิมที่เปิดแล้ว': {
    ฉาก: 'แอป',
    ข้อ: '⑤',
    แก้: แทนในตัวช่วย('const เก็บตอนเปิด = (ทาง) => true', 'const เก็บตอนเปิด = (ทาง) => !/^api\\/(card|words|lex)\\//.test(ทาง)'),
  },
  'ภาษาเดิมที่ไม่มีในเครื่องทำหน้าพัง': {
    ฉาก: 'แอป',
    ข้อ: '⑥',
    ก่อนโหลด: () => {
      const เดิม = window.fetch
      window.fetch = function (...a) {
        return เดิม.apply(this, a).catch((e) => {
          if (/\/api\/(words|card|lex)\//.test(String(a[0]?.url || a[0]))) setTimeout(() => { throw new Error('ด่าน: ภาษาเดิมโหลดไม่ได้แล้วหน้าพัง') })
          throw e
        })
      }
    },
  },
  'HTML กับ JSON ใช้ที่เก็บก่อน': {
    ฉาก: 'แอป',
    ข้อ: '⑦',
    แก้: แทนในตัวช่วย("const ใช้ที่เก็บก่อน = (ทาง) => /^_nuxt\\//.test(ทาง) && !/\\.json$/.test(ทาง)", 'const ใช้ที่เก็บก่อน = (ทาง) => true'),
  },
  'เก็บใหม่ทั้งก้อนทุกรอบ': {
    ฉาก: 'แอป',
    ข้อ: '⑧',
    แก้: แทนในตัวช่วย('const ครบ = (ทาง, ลาย) => สมุด[ทาง] === ลาย && มีอยู่.has(ที่อยู่(ทาง))', 'const ครบ = () => false'),
  },
  'เปิดเป็นแอปแล้วไม่ขอที่ถาวร': {
    ฉาก: 'แอป',
    ข้อ: '⑩',
    // ⭐ ของปลอมของด่านนับเฉพาะ `persist` ⇒ โค้ดของเว็บเรียกชื่ออื่น ⇒ นับได้ 0 (ท่าเดียวกับเว็บลืมเรียก)
    แก้: (ทาง, ไบต์, ชนิด) => (/^_nuxt\/.*\.js$/.test(ทาง) && ไบต์.includes('.persist()') ? { ไบต์: Buffer.from(ไบต์.toString('utf8').replaceAll('.persist()', '.persisted()')) } : null),
  },
  // ⭐ ตัวช่วยเลิกบอกความคืบหน้ากลางรอบ ⇒ หน้ารู้แค่ตอนเริ่มกับตอนจบรอบ ⇒ ร้อยละค้างแล้วกระโดดไปพร้อม
  'ร้อยละไม่ขยับระหว่างเก็บ': {
    ฉาก: 'แอป',
    ข้อ: '⑪',
    แก้: แทนในตัวช่วย('          บอก({ กำลังเก็บ: true })', '          void 0'),
  },
  // ⭐ บรรทัดกำลังเก็บไม่บอกร้อยละ ⇒ ผู้อ่านไม่รู้ว่าคืบไปเท่าไร ⇒ แก้ตัวหนังสือในที่เดิม (`nodeValue`) ⇒ ⛔ ถอดของที่ Vue ถือ ⇒ หน้าเดินต่อจนพร้อมตามปกติ
  'กำลังเก็บไม่บอกร้อยละ': {
    ฉาก: 'แอป',
    ข้อ: '⑪',
    ก่อนโหลด: () => {
      new MutationObserver(() => {
        const ป = document.querySelector('[data-การ์ด="สถานะออฟไลน์"][data-สถานะ="กำลังเก็บ"] p')
        const ต = ป?.firstChild
        if (ต && ต.nodeType === 3 && /%/.test(ต.nodeValue)) ต.nodeValue = ต.nodeValue.replace(/\s*\d+%$/, '')
      }).observe(document, { subtree: true, childList: true, attributes: true, characterData: true })
    },
  },
  'ไม่ส่งให้ดาวน์โหลดพื้นหลัง': { ฉาก: 'พื้นหลัง', ข้อ: '⑬', แก้: แทนในตัวช่วย('  if (พื้นหลัง) {', '  if (false) {') },
  'พื้นหลังจบแล้วไม่เก็บลงเครื่อง': {
    ฉาก: 'พื้นหลัง',
    ข้อ: '⑬',
    แก้: แทนในตัวช่วย("self.addEventListener('backgroundfetchsuccess',", "self.addEventListener('ด่าน-ปิด',"),
  },
  'กลับมาเห็นจอแล้วไม่ขอเก็บต่อ': {
    ฉาก: 'พื้นหลัง',
    ข้อ: '⑭',
    ก่อนโหลด: () => {
      const เดิม = Document.prototype.addEventListener
      Document.prototype.addEventListener = function (t, ...r) {
        if (t === 'visibilitychange' && /\/_nuxt\//.test(new Error().stack || '')) return
        return เดิม.call(this, t, ...r)
      }
    },
  },
  'คนเก่าโหลดตัวบทใหม่ทั้งหมด': { ฉาก: 'ย้าย', ข้อ: '⑮', แก้: แทนในตัวช่วย('const แยกเองได้ = true', 'const แยกเองได้ = false') },
  'ที่เก็บเต็มแล้วยังดึงต่อ': {
    ฉาก: 'เต็ม',
    ข้อ: '⑨',
    แก้: แทนในตัวช่วย('const ที่เก็บเต็ม = (เหตุ) =>', 'const ที่เก็บเต็ม = (เหตุ) => false && '),
  },
}

// ---- วิ่ง --------------------------------------------------------------------------------------
const จริง = []
const วินาทีตั้งแต่ = (t0) => `${Math.round((Date.now() - t0) / 1000)} วินาที`
for (const ชื่อ of Object.keys(ฉาก)) {
  const t0 = Date.now()
  const ตก = await วิ่งฉาก(ชื่อ)
  console.log(`ฉาก${ชื่อ} ⇒ ${ตก.length ? `ตก ${ตก.length}` : 'ผ่าน'} (ข้อ ${ข้อของฉาก[ชื่อ].join(' ')}) · ${วินาทีตั้งแต่(t0)}`)
  จริง.push(...ตก)
}
if (ทดสอบตัวเอง) {
  if (จริง.length) {
    console.error('⛔ โหมดพิสูจน์: ของจริงบนเว็บก็ไม่ผ่านด้วย ⇒ ไปแก้เว็บก่อน')
    for (const x of จริง) console.error('  - ' + x)
    await เบราว์เซอร์.close()
    process.exit(1)
  }
  // ⭐ ท่าพังแต่ละท่าวิ่งในบริบทเบราว์เซอร์ของตัวเอง (ฉากเปิด `newContext` เอง) ⇒ ⛔ ใช้ของร่วมกัน ⇒ วิ่งพร้อมกันได้
  //   ⇒ เดิมวิ่งทีละท่า 19 ท่า ⇒ ฉากแอปดึงทั้งเล่ม 58 MB ทุกท่า ⇒ ด่านนี้คนเดียว ~18 นาที = เพดานของท่อตรวจทั้งรอบ (7 ธ.ค. 2569)
  //   ⇒ พร้อมกัน `ท่าพร้อมกัน` ท่า (ค่าตั้งต้น 4 = จำนวน CPU ของเครื่อง GitHub) ⇒ ผลพิมพ์ตามลำดับเดิมทุกครั้ง
  //   ⇒ ⚠️ ข้อที่วัดเวลา (เช่นรอเก็บ 10 นาที) ยังมีเพดานเดิม ⇒ เครื่องแน่นขึ้นแล้วช้าลงเล็กน้อย ⇒ ⛔ ทำให้ท่าที่ควรแดงกลับผ่าน
  const ท่าพร้อมกัน = Math.max(1, Number(process.env.PK_OFFLINE_PARALLEL) || 4)
  console.log(`ของจริงผ่านครบ ⇒ ยัดของพังทีละท่า (พร้อมกันครั้งละ ${ท่าพร้อมกัน} ท่า)`)
  const ไม่จับ = []
  const ท่าทั้งหมด = Object.entries(ของพัง)
  const ผลท่า = new Array(ท่าทั้งหมด.length)
  const เวลาท่า = new Array(ท่าทั้งหมด.length)
  let ถัดไป = 0
  await Promise.all(
    Array.from({ length: Math.min(ท่าพร้อมกัน, ท่าทั้งหมด.length) }, async () => {
      while (ถัดไป < ท่าทั้งหมด.length) {
        const i = ถัดไป++
        const [, พัง] = ท่าทั้งหมด[i]
        const t0 = Date.now()
        ผลท่า[i] = await วิ่งฉาก(พัง.ฉาก, พัง)
        เวลาท่า[i] = วินาทีตั้งแต่(t0)
      }
    }),
  )
  ท่าทั้งหมด.forEach(([ชื่อ, พัง], i) => {
    const ตก = ผลท่า[i]
    const เช่น = ตก.find((x) => x.startsWith(พัง.ข้อ) && !x.includes('หาคำที่จะแทนใน sw.js ไม่เจอ'))
    console.log(`  ${เช่น ? '✅' : '⛔'} ${พัง.ข้อ} ${ชื่อ} · ${เวลาท่า[i]}${เช่น ? ` ⇒ เช่น ${เช่น}` : ` ⇒ ข้อ ${พัง.ข้อ} ⛔ แดง ${JSON.stringify(ตก)}`}`)
    if (!เช่น) ไม่จับ.push(ชื่อ)
  })
  await เบราว์เซอร์.close()
  if (ไม่จับ.length) {
    console.error(`\n⛔ โหมดพิสูจน์: ยัดของพังแล้ว **ด่านยังไม่เห็น ${ไม่จับ.length} ท่า** ⇒ ด่านตายบางส่วน`)
    for (const x of ไม่จับ) console.error('  - ' + x)
    process.exit(1)
  }
  console.log(`\n✅ โหมดพิสูจน์: ด่านจับของพังได้ครบ ${Object.keys(ของพัง).length} ท่า ⇒ ทุกข้อ ①–⑮ แดงได้ด้วยตัวเอง`)
  process.exit(0)
}

await เบราว์เซอร์.close()
if (จริง.length) {
  console.error(`\n⛔ ไม่ผ่าน — ${จริง.length} รายการ:`)
  for (const x of จริง) console.error('  - ' + x)
  process.exit(1)
}
const ร = สรุปรายการ || {}
console.log(
  `✅ ออฟไลน์ผ่านครบ 14 ข้อ ⇒ ตัวช่วยขอบเขต ${ฐาน}/ · แท็บธรรมดาเก็บแค่ที่เปิด · แอปเก็บ ${ร.ไฟล์} ไฟล์ ${ร.MB} MB (${ร.เล่ม} เล่ม ${ร.บท} บท) ใน ${ร.วินาที} วินาที` +
    ` · ระหว่างเก็บบอกร้อยละ ${ร.ร้อยละ?.length} ค่า (${ร.ร้อยละ?.slice(0, 3).join(' · ')} … ${ร.ร้อยละ?.at(-1)})` +
    ' · ⛔ เน็ตเปิดบทที่ไม่เคยเปิดได้ · การ์ดคำเดิมของบทที่เปิดแล้วใช้ได้ · บทที่ไม่เคยเปิด ⛔ พัง · HTML/JSON เน็ตก่อน · รอบใหม่ดึงเฉพาะที่เปลี่ยน · เต็มแล้วหยุด · ขอที่ถาวร · Android ส่งให้ดาวน์โหลดพื้นหลังแล้วพร้อม · กลับมาเห็นจอแล้วขอเก็บต่อ · คนเก่าแยกตัวบทรายฉบับเองในเครื่อง',
)
