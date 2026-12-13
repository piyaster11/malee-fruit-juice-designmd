(function(){
const D=window.MALEE_FJ;
const LINES={
 'malee-premium':{en:'Malee Premium',th:'มาลี พรีเมียม',noteEn:'100% juice · 1000 ml & 200 ml',noteTh:'น้ำผลไม้ 100% · 1000 มล. และ 200 มล.',hero:'malee-premium-orange-juice'},
 'malee-signature':{en:'Malee Signature',th:'มาลี ซิกเนเจอร์',noteEn:'100% orange juice with pulp, mixed fruit & vegetable juice',noteTh:'น้ำส้มผสมเนื้อส้มและน้ำผลไม้ผักรวม 100%',hero:'malee-signature-tangerine-flavored'},
 'malee-tropical':{en:'Malee Tropical',th:'มาลี ทรอปิคอล',noteEn:'Healthier Choice · 180 ml & 1000 ml',noteTh:'ทางเลือกสุขภาพ · 180 มล. และ 1000 มล.',hero:'malee-tropical-20-passion-fruit-juice'}
};
const T={
 en:{navSub:'Fruit Juices',navLines:'Our Lines',navLineup:'Lineup',viewDesign:'View DESIGN.md',heroEyebrow:'Fruit Juice · Official Malee lineup',heroTitle:'Malee Fruit Juices',heroBody:'Three lines, sixteen juices — Malee Premium, Malee Signature and Malee Tropical — with every pack, size and description taken from malee.co.th.',heroCta:'Explore the Lineup',statSku:'official SKUs',statLines:'product lines',statMl:'ml pack sizes',linesTitle:'Three lines, one fruit-juice family',catTitle:'The Fruit Juice Lineup',searchPh:'Search juices',empty:'No juices match that search.',footNote:'Design mockup. Product names, pack images, sizes and descriptions are from malee.co.th product pages. No prices shown.',compare:'Compare with Coconut Water 3D Pop-Art Showcase',officialCat:'Official Fruit Juice page',crumb:'Fruit Juice',nutriTitle:'Official highlights',nutriNote:'Highlights are quoted from the malee.co.th product page. The page does not publish a full nutrition-facts table; refer to the pack label.',viewOn:'View on malee.co.th',mEyebrow:'Design system powering this page',mSource:'Source: VoltAgent/awesome-design-md → design-md/starbucks/DESIGN.md (layout, colour and type tokens only — no third-party logos, marks or copy). Malee remains the only brand on the page.',mPalette:'1–2 · Colour roles',mType:'3 · Typography scale',mFontNote:'The proprietary sans in DESIGN.md is swapped for Inter (its documented substitute), with Noto Sans Thai for Thai mode.',mSpace:'5 · Spacing & radius',mDepth:'4 & 6 · Components & elevation',mRules:"7 · Do's applied here",mRaw:'Open the full DESIGN.md',all:'All',lineL:'Line',sizeL:'Size',anySize:'Any size',showing:(n,t)=>'Showing '+n+' of '+t+' official SKUs from malee.co.th/product-category/fruit-juice',sku:'SKUs',view:'View lineup',hlLabel:'Highlight',sizesLabel:'Available sizes',lineLabel:'Line',ml:'ml'},
 th:{navSub:'น้ำผลไม้',navLines:'ไลน์สินค้า',navLineup:'สินค้าทั้งหมด',viewDesign:'ดู DESIGN.md',heroEyebrow:'น้ำผลไม้ · สินค้ามาลีอย่างเป็นทางการ',heroTitle:'น้ำผลไม้มาลี',heroBody:'3 ไลน์ 16 รสชาติ — มาลี พรีเมียม มาลี ซิกเนเจอร์ และมาลี ทรอปิคอล ทุกแพ็ก ขนาด และคำบรรยายนำมาจาก malee.co.th',heroCta:'ดูสินค้าทั้งหมด',statSku:'SKU อย่างเป็นทางการ',statLines:'ไลน์สินค้า',statMl:'มล. ขนาดบรรจุ',linesTitle:'3 ไลน์ ในครอบครัวน้ำผลไม้มาลี',catTitle:'น้ำผลไม้มาลีทั้งหมด',searchPh:'ค้นหาน้ำผลไม้',empty:'ไม่พบสินค้าที่ตรงกับการค้นหา',footNote:'ต้นแบบดีไซน์ ชื่อสินค้า ภาพแพ็ก ขนาด และคำบรรยายมาจากหน้าสินค้า malee.co.th ไม่แสดงราคา',compare:'เทียบกับหน้า Coconut Water 3D Pop-Art',officialCat:'หน้าน้ำผลไม้อย่างเป็นทางการ',crumb:'น้ำผลไม้',nutriTitle:'จุดเด่นอย่างเป็นทางการ',nutriNote:'จุดเด่นอ้างอิงจากหน้าสินค้า malee.co.th ซึ่งไม่ได้เผยแพร่ตารางโภชนาการฉบับเต็ม โปรดดูฉลากบนแพ็ก',viewOn:'ดูบน malee.co.th',mEyebrow:'ระบบดีไซน์ที่ใช้สร้างหน้านี้',mSource:'ที่มา: VoltAgent/awesome-design-md → design-md/starbucks/DESIGN.md (ใช้เฉพาะเลย์เอาต์ สี และตัวอักษร — ไม่มีโลโก้ เครื่องหมาย หรือข้อความของแบรนด์อื่น) หน้านี้มีแบรนด์มาลีเพียงแบรนด์เดียว',mPalette:'1–2 · บทบาทของสี',mType:'3 · สเกลตัวอักษร',mFontNote:'ฟอนต์เฉพาะใน DESIGN.md ถูกแทนด้วย Inter (ตัวแทนที่เอกสารแนะนำ) และ Noto Sans Thai สำหรับภาษาไทย',mSpace:'5 · ระยะห่างและมุมโค้ง',mDepth:'4 และ 6 · คอมโพเนนต์และเงา',mRules:'7 · หลักที่นำมาใช้',mRaw:'เปิด DESIGN.md ฉบับเต็ม',all:'ทั้งหมด',lineL:'ไลน์',sizeL:'ขนาด',anySize:'ทุกขนาด',showing:(n,t)=>'แสดง '+n+' จาก '+t+' SKU อย่างเป็นทางการจาก malee.co.th',sku:'SKU',view:'ดูสินค้า',hlLabel:'จุดเด่น',sizesLabel:'ขนาดที่มี',lineLabel:'ไลน์',ml:'มล.'}
};
let lang=localStorage.getItem('mfj-lang')||'en',fLine='all',fSize='all',q='';
const $=s=>document.querySelector(s);
const byId=Object.fromEntries(D.map(p=>[p.slug,p]));
const t=k=>T[lang][k];
const mlTxt=ml=>ml+' '+t('ml');
function applyI18n(){
 document.documentElement.lang=lang;
 document.querySelectorAll('[data-i18n]').forEach(e=>{const v=T[lang][e.dataset.i18n];if(typeof v==='string')e.textContent=v});
 document.querySelectorAll('[data-i18n-ph]').forEach(e=>e.placeholder=T[lang][e.dataset.i18nPh]);
 document.querySelectorAll('.lang-btn').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
 document.title=lang==='th'?'น้ำผลไม้มาลี — ต้นแบบ DESIGN.md':'Malee Fruit Juices — DESIGN.md Mockup';
}
function hero(){
 const ids=['malee-premium-apple-juice','malee-premium-orange-juice','malee-premium-pomegranate-mixed-with-fruit-juice','malee-signature-tangerine-flavored'];
 $('#heroMedia').innerHTML=ids.map(i=>{const p=byId[i];return '<figure><img src="'+p.sizes[0].img+'" alt="'+p.name.en+'" fetchpriority="high"></figure>'}).join('');
}
function lines(){
 $('#lineGrid').innerHTML=Object.entries(LINES).map(([k,L])=>{const n=D.filter(p=>p.line===k).length;const h=byId[L.hero];
  return '<button class="line-card" data-line="'+k+'"><img src="'+h.sizes[0].img+'" alt=""><div><h3>'+L[lang]+'</h3><p>'+n+' '+t('sku')+' · '+(lang==='th'?L.noteTh:L.noteEn)+'</p><span class="lk">'+t('view')+' →</span></div></button>'}).join('');
 document.querySelectorAll('.line-card').forEach(b=>b.onclick=()=>{fLine=b.dataset.line;filters();render();$('#lineup').scrollIntoView()});
}
function filters(){
 const lp=[['all',t('all'),D.length]].concat(Object.entries(LINES).map(([k,L])=>[k,L[lang],D.filter(p=>p.line===k).length]));
 $('#lineFilters').innerHTML='<span class="pill-label">'+t('lineL')+'</span>'+lp.map(([k,l,n])=>'<button class="fpill'+(fLine===k?' on':'')+'" data-k="'+k+'">'+l+'<span class="n">'+n+'</span></button>').join('');
 const sizes=[...new Set(D.flatMap(p=>p.sizes.map(s=>s.ml)))].sort((a,b)=>b-a);
 $('#sizeFilters').innerHTML='<span class="pill-label">'+t('sizeL')+'</span>'+[['all',t('anySize')]].concat(sizes.map(s=>[String(s),mlTxt(s)])).map(([k,l])=>{const n=k==='all'?D.length:D.filter(p=>p.sizes.some(s=>String(s.ml)===k)).length;return '<button class="fpill'+(fSize===k?' on':'')+'" data-k="'+k+'">'+l+'<span class="n">'+n+'</span></button>'}).join('');
 document.querySelectorAll('#lineFilters .fpill').forEach(b=>b.onclick=()=>{fLine=b.dataset.k;filters();render()});
 document.querySelectorAll('#sizeFilters .fpill').forEach(b=>b.onclick=()=>{fSize=b.dataset.k;filters();render()});
}
function render(){
 const qq=q.trim().toLowerCase();
 const list=D.filter(p=>(fLine==='all'||p.line===fLine)&&(fSize==='all'||p.sizes.some(s=>String(s.ml)===fSize))&&(!qq||[p.name.en,p.name.th,LINES[p.line].en,LINES[p.line].th,...p.hl.en,...p.hl.th].join(' ').toLowerCase().includes(qq)));
 $('#catCount').textContent=T[lang].showing(list.length,D.length);
 $('#empty').hidden=list.length>0;
 $('#grid').innerHTML=list.map(p=>{const s=(fSize!=='all'&&p.sizes.find(x=>String(x.ml)===fSize))||p.sizes[0];const other=lang==='en'?'th':'en';
  return '<button class="card pcard" data-slug="'+p.slug+'"><div class="ph"><span class="tag">'+LINES[p.line][lang]+'</span><img loading="lazy" src="'+s.img+'" alt="'+p.name[lang].replace(/"/g,'')+'" onload="this.classList.add(\'ld\')"></div><div class="bd"><h3>'+p.name[lang]+'</h3><p class="alt">'+p.name[other]+'</p><div class="sizes">'+p.sizes.map(x=>'<span class="spill">'+mlTxt(x.ml)+'</span>').join('')+'</div><div class="hl">'+p.hl[lang].join(' · ')+'</div></div></button>'}).join('');
 document.querySelectorAll('.pcard').forEach(b=>b.onclick=()=>openDrawer(b.dataset.slug));
}
let cur=null,curSize=0;
function openDrawer(slug,keep){
 const p=byId[slug];cur=slug;if(!keep)curSize=Math.max(0,fSize==='all'?0:p.sizes.findIndex(x=>String(x.ml)===fSize));
 const s=p.sizes[curSize];
 $('#dLine').textContent=LINES[p.line][lang];
 $('#dTitle').textContent=p.name[lang];
 $('#dImg').src=s.img;$('#dImg').alt=p.name[lang]+' '+mlTxt(s.ml);
 $('#dStage').style.background=(p.colors&&p.colors[0])||'';
 $('#dSizes').innerHTML=p.sizes.map((x,i)=>'<button class="sz'+(i===curSize?' on':'')+'" data-i="'+i+'"><span class="ic"><img src="'+x.img+'" alt=""></span><b>'+mlTxt(x.ml)+'</b><small>'+(lang==='th'?'ขนาด':'Pack')+'</small></button>').join('');
 document.querySelectorAll('#dSizes .sz').forEach(b=>b.onclick=()=>{curSize=+b.dataset.i;openDrawer(slug,true)});
 $('#dHl').innerHTML=p.hl[lang].map(h=>'<span class="hlpill">'+h+'</span>').join('');
 const desc=p.desc[lang][s.desc]||p.desc[lang]['desc-1']||[];
 $('#dDesc').innerHTML=desc.map(x=>'<p>'+x+'</p>').join('');
 $('#dNutri').innerHTML='<div class="nrow"><span>'+t('lineLabel')+'</span><b>'+LINES[p.line][lang]+'</b></div><div class="nrow"><span>'+t('sizesLabel')+'</span><b>'+p.sizes.map(x=>mlTxt(x.ml)).join(' · ')+'</b></div>'+p.hl[lang].map(h=>'<div class="nrow"><span>'+t('hlLabel')+'</span><b>'+h+'</b></div>').join('');
 const a=$('#dLink');a.href=lang==='th'?p.url_th:p.url_en;
 $('#drawer').classList.add('open');$('#drawer').setAttribute('aria-hidden','false');
 const sc=$('#scrim');sc.hidden=false;requestAnimationFrame(()=>sc.classList.add('show'));document.body.classList.add('lock');
}
function closeDrawer(){cur=null;$('#drawer').classList.remove('open');$('#drawer').setAttribute('aria-hidden','true');const sc=$('#scrim');sc.classList.remove('show');setTimeout(()=>sc.hidden=true,300);document.body.classList.remove('lock')}
function designModal(){
 const sw=[['Brand Green','#006241','Headings, wordmark'],['Green Accent','#00754A','Filled CTAs, Frap, active pills'],['House Green','#1E3932','Feature band, drawer header, footer'],['Green Uplift','#2b5148','Line cards on dark band'],['Neutral Warm','#f2f0eb','Page canvas'],['Ceramic','#edebe9','Pack studio surface'],['White','#ffffff','Cards, nav, modal'],['Green Light','#d4e9e2','Utility tint'],['Text Black','rgba(0,0,0,.87)','Body & headings'],['Text Soft','rgba(0,0,0,.58)','Metadata'],['Malee Orange','#ef7d00','Per-product accent from malee.co.th (dot only)'],['Gold','#cba258','Reserved — not used (rule: ceremony only)']];
 $('#swatches').innerHTML=sw.map(([n,c,u])=>'<div class="sw"><i style="background:'+c+'"></i><b>'+n+'</b><span>'+c+'</span><div style="color:rgba(0,0,0,.58)">'+u+'</div></div>').join('');
 const ts=[['Display','80px / 600 / 1.2','font-size:32px;font-weight:600;color:#006241'],['Jumbo','58px / 600 / 1.2','font-size:26px;font-weight:600'],['Hero Large','45px / 600','font-size:22px;font-weight:600'],['H1','24px / 600 / 36px · green','font-size:20px;font-weight:600;color:#006241'],['H2','24px / 400 / 36px','font-size:20px'],['Body Large','19px / 400 / 1.75','font-size:17px'],['Body','16px / 400 / 1.5','font-size:16px'],['Small · Button','14px / 600','font-size:14px;font-weight:600'],['Micro','13px / 400','font-size:13px']];
 $('#typeScale').innerHTML=ts.map(([n,m,s])=>'<div class="ts"><span style="'+s+'">'+n+' <span style="font-size:14px;font-weight:400" lang="th">น้ำผลไม้</span></span><code>'+m+'</code></div>').join('')+'<div class="ts"><span>Tracking</span><code>-0.01em · -0.16px</code></div>';
 const sp=[['--space-1',4],['--space-2',8],['--space-3',16],['--space-4',24],['--space-5',32],['--space-6',40],['--space-7',48],['--space-8',56],['--space-9',64]];
 $('#spaceScale').innerHTML=sp.map(([n,v])=>'<div class="sp"><code>'+n+'</code><i style="width:'+(v*2.2)+'px"></i><span>'+v+'px</span></div>').join('')+'<div class="sp" style="margin-top:12px"><code>radius</code><span>Cards & modals 12px · Buttons 50px pill · Frap 50% · Gutter 16 / 24 / 40px</span></div>';
 $('#depth').innerHTML='<div class="dp"><div class="bx" style="border-radius:12px;box-shadow:0 0 .5px rgba(0,0,0,.14),0 1px 1px rgba(0,0,0,.24)"></div><span><b>Card</b> — 0 0 .5px /.14 + 0 1px 1px /.24</span></div><div class="dp"><div class="bx" style="border-radius:8px;box-shadow:0 1px 3px rgba(0,0,0,.1),0 2px 2px rgba(0,0,0,.06),0 0 2px rgba(0,0,0,.07)"></div><span><b>Global nav</b> — triple soft lift</span></div><div class="dp"><div class="bx" style="width:44px;border-radius:50%;background:#00754A;box-shadow:0 0 6px rgba(0,0,0,.24),0 8px 12px rgba(0,0,0,.14)"></div><span><b>Frap</b> — 56px floating circle (bottom-right)</span></div><div class="dp"><span class="btn btn-primary" style="pointer-events:none">Primary pill</span><span class="btn btn-outline" style="pointer-events:none">Outlined</span><span>scale(.95) on press</span></div>';
 const rules=['Warm cream canvas (#f2f0eb), never pure white page','Four greens mapped by role: heading / CTA / band / decorative','Every button is a 50px pill with scale(0.95) press','Cards: white, 12px radius, layered whisper shadows','Colour-block rhythm: cream hero → dark-green band → cream catalog → dark-green footer','No gradients; gold left unused','PDP pattern: dark-green header, size selector with green ring, dark-green description band, hairline highlight table','Hero split 60/40 content/image, stacking on mobile','Image fade-in 0.3s ease-in; packs never stretched (object-fit: contain)','Third-party logos and copy excluded — Malee is the only brand'];
 $('#rules').innerHTML=rules.map(r=>'<li>'+r+'</li>').join('');
}
function openModal(){$('#designModal').hidden=false;document.body.classList.add('lock')}
function closeModal(){$('#designModal').hidden=true;document.body.classList.remove('lock')}
function all(){applyI18n();lines();filters();render();if(cur)openDrawer(cur,true)}
document.querySelectorAll('.lang-btn').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem('mfj-lang',lang);all()});
$('#q').oninput=e=>{q=e.target.value;render()};
$('#scrim').onclick=closeDrawer;document.querySelector('[data-close]').onclick=closeDrawer;
$('#openDesign').onclick=openModal;$('#openDesign2').onclick=openModal;
document.querySelector('[data-close-modal]').onclick=closeModal;
$('#designModal').onclick=e=>{if(e.target.id==='designModal')closeModal()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDrawer();closeModal()}});
const u=new URLSearchParams(location.search);if(u.get('lang')==='th'||u.get('lang')==='en')lang=u.get('lang');
hero();designModal();all();
if(u.get('p')&&byId[u.get('p')])openDrawer(u.get('p'));
if(u.get('design'))openModal();
})();
