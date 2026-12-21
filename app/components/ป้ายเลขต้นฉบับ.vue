<script setup lang="ts">
// ป้าย *ต้นฉบับนับข้อต่างจากฉบับแปล* บนหัวคอลัมน์ภาษาเดิม ⇒ กดแล้วกางเหตุผลของบท (พี่เอมอนุมัติ 21 ธ.ค. 2569)
//   ⇒ ป้าย ใบ https://aimgit.aimagin.com/v3/phrakham/-/issues/182 · เหตุผล `app/utils/เลขต้นฉบับต่างบท.ts` (`เหตุของบท`)
//
// ⭐⭐ **กล่องเหตุผลลอยชั้นบนสุด (`popover`) ⛔ กางในหัว** ⇒ หัวที่หนึบห้ามสูงขึ้น (ด่านป้ายเลขต้นฉบับ ข้อ ③)
//   ⇒ ⭐ `popover="auto"` ⇒ Escape กับแตะที่อื่นปิดให้เอง ⇒ ⛔ เขียนตัวฟังเอง
//   ⇒ ⭐ วางใต้ป้าย ชิดซ้ายของป้าย ⇒ ล้นจอ ⇒ เลื่อนกลับมาห่างขอบ 16 จุด ⇒ ท่าเดียวกับกล่องเหตุปิดไม่ได้ของ `หัวคอลัมน์.vue`
// ⭐ **กล่องเหตุผลอยู่นอก `<p>` ของป้าย** ⇒ ข้อความของป้ายยังเป็นคำที่อนุมัติล้วน ⇒ ด่านอ่าน `textContent` ของป้ายได้ตรง
// ⭐ **ปุ่มบอกแค่คำบนป้าย** ⇒ ⛔ เติม *กดเพื่ออ่านเหตุผล* ⇒ หูได้ยิน *ยุบอยู่/ขยายแล้ว* จาก `aria-expanded` เอง
//   ⇒ กติกา *ปุ่มพับไม่ต้องบอกว่าข้างในมีอะไร* (พี่เอมสั่ง 18 ธ.ค. 2569)
import { Button } from '~/components/ui/button'

const props = defineProps<{ ป้าย: string; กาง?: string; ไอดี: string }>()
const เปิด = ref(false)
const ปุ่ม = ref<{ $el?: HTMLElement } | HTMLElement | null>(null)
const กล่อง = ref<HTMLElement | null>(null)
function วาง() {
  const x = ปุ่ม.value
  const b = x instanceof HTMLElement ? x : (x?.$el ?? null)
  const k = กล่อง.value
  if (!b || !k) return
  const r = b.getBoundingClientRect()
  const ขอบ = 16
  const กว้างจอ = document.documentElement.clientWidth
  k.style.maxWidth = `${Math.max(0, Math.min(352, กว้างจอ - ขอบ * 2))}px`
  const กว้าง = k.offsetWidth
  const ซ้าย = Math.min(Math.max(ขอบ, r.left), กว้างจอ - ขอบ - กว้าง)
  k.style.left = `${Math.round(Math.max(ขอบ, ซ้าย))}px`
  k.style.top = `${Math.round(r.bottom + 6)}px`
}
function ตอนสลับ(e: Event) {
  เปิด.value = (e as ToggleEvent).newState === 'open'
  if (เปิด.value) วาง()
}
function กด() {
  try {
    กล่อง.value?.togglePopover?.()
  } catch {}
}
function ปิดเมื่อเลื่อน() {
  if (!เปิด.value) return
  try {
    กล่อง.value?.hidePopover?.()
  } catch {}
}
onMounted(() => window.addEventListener('resize', ปิดเมื่อเลื่อน))
onBeforeUnmount(() => window.removeEventListener('resize', ปิดเมื่อเลื่อน))
watch(
  () => props.กาง,
  () => ปิดเมื่อเลื่อน(),
)
</script>

<template>
  <p class="pk-ป้ายเลขต้นฉบับ" data-ป้ายเลขต้นฉบับ>
    <Button
      v-if="กาง"
      ref="ปุ่ม"
      type="button"
      variant="ลิงก์"
      class="pk-ปุ่มป้ายเลขต้นฉบับ"
      :aria-expanded="เปิด ? 'true' : 'false'"
      :aria-controls="ไอดี"
      @click="กด"
      >{{ ป้าย }}</Button
    >
    <template v-else>{{ ป้าย }}</template>
  </p>
  <span
    v-if="กาง"
    :id="ไอดี"
    ref="กล่อง"
    popover="auto"
    class="pk-เหตุปิดไม่ได้ pk-กล่องเหตุเลขต้นฉบับ"
    data-เหตุเลขต้นฉบับ
    @toggle="ตอนสลับ"
    >{{ กาง }}</span
  >
</template>
