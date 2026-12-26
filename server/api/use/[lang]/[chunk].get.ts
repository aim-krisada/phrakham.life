// ⭐ คำนี้ใช้ที่ไหนบ้าง ⇒ ก้อนละ 100 เลขรหัสคำ ⇒ การ์ดขอเมื่อผู้อ่านกดปุ่มเท่านั้น
// ⭐ ที่อยู่เป็นภาษาอังกฤษและลงท้ายด้วย `.json` ⇒ เหตุผลเดียวกับ `server/api/lex/`
// ⛔ **ต้องสั่ง import เอง** — ตัวเติม import อัตโนมัติ ⛔ ไม่รู้จักชื่อภาษาไทย
import { ก้อนของดัชนีใช้ที่ไหน } from '../../../utils/ดัชนีใช้ที่ไหน'

export default defineEventHandler((event) => {
  const ภาษา = getRouterParam(event, 'lang') || ''
  const ก้อน = Number((getRouterParam(event, 'chunk') || '').replace(/\.json$/, ''))
  const ผล = Number.isInteger(ก้อน) ? ก้อนของดัชนีใช้ที่ไหน(ภาษา, ก้อน) : null
  if (!ผล) throw createError({ statusCode: 404, statusMessage: `ไม่มีก้อน ${ก้อน} ของ ${ภาษา}` })
  return ผล
})
