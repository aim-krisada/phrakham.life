// ⭐⭐ **ลงทะเบียนตัวช่วยออฟไลน์** (`public/sw.js`) ⇒ หลังหน้าพร้อม ⇒ ⛔ แย่งเน็ตกับของที่หน้าแรกต้องโหลด
//   ⇒ เหตุผลกับสถานะอยู่ที่ `app/composables/ออฟไลน์.ts` ⇒ ฝั่งเครื่องเท่านั้น (`.client`)
//   ⇒ ⛔ ตอน `nuxt dev` ⇒ ไฟล์ของ Vite ⛔ มีลายในชื่อ ⇒ เก็บแบบที่เก็บก่อนแล้วจะได้โค้ดเก่าค้าง
// ⭐ ตัวเฝ้าคือ `tools/ด่านออฟไลน์.mjs` · `tools/ด่านติดตั้งเป็นแอป.mjs` ข้อ ⑥
//
// ⭐⭐ **หน้าพร้อม = Vue ติดครบ (`app:suspense:resolve`) + หน้าโหลดเสร็จ (`load`)** (2 ม.ค. 2570)
//   ⇒ ⛔ ใช้ `onNuxtReady` ⇒ ตัวนั้นรอ `requestIdleCallback` แบบ ⛔ มีเพดาน ⇒ เบราว์เซอร์ไม่ให้จังหวะว่าง ⇒ รอตลอดไป
//   ⇒ หลักฐาน ⇒ `ด่านติดตั้งเป็นแอป` ข้อ ⑥ ล้มเป็นพัก ๆ บน GitHub (ท่อ 52258278187 · 53075413557 · 53152309822)
//     ⇒ Vue ติดใน ~130ms แต่ 15 วินาทียังไม่ลงทะเบียน ⇒ ⛔ มีคำขอ `sw.js` เลย
//     ⇒ ลองในเครื่อง (Chrome แบบเดียวกับท่อ) ⇒ หน้าขอจังหวะว่าง 4 ครั้งที่ ~55ms ⇒ **⛔ ได้สักครั้งใน 15 วินาที** 3–12 จาก 40 หน้า ⇒ หลังแก้ 0 จาก 40 (ลงทะเบียนใน ~60ms)
//       ⇒ หน้าเปิดอยู่บนจอ (visible · focus) ⇒ ⛔ ใช่แท็บหลังที่ถูกพัก
//     ⇒ สเปกของ requestIdleCallback ⇒ ⛔ ใส่ `timeout` ⇒ เบราว์เซอร์เลื่อนได้ไม่มีกำหนด ⇒ ผู้อ่านจริงก็พลาดตัวช่วยได้แบบเงียบ ๆ
//   ⇒ `load` ⇒ ของที่หน้าแรกต้องโหลดเสร็จแล้ว ⇒ ตรงเจตนาเดิม (⛔ แย่งเน็ต) ⇒ ท่าที่ web.dev แนะนำสำหรับลงทะเบียนตัวช่วย
import { เริ่มออฟไลน์ } from '~/composables/ออฟไลน์'

export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.dev) return
  const config = useRuntimeConfig()
  const เริ่ม = () => เริ่มออฟไลน์(config.app.baseURL, String(config.app.buildId || ''))
  const หลังโหลด = () => {
    if (document.readyState === 'complete') เริ่ม()
    else window.addEventListener('load', เริ่ม, { once: true })
  }
  if (nuxtApp.isHydrating) nuxtApp.hooks.hookOnce('app:suspense:resolve', หลังโหลด)
  else หลังโหลด()
})
