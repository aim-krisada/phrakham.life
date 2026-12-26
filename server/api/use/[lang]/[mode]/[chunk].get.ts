// ⭐ คำนี้ใช้ที่ไหนบ้าง แยกตามความหมาย (`sense`) หรือรูปคำ (`form`) ⇒ ก้อนละ 100 เลขรหัสคำ
//   ⇒ แบบทุกความหมายอยู่ `../[chunk].get.ts` ⇒ เหตุผลที่แยกไฟล์อยู่หัว `server/utils/ใช้ที่ไหน.mjs`
// ⛔ **ต้องสั่ง import เอง** — ตัวเติม import อัตโนมัติ ⛔ ไม่รู้จักชื่อภาษาไทย
import { ก้อนของดัชนีใช้ที่ไหน } from '../../../../utils/ดัชนีใช้ที่ไหน'
import { แบบที่มี } from '../../../../utils/ใช้ที่ไหน.mjs'

export default defineEventHandler((event) => {
  const ภาษา = getRouterParam(event, 'lang') || ''
  const แบบ = getRouterParam(event, 'mode') || ''
  const ก้อน = Number((getRouterParam(event, 'chunk') || '').replace(/\.json$/, ''))
  const ผล = แบบที่มี.includes(แบบ) && Number.isInteger(ก้อน) ? ก้อนของดัชนีใช้ที่ไหน(ภาษา, ก้อน, แบบ) : null
  if (!ผล) throw createError({ statusCode: 404, statusMessage: `ไม่มีก้อน ${ก้อน} แบบ ${แบบ} ของ ${ภาษา}` })
  return ผล
})
