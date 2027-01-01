// ภาพจำลองปุ่มอ่านล่าสุด ⇒ เปิดเว็บจริง แล้วแทรกปุ่มเข้าไปในแผงเลือกพระคัมภีร์ ⇒ สีและฟอนต์ของเว็บจริงทั้งหมด
const { chromium } = require(process.env.PLAYWRIGHT || "playwright"); // ⇒ รัน: node ภาพจำลอง-อ่านล่าสุด.cjs <โฟลเดอร์ภาพ> "กลับไปอ่าน" "โรม บทที่ 8"
const ออก = process.argv[2];
const ป้าย = process.argv[3] || 'อ่านต่อ';
const ที่ = process.argv[4] || 'โรม 8:28';
function แทรก([ป้าย, ที่]) {
  const หัว = [...document.querySelectorAll('.pk-หัวกล่อง')].pop();
  if (!หัว) return 'ไม่เจอหัวแผง';
  const ปุ่มเล่ม = document.querySelector('.pk-แท็บปุ่ม');
  const สูง = ปุ่มเล่ม ? getComputedStyle(ปุ่มเล่ม).height : '44px';
  const a = document.createElement('a');
  a.href = '#'; a.className = 'pk-ทางลัดอ่านล่าสุด';
  a.innerHTML = `<span class="pk-ป้ายลัด">${ป้าย}</span><span class="pk-ที่ลัด">${ที่}</span><span aria-hidden="true" class="pk-ลูกศรลัด">›</span>`;
  const st = document.createElement('style');
  st.textContent = `.pk-ทางลัดอ่านล่าสุด{display:flex;align-items:center;gap:.4rem;min-height:44px;margin:.25rem 0 .9rem;padding:0 1rem;box-sizing:border-box;border:1.5px solid var(--color-pk-edge,#9c7425);border-radius:.9rem;background:var(--color-pk-highlight,#f7e9c9);color:var(--color-pk-ink,#2b2118);text-decoration:none;line-height:1.2}
  .pk-ป้ายลัด{color:var(--color-pk-highlight-ink,#5c4214);font-size:.9em}
  .pk-ที่ลัด{font-weight:700;color:var(--color-pk-accent,#6b3410)}
  .pk-ลูกศรลัด{margin-left:auto;font-size:1.4em;color:var(--color-pk-accent,#6b3410)}`;
  document.head.appendChild(st);
  a.style.height = สูง; หัว.after(a);
  return 'ok';
}
(async () => {
  const b = await chromium.launch();
  for (const [ชื่อ, w, h] of [['มือถือ', 375, 812], ['คอม', 1280, 800]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    // หน้าแรก คนเคยอ่าน
    await p.goto('https://phrakham.life/', { waitUntil: 'networkidle' });
    await p.evaluate(() => { const x = document.querySelector('button[aria-label="ปิดกล่องติดตั้งแอป"]'); x && x.click() });
    await p.waitForTimeout(400);
    await p.screenshot({ path: `${ออก}/หน้าแรก-คนใหม่-${ชื่อ}.png` });
    console.log(await p.evaluate(แทรก, [ป้าย, ที่]));
    await p.screenshot({ path: `${ออก}/หน้าแรก-เคยอ่าน-${ชื่อ}.png` });
    // หน้าอื่น กดค้นหา ⇒ แผงลอย
    await p.goto('https://phrakham.life/sources', { waitUntil: 'networkidle' });
    await p.click('.pk-ปุ่มค้นหา');
    await p.waitForTimeout(700);
    console.log(await p.evaluate(แทรก, [ป้าย, ที่]));
    await p.screenshot({ path: `${ออก}/แผงค้นหา-หน้าอื่น-${ชื่อ}.png` });
    await p.goto('https://phrakham.life/read/PSA?c=23', { waitUntil: 'networkidle' });
    await p.waitForTimeout(1200);
    await p.click('.pk-ปุ่มค้นหา'); await p.waitForTimeout(700);
    console.log(await p.evaluate(แทรก, [ป้าย, ที่]));
    await p.screenshot({ path: `${ออก}/แผงค้นหา-ลิงก์แชร์-${ชื่อ}.png` });
    await p.close();
  }
  await b.close();
})();
