// ⭐⭐ **ตัวช่วยออฟไลน์ ฝั่งหน้าเว็บ ⇒ ลงทะเบียน · ขอให้เก็บตัวบททั้งเล่ม · อ่านสถานะ ⇒ ที่เดียวทั้งเว็บ**
//   (ยกท่ามาจากเว็บเพลง `src/lib/offlineReady.js` · `src/main.js` ⇒ @krisada เคาะ 19 พ.ย. 2569)
//
// ⭐ **ลงทะเบียนทุกแท็บ** ⇒ `sw.js?b=<รุ่นของเว็บ>` ⇒ เว็บขึ้นรอบใหม่ ⇒ ที่อยู่ของตัวช่วยเปลี่ยน ⇒ เบราว์เซอร์ติดตั้งตัวใหม่ ⇒ เข้าแทนทันที
//   ⇒ ขอบเขต = ฐานของเว็บ (`useRuntimeConfig().app.baseURL`) ⇒ ⛔ เขียนตายตัว ⇒ `/v3/` บนของจริง · `/phrakham/` ในท่อ
// ⭐ **ขอให้เก็บทั้งเล่มเฉพาะตอนเปิดเป็นแอป** (`เปิดเป็นแอป` ⇒ `app/composables/ติดตั้งแอป.ts`) ⇒ แท็บธรรมดาเก็บแค่ที่เปิด
//   ⇒ ขอที่ว่างแบบถาวร (`navigator.storage.persist()`) ก่อนขอเก็บครั้งแรก ⇒ เครื่องจะ ⛔ ลบทิ้งเองตอนที่เก็บเหลือน้อย
//   ⇒ ตัวช่วยเก็บทีละรอบ (ไม่เกิน 2 นาที) ⇒ รอบจบแต่ยังไม่ครบ ⇒ ขอรอบต่อไป ⇒ รอบไหน ⛔ คืบ ⇒ หยุดขอจนกว่าเน็ตกลับมาหรือเปิดแอปใหม่
//   ⇒ ⛔ **ที่เก็บเต็ม ⇒ หยุดขอทันที ⇒ ⛔ วน** ⇒ บรรทัดสถานะบอกให้ล้างที่
// ⭐ **ไม่วนถามเป็นจังหวะ** ⇒ อ่านสถานะใหม่เมื่อมีเรื่องจริงเท่านั้น ⇒ ข่าวจากตัวช่วย · เน็ตมา/หาย · ตัวช่วยตัวใหม่เข้าแทน
// ⭐ ตัวเฝ้าคือ `tools/ด่านออฟไลน์.mjs`
import { ref, watch } from 'vue'
import { เปิดเป็นแอป, ติดตั้งแล้ว, ปิดการ์ดแล้ว } from '~/composables/ติดตั้งแอป'
import { ตัดสินสถานะ, type สถานะออฟไลน์ } from '~/utils/สถานะออฟไลน์'
import { ภาพเสียง, ตัดสินของใหม่, type รายการเสียง } from '~/utils/ของใหม่'
import { ถ้อยคำติดตั้งแอป } from '~/utils/ถ้อยคำติดตั้งแอป'

export const สถานะออฟไลน์ = ref<สถานะออฟไลน์>({ แบบ: 'ไม่มี' })
/** × บนบรรทัดเขียว ⇒ จำในเครื่องนี้ */
export const ปิดบรรทัดพร้อมแล้ว = ref(false)
const กุญแจปิดบรรทัด = 'phrakham.offline-ready-dismissed'
// ⭐ ใบ #187 ⇒ ของที่ผู้อ่านเห็นแล้ว ⇒ จดตอนเปิดแอปครั้งแรกที่พร้อม และทุกครั้งที่กด × บนบรรทัดเขียว
//   ⇒ รุ่น = `รุ่น` ของ `offline.json` (เปลี่ยนเมื่อไฟล์ไหนเปลี่ยน) · เสียง = `ภาพเสียง()` ของ `api/audio.json`
const กุญแจรุ่นที่เห็น = 'phrakham.update-seen-build'
const กุญแจเสียงที่เห็น = 'phrakham.update-seen-audio'
/** ⭐ 2 ม.ค. 2570 ⇒ เครื่องนี้เคยเก็บครบ ⇒ จดทั้งตอน `พร้อม` และ `เสี่ยง` (ครบแต่เครื่องไม่รับปากเก็บถาวร ⇒ ไม่เคยจดรุ่นที่เห็น) */
const กุญแจเคยครบ = 'phrakham.offline-complete-once'
/** ของรุ่นที่อยู่ในเครื่องตอนนี้ ⇒ อ่านจากแคชตัวบท ⇒ ใช้ตอนกด × */
let ของรุ่นนี้: { รุ่น: string; เสียง: string[] } | null = null

let ฐาน = '/'
let เริ่มแล้ว = false
let ขอถาวรแล้ว = false
let ไม่ยอมถาวร = false
let เต็มรอบนี้ = false
let ขอไปกี่รอบ = 0
let มีแล้วรอบก่อน = -1
let รอบวิ่งอยู่ = false
let จบรอบแล้ว = false
let ตัวจับเวลา: ReturnType<typeof setTimeout> | null = null
/** ⭐ 2 ม.ค. 2570 ⇒ รอบอัปเดตแอป ⇒ จำนวนไฟล์ที่ขาดตอนเริ่ม (ต่อรุ่น) ⇒ ร้อยละนับ 0 ⇒ 100 ของรอบนี้ */
let ฐานอัปเดต = { รุ่น: '', ขาด: 0 }
/** ทะเบียนของเราเอง ⇒ ⛔ ใช้ `serviceWorker.ready` ⇒ เว็บรุ่น 2 ที่รากโดเมนมีตัวช่วยขอบเขต `/` ⇒ `ready` อาจได้ตัวนั้นก่อนของเราเข้าแทน */
let ทะเบียน: Promise<ServiceWorkerRegistration> | null = null

/** รอจนทะเบียนของเรามีตัวช่วยที่ทำงานอยู่ */
async function ตัวช่วยที่ทำงาน() {
  if (!ทะเบียน) return null
  const reg = await ทะเบียน
  if (reg.active) return reg.active
  const ตัว = reg.installing || reg.waiting
  if (!ตัว) return null
  await new Promise<void>((ok) => {
    const ดู = () => {
      if (ตัว.state === 'activated' || ตัว.state === 'redundant') ok()
    }
    ตัว.addEventListener('statechange', ดู)
    ดู()
  })
  return reg.active
}
const เพดานรอบ = 60
const รอข่าวนานสุด = 180000

/** ชื่อแคช ⇒ ชุดเดียวกับ `public/sw.js` ⇒ ตั้งตามฐาน */
function ชื่อแคชตัวบท(scopePath: string) {
  const ป้าย = scopePath.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'ราก'
  return 'phrakham-ตัวบท-v1--' + ป้าย
}

/** ชื่องานเก็บต่อแม้ปิดแอป ⇒ ชุดเดียวกับ `ชื่อพื้นหลัง` ใน `public/sw.js` */
function ชื่อพื้นหลัง(scopePath: string) {
  const ป้าย = scopePath.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'ราก'
  return 'phrakham-ตัวบท--' + ป้าย
}

/** งานพื้นหลัง (Background Fetch ⇒ ชนิดยังไม่อยู่ใน lib.dom) */
interface งานพื้นหลัง extends EventTarget {
  matchAll(): Promise<{ responseReady: Promise<Response> }[]>
}
let ฟังงานพื้นหลัง: EventTarget | null = null
let จังหวะคืบ: ReturnType<typeof setTimeout> | null = null
/**
 * ⭐ งานพื้นหลังเก็บลงที่เก็บตอนจบทีเดียว ⇒ ระหว่างทางนับจากในแคชได้ 0 ⇒ ร้อยละค้าง
 *   ⇒ นับไฟล์ที่เบราว์เซอร์โหลดเสร็จแล้ว (`responseReady` ตอบภายในชั่วครู่) ⇒ บวกเข้า *มีแล้ว* ⇒ ⛔ เกิน ทั้งหมด − 1 (ยังไม่ได้ตรวจลาย)
 */
async function นับงานพื้นหลัง(reg: ServiceWorkerRegistration | undefined, scope: string) {
  const bf = (reg as unknown as { backgroundFetch?: { get(id: string): Promise<งานพื้นหลัง | undefined> } })?.backgroundFetch
  if (!bf) return 0
  try {
    const งาน = await bf.get(ชื่อพื้นหลัง(scope))
    if (!งาน) return 0
    if (ฟังงานพื้นหลัง !== งาน) {
      ฟังงานพื้นหลัง = งาน
      งาน.addEventListener('progress', () => {
        if (จังหวะคืบ) return
        จังหวะคืบ = setTimeout(() => {
          จังหวะคืบ = null
          อ่านสถานะ()
        }, 2000)
      })
    }
    const ทุกไฟล์ = await งาน.matchAll()
    const ชั่วครู่ = new Promise<false>((ok) => setTimeout(() => ok(false), 50))
    const เสร็จ = await Promise.all(ทุกไฟล์.map((x) => Promise.race([x.responseReady.then(() => true, () => false), ชั่วครู่])))
    return เสร็จ.filter(Boolean).length
  } catch {
    return 0
  }
}

export function ปิดบรรทัดพร้อม() {
  ปิดบรรทัดพร้อมแล้ว.value = true
  // ⭐ ใบ #187 เกณฑ์ข้อ 2 ⇒ ปิดแล้ว ⇒ ไม่ขึ้นซ้ำจนกว่าจะมีรุ่นใหม่อีก
  if (สถานะออฟไลน์.value.อัปเดต) สถานะออฟไลน์.value = { ...สถานะออฟไลน์.value, อัปเดต: undefined }
  try {
    if (ของรุ่นนี้) จำของที่เห็น(ของรุ่นนี้)
    localStorage.setItem(กุญแจปิดบรรทัด, '1')
  } catch {
    /* โหมดส่วนตัว ⇒ จำแค่รอบนี้ */
  }
}

function จำของที่เห็น(ของ: { รุ่น: string; เสียง: string[] }) {
  localStorage.setItem(กุญแจรุ่นที่เห็น, ของ.รุ่น)
  localStorage.setItem(กุญแจเสียงที่เห็น, JSON.stringify(ของ.เสียง))
}

/** ⭐ ใบ #187 ⇒ คำตัดสินอยู่ที่ `ตัดสินของใหม่()` ⇒ ที่นี่แค่อ่านและจดในเครื่อง */
function ดูของใหม่(ของ: { รุ่น: string; เสียง: string[] }, หนังสือ: Map<string, string>): string[] | undefined {
  try {
    const เสียงเดิม = JSON.parse(localStorage.getItem(กุญแจเสียงที่เห็น) || '[]') as string[]
    const ได้ = ตัดสินของใหม่(localStorage.getItem(กุญแจรุ่นที่เห็น), เสียงเดิม, ของ, (รหัส) => หนังสือ.get(รหัส), ถ้อยคำติดตั้งแอป)
    if (ได้.ต้องจด) จำของที่เห็น(ของ)
    return ได้.อัปเดต
  } catch {
    /* โหมดส่วนตัว ⇒ จำไม่ได้ ⇒ ⛔ บอกว่าอัปเดต (ทุกครั้งจะเป็นครั้งแรก) */
    return undefined
  }
}

async function ขอที่ถาวร() {
  if (ขอถาวรแล้ว) return
  ขอถาวรแล้ว = true
  try {
    const st = navigator.storage
    if (!st || typeof st.persist !== 'function') return
    if (typeof st.persisted === 'function' && (await st.persisted())) return
    ไม่ยอมถาวร = !(await st.persist())
  } catch {
    /* ไม่ยอมตอบ ⇒ ถือว่าไม่รู้ ⛔ ใช่ไม่ยอม */
  }
}

/** ขอให้ตัวช่วยเก็บทั้งเล่มอีกหนึ่งรอบ ⇒ เฉพาะเปิดเป็นแอป · มีเน็ต · ⛔ เต็ม · ⛔ เกินเพดาน */
async function ขอเก็บ() {
  if (!เปิดเป็นแอป.value || เต็มรอบนี้ || รอบวิ่งอยู่ || ขอไปกี่รอบ >= เพดานรอบ) return
  if (navigator.onLine === false) return
  await ขอที่ถาวร()
  try {
    const ตัว = await ตัวช่วยที่ทำงาน()
    if (!ตัว || รอบวิ่งอยู่) return
    ขอไปกี่รอบ++
    รอบวิ่งอยู่ = true
    จบรอบแล้ว = false
    ตัว.postMessage({ type: 'phrakham-เก็บทั้งเล่ม' })
    // ⭐ ตัวช่วยถูกเบราว์เซอร์ฆ่ากลางรอบ ⇒ ⛔ มีข่าวจบ ⇒ รอนานพอแล้วขอใหม่ (นับเพดานเดียวกัน)
    if (ตัวจับเวลา) clearTimeout(ตัวจับเวลา)
    ตัวจับเวลา = setTimeout(() => {
      รอบวิ่งอยู่ = false
      ขอเก็บ()
    }, รอข่าวนานสุด)
  } catch {
    รอบวิ่งอยู่ = false
  }
}

interface ข่าว {
  type?: string
  รอบจบ?: boolean
  จบ?: boolean
  เต็ม?: boolean
  มีแล้ว?: number
  ทั้งหมด?: number
  เข้าแทน?: boolean
  กำลังเก็บ?: boolean
  ยกเลิกพื้นหลัง?: boolean
}
function รับข่าว(d: ข่าว) {
  if (!d || d.type !== 'phrakham-ออฟไลน์') return
  if (d.รอบจบ) {
    รอบวิ่งอยู่ = false
    if (ตัวจับเวลา) clearTimeout(ตัวจับเวลา)
    ตัวจับเวลา = null
    if (d.เต็ม) เต็มรอบนี้ = true
    else if (!d.จบ) {
      // หมดเวลากลางรอบ ⇒ คืบ ⇒ ขอต่อ · ⛔ คืบ ⇒ หยุด
      const คืบ = (d.มีแล้ว ?? 0) > มีแล้วรอบก่อน
      มีแล้วรอบก่อน = d.มีแล้ว ?? มีแล้วรอบก่อน
      if (คืบ) setTimeout(ขอเก็บ, 0)
    } else จบรอบแล้ว = true
  }
  // ⭐ ผู้อ่านกดยกเลิกที่แจ้งเตือน ⇒ ตัวช่วยพักงานพื้นหลัง ⇒ แอปเปิดอยู่ก็เก็บแบบรอบปกติต่อ
  if (d.ยกเลิกพื้นหลัง) {
    รอบวิ่งอยู่ = false
    ขอไปกี่รอบ = 0
    มีแล้วรอบก่อน = -1
    setTimeout(ขอเก็บ, 0)
  }
  if (d.เข้าแทน) {
    // ⭐ ตัวช่วยตัวใหม่ (เว็บขึ้นรอบใหม่) ⇒ รายการอาจเปลี่ยน ⇒ เริ่มนับรอบใหม่
    ขอไปกี่รอบ = 0
    มีแล้วรอบก่อน = -1
    setTimeout(ขอเก็บ, 0)
  }
  อ่านสถานะ()
}

async function อ่านJSON(c: Cache, ที่: string) {
  try {
    const r = await c.match(ที่, { ignoreVary: true })
    return r ? await r.json() : null
  } catch {
    return null
  }
}

/** อ่านจากเครื่อง ⇒ รายการรุ่นนี้ · สมุดของตัวช่วย · กุญแจในแคช ⇒ นับไฟล์ที่ครบ */
async function อ่านจากเครื่อง() {
  const มีเน็ต = navigator.onLine !== false
  const พื้น = { รองรับ: true, เปิดเป็นแอป: เปิดเป็นแอป.value, ติดตั้งแล้ว: ติดตั้งแล้ว.value, ปิดการ์ดแล้ว: ปิดการ์ดแล้ว.value, มีเน็ต, ไม่ยอมเก็บถาวร: ไม่ยอมถาวร, จบรอบแล้ว: จบรอบแล้ว && !รอบวิ่งอยู่ }
  if (!เปิดเป็นแอป.value || typeof caches === 'undefined') return พื้น
  let reg: ServiceWorkerRegistration | undefined
  try {
    reg = (await ทะเบียน?.catch(() => undefined)) || undefined
  } catch {
    /* ถูกปิด */
  }
  const scope = reg ? new URL(reg.scope).pathname : ฐาน
  const ชื่อ = ชื่อแคชตัวบท(scope)
  const ที่ = (ทาง: string) => new URL(scope + ทาง, location.origin).href
  let ทั้งหมด = 0
  let มีแล้ว = 0
  let เต็ม = เต็มรอบนี้
  let ขาดตัวบท = 0
  let ฐานรอบนี้ = 0
  let ของ: { รุ่น: string; เสียง: string[] } | null = null
  const หนังสือ = new Map<string, string>()
  try {
    if (await caches.has(ชื่อ)) {
      const c = await caches.open(ชื่อ)
      const รายการ = await อ่านJSON(c, ที่('offline.json'))
      const สมุด = (await อ่านJSON(c, ที่('__phrakham-สมุดออฟไลน์.json'))) || {}
      const สถานะ = await อ่านJSON(c, ที่('__phrakham-สถานะออฟไลน์.json'))
      const กุญแจ = new Set((await c.keys()).map((r) => r.url))
      const ไฟล์: [string, string, number][] = Array.isArray(รายการ?.ไฟล์) ? รายการ.ไฟล์ : []
      ทั้งหมด = ไฟล์.length
      for (const [ทาง, ลาย] of ไฟล์) {
        if (สมุด[ทาง] === ลาย && กุญแจ.has(ที่(ทาง))) มีแล้ว++
        else if (ทาง.startsWith('api/chapter-v/')) ขาดตัวบท++
      }
      // ⭐ เก็บต่อแม้ปิดแอป ⇒ ไฟล์ที่เบราว์เซอร์โหลดเสร็จแล้วแต่ยังไม่ลงที่เก็บ ⇒ นับให้ร้อยละขยับ
      if (มีแล้ว < ทั้งหมด) มีแล้ว = Math.min(ทั้งหมด - 1, มีแล้ว + (await นับงานพื้นหลัง(reg, scope)))
      if (สถานะ?.เต็มเมื่อ && มีแล้ว < ทั้งหมด) เต็ม = true
      // ⭐ รอบอัปเดต ⇒ จดจำนวนที่ขาดตอนเห็นรุ่นนี้ครั้งแรก ⇒ ขาดเพิ่ม (รายการโตระหว่างทาง) ⇒ ขยับฐานตาม
      const รุ่น = typeof รายการ?.รุ่น === 'string' ? รายการ.รุ่น : ''
      const ขาด = ทั้งหมด - มีแล้ว
      if (ฐานอัปเดต.รุ่น !== รุ่น || ขาด > ฐานอัปเดต.ขาด) ฐานอัปเดต = { รุ่น, ขาด }
      ฐานรอบนี้ = ฐานอัปเดต.ขาด
      // ⭐ ใบ #187 ⇒ รายการเสียงกับชื่อเล่มของรุ่นนี้ ⇒ อยู่ในแคชตัวบทแล้ว (`tools/สร้างรายการออฟไลน์.mjs`) ⇒ ⛔ ยิงเน็ตเพิ่ม
      if (typeof รายการ?.รุ่น === 'string') {
        const เสียง = (await อ่านJSON(c, ที่('api/audio.json'))) as รายการเสียง | null
        const เล่ม = (await อ่านJSON(c, ที่('api/books.json'))) as { เล่ม?: { รหัส: string; ชื่อไทย: string }[] } | null
        ของ = { รุ่น: รายการ.รุ่น, เสียง: ภาพเสียง(เสียง) }
        for (const x of เล่ม?.เล่ม || []) หนังสือ.set(x.รหัส, x.ชื่อไทย)
      }
    }
  } catch {
    /* ที่เก็บถูกปิด */
  }
  // ⭐ เคยครบ ⇒ จดไว้ตอน `พร้อม` หรือ `เสี่ยง` ⇒ เครื่องที่พร้อมมาก่อนมีแค่รุ่นที่เห็น ⇒ นับด้วย ⇒ โหมดส่วนตัวอ่านไม่ได้ ⇒ ถือว่ายังไม่เคย ⇒ ได้บรรทัดกำลังเก็บแบบเดิม
  let เคยครบ = false
  try {
    เคยครบ = !!(localStorage.getItem(กุญแจเคยครบ) || localStorage.getItem(กุญแจรุ่นที่เห็น))
  } catch {
    /* โหมดส่วนตัว */
  }
  return { ...พื้น, ตัวช่วยทำงาน: !!reg?.active, ทั้งหมด, มีแล้ว, เต็ม, ของ, หนังสือ, เคยครบ, ขาดตัวบท, ฐานอัปเดต: ฐานรอบนี้ }
}

let กำลังอ่าน: Promise<void> | null = null
let อ่านอีก = false
export async function อ่านสถานะ() {
  if (กำลังอ่าน) {
    อ่านอีก = true
    return กำลังอ่าน
  }
  กำลังอ่าน = (async () => {
    do {
      อ่านอีก = false
      const d = await อ่านจากเครื่อง()
      const s = ตัดสินสถานะ(d)
      ของรุ่นนี้ = 'ของ' in d ? d.ของ : null
      if (s.แบบ === 'พร้อม' && ของรุ่นนี้) s.อัปเดต = ดูของใหม่(ของรุ่นนี้, d.หนังสือ)
      if (s.แบบ === 'พร้อม' || s.แบบ === 'เสี่ยง') {
        try {
          localStorage.setItem(กุญแจเคยครบ, '1')
        } catch {
          /* โหมดส่วนตัว */
        }
      }
      สถานะออฟไลน์.value = s
    } while (อ่านอีก)
  })()
  try {
    await กำลังอ่าน
  } finally {
    กำลังอ่าน = null
  }
}

/**
 * ⭐ เรียกครั้งเดียวจากตัวเสริมฝั่งเครื่อง (`app/plugins/ออฟไลน์.client.ts`) ⇒ หลังหน้าพร้อม
 *   ⇒ ลงทะเบียน ⇒ ตั้งตัวฟัง ⇒ เปิดเป็นแอป ⇒ ขอเก็บ
 */
export function เริ่มออฟไลน์(baseURL: string, รุ่นเว็บ: string) {
  if (เริ่มแล้ว || typeof window === 'undefined' || !('serviceWorker' in navigator)) return
  เริ่มแล้ว = true
  ฐาน = baseURL.endsWith('/') ? baseURL : baseURL + '/'
  try {
    ปิดบรรทัดพร้อมแล้ว.value = localStorage.getItem(กุญแจปิดบรรทัด) === '1'
  } catch {
    /* โหมดส่วนตัว */
  }
  const sw = navigator.serviceWorker
  sw.addEventListener('message', (e) => รับข่าว(e.data))
  sw.addEventListener('controllerchange', () => อ่านสถานะ())
  window.addEventListener('online', () => {
    // ⭐ เน็ตกลับมา ⇒ เริ่มนับใหม่ ⇒ เต็มรอบก่อนอาจล้างที่แล้ว
    เต็มรอบนี้ = false
    ขอไปกี่รอบ = 0
    มีแล้วรอบก่อน = -1
    ขอเก็บ()
    อ่านสถานะ()
  })
  window.addEventListener('offline', () => อ่านสถานะ())
  // ⭐ @krisada 25 พ.ย. 2569 ⇒ บรรทัด *กำลังเก็บ… N%* ค้างเป็นชั่วโมง ⇒ ออกจากแอปหรือจอดับ ⇒ มือถือหยุดตัวช่วยกลางรอบ
  //   ⇒ กลับมาเปิด ⇒ ⛔ มีข่าวจบรอบ ⇒ เดิมต้องรอ `รอข่าวนานสุด` (3 นาที) ⇒ หรือ *⛔ คืบ ⇒ หยุดขอ* ค้างไว้
  //   ⇒ กลับมาเห็นจอเมื่อไร ⇒ ขอรอบใหม่ทันที ⇒ ตัวช่วยมี `งานที่วิ่ง` กันรอบซ้อนอยู่แล้ว ⇒ ขอซ้ำ ⛔ เสียหาย
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return
    if (ตัวจับเวลา) clearTimeout(ตัวจับเวลา)
    ตัวจับเวลา = null
    รอบวิ่งอยู่ = false
    ขอไปกี่รอบ = 0
    มีแล้วรอบก่อน = -1
    ขอเก็บ()
    อ่านสถานะ()
  })
  // ⭐ ใบ #186 ⇒ ติดตั้งเสร็จในแท็บนี้ ⇒ บรรทัด *ยังไม่ได้เก็บ…* ต้องหายเอง
  watch(ติดตั้งแล้ว, () => อ่านสถานะ())
  // ⭐ กด × การ์ดชวนติดตั้ง ⇒ บรรทัด *ยังอ่านแบบไม่มีเน็ตไม่ได้…* หายตามทันที
  watch(ปิดการ์ดแล้ว, () => อ่านสถานะ())
  watch(เปิดเป็นแอป, (v) => {
    if (v) {
      ขอเก็บ()
      อ่านสถานะ()
    }
  })
  ทะเบียน = sw.register(`${ฐาน}sw.js?b=${encodeURIComponent(รุ่นเว็บ)}`, { scope: ฐาน })
  ทะเบียน
    .then(() => {
      ขอเก็บ()
      อ่านสถานะ()
    })
    .catch(() => {
      /* เบราว์เซอร์ไม่ยอม (โหมดส่วนตัวบางตัว) ⇒ เว็บยังใช้ได้ตามปกติ */
      ทะเบียน = null
    })
}
