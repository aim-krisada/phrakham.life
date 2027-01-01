// ภาพจำลองปุ่ม "อ่านต่อจากที่ค้างไว้" (ข้อเสนอ 30 รุ่น 2) ⇒ เปิดเว็บจริงแล้วแทรกปุ่มเข้าไปในแผงเลือกพระคัมภีร์ ⇒ สีและฟอนต์ของเว็บจริง
// รัน: PLAYWRIGHT=<ที่อยู่ node_modules/playwright> node ภาพจำลอง-อ่านต่อ.cjs <โฟลเดอร์ภาพ>
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const ออก = process.argv[2];
function แทรก([ป้าย, ที่]) {
  const หัว = [...document.querySelectorAll('.pk-หัวกล่อง')].pop();
  if (!หัว) return 'ไม่เจอหัวแผง';
  const a = document.createElement('a');
  a.href = '#'; a.className = 'pk-ปุ่มอ่านต่อ';
  a.innerHTML = `<span class="pk-อ่านต่อ-คำ"><span class="pk-อ่านต่อ-ป้าย">${ป้าย}</span><span class="pk-อ่านต่อ-ที่">${ที่}</span></span><span aria-hidden="true" class="pk-อ่านต่อ-ลูกศร">›</span>`;
  const st = document.createElement('style');
  // บรรทัดล่าง #7a5c30 บนพื้น #f7e9c9 = 5.13:1 ⇒ ผ่าน 4.5:1 (WCAG 1.4.3) แต่จางกว่าบรรทัดบน
  st.textContent = `.pk-ปุ่มอ่านต่อ{display:flex;align-items:center;gap:.5rem;min-height:44px;margin:.25rem 0 .9rem;padding:.45rem 1rem;box-sizing:border-box;border:1.5px solid var(--color-pk-edge,#9c7425);border-radius:.9rem;background:var(--color-pk-highlight,#f7e9c9);color:var(--color-pk-ink,#2b2118);text-decoration:none;line-height:1.25}
  .pk-อ่านต่อ-คำ{display:flex;flex-direction:column;min-width:0}
  .pk-อ่านต่อ-ป้าย{font-weight:700;color:var(--color-pk-accent,#6b3410)}
  .pk-อ่านต่อ-ที่{font-size:.85em;color:#7a5c30}
  .pk-อ่านต่อ-ลูกศร{margin-left:auto;font-size:1.4em;color:var(--color-pk-accent,#6b3410)}`;
  document.head.appendChild(st);
  หัว.after(a);
  return 'ok';
}
const ปิดการ์ด = () => { const x = document.querySelector('button[aria-label="ปิดกล่องติดตั้งแอพ"]'); x && x.click(); };
(async () => {
  const b = await chromium.launch();
  for (const [ชื่อ, w, h] of [['มือถือ', 375, 812], ['คอม', 1280, 800]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    await p.goto('https://phrakham.life/', { waitUntil: 'networkidle' });
    await p.evaluate(ปิดการ์ด); await p.waitForTimeout(400);
    await p.screenshot({ path: `${ออก}/ต่อ-หน้าแรก-คนใหม่-${ชื่อ}.png` });
    console.log(await p.evaluate(แทรก, ['อ่านต่อจากที่ค้างไว้', 'โรม บทที่ 8 ข้อ 28']));
    await p.screenshot({ path: `${ออก}/ต่อ-หน้าแรก-เคยอ่าน-${ชื่อ}.png` });
    // ชื่อเล่มยาว
    await p.reload({ waitUntil: 'networkidle' }); await p.evaluate(ปิดการ์ด); await p.waitForTimeout(400);
    console.log(await p.evaluate(แทรก, ['อ่านต่อจากที่ค้างไว้', '1 เธสะโลนิกา บทที่ 5 ข้อ 16']));
    await p.screenshot({ path: `${ออก}/ต่อ-ชื่อเล่มยาว-${ชื่อ}.png` });
    // หน้าอื่น กด 🔍
    await p.goto('https://phrakham.life/read/PSA?c=23', { waitUntil: 'networkidle' });
    await p.evaluate(ปิดการ์ด); await p.waitForTimeout(1000);
    await p.click('.pk-ปุ่มค้นหา'); await p.waitForTimeout(700);
    console.log(await p.evaluate(แทรก, ['อ่านต่อจากที่ค้างไว้', 'โรม บทที่ 8 ข้อ 28']));
    await p.screenshot({ path: `${ออก}/ต่อ-แผงค้นหา-${ชื่อ}.png` });
    // กดแล้ว ⇒ เว็บจริงเปิดที่อยู่ที่มีข้อ ⇒ ข้อนั้นมีไฟส่องอยู่แล้ว
    await p.goto('https://phrakham.life/read/ROM?c=8&v=28', { waitUntil: 'networkidle' });
    await p.evaluate(ปิดการ์ด); await p.waitForTimeout(1500);
    await p.screenshot({ path: `${ออก}/ต่อ-กดแล้ว-${ชื่อ}.png` });
    await p.close();
  }
  await b.close();
})();
