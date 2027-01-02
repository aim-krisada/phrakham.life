// ด่านตรวจ — **บรรทัดรุ่นที่ใช้อยู่ในแผง ≡ และปุ่ม ‹ กลับ ของแอปบนจอกว้าง**
//
// **นี่คือด่าน ⛔ ไม่ใช่รายงาน** — ล้มแล้วคืนรหัสไม่เป็นศูนย์ ⇒ ท่อ CI แดง
//
// **ทำไมต้องมี** — @krisada 2 ม.ค. 2570 *"อยากให้เห็นรุ่นของ software ง่าย ๆ / อยากให้มีปุ่มกลับ ใน app แม้จะกด alt arrow ได้แต่คนส่วนใหญ่อาจไม่รู้"*
//   ⇒ G O ออกแบบ ⇒ @krisada อนุมัติ 2 ม.ค. 2570
//   ⇒ บรรทัดรุ่นท้ายแผง ≡ (`app/components/เมนูเว็บเดิม.vue`) · ปุ่มกลับซ้ายสุดของแถบบน (`app/components/แถบนำทาง.vue`)
//
// **ตรวจ 4 ข้อ**
//   ① **แผง ≡ มีบรรทัด *รุ่นที่ใช้อยู่* ⇒ รหัสและเวลาตรงกับตราประทับท้ายหน้า** (`#sha` · `#เวลาคอมมิต`) ⇒ บรรทัดบอกรุ่นผิดแย่กว่าไม่มี
//   ② **เปิดเป็นแอปบนจอ 1280 ⇒ หน้าแรกที่เพิ่งเปิด ⛔ มีปุ่มกลับ (ไม่มีหน้าก่อนในแอป) ⇒ กดไปหน้าแหล่งข้อมูล ⇒ มีปุ่มชื่อ *กลับ* ⇒ กดแล้วกลับหน้าแรก**
//   ③ **เปิดเป็นแอปบนจอ 375 ⇒ มีหน้าก่อนแล้วก็ ⛔ เห็นปุ่มกลับ** ⇒ แถบบนมือถือไม่พอ · มือถือมีทางกลับของเครื่อง
//   ④ **แท็บเบราว์เซอร์ธรรมดาบนจอ 1280 ⇒ ⛔ มีปุ่มกลับ** ⇒ เบราว์เซอร์มีปุ่มกลับของมันเองอยู่แล้ว
//   ⇒ *เปิดเป็นแอป* ⇒ แทน `matchMedia('(display-mode: standalone)')` ให้ตอบว่าใช่ (Playwright จำลองโหมดแอปตรง ๆ ไม่ได้)
//
// **พิสูจน์ว่าด่านแดงได้จริง** ⇒ `node tools/ด่านรุ่นและปุ่มกลับ.mjs <ที่อยู่เว็บ> --ทดสอบตัวเอง`
//   ⇒ ลบบรรทัดรุ่นและปุ่มกลับทิ้งทันทีที่โผล่ ⇒ **ข้อ ① และ ② ต้องแดงทั้งคู่**
import { chromium } from "playwright";
import { เส้นทางเว็บ, รอโค้ดของเว็บติด } from "./หน้าที่ตรวจ.mjs";

const ฐาน = (process.argv[2] || `http://127.0.0.1:5396${เส้นทางเว็บ}`).replace(
  /\/+$/,
  "",
);
const ทดสอบตัวเอง = process.argv.includes("--ทดสอบตัวเอง");
const ทางหน้าแรก = new URL(`${ฐาน}/`).pathname;
const ที่ตก = [];

const เบราว์เซอร์ = await chromium.launch();

async function เปิด({ จอ, แอป }) {
  const ctx = await เบราว์เซอร์.newContext({ viewport: จอ });
  if (แอป)
    await ctx.addInitScript(() => {
      const เดิม = window.matchMedia.bind(window);
      window.matchMedia = (q) =>
        /display-mode:\s*standalone/.test(q)
          ? { ...เดิม(q), matches: true, media: q }
          : เดิม(q);
    });
  if (ทดสอบตัวเอง)
    await ctx.addInitScript(() =>
      new MutationObserver(() => {
        for (const x of document.querySelectorAll(
          '[data-รุ่นที่ใช้อยู่], [data-ปุ่ม="กลับ"]',
        ))
          x.remove();
      }).observe(document, { childList: true, subtree: true }),
    );
  const แท็บ = await ctx.newPage();
  await แท็บ.goto(`${ฐาน}/`, { waitUntil: "domcontentloaded" });
  await รอโค้ดของเว็บติด(แท็บ);
  return { ctx, แท็บ };
}
const ปุ่มกลับ = (แท็บ) => แท็บ.locator('.pk-แถบบน [data-ปุ่ม="กลับ"]');
async function ไปหน้าแหล่ง(แท็บ) {
  await Promise.all([
    แท็บ.waitForEvent("load"),
    แท็บ.evaluate(
      () => (location.href = new URL("sources", document.baseURI).href),
    ),
  ]);
  await รอโค้ดของเว็บติด(แท็บ);
  await แท็บ.waitForTimeout(300);
}

// ①
{
  const { ctx, แท็บ } = await เปิด({
    จอ: { width: 1280, height: 900 },
    แอป: false,
  });
  const ตรา = await แท็บ.evaluate(() => ({
    sha: document.getElementById("sha")?.textContent.trim(),
    เวลา: document.getElementById("เวลาคอมมิต")?.textContent.trim(),
  }));
  await แท็บ.locator('[data-ปุ่ม="เมนูเว็บเดิม"]').click();
  const บรรทัด = แท็บ.locator("[data-รุ่นที่ใช้อยู่]");
  const เห็น = await บรรทัด.isVisible({ timeout: 3000 }).catch(() => false);
  const คำ = เห็น ? (await บรรทัด.innerText()).replace(/\s+/g, " ").trim() : "";
  if (!เห็น) ที่ตก.push("① เปิดแผง ≡ แล้ว ⛔ เห็นบรรทัดรุ่นที่ใช้อยู่");
  else {
    if (!คำ.startsWith("รุ่นที่ใช้อยู่"))
      ที่ตก.push(`① บรรทัดรุ่นขึ้นว่า “${คำ}” ⛔ ต้องขึ้นต้นด้วย “รุ่นที่ใช้อยู่”`);
    if (!ตรา.sha || !คำ.includes(ตรา.sha))
      ที่ตก.push(`① บรรทัดรุ่น “${คำ}” ⛔ มีรหัส “${ตรา.sha}” ของตราประทับท้ายหน้า`);
    if (ตรา.เวลา && ตรา.เวลา !== "ในเครื่อง" && !คำ.includes(ตรา.เวลา))
      ที่ตก.push(`① บรรทัดรุ่น “${คำ}” ⛔ มีเวลา “${ตรา.เวลา}” ของตราประทับท้ายหน้า`);
  }
  await ctx.close();
}

// ②
{
  const { ctx, แท็บ } = await เปิด({
    จอ: { width: 1280, height: 900 },
    แอป: true,
  });
  const ต้น = await ปุ่มกลับ(แท็บ).count();
  if (ต้น)
    ที่ตก.push("② แอปจอ 1280 เพิ่งเปิดหน้าแรก (ไม่มีหน้าก่อนในแอป) ⇒ ⛔ ควรมีปุ่มกลับ แต่มี");
  await ไปหน้าแหล่ง(แท็บ);
  const ปุ่ม = ปุ่มกลับ(แท็บ);
  const เห็น = await ปุ่ม.isVisible().catch(() => false);
  const ชื่อ = เห็น ? (await ปุ่ม.innerText()).replace(/[‹\s]/g, "") : "";
  if (!เห็น) ที่ตก.push("② แอปจอ 1280 ไปหน้าแหล่งข้อมูลแล้ว ⛔ เห็นปุ่มกลับ");
  else if (ชื่อ !== "กลับ") ที่ตก.push(`② ปุ่มกลับเขียนว่า “${ชื่อ}” ⛔ ต้องเป็น “กลับ”`);
  else {
    await Promise.all([แท็บ.waitForEvent("load"), ปุ่ม.click()]);
    const ที่ = await แท็บ.evaluate(() => location.pathname);
    if (ที่ !== ทางหน้าแรก)
      ที่ตก.push(`② กดปุ่มกลับแล้วไปที่ “${ที่}” ⛔ ต้องกลับหน้าแรก ${ทางหน้าแรก}`);
  }
  await ctx.close();
}

// ③
{
  const { ctx, แท็บ } = await เปิด({
    จอ: { width: 375, height: 812 },
    แอป: true,
  });
  await ไปหน้าแหล่ง(แท็บ);
  if (
    await ปุ่มกลับ(แท็บ)
      .isVisible()
      .catch(() => false)
  )
    ที่ตก.push("③ แอปจอ 375 ⇒ เห็นปุ่มกลับ ⛔ ต้องซ่อน (แถบบนมือถือไม่พอ)");
  await ctx.close();
}

// ④
{
  const { ctx, แท็บ } = await เปิด({
    จอ: { width: 1280, height: 900 },
    แอป: false,
  });
  await ไปหน้าแหล่ง(แท็บ);
  if (await ปุ่มกลับ(แท็บ).count())
    ที่ตก.push("④ แท็บเบราว์เซอร์ธรรมดา ⇒ มีปุ่มกลับ ⛔ ต้องมีเฉพาะตอนเปิดเป็นแอป");
  await ctx.close();
}

await เบราว์เซอร์.close();

if (ทดสอบตัวเอง) {
  const ข้อ1 = ที่ตก.find((x) => x.startsWith("①"));
  const ข้อ2 = ที่ตก.find((x) => x.startsWith("②"));
  if (!ข้อ1 || !ข้อ2) {
    console.error(
      `⛔ โหมดพิสูจน์: ลบบรรทัดรุ่นและปุ่มกลับทิ้งแล้ว ⇒ ข้อ ① ${ข้อ1 ? "แดง" : "ยังเขียว"} · ข้อ ② ${ข้อ2 ? "แดง" : "ยังเขียว"} ⇒ ด่านตาบอด`,
    );
    process.exit(1);
  }
  console.log(`✅ โหมดพิสูจน์: ด่านยังจับของพังได้ ⇒ ${ข้อ1} · ${ข้อ2}`);
  process.exit(0);
}
if (ที่ตก.length) {
  console.error(`\n⛔ ไม่ผ่าน — ${ที่ตก.length} รายการ:`);
  for (const x of ที่ตก) console.error("  - " + x);
  process.exit(1);
}
console.log(
  "✅ บรรทัดรุ่นตรงตราประทับ · ปุ่มกลับขึ้นเฉพาะแอปจอกว้างที่มีหน้าก่อน และกดแล้วกลับจริง ⇒ ครบ 4 ข้อ",
);
