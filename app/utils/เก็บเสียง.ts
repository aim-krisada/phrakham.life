// เก็บเสียงอ่านไว้ในเครื่องทีละเล่ม — **รอบ 1 ของข้อเสนอ `docs/ผลปรึกษา/28-เก็บไว้ในเครื่อง.md`**
//
// ⭐⭐ **ทำไมเก็บจากหน้าเว็บ ⛔ ไม่ให้ตัวช่วยออฟไลน์ (`public/sw.js`) เก็บ**
//   ⇒ หน้าเว็บรู้ความคืบหน้า กดยกเลิกได้ทันที และเห็นที่เก็บเต็มเองตรง ๆ
//   ⇒ ปิดแอปกลางทาง ⇒ หยุด ⇒ เปิดใหม่กด *เก็บต่อ* ⇒ เก็บเฉพาะข้อที่ยังขาด (O ชี้ว่า iPhone หยุดงานเมื่อปิดแอปอยู่แล้ว)
//   ⇒ ตัวช่วยออฟไลน์มีหน้าที่เดียว ⇒ **ตอบไฟล์เสียงจากที่เก็บ** ตอนเล่น (ดู `ตอบเสียง` ใน `public/sw.js`)
//
// ⭐⭐ **"เก็บครบ" ตรวจจากไฟล์ในเครื่องจริงทุกครั้ง** ⛔ จดไว้ว่าเคยเก็บ (G N O ตรงกัน)
//   ⇒ iPhone อาจลบของเว็บเองเงียบ ๆ ⇒ ถ้าจำจากสมุด ปุ่มจะบอก *เก็บแล้ว* ทั้งที่ไฟล์หายไปแล้ว
//
// ⭐ **ขนาดเป็นค่าประมาณ** ⇒ คิดจากความยาวเสียงในรายการ (`api/audio.json`) × ไบต์ต่อวินาที
//   ⇒ ⛔ รู้ขนาดจริงจนกว่าจะโหลด ⇒ ทุกตัวเลขบนจอขึ้นต้นด้วย *ประมาณ*

import type { ดัชนีเสียง } from './คิวเสียง'

/** ⭐ ไฟล์ mp3 รายข้อ ~50 kbps ⇒ วัดจริง มาระโก 1:1 ยาว 6.44 วินาที = 40,171 ไบต์ */
export const ไบต์ต่อวินาที = 6240

/** เผื่อพื้นที่ ⇒ 20% ของที่จะเก็บ อย่างน้อย 20 MB (ข้อเสนอ 28 หัวข้อ *เช็กพื้นที่ก่อนเก็บ* ข้อ 4.1) */
export const เผื่อสัดส่วน = 0.2
export const เผื่ออย่างน้อย = 20 * 1024 * 1024

/** ชื่อแคชของเสียง ⇒ ตัวช่วยออฟไลน์ตั้งชื่อตามฐานแบบเดียวกัน ⇒ ⛔ เปลี่ยนที่เดียว */
export function ชื่อแคชเสียง(ฐานเว็บ: string): string {
  const ป้าย = ฐานเว็บ.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'ราก'
  return 'phrakham-เสียง-v1--' + ป้าย
}

/** ทุกไฟล์ของเล่ม ⇒ ทุกบทที่มีเสียง ⇒ ข้อ 1 ถึงข้อสุดท้าย ⇒ ข้ามข้อที่ไม่มีเสียง */
export function ไฟล์ของเล่ม(ดัชนี: ดัชนีเสียง, ต่อที่อยู่: (ทาง: string) => string): string[] {
  const ผล: string[] = []
  const บททั้งหมด = Object.keys(ดัชนี.บท)
    .map(Number)
    .sort((a, b) => a - b)
  for (const บท of บททั้งหมด) {
    const ข้าม = new Set(ดัชนี.ข้าม[String(บท)] || [])
    for (let ข้อ = 1; ข้อ <= ดัชนี.บท[String(บท)]!; ข้อ++) {
      if (ข้าม.has(ข้อ)) continue
      ผล.push(ต่อที่อยู่(ดัชนี.ไฟล์.replace('{บท}', String(บท)).replace('{ข้อ}', String(ข้อ))))
    }
  }
  return ผล
}

/** ความยาวรวมเป็นวินาที ⇒ จากรายการเสียง `บท → ข้อ → วินาที` */
export function วินาทีของเล่ม(บท: Record<string, Record<string, number>> | undefined): number {
  if (!บท) return 0
  let รวม = 0
  for (const ข้อ of Object.values(บท)) for (const ว of Object.values(ข้อ)) รวม += ว
  return รวม
}

export const ขนาดจากวินาที = (วินาที: number) => Math.round(วินาที * ไบต์ต่อวินาที)

/** ⭐ ตัวเลขบนจอ ⇒ ปัดให้อ่านง่าย ⇒ ต่ำกว่า 10 MB มีทศนิยม 1 ตำแหน่ง */
export function แสดงMB(ไบต์: number): string {
  const mb = ไบต์ / (1024 * 1024)
  return mb < 10 ? mb.toFixed(1) : String(Math.round(mb))
}

/** ⭐ เวลาฟังบนจอ ⇒ *2 ชั่วโมง 5 นาที* · *25 นาที* · ต่ำกว่า 1 นาทีปัดขึ้นเป็น 1 */
export function แสดงเวลาฟัง(วินาที: number): string {
  // ⭐ เขียนเต็ม *ชั่วโมง* ⛔ *ชม.* ⇒ ผู้สูงอายุอ่านลื่นกว่า (O N)
  const นาทีรวม = Math.max(1, Math.round(วินาที / 60))
  const ชม = Math.floor(นาทีรวม / 60)
  const นาที = นาทีรวม % 60
  if (!ชม) return `${นาที} นาที`
  return นาที ? `${ชม} ชั่วโมง ${นาที} นาที` : `${ชม} ชั่วโมง`
}

/**
 * ⭐⭐ **เช็กพื้นที่ก่อนเก็บ** (พี่เอมสั่ง 31 ธ.ค. 2569 ⇒ เคาะ *เตือนแต่เก็บได้*)
 * ⇒ `ไม่รู้` = เบราว์เซอร์ไม่ให้ตัวเลข ⇒ ข้ามการเช็ก ⇒ ยังให้เก็บได้
 * ⇒ ตัวเลขเป็นพื้นที่ที่เว็บนี้ใช้ได้ ⛔ พื้นที่ว่างจริงของเครื่อง ⇒ จึงแค่เตือน ⛔ ห้าม
 */
export function พื้นที่พอไหม(ต้องใช้: number, ประมาณ: { quota?: number; usage?: number } | null): 'พอ' | 'อาจไม่พอ' | 'ไม่รู้' {
  if (!ประมาณ || !ประมาณ.quota || ประมาณ.usage === undefined) return 'ไม่รู้'
  const ว่าง = ประมาณ.quota - ประมาณ.usage
  const เผื่อ = Math.max(ต้องใช้ * เผื่อสัดส่วน, เผื่ออย่างน้อย)
  return ว่าง >= ต้องใช้ + เผื่อ ? 'พอ' : 'อาจไม่พอ'
}

export async function ประมาณพื้นที่(): Promise<{ quota?: number; usage?: number } | null> {
  try {
    if (!navigator.storage?.estimate) return null
    return await navigator.storage.estimate()
  } catch {
    return null
  }
}

/** ที่เก็บของเบราว์เซอร์เต็ม ⇒ ชื่อมาตรฐาน ⇒ Safari รุ่นเก่าใช้รหัส 22 */
export const ที่เก็บเต็ม = (เหตุ: unknown) =>
  !!เหตุ && ((เหตุ as DOMException).name === 'QuotaExceededError' || (เหตุ as DOMException).code === 22)

/** มีกี่ไฟล์ของเล่มนี้อยู่ในเครื่องจริงตอนนี้ */
export async function นับที่เก็บแล้ว(แคช: string, ไฟล์: string[]): Promise<number> {
  if (typeof caches === 'undefined') return 0
  try {
    if (!(await caches.has(แคช))) return 0
    const c = await caches.open(แคช)
    const มี = new Set((await c.keys()).map((r) => r.url))
    return ไฟล์.filter((u) => มี.has(u)).length
  } catch {
    return 0
  }
}

export type ผลเก็บ = 'ครบ' | 'ยกเลิก' | 'เต็ม' | 'เน็ตหลุด'

/**
 * ⭐⭐ **เก็บไฟล์ที่ยังขาด** ⇒ ไฟล์ที่มีแล้วข้าม ⇒ เท่ากับ *เก็บต่อจากที่ค้าง* ระดับไฟล์
 * ⇒ ไฟล์ที่โหลดครึ่งทาง ⛔ ไม่ถูกเก็บ ⇒ รอบหน้าโหลดใหม่ทั้งไฟล์ (ไฟล์ละ ~40 KB)
 * ⇒ ที่เก็บเต็ม ⇒ หยุดทันที ⇒ ไฟล์ที่เก็บได้แล้วยังอยู่ ⇒ ผู้อ่านลบเล่มอื่นแล้วกดเก็บต่อได้
 */
export async function เก็บไฟล์(o: {
  แคช: string
  ไฟล์: string[]
  สัญญาณ: AbortSignal
  เมื่อคืบ: (เก็บแล้ว: number, ทั้งหมด: number) => void
  พร้อมกัน?: number
}): Promise<ผลเก็บ> {
  const c = await caches.open(o.แคช)
  const มี = new Set((await c.keys()).map((r) => r.url))
  const ขาด = o.ไฟล์.filter((u) => !มี.has(u))
  let เก็บแล้ว = o.ไฟล์.length - ขาด.length
  o.เมื่อคืบ(เก็บแล้ว, o.ไฟล์.length)
  let ผล: ผลเก็บ | null = null
  let ลำดับ = 0

  async function เก็บหนึ่ง(u: string) {
    let res: Response | null = null
    for (let ครั้ง = 0; ครั้ง < 2 && !res; ครั้ง++) {
      try {
        const r = await fetch(u, { mode: 'cors', signal: o.สัญญาณ })
        if (r.ok) res = r
      } catch (เหตุ) {
        if (o.สัญญาณ.aborted) throw เหตุ
      }
    }
    if (!res) throw new Error('เน็ตหลุด')
    const ก้อน = await res.blob()
    await c.put(u, new Response(ก้อน, { headers: { 'content-type': 'audio/mpeg', 'content-length': String(ก้อน.size) } }))
  }

  async function คนงาน() {
    while (!ผล && ลำดับ < ขาด.length) {
      const u = ขาด[ลำดับ++]!
      try {
        await เก็บหนึ่ง(u)
        เก็บแล้ว++
        o.เมื่อคืบ(เก็บแล้ว, o.ไฟล์.length)
      } catch (เหตุ) {
        ผล ??= o.สัญญาณ.aborted ? 'ยกเลิก' : ที่เก็บเต็ม(เหตุ) ? 'เต็ม' : 'เน็ตหลุด'
      }
    }
  }

  await Promise.all(Array.from({ length: o.พร้อมกัน ?? 4 }, คนงาน))
  if (!ผล && o.สัญญาณ.aborted) ผล = 'ยกเลิก'
  return ผล ?? 'ครบ'
}

/** ลบเสียงของเล่มนี้ ⇒ ไม่เหลือเสียงสักไฟล์ ⇒ ลบแคชทั้งก้อน ⇒ ตัวช่วยออฟไลน์เลิกดักเสียง */
export async function ลบไฟล์(แคช: string, ไฟล์: string[]): Promise<void> {
  if (typeof caches === 'undefined' || !(await caches.has(แคช))) return
  const c = await caches.open(แคช)
  await Promise.all(ไฟล์.map((u) => c.delete(u)))
  if (!(await c.keys()).length) await caches.delete(แคช)
}

/** ⭐ บอกตัวช่วยออฟไลน์ให้ดูใหม่ว่ายังมีเสียงในเครื่องไหม ⇒ ไม่มี ⇒ เลิกดักคำขอเสียง */
export function บอกตัวช่วยว่าเสียงเปลี่ยน(): void {
  try {
    navigator.serviceWorker?.controller?.postMessage({ type: 'phrakham-เสียงเปลี่ยน' })
  } catch {
    /* ไม่มีตัวช่วย ⇒ ไม่มีอะไรต้องบอก */
  }
}

export interface เล่มที่เก็บ {
  /** ฐานของที่เก็บเสียงบน GitHub Pages + osis ⇒ เช่น `https://…/phrakham-audio-tcv-nt/Mark.` */
  คำนำ: string
  osis: string
  จำนวนไฟล์: number
  /** ไบต์รวมของไฟล์ในเครื่อง ⇒ จาก `content-length` ที่ตัวเก็บใส่ไว้ตอนเก็บ */
  ไบต์: number
}

/** ⭐ เสียงที่อยู่ในเครื่องตอนนี้ จัดกลุ่มตามเล่ม ⇒ อ่านจากแคชจริง ⛔ สมุดจด */
export async function เล่มที่เก็บไว้(แคช: string): Promise<เล่มที่เก็บ[]> {
  if (typeof caches === 'undefined' || !(await caches.has(แคช))) return []
  const c = await caches.open(แคช)
  const กลุ่ม = new Map<string, เล่มที่เก็บ>()
  for (const r of await c.keys()) {
    const m = /^(.*\/)([^/]+?)\.\d+\.\d+\.[^/]+\.mp3$/.exec(r.url)
    if (!m) continue
    const คำนำ = m[1]! + m[2]! + '.'
    const ก = กลุ่ม.get(คำนำ) ?? { คำนำ, osis: m[2]!, จำนวนไฟล์: 0, ไบต์: 0 }
    ก.จำนวนไฟล์++
    ก.ไบต์ += Number((await c.match(r))?.headers.get('content-length')) || 0
    กลุ่ม.set(คำนำ, ก)
  }
  return [...กลุ่ม.values()]
}

/** ลบทุกไฟล์ที่ขึ้นต้นด้วยคำนำนี้ ⇒ ใช้กับรายการเสียงที่เก็บไว้ (เล่มอื่นที่ไม่ได้เปิดอยู่) */
export async function ลบตามคำนำ(แคช: string, คำนำ: string): Promise<void> {
  if (typeof caches === 'undefined' || !(await caches.has(แคช))) return
  const c = await caches.open(แคช)
  const ทั้งหมด = await c.keys()
  await Promise.all(ทั้งหมด.filter((r) => r.url.startsWith(คำนำ)).map((r) => c.delete(r)))
  if (!(await c.keys()).length) await caches.delete(แคช)
}
