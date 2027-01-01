// ⭐ รอบ 3 ของข้อเสนอ `docs/ผลปรึกษา/28-เก็บไว้ในเครื่อง.md` ⇒ หน้า *เก็บไว้ในเครื่อง* อ่านว่าเก็บตัวบทฉบับไหนไว้เท่าไร แล้วสั่งเปลี่ยน
//   ⇒ ตัวเก็บจริงคือตัวช่วยออฟไลน์ (`public/sw.js`) ⇒ หน้านี้แค่อ่านของในเครื่องกับส่งข่าว `phrakham-ตั้งฉบับที่เก็บ`
//   ⇒ ตัวช่วยกรองรายการตามฉบับที่เลือก แล้วเก็บรายการที่กรองแล้วไว้ในเครื่อง ⇒ จด `ขนาดฉบับ` ของทุกฉบับไว้ด้วย
//     ⇒ หน้านี้บอกขนาดฉบับที่ยังไม่ได้เลือกได้แม้ไม่มีเน็ต

/** ลำดับบนหน้า ⇒ ไทยก่อน ⇒ ฉบับใหม่ที่ไม่อยู่ในรายการนี้ไปต่อท้าย */
const ลำดับ = ['TCV', 'THKJV', 'WEB', 'KJV', 'LSV']
/** ภาษาของฉบับ ⇒ รหัส BCP 47 ⇒ ชื่อไทยอยู่ที่ `ถ้อยคำภาษาฉบับ.ts` */
export const ภาษาของฉบับ: Readonly<Record<string, string>> = { TCV: 'th', THKJV: 'th', WEB: 'en', KJV: 'en', LSV: 'en' }

const ป้ายฐาน = (ฐานเว็บ: string) => ฐานเว็บ.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'ราก'
/** ⛔ เปลี่ยนที่เดียว ⇒ ชุดเดียวกับ `แคชตัวบท` ใน `public/sw.js` */
export const ชื่อแคชตัวบท = (ฐานเว็บ: string) => 'phrakham-ตัวบท-v1--' + ป้ายฐาน(ฐานเว็บ)

export interface ฉบับในเครื่อง {
  รหัส: string
  เลือก: boolean
  /** ไบต์ทั้งฉบับเมื่อเก็บครบ */
  ขนาด: number
  /** ไบต์ที่อยู่ในเครื่องจริงตอนนี้ */
  มี: number
  ไฟล์มี: number
  ไฟล์ทั้งหมด: number
}
export interface ตัวบทในเครื่อง {
  /** ⛔ ยังไม่เคยมีรายการในเครื่อง (ยังไม่ติดตั้ง หรือรอบแรกยังไม่เริ่ม) */
  ว่าง: boolean
  ฉบับ: ฉบับในเครื่อง[]
  ไบต์ตัวบท: number
  ไบต์แอป: number
  เต็ม: boolean
}

async function อ่านJSON(c: Cache, ที่: string) {
  try {
    const r = await c.match(ที่, { ignoreVary: true })
    return r ? await r.json() : null
  } catch {
    return null
  }
}

const ฉบับของทาง = (ทาง: string) => /^api\/chapter-v\/([^/]+)\//.exec(ทาง)?.[1] ?? null

/** อ่านของในเครื่อง ⇒ นับเฉพาะไฟล์ที่ลายตรงสมุดและมีในแคชจริง ⛔ เชื่อสมุดอย่างเดียว */
export async function อ่านตัวบทในเครื่อง(ฐานเว็บ: string): Promise<ตัวบทในเครื่อง> {
  const ผล: ตัวบทในเครื่อง = { ว่าง: true, ฉบับ: [], ไบต์ตัวบท: 0, ไบต์แอป: 0, เต็ม: false }
  if (typeof caches === 'undefined') return ผล
  const ชื่อ = ชื่อแคชตัวบท(ฐานเว็บ)
  if (!(await caches.has(ชื่อ))) return ผล
  const c = await caches.open(ชื่อ)
  const ที่ = (ทาง: string) => new URL(ฐานเว็บ + ทาง, location.origin).href
  const รายการ = await อ่านJSON(c, ที่('offline.json'))
  if (!รายการ || !Array.isArray(รายการ.ไฟล์)) return ผล
  const สมุด: Record<string, string> = (await อ่านJSON(c, ที่('__phrakham-สมุดออฟไลน์.json'))) || {}
  const สถานะ = await อ่านJSON(c, ที่('__phrakham-สถานะออฟไลน์.json'))
  const กุญแจ = new Set((await c.keys()).map((r) => r.url))
  const เลือก: string[] = Array.isArray(รายการ.เลือก) ? รายการ.เลือก : รายการ.ฉบับ || []
  const ขนาดฉบับ: Record<string, number> = รายการ.ขนาดฉบับ || {}
  const ตาม = new Map<string, ฉบับในเครื่อง>()
  const ได้ = (รหัส: string) => {
    let x = ตาม.get(รหัส)
    if (!x) ตาม.set(รหัส, (x = { รหัส, เลือก: เลือก.includes(รหัส), ขนาด: ขนาดฉบับ[รหัส] || 0, มี: 0, ไฟล์มี: 0, ไฟล์ทั้งหมด: 0 }))
    return x
  }
  for (const รหัส of [...Object.keys(ขนาดฉบับ), ...เลือก]) ได้(รหัส)
  let ครบทุกไฟล์ = true
  for (const [ทาง, ลาย, ไบต์] of รายการ.ไฟล์ as [string, string, number][]) {
    const มี = สมุด[ทาง] === ลาย && กุญแจ.has(ที่(ทาง))
    if (!มี) ครบทุกไฟล์ = false
    const ฉบับ = ฉบับของทาง(ทาง)
    if (!ฉบับ) {
      if (มี) ผล.ไบต์แอป += ไบต์
      continue
    }
    const x = ได้(ฉบับ)
    x.ไฟล์ทั้งหมด++
    if (มี) {
      x.ไฟล์มี++
      x.มี += ไบต์
    }
  }
  // ⭐ ฉบับที่เอาติ๊กออกแล้วแต่ตัวช่วยยังไม่ได้ลบ ⇒ ยังกินพื้นที่ ⇒ นับจากสมุด (ไม่มีขนาดรายไฟล์ ⇒ ใช้ขนาดเต็มของฉบับ)
  for (const x of ตาม.values()) {
    if (x.เลือก) continue
    if (Object.keys(สมุด).some((ทาง) => ฉบับของทาง(ทาง) === x.รหัส && กุญแจ.has(ที่(ทาง)))) x.มี = x.ขนาด
  }
  ผล.ว่าง = false
  ผล.ฉบับ = [...ตาม.values()].sort((a, b) => (ลำดับ.indexOf(a.รหัส) + 1 || 99) - (ลำดับ.indexOf(b.รหัส) + 1 || 99))
  ผล.ไบต์ตัวบท = ผล.ฉบับ.reduce((s, x) => s + x.มี, 0)
  ผล.เต็ม = !!สถานะ?.เต็มเมื่อ && !ครบทุกไฟล์
  return ผล
}

/** ⭐ ส่งฉบับที่เลือกให้ตัวช่วย ⇒ ตัวช่วยจด แล้วเริ่มรอบเก็บ ⇒ ของใหม่ก่อน แล้วลบฉบับที่เอาออกตอนท้าย */
export async function ตั้งฉบับที่เก็บ(ฉบับ: string[]): Promise<boolean> {
  try {
    const reg = await navigator.serviceWorker?.ready
    const ตัว = navigator.serviceWorker?.controller || reg?.active
    if (!ตัว) return false
    ตัว.postMessage({ type: 'phrakham-ตั้งฉบับที่เก็บ', ฉบับ })
    return true
  } catch {
    return false
  }
}
