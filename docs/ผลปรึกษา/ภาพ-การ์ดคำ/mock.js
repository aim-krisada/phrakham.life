window.__mock = function(kind){
  const c=document.querySelector('[data-การ์ดคำ]');
  const head=c.querySelector('.pk-หัวการ์ด').cloneNode(true);
  const B='rgb(107,52,16)', M='rgb(90,79,66)', G='rgb(156,116,37)';
  const i=`<span style="display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;margin:-12px -10px;color:${B};text-decoration:underline">ⓘ</span>`;
  const pill=(t,on)=>`<span style="display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border:1.5px solid ${G};border-radius:999px;color:${B};${on?'background:#f3e7cf;font-weight:700':''}">${t}</span>`;
  const fold=(t,sub,head)=>`<div style="display:flex;align-items:center;flex-wrap:wrap;min-height:48px;border-top:1px solid #e6dccb;color:${head?'rgb(43,33,24)':B};font-weight:600">${head?'':'▸&nbsp; '}${t}${sub?`<span style="color:${M};font-weight:400;font-size:.86rem">&nbsp;· ${sub}</span>`:''}</div>`;
  const d = kind==='verb' ? {
    w:'ἔπαισεν', r:'เอ-ไป-เซ็น', gl:'to hit; to strike; to beat', def:'to strike or hit an object, one or more times',
    lem:'παίω', lr:'ไป-โอ', sn:'G3817',
    gram:['คำกริยา','<b style="border-bottom:2px dotted">เอออริสต์ (aorist) ▾</b>','กรรตุวาจก (active)','มาลาบอกเล่า (indicative)','บุรุษที่ 3','เอกพจน์'],
    who:true, lv:['<span style="display:inline-block;width:2px;height:1.1em;background:'+M+'"></span>','ต้นประโยคหลัก']
  } : {
    w:'τις', r:'ติส', gl:'someone; something; anyone; a; anything', def:'a reference to someone or something indefinite, spoken or written about',
    lem:'τις', lr:null, sn:'G5100',
    gram:['อนิยมสรรพนาม (indefinite pronoun)','การกที่ 1 (nominative)','เอกพจน์','เพศชาย'],
    who:false, lv:['<span style="font-size:.7rem;border:1px solid '+M+';border-radius:4px;padding:0 3px">Top</span>','คำตั้งต้นบอกว่าพูดถึงใคร']
  };
  head.querySelector('h2').innerHTML = `<span lang="grc" style="font-size:1.5rem">${d.w}</span> <span style="font-weight:400">(${d.r})</span><span class="pk-ที่ของคำ" style="display:block">มาระโก 14:47</span>`;
  const gram = d.gram.map(g=>g.startsWith('<')?g:`<span style="border-bottom:1px dotted ${M}">${g}</span>`).join(' · ');
  const whoRows = d.who ? `
    <div style="display:grid;grid-template-columns:5.5rem 1fr;row-gap:2px;margin-top:.7rem;align-items:center">
      <span style="color:${M};font-size:.9rem">ใครทำ</span><span style="min-height:44px;display:flex;align-items:center"><span style="color:${B};text-decoration:underline" lang="grc">εἷς</span>&nbsp;<span style="color:${M}">(One)</span></span>
      <span style="color:${M};font-size:.9rem">ทำกับใคร</span><span style="min-height:44px;display:flex;align-items:center"><span style="color:${B};text-decoration:underline" lang="grc">δοῦλον</span>&nbsp;<span style="color:${M}">(servant)</span></span>
    </div>` : '';
  c.innerHTML='';
  c.appendChild(head);
  c.insertAdjacentHTML('beforeend', `
  <div style="line-height:1.7">
    <div style="display:flex;align-items:baseline;gap:.4rem;margin-top:.3rem"><b>ความหมายในข้อนี้</b><span style="color:${M};font-size:.86rem">UBS</span>${i}</div>
    <div style="font-weight:700;font-size:1.05rem" lang="en">${d.gl}</div>
    <div lang="en">${d.def}</div>
    <div style="border-top:1px solid #e6dccb;margin:.8rem 0 .5rem"></div>
    <div style="color:${M};font-size:.9rem">รูปพจนานุกรม <span lang="grc" style="color:rgb(43,33,24)">${d.lem}</span>${d.lr?` (${d.lr})`:''} · ${d.sn} ${i}</div>
    <div style="margin-top:.2rem">${gram}</div>
    ${whoRows}
    <div style="display:flex;align-items:center;gap:.5rem;margin-top:.7rem;flex-wrap:wrap">${d.lv[0]} <span>${d.lv[1]}</span> <span style="color:${B};text-decoration:underline;min-height:44px;display:inline-flex;align-items:center">อ่านต่อ</span>${i}</div>
    <div style="margin:.6rem 0 .8rem">${pill('เน้นคำนี้ในบท')}</div>
    ${fold('รายละเอียด','คำแปลกำกับ · รหัสรูปผัน · หมวดความหมาย')}
    ${fold('พจนานุกรมเพิ่มเติม','ภาษาอังกฤษ · แตะเปิดทีละเล่ม',true)}
    <div style="display:flex;gap:.5rem;flex-wrap:wrap;padding:.2rem 0 .6rem 0">${pill('Strong ▸')}${pill('Abbott-Smith ▸')}${pill('Thayer ▸')}</div>
  </div>`);
  c.scrollTop=0;
  return c.scrollHeight;
};
window.__markWho = function(){
  document.querySelectorAll('button').forEach(b=>{const t=b.innerText.trim(); if(t.startsWith('εἷς')||t.startsWith('δοῦλον')){ b.style.outline='2px solid rgb(156,116,37)'; b.style.outlineOffset='2px'; b.style.borderRadius='6px'; b.style.textDecoration='underline'}});
};
