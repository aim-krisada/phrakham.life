// สุ่ม 100 จุดต่อป้ายบนคำฮีบรู ⇒ node สุ่มป้ายเฟส1.mjs <ที่เก็บ> <ไฟล์ผล> ⇒ ต้องสร้างเว็บก่อนเพื่อหยิบคำ TCV
import { readFileSync, readdirSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { join } from 'node:path'
const [repo, out] = [process.argv[2], process.argv[3]]
const { ป้ายฮีบรูของบท } = await import(join(repo, 'server/utils/ป้ายฮีบรู.mjs'))
const กอง = join(repo, '_data/ภาษาเดิม')
const ทั้งหมด = { ส: [], ซ: [] }
for (const บ of readdirSync(กอง)) {
  if (บ.endsWith('.json')) continue
  for (const f of readdirSync(join(กอง, บ))) {
    const d = JSON.parse(gunzipSync(readFileSync(join(กอง, บ, f))).toString())
    const ช = d.ชั้น?.['คำฮีบรู']; if (!ช) continue
    const ป = ป้ายฮีบรูของบท(ช) ?? {}
    const c = f.split('.')[0]
    for (const [k, xs] of Object.entries(ป)) for (const [v, i] of xs) {
      const ws = ช[String(v)]
      const ข้อความ = ws.map((w, j) => (j === i ? `【${w.ตัว}】` : w.ตัว) + (w.ติดคำหลัง ? '' : ' ')).join('')
      const แปล = ws.map((w, j) => (j === i ? `[${w.คำแปล}]` : w.คำแปล)).join(' ')
      let tcv = ''
      try { tcv = JSON.parse(readFileSync(join(repo, `.output/public/api/chapter/${บ}/${c}.json`))).ชั้น?.TCV?.[String(v)] ?? '' } catch {}
      ทั้งหมด[k].push(`${บ} ${c}:${v} | ${ข้อความ}\n   ${แปล}\n   TCV: ${String(tcv).replace(/\s+/g, ' ').slice(0, 220)}`)
    }
  }
}
let s = 20261224
const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648)
let txt = ''
for (const k of ['ส', 'ซ']) {
  const a = ทั้งหมด[k]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  txt += `\n## ${k} ทั้งหมด ${ทั้งหมด[k].length} จุด ⇒ สุ่ม 100\n\n` + a.slice(0, 100).map((x, n) => `${n + 1}. ${x}`).join('\n') + '\n'
}
import('node:fs').then((fs) => fs.writeFileSync(out, txt))
console.log('ส', ทั้งหมด.ส.length, 'ซ', ทั้งหมด.ซ.length)
