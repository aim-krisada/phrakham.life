<script setup lang="ts">
// ⭐ ชิ้นตัวหนังสือของ UBS ⇒ ข้อความ · คำ · ลิงก์ข้อพระคัมภีร์ · ปุ่มเชิงอรรถ ⇒ ผู้ใช้คือ `ความหมายUBS.vue` ⇒ เหตุผลอยู่ที่นั่น
import type { ชิ้นUBS } from '~/utils/ข้อความUBS'
import { Button } from '~/components/ui/button'
import { ที่อยู่หน้าอ่าน } from '~/utils/ที่อยู่'
import { ถ้อยคำเชิงอรรถ } from '~/utils/ถ้อยคำเชิงอรรถ'

defineProps<{
  ชิ้น: ชิ้นUBS[]
  /** เชิงอรรถที่มีข้อความ ⇒ ⛔ ไม่มี ⇒ ⛔ วาดปุ่ม */
  มีเชิงอรรถ?: (เลข: string) => boolean
  กาง?: (เลข: string) => boolean
  idของ?: (เลข: string) => string
}>()
const emit = defineEmits<{ สลับ: [เลข: string] }>()
</script>

<template>
  <template v-for="(ช, i) of ชิ้น" :key="i"
    ><template v-if="ช.ชนิด === 'ข้อความ'">{{ ช.ข้อความ }}</template
    ><span v-else-if="ช.ชนิด === 'คำ'" class="pk-คำUBS">{{ ช.ข้อความ }}</span
    ><a v-else-if="ช.ชนิด === 'ข้อ'" :href="ที่อยู่หน้าอ่าน(ช.เล่ม, ช.บท, ช.ข้อ)" lang="th" data-ข้อUBS>{{ ช.ข้อความ }}</a
    ><Button
      v-else-if="ช.ชนิด === 'เชิงอรรถ' && มีเชิงอรรถ?.(ช.เลข)"
      type="button"
      variant="ลิงก์"
      class="pk-ปุ่มเชิงอรรถUBS"
      :aria-label="`${ถ้อยคำเชิงอรรถ.ปุ่ม} ${ช.เลข}`"
      :aria-expanded="กาง?.(ช.เลข) ? 'true' : 'false'"
      :aria-controls="idของ?.(ช.เลข)"
      :data-ปุ่มเชิงอรรถUBS="ช.เลข"
      @click="emit('สลับ', ช.เลข)"
    >
      <sup>{{ ช.เลข }}</sup>
    </Button></template
  >
</template>
