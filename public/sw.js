// ⭐⭐ **ตัวช่วยออฟไลน์ของ พระคำ.ชีวิต** (service worker) ⇒ @krisada เคาะ 19 พ.ย. 2569 ⇒ ยกท่ามาจากเว็บเพลง `public/sw.js`
//
// ⭐ **ทำ 2 งาน**
//   ① **เก็บที่เปิดแล้ว** (ทุกแท็บ) ⇒ ไฟล์ของเว็บนี้ที่ผู้อ่านเปิดผ่านตา ⇒ เก็บไว้ ⇒ ไม่มีเน็ตก็เปิดซ้ำได้
//      ⇒ ภาษาเดิม (`api/card` · `api/words` · `api/lex`) เก็บแบบนี้ทางเดียว ⇒ เฉพาะบทที่เปิดแล้ว
//   ② **เก็บตัวบททั้งเล่ม** (เฉพาะเมื่อหน้าที่เปิดเป็นแอปที่ติดตั้งแล้วขอมา) ⇒ อ่านรายการ `offline.json`
//      ⇒ ดึงเฉพาะไฟล์ที่ลายนิ้วมือเปลี่ยน ⇒ ทีละรอบไม่เกิน `เวลาต่อรอบ` ⇒ หน้าเว็บขอรอบต่อไปเอง
//      ⇒ เจ้าของกติกาว่าเก็บอะไร ⇒ `tools/สร้างรายการออฟไลน์.mjs` ⇒ หน้าที่ขอและบอกสถานะ ⇒ `app/composables/ออฟไลน์.ts`
//
// ⛔⛔ **ห้ามขังผู้อ่านไว้กับรุ่นเก่า** ⇒ เว็บขึ้นวันละหลายรอบ
//   ⇒ หน้า HTML กับ JSON ทุกตัว ⇒ **เน็ตก่อน** ⇒ ได้ของใหม่เสมอเมื่อมีเน็ต ⇒ ไม่มีเน็ตจึงใช้ที่เก็บไว้
//   ⇒ `_nuxt/*` (ชื่อไฟล์มีลายของเนื้อแล้ว ⇒ ⛔ เปลี่ยนเนื้อโดยไม่เปลี่ยนชื่อ) ⇒ **ที่เก็บก่อน**
//   ⇒ ติดตั้งแล้วเข้าแทนทันที (`skipWaiting` · `clients.claim`) ⇒ ล้างแคชรุ่นอื่นของฐานนี้ตอนเข้าแทน
//
// ⭐ **ฐานของเว็บมาจากขอบเขตของตัวช่วยเอง** ⛔ เขียนตายตัว ⇒ `/v3/` บนของจริง · `/phrakham/` ในท่อ
//   ⇒ เว็บรุ่น 2 ที่รากโดเมนมี `/sw.js` ขอบเขต `/` ของมันเอง ⇒ ของเราขอบเขตแคบกว่า (`/v3/`) ⇒ เบราว์เซอร์เลือกของเราในหน้า `/v3/`
//   ⇒ แคชตั้งชื่อตามฐาน ⇒ ⛔ ปนกับรุ่นอื่นที่อยู่โดเมนเดียวกัน ⇒ ⛔ ลบแคชที่ไม่ได้ขึ้นต้น `phrakham-` ของฐานนี้
//
// ⛔ **ไม่แตะ** ⇒ คำขอข้ามโดเมน · `story-audio/` · `audio/` · คำขอที่ไม่ใช่ GET · คำขอช่วงไบต์
//   ⇒ ⭐ **ยกเว้นเสียงข้อที่ผู้อ่านกดเก็บไว้แล้ว** (31 ธ.ค. 2569 ⇒ ข้อเสนอ `docs/ผลปรึกษา/28-เก็บไว้ในเครื่อง.md` รอบ 1) ⇒ ดู `ตอบเสียง` ข้างล่าง
// ⭐ ตัวเฝ้าคือ `tools/ด่านออฟไลน์.mjs` ⇒ ตำแหน่งที่ด่านโหมดพิสูจน์แทนคำ ⇒ จดไว้ข้างบรรทัดนั้น ⇒ เปลี่ยนชื่อต้องแก้ด่านด้วย

const ราก = new URL(self.registration.scope).pathname // '/v3/' · '/phrakham/'
const ป้ายฐาน = ราก.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'ราก'
const แคชตัวบท = 'phrakham-ตัวบท-v1--' + ป้ายฐาน
const แคชที่เปิด = 'phrakham-ที่เปิด-v1--' + ป้ายฐาน
// ⭐ เสียงที่ผู้อ่านกดเก็บเองทีละเล่ม ⇒ หน้าเว็บเป็นคนเก็บ (`app/utils/เก็บเสียง.ts` ⇒ `ชื่อแคชเสียง` ตั้งชื่อแบบเดียวกัน)
//   ⇒ ⛔⛔ **ของที่คนกดเก็บ ตัวช่วยต้องไม่ลบเอง** ⇒ ตอนเข้าแทนจึงเว้นแคชนี้ไว้เหมือนแคชตัวบท
const แคชเสียง = 'phrakham-เสียง-v1--' + ป้ายฐาน
const ของเรา = (ชื่อ) => ชื่อ.startsWith('phrakham-') && ชื่อ.endsWith('--' + ป้ายฐาน)

const ที่อยู่ = (ทาง) => new URL(ราก + ทาง, self.location.origin).href
const ที่รายการ = ที่อยู่('offline.json')
// ⭐ สมุดจด *ไฟล์ไหนเก็บไว้ด้วยลายนิ้วมือไหน* ⇒ อยู่ในแคชตัวบทเอง ⇒ ⛔ มีไฟล์นี้บนเว็บจริง
const ที่สมุด = ที่อยู่('__phrakham-สมุดออฟไลน์.json')
const ที่สถานะ = ที่อยู่('__phrakham-สถานะออฟไลน์.json')
// ⭐ จดเวลาที่ผู้อ่านกดยกเลิกงานพื้นหลัง ⇒ แยกไฟล์ ⇒ ⛔ ถูกเขียนทับตอนรอบปกติจดสถานะ
const ที่พักพื้นหลัง = ที่อยู่('__phrakham-พักพื้นหลัง.json')

// ⭐ @krisada 25 พ.ย. 2569 ⇒ **เก็บต่อแม้ปิดแอป** (Background Fetch ⇒ Chrome บน Android)
//   ⇒ เดิมเก็บได้เฉพาะตอนแอปเปิดอยู่บนจอ ⇒ ออกจากแอปหรือจอดับ ⇒ มือถือหยุดตัวช่วย ⇒ บรรทัด *กำลังเก็บ… N%* ค้างเป็นชั่วโมง
//   ⇒ ไฟล์ที่ยังขาดตั้งแต่ `ขั้นต่ำพื้นหลัง` ⇒ ส่งให้เบราว์เซอร์ดาวน์โหลดเอง ⇒ มีแจ้งเตือนของเครื่อง ⇒ ปิดแอปได้
//   ⇒ เสร็จ ⇒ `backgroundfetchsuccess` ⇒ ตรวจลายทีละไฟล์ ⇒ เก็บ ⇒ ที่ตกหล่น ⇒ รอบปกติเก็บต่อ
//   ⇒ ⛔ รองรับ (iPhone · คอม · Samsung บางรุ่น) หรือเริ่มไม่ได้ ⇒ รอบปกติแบบเดิม ⇒ ⛔ เสียอะไร
//   ⇒ ผู้อ่านกดยกเลิกที่แจ้งเตือน ⇒ ⛔ เริ่มพื้นหลังซ้ำภายใน `พักหลังยกเลิก` ⇒ ⛔ กวน
//   ⇒ ⭐ คำบนแจ้งเตือน = คำที่อนุมัติแล้วบนบรรทัดสถานะ (`app/utils/ถ้อยคำติดตั้งแอป.ts` ⇒ `กำลังเก็บ` ตัด `… N%` · `พร้อมใช้` ตัด `✓ `) ⇒ ⛔ คำใหม่
//     ⇒ ตัวเฝ้า `tools/ด่านออฟไลน์.mjs` เทียบคำ 2 ตัวนี้กับไฟล์ถ้อยคำ
const ชื่อพื้นหลัง = 'phrakham-ตัวบท--' + ป้ายฐาน
const ขั้นต่ำพื้นหลัง = 30
const พักหลังยกเลิก = 24 * 3600 * 1000
const คำแจ้งกำลังเก็บ = 'กำลังเก็บพระคัมภีร์ไว้ในเครื่อง'
const คำแจ้งพร้อม = 'พร้อมใช้แบบไม่มีเน็ตแล้ว'
// ⭐ เฉพาะ Android ⇒ Chrome บนคอมก็มี Background Fetch แต่คอม ⛔ ฆ่าตัวช่วยเมื่อพับจอ ⇒ รอบปกติพอ ⇒ ด่านในท่อ (Chrome บนลินุกซ์) ใช้รอบปกติ
const ใช้พื้นหลังได้ = () => /Android/.test(self.navigator.userAgent) && !!self.registration.backgroundFetch

const เวลาต่อไฟล์ = 30000 // ไฟล์ที่ค้าง ⇒ ข้ามไปก่อน ⇒ รอบหน้าดึงใหม่ (เว็บเพลง ใบ #164)
const เวลาต่อรอบ = 120000 // ⭐ เบราว์เซอร์ฆ่าตัวช่วยที่งานเดียวยาวเกิน ~5 นาที ⇒ แบ่งรอบ ⇒ หน้าเว็บขอรอบต่อไป
const ดึงพร้อมกัน = 6
const ทุกกี่ไฟล์บอก = 25

// ---- ตัวบทรายฉบับ ⇒ แยกและประกอบ ---------------------------------------------------------------
// ⭐⭐ **รอบ 2 ของข้อเสนอ `docs/ผลปรึกษา/28-เก็บไว้ในเครื่อง.md`** (1 ม.ค. 2570) ⇒ เก็บตัวบทเป็นไฟล์รายฉบับ ⇒ รอบ 3 จะให้ติ๊กเลือกฉบับ
//   ⇒ หน้าอ่านยังขอไฟล์บทรวม `api/chapter/<เล่ม>/<บท>.json` เหมือนเดิม ⇒ มีเน็ตได้จากเน็ต
//   ⇒ ไม่มีเน็ต + ไม่มีไฟล์รวมในเครื่อง ⇒ `หาในแคช` ประกอบไฟล์รวมจากไฟล์รายฉบับ `api/chapter-v/<ฉบับ>/<เล่ม>/<บท>.json`
// ⭐⭐ **สองฟังก์ชันนี้มีที่เดียว** ⇒ `tools/สร้างรายการออฟไลน์.mjs` ตัดข้อความระหว่างป้าย ⟦ ⟧ ไปรันเองตอนสร้างเว็บ
//   ⇒ ไฟล์รายฉบับบนเว็บ กับไฟล์ที่ตัวช่วยแยกเองจากไฟล์รวมในเครื่อง ⇒ ไบต์ตรงกันทุกตัว ⇒ ลายนิ้วมือตรง ⇒ คนเก่าไม่ต้องโหลดใหม่
//   ⇒ เครื่องมือตรวจด้วยว่าแยกแล้วประกอบกลับได้ของเดิมครบทุกบท ⇒ ไฟล์บทมีช่องใหม่ที่ฟังก์ชันนี้ไม่รู้จัก ⇒ สร้างเว็บแดง
// ⟦แยกรวมฉบับ⟧
const ช่องรายฉบับ = ['คำพระเยซู', 'ย่อหน้า', 'หัวข้อ', 'เชิงอรรถ']
const ทางรายฉบับ = (ฉบับ, เล่ม, บท) => `api/chapter-v/${ฉบับ}/${เล่ม}/${บท}.json`
/** ไฟล์บทรวม ⇒ `{ <ฉบับ>: ส่วนของฉบับนั้น }` */
function แยกฉบับ(รวม) {
  const ผล = {}
  for (const ฉบับ of Object.keys(รวม.ชั้น || {})) {
    const ส่วน = { บท: รวม.บท, ฉบับ, ชั้น: รวม.ชั้น[ฉบับ] }
    for (const ช่อง of ช่องรายฉบับ) if (รวม[ช่อง] && รวม[ช่อง][ฉบับ] !== undefined) ส่วน[ช่อง] = รวม[ช่อง][ฉบับ]
    const เน้น = {}
    for (const [ชนิด, ซอง] of Object.entries(รวม.ช่วงเน้น || {})) if (ซอง[ฉบับ] !== undefined) เน้น[ชนิด] = ซอง[ฉบับ]
    if (Object.keys(เน้น).length) ส่วน.ช่วงเน้น = เน้น
    ผล[ฉบับ] = ส่วน
  }
  return ผล
}
/** ส่วนของหลายฉบับ ⇒ ไฟล์บทรวมรูปเดียวกับที่หน้าอ่านได้จากเน็ต */
function รวมฉบับ(ส่วนทั้งหมด) {
  const รวม = { บท: ส่วนทั้งหมด[0].บท, ชั้น: {}, คำพระเยซู: {}, ย่อหน้า: {}, หัวข้อ: {}, เชิงอรรถ: {}, ช่วงเน้น: {} }
  for (const ส่วน of ส่วนทั้งหมด) {
    รวม.ชั้น[ส่วน.ฉบับ] = ส่วน.ชั้น
    for (const ช่อง of ช่องรายฉบับ) if (ส่วน[ช่อง] !== undefined) รวม[ช่อง][ส่วน.ฉบับ] = ส่วน[ช่อง]
    for (const [ชนิด, ช่วง] of Object.entries(ส่วน.ช่วงเน้น || {})) (รวม.ช่วงเน้น[ชนิด] ||= {})[ส่วน.ฉบับ] = ช่วง
  }
  return รวม
}
// ⟦จบแยกรวมฉบับ⟧

const ทางบทรวม = /^api\/chapter\/([^/]+)\/([^/]+)\.json$/

/** ⭐ ไม่มีเน็ต ⇒ ประกอบไฟล์บทรวมจากไฟล์รายฉบับในแคชตัวบท ⇒ ฉบับที่มีในรายการ ⇒ ⛔ มีสักฉบับ ⇒ null */
async function ประกอบบทจากฉบับ(กุญแจ) {
  const ทาง = ทางของ(new URL(กุญแจ))
  const ต = ทาง.match(ทางบทรวม)
  if (!ต) return null
  try {
    const c = await caches.open(แคชตัวบท)
    const รายการ = await อ่านJSON(c, ที่รายการ)
    const ส่วน = []
    for (const ฉบับ of (รายการ && รายการ.ฉบับ) || []) {
      const ได้ = await c.match(ที่อยู่(ทางรายฉบับ(ฉบับ, ต[1], ต[2])), ตรงตัว)
      if (ได้) ส่วน.push(await ได้.json())
    }
    if (!ส่วน.length) return null
    return new Response(JSON.stringify(รวมฉบับ(ส่วน)), { headers: { 'content-type': 'application/json' } })
  } catch {
    return null
  }
}

// ---- ทางของคำขอ ⇒ กุญแจในแคช -----------------------------------------------------------------
/** กุญแจ = ที่อยู่ ⛔ มีคำถามท้าย (`?c=14` · `?_b=<รุ่น>`) ⇒ หน้า HTML ⇒ โฟลเดอร์ (`read/MRK` = `read/MRK/` = `read/MRK/index.html`) */
function กุญแจของ(url) {
  let p = url.pathname
  if (p.endsWith('/index.html')) p = p.slice(0, -'index.html'.length)
  else if (!p.endsWith('/') && !/\.[^/]+$/.test(p)) p += '/'
  return url.origin + p
}
/** ทางนับจากฐาน (ตัวไทยถอดรหัสแล้ว) ⇒ ใช้ตัดสินว่าแตะไหม */
const ทางของ = (url) => {
  try {
    return decodeURIComponent(url.pathname.slice(ราก.length))
  } catch {
    return url.pathname.slice(ราก.length)
  }
}

const ไม่แตะ = (ทาง) => /^(story-audio|audio)\//.test(ทาง) || ทาง === 'sw.js'
// ⭐ ด่านโหมดพิสูจน์แทนบรรทัดนี้ด้วย `() => true` ⇒ HTML กับ JSON กลายเป็นที่เก็บก่อน ⇒ ข้อ ⑦ ต้องแดง
const ใช้ที่เก็บก่อน = (ทาง) => /^_nuxt\//.test(ทาง) && !/\.json$/.test(ทาง)
// ⭐ ด่านโหมดพิสูจน์แทนบรรทัดนี้ ⇒ ภาษาเดิมไม่ถูกเก็บ ⇒ ข้อ ⑤ ต้องแดง
const เก็บตอนเปิด = (ทาง) => true

const ตรงตัว = { ignoreVary: true }

async function หาในแคช(กุญแจ) {
  for (const ชื่อ of [แคชที่เปิด, แคชตัวบท]) {
    try {
      const c = await caches.open(ชื่อ)
      const ได้ = await c.match(กุญแจ, ตรงตัว)
      if (ได้) return ได้
    } catch {
      /* ที่เก็บถูกปิด */
    }
  }
  return ประกอบบทจากฉบับ(กุญแจ)
}

async function เก็บที่เปิด(กุญแจ, res) {
  const k = ++ลำดับจด
  ที่เก็บค้าง.set(k, { กุญแจ: กุญแจ.slice(-60), ตั้งแต่: Date.now() })
  try {
    await (await caches.open(แคชที่เปิด)).put(กุญแจ, res)
  } catch {
    /* ที่เก็บเต็ม ⇒ หน้ายังได้ของจากเน็ตตามปกติ */
  } finally {
    ที่เก็บค้าง.delete(k)
  }
}

async function เน็ตก่อน(event, url, ทาง, จด) {
  const req = event.request
  const กุญแจ = กุญแจของ(url)
  try {
    จด.ขั้น = 'เน็ต'
    const res = await fetch(req)
    จด.ขั้น = 'ได้จากเน็ต'
    if (res.ok && res.type === 'basic' && !res.redirected && เก็บตอนเปิด(ทาง)) event.waitUntil(เก็บที่เปิด(กุญแจ, res.clone()))
    return res
  } catch (เหตุ) {
    จด.ขั้น = 'หาในแคชหลังเน็ตพลาด'
    const ได้ = await หาในแคช(กุญแจ)
    if (ได้) return ได้
    // ⭐ หน้าที่ไม่เคยเก็บ (ที่อยู่เดิม `/read/<เล่ม>/<บท>`) ⇒ โครงเว็บทั้งก้อน `404.html` ⇒ โค้ดของเว็บเดินเส้นทางเอง ⇒ ท่าเดียวกับที่วางเว็บ
    if (req.mode === 'navigate') {
      const โครง = (await หาในแคช(ที่อยู่('404.html'))) || (await หาในแคช(ที่อยู่('200.html')))
      if (โครง) return โครง
    }
    throw เหตุ
  }
}

async function ที่เก็บก่อน(event, url, ทาง, จด) {
  const กุญแจ = กุญแจของ(url)
  จด.ขั้น = 'หาในแคช'
  const ได้ = await หาในแคช(กุญแจ)
  if (ได้) return ได้
  จด.ขั้น = 'เน็ต'
  const res = await fetch(event.request)
  จด.ขั้น = 'ได้จากเน็ต'
  if (res.ok && res.type === 'basic' && เก็บตอนเปิด(ทาง)) event.waitUntil(เก็บที่เปิด(กุญแจ, res.clone()))
  return res
}

// ---- เสียงที่เก็บไว้ ⇒ ตอบจากเครื่อง --------------------------------------------------------------
// ⭐⭐ **ดักเฉพาะไฟล์เสียงข้อบน GitHub Pages ของเรา และเฉพาะเมื่อเครื่องนี้มีเสียงที่เก็บไว้**
//   ⇒ คนที่ไม่เคยกดเก็บ ⇒ `มีเสียงเก็บ` = false ⇒ คำขอวิ่งตรงไปเน็ตเหมือนเดิมทุกไบต์
//   ⇒ ตัวช่วยเพิ่งตื่น ยังไม่รู้ (`undefined`) ⇒ ดักไว้ก่อน ⇒ ⛔ พลาดข้อแรกตอนเปิดแอปแบบไม่มีเน็ต
//   ⇒ ไม่มีในเครื่อง ⇒ ส่งคำขอเดิมไปเน็ต
// ⭐⭐ **ตอบช่วงไบต์เอง** ⇒ Safari บน iPhone ขอเสียงเป็นช่วง (`Range`) และต้องได้ 206 ⇒ ตอบไฟล์ทั้งก้อนแล้วเล่นไม่ได้
const เป็นเสียงข้อ = (url) => url.hostname === 'aim-krisada.github.io' && /^\/phrakham-audio-[^/]+\/[^/]+\.mp3$/.test(url.pathname)
let มีเสียงเก็บ
async function ดูว่ามีเสียงเก็บ() {
  try {
    มีเสียงเก็บ = (await caches.has(แคชเสียง)) && (await (await caches.open(แคชเสียง)).keys()).length > 0
  } catch {
    มีเสียงเก็บ = false
  }
}
ดูว่ามีเสียงเก็บ()

async function ตอบเสียง(req, url) {
  let ได้ = null
  try {
    ได้ = await (await caches.open(แคชเสียง)).match(url.href, ตรงตัว)
  } catch {
    /* ที่เก็บถูกปิด */
  }
  if (!ได้) return fetch(req)
  const ช่วง = req.headers.get('range')
  if (!ช่วง) return ได้
  const ก้อน = await ได้.blob()
  const m = /^bytes=(\d*)-(\d*)$/.exec(ช่วง.trim())
  const ยาว = ก้อน.size
  let ต้น = m && m[1] ? Number(m[1]) : 0
  let ปลาย = m && m[2] ? Number(m[2]) : ยาว - 1
  if (m && !m[1] && m[2]) {
    ต้น = Math.max(0, ยาว - Number(m[2]))
    ปลาย = ยาว - 1
  }
  ปลาย = Math.min(ปลาย, ยาว - 1)
  if (!m || ต้น > ปลาย) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${ยาว}` } })
  return new Response(ก้อน.slice(ต้น, ปลาย + 1), {
    status: 206,
    headers: {
      'content-type': ได้.headers.get('content-type') || 'audio/mpeg',
      'content-range': `bytes ${ต้น}-${ปลาย}/${ยาว}`,
      'content-length': String(ปลาย - ต้น + 1),
      'accept-ranges': 'bytes',
    },
  })
}

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method === 'GET' && มีเสียงเก็บ !== false) {
    const u = new URL(req.url)
    if (เป็นเสียงข้อ(u)) return event.respondWith(ตอบเสียง(req, u))
  }
  if (req.method !== 'GET' || req.headers.has('range')) return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin || !url.pathname.startsWith(ราก)) return
  const ทาง = ทางของ(url)
  if (ไม่แตะ(ทาง)) return
  const จด = เริ่มจด(ทาง, req.destination)
  const ตอบ = (ใช้ที่เก็บก่อน(ทาง) ? ที่เก็บก่อน(event, url, ทาง, จด) : เน็ตก่อน(event, url, ทาง, จด)).finally(() => คำขอค้าง.delete(จด.k))
  event.respondWith(ตอบ)
})

// ⭐ **ตัวจดคำขอที่ยังไม่ตอบ** (23 พ.ย. 2569 ⇒ หาเหตุที่หน้าค้างแบบสุ่มบนท่อ) ⇒ ⛔ เปลี่ยนพฤติกรรม ⇒ แค่จดว่าคำขอไหนค้างอยู่ขั้นไหน
//   ⇒ คนอ่านคือ `สภาพตอนค้าง` ใน `tools/หน้าที่ตรวจ.mjs` ⇒ อ่านผ่าน Playwright ตอนโค้ดของเว็บไม่ติด
const คำขอค้าง = new Map()
const ที่เก็บค้าง = new Map()
let ลำดับจด = 0
function เริ่มจด(ทาง, ชนิด) {
  const จด = { k: ++ลำดับจด, ทาง, ชนิด, ตั้งแต่: Date.now(), ขั้น: 'เริ่ม' }
  คำขอค้าง.set(จด.k, จด)
  return จด
}
self.__pkสภาพ = () => ({
  ตอนนี้: Date.now(),
  คำขอค้าง: [...คำขอค้าง.values()],
  ที่เก็บค้าง: [...ที่เก็บค้าง.values()],
  เก็บทั้งเล่ม: !!งานที่วิ่ง,
})

// ---- ติดตั้ง · เข้าแทน ------------------------------------------------------------------------
// ⭐ แท็บธรรมดา ⛔ เก็บล่วงหน้าอะไรเลย ⇒ ติดตั้งแล้วเข้าแทนทันที
self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const ชื่อทั้งหมด = await caches.keys()
      await Promise.all(ชื่อทั้งหมด.filter((n) => ของเรา(n) && n !== แคชตัวบท && n !== แคชที่เปิด && n !== แคชเสียง).map((n) => caches.delete(n)))
      await self.clients.claim()
      await ล้าง_nuxtเก่าในที่เปิด()
      บอก({ เข้าแทน: true })
    })(),
  )
})

/** ⭐ `_nuxt/*` ของรุ่นก่อนในแคชที่เปิด ⇒ ลบเมื่อรู้รายการของรุ่นนี้ ⇒ ⛔ ไม่งั้นโตทุกรอบที่เว็บขึ้น */
async function ล้าง_nuxtเก่าในที่เปิด() {
  try {
    const r = await ดึง(ที่รายการ)
    if (!r.ok) return
    const รายการ = await r.json()
    const ยังใช้ = new Set(รายการ.ไฟล์.map(([ทาง]) => ที่อยู่(ทาง)))
    const c = await caches.open(แคชที่เปิด)
    for (const k of await c.keys()) {
      const ทาง = ทางของ(new URL(k.url))
      if (/^_nuxt\//.test(ทาง) && !ยังใช้.has(k.url)) await c.delete(k)
    }
  } catch {
    /* ไม่มีเน็ต ⇒ ไว้รอบหน้า */
  }
}

// ---- บอกหน้าเว็บ ----------------------------------------------------------------------------
async function บอก(ข่าว) {
  try {
    const ทุกหน้า = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    for (const c of ทุกหน้า) c.postMessage({ type: 'phrakham-ออฟไลน์', ...ข่าว })
  } catch {
    /* ⛔ มีหน้าเปิดอยู่ */
  }
}

// ---- เก็บตัวบททั้งเล่ม ------------------------------------------------------------------------
async function ดึง(u) {
  const ctl = new AbortController()
  const t = setTimeout(() => ctl.abort(), เวลาต่อไฟล์)
  try {
    return await fetch(u, { cache: 'no-cache', signal: ctl.signal })
  } finally {
    clearTimeout(t)
  }
}
async function อ่านJSON(c, กุญแจ) {
  try {
    const ได้ = await c.match(กุญแจ, ตรงตัว)
    return ได้ ? await ได้.json() : null
  } catch {
    return null
  }
}
const เขียนJSON = (c, กุญแจ, ค่า) => c.put(กุญแจ, new Response(JSON.stringify(ค่า), { headers: { 'content-type': 'application/json' } }))

// ⭐ ด่านโหมดพิสูจน์แทนบรรทัดนี้ด้วย `() => false` ⇒ ที่เก็บเต็มแล้วยังดึงต่อ ⇒ ข้อ ⑧ ต้องแดง
const ที่เก็บเต็ม = (เหตุ) => !!เหตุ && (เหตุ.name === 'QuotaExceededError' || เหตุ.code === 22)

async function ลายของ(ไบต์) {
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', ไบต์))
  return [...h.slice(0, 8)].map((x) => x.toString(16).padStart(2, '0')).join('')
}

/** หนึ่งรอบ ⇒ คืน `{ ทั้งหมด, มีแล้ว, ขนาดรวม, จบ, เต็ม, พลาด }` */
async function เก็บรอบหนึ่ง() {
  const เริ่ม = Date.now()
  const c = await caches.open(แคชตัวบท)
  let รายการ = null
  try {
    const r = await ดึง(ที่รายการ)
    if (r.ok) {
      รายการ = await r.clone().json()
      await c.put(ที่รายการ, r)
    }
  } catch (เหตุ) {
    if (ที่เก็บเต็ม(เหตุ)) return จบด้วยเต็ม(c, null)
  }
  if (!รายการ) รายการ = await อ่านJSON(c, ที่รายการ)
  if (!รายการ || !Array.isArray(รายการ.ไฟล์)) return { ไม่มีรายการ: true, จบ: true }

  const สมุด = (await อ่านJSON(c, ที่สมุด)) || {}
  const มีอยู่ = new Set((await c.keys()).map((r) => r.url))
  const ครบ = (ทาง, ลาย) => สมุด[ทาง] === ลาย && มีอยู่.has(ที่อยู่(ทาง))
  let ค้าง = รายการ.ไฟล์.filter(([ทาง, ลาย]) => !ครบ(ทาง, ลาย))

  // ⭐ คนเก่าที่มีไฟล์บทรวมในเครื่องแล้ว ⇒ แยกเองในเครื่อง ⛔ โหลดใหม่ 47 MB ⇒ แล้วค่อยนับที่ยังขาด
  const แยก = await แยกจากบทรวมในเครื่อง(c, รายการ, ค้าง, สมุด, มีอยู่, เริ่ม)
  if (แยก.เต็ม) {
    await เขียนJSON(c, ที่สมุด, สมุด).catch(() => {})
    return จบด้วยเต็ม(c, รายการ)
  }
  if (แยก.ทำแล้ว) ค้าง = รายการ.ไฟล์.filter(([ทาง, ลาย]) => !ครบ(ทาง, ลาย))

  // ⭐ ดูที่ว่างก่อนเริ่ม ⇒ ไม่พอแน่ ๆ ⇒ ⛔ เริ่มดึงให้เต็มกลางทาง
  try {
    const ต้องใช้ = ค้าง.reduce((s, [, , n]) => s + n, 0)
    const ประมาณ = await navigator.storage?.estimate?.()
    if (ประมาณ?.quota && ต้องใช้ > 0 && ประมาณ.quota - (ประมาณ.usage || 0) < ต้องใช้ * 1.1) return จบด้วยเต็ม(c, รายการ)
  } catch {
    /* ⛔ รู้ที่ว่าง ⇒ ลองดึงไปก่อน ⇒ เต็มเมื่อไรหยุดตรงนั้น */
  }

  // ⭐ เก็บต่อแม้ปิดแอป ⇒ ส่งให้เบราว์เซอร์ ⇒ รอบนี้จบตรงนี้ ⇒ ผลมาทาง `backgroundfetchsuccess`
  const พื้นหลัง = await เริ่มพื้นหลัง(c, ค้าง)
  if (พื้นหลัง) {
    const มีแล้ว = รายการ.ไฟล์.length - ค้าง.length
    return { ทั้งหมด: รายการ.ไฟล์.length, มีแล้ว, ขนาดรวม: รายการ.ขนาดรวม, จบ: false, พลาด: 0, เต็ม: false, พื้นหลัง: true }
  }

  let เต็ม = false
  let พลาด = 0
  let ทำแล้ว = 0
  let หมดเวลา = false
  const คิว = ค้าง.slice()
  const คนดึง = async () => {
    while (คิว.length && !เต็ม) {
      if (Date.now() - เริ่ม > เวลาต่อรอบ) {
        หมดเวลา = true
        return
      }
      const [ทาง, ลาย] = คิว.shift()
      try {
        const r = await ดึง(ที่อยู่(ทาง))
        if (!r.ok) {
          พลาด++
          continue
        }
        const ไบต์ = await r.arrayBuffer()
        // ⭐ ไบต์ไม่ตรงลายในรายการ (ที่วางเว็บส่งของรุ่นอื่นมาระหว่างเว็บขึ้น) ⇒ ⛔ จด ⇒ รอบหน้าดึงใหม่
        if ((await ลายของ(ไบต์)) !== ลาย) {
          พลาด++
          continue
        }
        // ⭐ เก็บแค่ชนิดไฟล์ ⇒ ⛔ ยกหัวทั้งชุด (`content-encoding` ของไบต์ที่ถอดแล้ว ⇒ เบราว์เซอร์อ่านเพี้ยน)
        const ชนิด = r.headers.get('content-type')
        await c.put(ที่อยู่(ทาง), new Response(ไบต์, { status: 200, headers: ชนิด ? { 'content-type': ชนิด } : {} }))
        สมุด[ทาง] = ลาย
        ทำแล้ว++
        if (ทำแล้ว % ทุกกี่ไฟล์บอก === 0) {
          await เขียนJSON(c, ที่สมุด, สมุด)
          บอก({ กำลังเก็บ: true })
        }
      } catch (เหตุ) {
        if (ที่เก็บเต็ม(เหตุ)) เต็ม = true
        else พลาด++
      }
    }
  }
  await Promise.all(Array.from({ length: ดึงพร้อมกัน }, คนดึง))

  // ⭐ ลบไฟล์ที่รายการรุ่นนี้ไม่มีแล้ว (`_nuxt/*` ของรุ่นก่อน ⇒ บทที่ย้ายที่) ⇒ เฉพาะเมื่อรายการมาจากเน็ตรอบนี้หรือที่เก็บ ⇒ ⛔ รายการว่าง
  if (!เต็ม && รายการ.ไฟล์.length) {
    const ยังใช้ = new Set(รายการ.ไฟล์.map(([ทาง]) => ที่อยู่(ทาง)))
    // ⭐ ไฟล์บทรวมของคนเก่า ⇒ เก็บไว้จนไฟล์รายฉบับของบทนั้นครบ ⇒ ของใหม่ครบก่อน ค่อยลบของเก่า
    const บทยังไม่ครบ = บทที่ฉบับยังไม่ครบ(รายการ, สมุด, new Set((await c.keys()).map((r) => r.url)))
    for (const ทาง of Object.keys(สมุด)) if (!ยังใช้.has(ที่อยู่(ทาง)) && !บทยังไม่ครบ.has(ทาง)) delete สมุด[ทาง]
    for (const k of await c.keys()) {
      if (ยังใช้.has(k.url) || k.url === ที่รายการ || k.url === ที่สมุด || k.url === ที่สถานะ || k.url === ที่พักพื้นหลัง) continue
      if (บทยังไม่ครบ.has(ทางของ(new URL(k.url)))) continue
      await c.delete(k)
    }
  }
  try {
    await เขียนJSON(c, ที่สมุด, สมุด)
  } catch (เหตุ) {
    if (ที่เก็บเต็ม(เหตุ)) เต็ม = true
  }
  if (เต็ม) return จบด้วยเต็ม(c, รายการ)
  const มีแล้ว = รายการ.ไฟล์.filter(([ทาง, ลาย]) => สมุด[ทาง] === ลาย).length
  const จบ = !หมดเวลา
  try {
    await เขียนJSON(c, ที่สถานะ, { เต็มเมื่อ: 0, จบเมื่อ: จบ ? Date.now() : 0, รุ่น: รายการ.รุ่น })
  } catch {
    /* เต็มพอดี ⇒ รอบหน้ารู้เอง */
  }
  return { ทั้งหมด: รายการ.ไฟล์.length, มีแล้ว, ขนาดรวม: รายการ.ขนาดรวม, จบ, พลาด, เต็ม: false }
}

// ---- คนเก่า ⇒ แยกไฟล์บทรวมที่อยู่ในเครื่องแล้ว --------------------------------------------------------
/** ไฟล์รายฉบับในรายการ ⇒ จัดกลุ่มตามบท ⇒ `{ 'api/chapter/MRK/1.json': [[ทาง, ลาย, ขนาด], ...] }` */
function รายฉบับตามบท(รายการ) {
  const กลุ่ม = new Map()
  for (const แถว of รายการ.ไฟล์) {
    const ต = แถว[0].match(/^api\/chapter-v\/[^/]+\/([^/]+)\/([^/]+)\.json$/)
    if (!ต) continue
    const รวม = `api/chapter/${ต[1]}/${ต[2]}.json`
    if (!กลุ่ม.has(รวม)) กลุ่ม.set(รวม, [])
    กลุ่ม.get(รวม).push(แถว)
  }
  return กลุ่ม
}
/** ทางของไฟล์บทรวมที่ไฟล์รายฉบับของบทนั้นยังไม่ครบ ⇒ ห้ามลบไฟล์รวม */
function บทที่ฉบับยังไม่ครบ(รายการ, สมุด, มีอยู่) {
  const ผล = new Set()
  for (const [รวม, แถว] of รายฉบับตามบท(รายการ)) if (!แถว.every(([ทาง, ลาย]) => สมุด[ทาง] === ลาย && มีอยู่.has(ที่อยู่(ทาง)))) ผล.add(รวม)
  return ผล
}
// ⭐ ด่านโหมดพิสูจน์แทนบรรทัดนี้ด้วย `const แยกเองได้ = false` ⇒ คนเก่าโหลดไฟล์รายฉบับใหม่ทั้งหมด ⇒ ข้อ ⑮ ต้องแดง
const แยกเองได้ = true
/**
 * ⭐ ทีละบท ⇒ อ่านไฟล์รวม ⇒ แยก ⇒ ไบต์ตรงลายในรายการ ⇒ เก็บ ⇒ ครบทุกฉบับของบทนั้น ⇒ ลบไฟล์รวม
 *   ⇒ ⛔ เก็บของใหม่ทั้งก้อนก่อนแล้วค่อยลบ ⇒ เครื่องเล็กต้องมีที่ว่างเพิ่มอีก 47 MB ⇒ ทีละบทใช้เพิ่มแค่บทเดียว
 *   ⇒ ไฟล์รวมเป็นรุ่นเก่า (ลายไม่ตรง) ⇒ ฉบับนั้นโหลดจากเน็ตตามปกติ ⇒ ไฟล์รวมอยู่จนบทนั้นครบ ⇒ ไม่มีเน็ตก็ยังอ่านได้ตลอดทาง
 */
async function แยกจากบทรวมในเครื่อง(c, รายการ, ค้าง, สมุด, มีอยู่, เริ่ม) {
  let ทำแล้ว = 0
  if (!แยกเองได้) return { ทำแล้ว, เต็ม: false }
  const ค้างตามทาง = new Set(ค้าง.map(([ทาง]) => ทาง))
  const เข้ารหัส = new TextEncoder()
  let บทที่แยก = 0
  for (const [รวม, แถว] of รายฉบับตามบท(รายการ)) {
    if (Date.now() - เริ่ม > เวลาต่อรอบ) break
    if (!มีอยู่.has(ที่อยู่(รวม)) || !แถว.some(([ทาง]) => ค้างตามทาง.has(ทาง))) continue
    const เดิม = await อ่านJSON(c, ที่อยู่(รวม))
    if (!เดิม || !เดิม.ชั้น) continue
    const ส่วน = แยกฉบับ(เดิม)
    try {
      for (const [ทาง, ลาย] of แถว) {
        if (!ค้างตามทาง.has(ทาง)) continue
        const ฉบับ = ทาง.split('/')[2]
        if (!ส่วน[ฉบับ]) continue
        const ไบต์ = เข้ารหัส.encode(JSON.stringify(ส่วน[ฉบับ]))
        if ((await ลายของ(ไบต์)) !== ลาย) continue
        await c.put(ที่อยู่(ทาง), new Response(ไบต์, { status: 200, headers: { 'content-type': 'application/json' } }))
        สมุด[ทาง] = ลาย
        มีอยู่.add(ที่อยู่(ทาง))
        ทำแล้ว++
      }
    } catch (เหตุ) {
      if (ที่เก็บเต็ม(เหตุ)) return { ทำแล้ว, เต็ม: true }
      continue
    }
    if (แถว.every(([ทาง, ลาย]) => สมุด[ทาง] === ลาย && มีอยู่.has(ที่อยู่(ทาง)))) {
      await c.delete(ที่อยู่(รวม))
      มีอยู่.delete(ที่อยู่(รวม))
      delete สมุด[รวม]
    }
    if (++บทที่แยก % 40 === 0) {
      await เขียนJSON(c, ที่สมุด, สมุด).catch(() => {})
      บอก({ กำลังเก็บ: true })
    }
  }
  if (ทำแล้ว) await เขียนJSON(c, ที่สมุด, สมุด).catch(() => {})
  return { ทำแล้ว, เต็ม: false }
}

async function จบด้วยเต็ม(c, รายการ) {
  try {
    await เขียนJSON(c, ที่สถานะ, { เต็มเมื่อ: Date.now(), จบเมื่อ: 0, รุ่น: รายการ?.รุ่น || '' })
  } catch {
    /* เต็มจนจดไม่ได้ ⇒ หน้าเว็บรู้จากข่าวนี้แทน */
  }
  return { ทั้งหมด: รายการ?.ไฟล์?.length || 0, มีแล้ว: 0, จบ: true, เต็ม: true, พลาด: 0 }
}

// ---- เก็บต่อแม้ปิดแอป (Background Fetch) ----------------------------------------------------------
/** คืน true ⇒ มีงานพื้นหลังวิ่งอยู่แล้ว หรือเพิ่งเริ่มได้ ⇒ รอบปกติ ⛔ ต้องดึงเอง */
async function เริ่มพื้นหลัง(c, ค้าง) {
  if (!ใช้พื้นหลังได้()) return false
  try {
    const bf = self.registration.backgroundFetch
    if (await bf.get(ชื่อพื้นหลัง)) return true
    if (ค้าง.length < ขั้นต่ำพื้นหลัง) return false
    const พัก = (await อ่านJSON(c, ที่พักพื้นหลัง)) || {}
    if (พัก.ยกเลิกเมื่อ && Date.now() - พัก.ยกเลิกเมื่อ < พักหลังยกเลิก) return false
    await bf.fetch(
      ชื่อพื้นหลัง,
      ค้าง.map(([ทาง]) => ที่อยู่(ทาง)),
      { title: คำแจ้งกำลังเก็บ, icons: [{ src: ที่อยู่('icons/icon-192.png'), sizes: '192x192', type: 'image/png' }] },
    )
    return true
  } catch {
    // ⭐ เบราว์เซอร์ไม่ยอม (ปิดสิทธิ์ดาวน์โหลด · ที่ว่างไม่พอ) ⇒ รอบปกติ
    return false
  }
}

/** งานพื้นหลังจบ (ครบหรือไม่ครบ) ⇒ ตรวจลายทีละไฟล์ ⇒ เก็บ ⇒ บอกหน้าเว็บ ⇒ ที่ตกหล่นรอบปกติเก็บต่อ */
async function รับพื้นหลัง(event, สำเร็จ) {
  const c = await caches.open(แคชตัวบท)
  const รายการ = await อ่านJSON(c, ที่รายการ)
  const ไฟล์ = Array.isArray(รายการ?.ไฟล์) ? รายการ.ไฟล์ : []
  const ตามที่อยู่ = new Map(ไฟล์.map(([ทาง, ลาย]) => [ที่อยู่(ทาง), [ทาง, ลาย]]))
  const สมุด = (await อ่านJSON(c, ที่สมุด)) || {}
  let เต็ม = false
  let records = []
  try {
    records = await event.registration.matchAll()
  } catch {
    /* ⛔ ได้ ⇒ รอบปกติเก็บแทน */
  }
  for (const rec of records) {
    if (เต็ม) break
    try {
      const x = ตามที่อยู่.get(rec.request.url)
      if (!x) continue
      const res = await rec.responseReady
      if (!res || !res.ok) continue
      const ไบต์ = await res.arrayBuffer()
      if ((await ลายของ(ไบต์)) !== x[1]) continue
      const ชนิด = res.headers.get('content-type')
      await c.put(rec.request.url, new Response(ไบต์, { status: 200, headers: ชนิด ? { 'content-type': ชนิด } : {} }))
      สมุด[x[0]] = x[1]
    } catch (เหตุ) {
      if (ที่เก็บเต็ม(เหตุ)) เต็ม = true
    }
  }
  try {
    await เขียนJSON(c, ที่สมุด, สมุด)
  } catch (เหตุ) {
    if (ที่เก็บเต็ม(เหตุ)) เต็ม = true
  }
  const มีอยู่ = new Set((await c.keys()).map((r) => r.url))
  const มีแล้ว = ไฟล์.filter(([ทาง, ลาย]) => สมุด[ทาง] === ลาย && มีอยู่.has(ที่อยู่(ทาง))).length
  const ครบ = ไฟล์.length > 0 && มีแล้ว === ไฟล์.length
  if (ครบ) {
    try {
      await เขียนJSON(c, ที่สถานะ, { เต็มเมื่อ: 0, จบเมื่อ: Date.now(), รุ่น: รายการ.รุ่น })
    } catch {
      /* เต็มพอดี */
    }
  }
  if (สำเร็จ && ครบ) await event.updateUI?.({ title: คำแจ้งพร้อม }).catch(() => {})
  // ⭐ ข่าวรูปเดียวกับรอบปกติ ⇒ ยังไม่ครบแต่คืบ ⇒ หน้าเว็บขอรอบต่อไปเอง (รอบปกติเก็บที่ตกหล่น)
  บอก({ รอบจบ: true, จบ: ครบ, เต็ม, มีแล้ว, ทั้งหมด: ไฟล์.length, พลาด: 0 })
}
self.addEventListener('backgroundfetchsuccess', (event) => event.waitUntil(ทำตามคิว(() => รับพื้นหลัง(event, true))))
self.addEventListener('backgroundfetchfail', (event) => event.waitUntil(ทำตามคิว(() => รับพื้นหลัง(event, false))))
// ⭐ ผู้อ่านกดยกเลิกที่แจ้งเตือน ⇒ จด ⇒ ⛔ เริ่มพื้นหลังซ้ำภายใน `พักหลังยกเลิก` ⇒ เปิดแอปอยู่ก็ยังเก็บแบบรอบปกติ
self.addEventListener('backgroundfetchabort', (event) =>
  event.waitUntil(
    (async () => {
      const c = await caches.open(แคชตัวบท)
      await เขียนJSON(c, ที่พักพื้นหลัง, { ยกเลิกเมื่อ: Date.now() }).catch(() => {})
      บอก({ ยกเลิกพื้นหลัง: true })
    })(),
  ),
)
// ⭐ แตะแจ้งเตือน ⇒ เปิดแอป
self.addEventListener('backgroundfetchclick', (event) => event.waitUntil(self.clients.openWindow(ราก)))

// ⭐ งานที่เขียนสมุด (รอบปกติ · รับงานพื้นหลัง) ⇒ ทีละงาน ⇒ ⛔ อ่านสมุดพร้อมกันแล้วเขียนทับกัน
//   ⇒ เจอในท่อ 25 พ.ย. 2569 ⇒ รับงานพื้นหลังยังเก็บไม่เสร็จ หน้าเว็บขอรอบปกติ ⇒ สมุดของรอบปกติทับ ⇒ บรรทัดเป็น *ไม่ครบ*
let คิวสมุด = Promise.resolve()
const ทำตามคิว = (งาน) => (คิวสมุด = คิวสมุด.then(งาน, งาน))

let งานที่วิ่ง = null
self.addEventListener('message', (event) => {
  // ⭐ หน้าเว็บเก็บหรือลบเสียง ⇒ ดูใหม่ว่ายังมีเสียงในเครื่องไหม
  if (event.data && event.data.type === 'phrakham-เสียงเปลี่ยน') return event.waitUntil(ดูว่ามีเสียงเก็บ())
  if (!event.data || event.data.type !== 'phrakham-เก็บทั้งเล่ม') return
  if (!งานที่วิ่ง)
    งานที่วิ่ง = ทำตามคิว(เก็บรอบหนึ่ง)
      .catch(() => ({ จบ: false, พลาด: 1 }))
      .then((ผล) => {
        งานที่วิ่ง = null
        บอก({ รอบจบ: true, ...ผล })
        return ผล
      })
  event.waitUntil(งานที่วิ่ง)
})
