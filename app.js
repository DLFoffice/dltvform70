/* แบบสำรวจ DLTV 2570 — หน้าโรงเรียน (ต้องโหลด config.js, common.js, engine.js ก่อน) */
{
const TVS=[['ok','ใช้ได้ปกติ'],['repair','ชำรุดซ่อมได้'],['broken','ชำรุดใช้ไม่ได้'],['none','ไม่มี']];
const STS=[['floor_ok','ตั้งพื้น ใช้ได้'],['wall_ok','ติดผนัง ใช้ได้'],['broken','ชำรุด'],['none','ไม่มี']];
const IRDS=[['ok','ใช้ได้'],['broken','ชำรุด'],['none','ไม่มี']];
const CAB=[['ok','มี'],['broken','ชำรุด'],['none','ไม่มี']];
const DISH=[['ok','ใช้ได้ปกติ'],['weak','สัญญาณไม่ดี'],['broken','ชำรุดใช้ไม่ได้'],['none','ไม่มี']];
const PCC=[['ok','ใช้ได้'],['slow','ช้ามาก'],['broken','ชำรุด']];
const NETT=[['fiber','Fiber / FTTx (สายไฟเบอร์)'],['dsl','ADSL / VDSL (สายโทรศัพท์)'],['mobile','4G / 5G (ซิมมือถือ / Pocket WiFi)'],['satellite','อินเทอร์เน็ตผ่านดาวเทียม (เช่น Starlink, IPSTAR)'],['gov','เน็ตประชารัฐ / USO Net'],['other','อื่น ๆ']];
const PCUSE=[['vod','ต่อทีวีรับชมย้อนหลัง'],['media','ดาวน์โหลดใบงาน/สื่อ'],['prep','เตรียมการสอน'],['report','บันทึกผล/ส่งข้อมูล'],['other','อื่น ๆ']];
const SPECIAL=[['no','ไม่ใช่'],['highland','พื้นที่สูง/ภูเขา'],['border','พื้นที่ชายแดน'],['island','พื้นที่เกาะ'],['remote','พื้นที่ห่างไกลทุรกันดาร'],['south','จังหวัดชายแดนภาคใต้'],['other','พื้นที่พิเศษอื่น ๆ']];
const SIZES=[['s','ขนาดเล็ก (ไม่เกิน 120 คน)'],['m','ขนาดกลาง (121–600 คน)'],['l','ขนาดใหญ่ (601–1,499 คน)'],['xl','ขนาดใหญ่พิเศษ (1,500 คนขึ้นไป)']];
const TYPES=[['primary','ประถมศึกษา'],['ext','ขยายโอกาสทางการศึกษา'],['secondary','มัธยมศึกษา'],['bpp','โรงเรียนตำรวจตระเวนชายแดน'],['branch','สาขา/ศูนย์การเรียน'],['other','อื่น ๆ']];
const MERGE=[['none','ไม่มีแผน'],['merge','มีแผนควบรวมกับโรงเรียนอื่น'],['close','มีแผนยุบ / เลิกสถานศึกษา'],['considering','อยู่ระหว่างพิจารณา']];
const FORMATS=[['all_grades','จัดครบทุกระดับชั้น'],['some_grades','จัดบางระดับชั้น'],['all_subj','จัดครบ 8 กลุ่มสาระการเรียนรู้'],['some_subj','จัดบางกลุ่มสาระการเรียนรู้']];
const ROYAL=[['r1','กลุ่มโรงเรียนโครงการพัฒนาเด็กและเยาวชนในถิ่นทุรกันดารฯ (กพด.)'],['r2','โรงเรียนโครงการกองทุนการศึกษา'],['r3','กลุ่มโรงเรียนโครงการด้วยรักและห่วงใยในสมเด็จพระเทพรัตนราชสุดาฯ สยามบรมราชกุมารี'],['r4','กลุ่มโรงเรียนราชประชานุเคราะห์ ในพระบรมราชูปถัมภ์'],['r5','โรงเรียนเจ้าพ่อหลวงอุปถัมภ์ และเจ้าแม่หลวงอุปถัมภ์'],['r6','โรงเรียนในพระบรมราชานุเคราะห์'],['r7','โรงเรียนในพระบรมราชูปถัมภ์'],['r8','โรงเรียนพระราชูปถัมภ์ สมเด็จพระเทพรัตนราชสุดาฯ สยามบรมราชกุมารี'],['r9','โรงเรียนพระราชูปถัมภ์ สมเด็จพระบรมโอรสาธิราชฯ สยามมกุฎราชกุมาร'],['r10','โรงเรียนพระอุปถัมภ์ทูลกระหม่อมหญิงอุบลรัตนราชกัญญา สิริวัฒนาพรรณวดี'],['r11','โรงเรียนเฉลิมพระเกียรติสมเด็จพระศรีนครินทร์ ในพระราชูปถัมภ์สมเด็จพระเทพรัตนราชสุดาฯ สยามบรมราชกุมารี'],['r12','โรงเรียนเฉลิมพระเกียรติ สมเด็จพระเจ้าพี่นางเธอ เจ้าฟ้ากัลยาณิวัฒนา กรมหลวงนราธิวาสราชนครินทร์'],['r13','โรงเรียนนวมินทราชินูทิศ เฉลิมพระเกียรติสมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ บรมราชินีนาถราชวิทยาลัย'],['r14','โรงเรียนกาญจนาภิเษกวิทยาลัย และเฉลิมพระเกียรติ พระบาทสมเด็จพระเจ้าอยู่หัวภูมิพลอดุลยเดช ทรงครองสิริราชสมบัติครบ 50 ปี'],['r15','กลุ่มโรงเรียนสังวาลย์วิทย์ และสมเด็จพระศรีนครินทราบรมราชชนนี'],['r16','กลุ่มโรงเรียนร่มเกล้า'],['r17','โรงเรียนรัชดาภิเษก'],['r18','โรงเรียนรัชมังคลาภิเษก'],['r19','โรงเรียนนวมินทราชูทิศ'],['r20','โรงเรียนจุฬาภรณราชวิทยาลัย'],['other','อื่น ๆ (ระบุ)']];
const USEMODE=[['full','ใช้เทปการสอน แผนการจัดการเรียนรู้ และสื่อการเรียนรู้ (PowerPoint ใบงาน ใบความรู้) ครบทั้งชุด'],['media_self','ใช้เฉพาะสื่อการเรียนรู้ (PowerPoint ใบงาน ใบความรู้) โดยครูเป็นผู้สอนเอง'],['media_extra','ใช้เฉพาะสื่อการเรียนรู้ (PowerPoint ใบงาน ใบความรู้) ในการสอนซ่อมเสริมและทบทวนความรู้ นอกเวลาเรียน'],['tape_sub','ใช้เฉพาะเทปการสอน เมื่อครูผู้สอนมีภารกิจอื่น ๆ']];
const PIN='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>';
const sizeFor=n=>!n?'':n<=120?'s':n<=600?'m':n<1500?'l':'xl';
const STEPS=[
 ['s1','ข้อมูลพื้นฐาน','ข้อมูลโรงเรียนและผู้ประสานงาน'],
 ['s2','การใช้ DLTV','สถานะ รูปแบบการจัด รายวิชา ตารางสอน และช่องทางรับชม'],
 ['s3','บริบทโรงเรียน','การเดินทาง ไฟฟ้า อินเทอร์เน็ต และบุคลากร'],
 ['s4','การใช้รายชั้น','จำนวนนักเรียนและคาบที่ใช้ DLTV ต่อสัปดาห์'],
 ['s5','ห้องเรียนและอุปกรณ์','ทีวี ขาตั้ง และกล่องรับสัญญาณรายห้อง'],
 ['s6','จานดาวเทียม','จานรับสัญญาณรายอาคาร'],
 ['s7','คอมพิวเตอร์','โน้ตบุ๊กและคอมพิวเตอร์สำหรับการสอน'],
 ['s8','ประวัติและความต้องการ','อุปกรณ์ที่เคยได้รับและที่ต้องการ'],
 ['s9','ตรวจทานและรับรอง','ตรวจความครบถ้วนและรับรองข้อมูล']];
let cfg=JSON.parse(JSON.stringify(DEF)),S=blank(),cur='s1',dirty=false,saving=false,tried={},verifyTel='';
function blank(){return{v:2,status:'draft',special:'no',coord:[{},{}],grades:G.map(()=>({open:false})),subj:{},formats:[],useMode:[],royalList:[],rooms:[],buildings:[{}],pcs:[{}],history:[],circuits:[],channels:[],elecSrc:[],pcUse:[],req:{},cert:{}}}
function getP(o,k){return k.split('.').reduce((a,s)=>a==null?a:a[s],o)}
function setP(o,k,v){const p=k.split('.');let a=o;p.slice(0,-1).forEach((s,i)=>{if(a[s]==null)a[s]=/^\d+$/.test(p[i+1])?[]:{};a=a[s]});a[p[p.length-1]]=v}
const opt=(arr,b='— เลือก —')=>`<option value="">${b}</option>`+arr.map(([v,l])=>`<option value="${v}">${l}</option>`).join('');
const inp=(k,l,o={})=>`<label class="f ${o.w||''}"><span>${l}${o.req?' <b class="req">*</b>':''}</span><input data-k="${k}" type="${o.t||'text'}" ${o.t==='number'?'min="0" step="any" inputmode="decimal"':''} ${o.ph?`placeholder="${o.ph}"`:''} ${o.im?`inputmode="${o.im}"`:''}></label>`;
const rad=(k,l,arr,req)=>`<fieldset class="f wide" data-f="${k}"><legend>${l}${req?' <b class="req">*</b>':''}</legend><div class="opts">${arr.map(([v,t])=>`<label class="opt"><input type="radio" name="${k}" data-k="${k}" value="${v}">${t}</label>`).join('')}</div></fieldset>`;
const chk=(k,l,arr,req)=>`<fieldset class="f wide" data-f="${k}"><legend>${l}${req?' <b class="req">*</b>':''}</legend><div class="opts">${arr.map(([v,t])=>`<label class="opt"><input type="checkbox" data-k="${k}" data-multi value="${v}">${t}</label>`).join('')}</div></fieldset>`;
const sel=(k,arr)=>`<select data-k="${k}">${opt(arr,'—')}</select>`;
const selF=(k,l,arr,req,noBlank)=>`<label class="f"><span>${l}${req?' <b class="req">*</b>':''}</span><select data-k="${k}">${noBlank?arr.map(([v,t])=>`<option value="${v}">${t}</option>`).join(''):opt(arr)}</select></label>`;
const DYN={
 circuits:[['type','ประเภทอินเทอร์เน็ต',NETT],['down','Download (Mbps)','n'],['up','Upload (Mbps)','n']],
 pcs:[['type','ประเภท',[['nb','โน้ตบุ๊ก'],['pc','เดสก์ท็อป'],['tab','แท็บเล็ต']]],['owner','เจ้าของ',[['school','โรงเรียน'],['teacher','ครู']]],['year','ปีที่ได้มา (พ.ศ.)','n'],['cond','สภาพ',PCC],['use','ใช้ทำอะไรกับ DLTV (เลือกได้หลายข้อ)',PCUSE,'m']],
 history:[['year','ปี (พ.ศ.)','n'],['org','หน่วยงานที่ให้'],['item','อุปกรณ์'],['qty','จำนวน','n']]};
const DYNL={circuits:'วงจรที่',rooms:'ห้องที่',buildings:'อาคารที่',pcs:'เครื่องที่',history:'รายการที่'};
const DYNE={circuits:'ยังไม่มีวงจร',pcs:'ยังไม่มีเครื่อง ถ้าไม่มีให้เว้นไว้',history:'ยังไม่มีรายการ'};
function field(name,i,c){const k=`${name}.${i}.${c[0]}`;if(c[3]==='m')return`<div class="opts">${c[2].map(([v,t])=>`<label class="opt"><input type="checkbox" data-k="${k}" data-multi value="${v}">${t}</label>`).join('')}</div>`;return c[2]==='n'?`<input type="number" min="0" inputmode="decimal" data-k="${k}">`:Array.isArray(c[2])?`<select data-k="${k}">${opt(c[2])}</select>`:`<input type="text" data-k="${k}">`}
function dynTable(name){const cols=DYN[name],rows=S[name],L=DYNL[name];
 return`<div class="rows">${rows.length?rows.map((r,i)=>`<div class="rowcard rise"><div class="rc-h"><span class="rc-n">${L} ${i+1}</span><button type="button" class="btn sm ghost" data-del="${name}" data-i="${i}" aria-label="ลบ${L} ${i+1}">ลบ</button></div><div class="grid">${cols.map(c=>c[3]==='m'?`<fieldset class="f wide"><legend>${c[1]}</legend>${field(name,i,c)}</fieldset>`:`<label class="f"><span>${c[1]}</span>${field(name,i,c)}</label>`).join('')}</div></div>`).join(''):`<div class="empty-row">${DYNE[name]||''}</div>`}</div><button type="button" class="btn" data-add="${name}">+ เพิ่ม${L.replace('ที่','')}</button>`}
function renderDyn(name){const el=document.getElementById('d-'+name);if(!el)return;if(!Array.isArray(S[name]))S[name]=[];if(name==='pcs'){if(!S.pcs.length)S.pcs.push({});S.pcs.forEach(p=>{if(p&&typeof p.use==='string')p.use=p.use?[p.use]:[]})}el.innerHTML=dynTable(name);fill(el)}
const head=(id)=>{const i=STEPS.findIndex(s=>s[0]===id),s=STEPS[i];return`<header class="sh"><span class="num">${i+1}</span><div><h2>${s[1]}</h2><p class="muted">${s[2]}</p></div></header>`};

function sectionsHTML(){
 return`
 <section class="step card" data-step="s1">${head('s1')}
  <div class="panel small hide" id="dmcNote"></div>
  <div class="grid">${inp('code','รหัสโรงเรียน (10 หลัก)',{req:1,ph:'เช่น 1010720001',im:'numeric'})}${inp('name','ชื่อโรงเรียน',{req:1})}${inp('tambon','ตำบล')}${inp('amphoe','อำเภอ')}${inp('province','จังหวัด',{req:1})}${inp('zip','รหัสไปรษณีย์',{im:'numeric'})}${inp('phone','โทรศัพท์โรงเรียน',{t:'tel'})}
  <div class="f wide"><span>พิกัดที่ตั้งโรงเรียน</span><div class="gps"><input type="text" inputmode="decimal" data-k="lat" placeholder="ละติจูด" aria-label="ละติจูด"><input type="text" inputmode="decimal" data-k="lng" placeholder="ลองจิจูด" aria-label="ลองจิจูด"><button type="button" class="btn pri" id="gpsBtn">${PIN}ใช้ตำแหน่งปัจจุบัน</button></div><span class="muted small" id="gpsInfo">กดปุ่มขณะอยู่ที่โรงเรียน ระบบจะใส่พิกัดให้อัตโนมัติ</span></div></div>
  ${rad('affil','สังกัด',[['obec','สพฐ.'],['bpp','ตชด.'],['lao','อปท.'],['private','สช.'],['onie','สกร.'],['other','อื่น ๆ']],1)}
  <div class="grid">${inp('parent','ต้นสังกัด',{req:1,w:'wide',ph:'เช่น สพป.น่าน เขต 1 / สพม.ตาก / กก.ตชด.34 / สช.จังหวัด… / สกร.อำเภอ… / อบต.…'})}</div>
  ${rad('royal','เป็นโรงเรียนในโครงการพระราชดำริ หรือในพระอุปถัมภ์หรือไม่',[['no','ไม่เป็น'],['yes','เป็น']],1)}
  <div id="royalBox" class="hide">${chk('royalList','โครงการ/กลุ่มโรงเรียน (เลือกได้มากกว่า 1 ข้อ)',ROYAL,1)}<div class="grid">${inp('royalOther','อื่น ๆ ระบุ',{w:'wide roO',req:1})}</div></div>
  <fieldset class="f wide" data-f="grades"><legend>ชั้นที่เปิดสอน (ติ๊กทุกชั้นที่มีนักเรียน) <b class="req">*</b></legend><div class="gpick">${[['ปฐมวัย',0,3],['ประถมศึกษา',3,9],['มัธยมศึกษาตอนต้น',9,12]].map(([l,a,b])=>`<div class="gp-row"><span class="gp-l">${l}</span><div class="opts">${G.slice(a,b).map((g,j)=>`<label class="opt"><input type="checkbox" data-k="grades.${a+j}.open">${g}</label>`).join('')}</div></div>`).join('')}</div><span class="muted small" id="gCount"></span></fieldset>
  <div class="grid">${inp('students','จำนวนนักเรียนทั้งหมด (คน)',{t:'number',req:1})}${inp('teachers','จำนวนครู (คน)',{t:'number',req:1})}${selF('special','พื้นที่พิเศษ',SPECIAL,0,1)}</div>
  <div class="grid">${selF('size','ขนาดโรงเรียน',SIZES,1)}${selF('stype','ประเภทโรงเรียน',TYPES,1)}</div>
  ${rad('merge','โรงเรียนมีแผนยุบหรือควบรวมกับโรงเรียนอื่นหรือไม่',MERGE,1)}
  <h3 class="sub">ผู้ประสานงาน</h3>
  <p class="muted small">เบอร์มือถือของผู้ประสานงานคนที่ 1 ใช้ยืนยันตัวตนเมื่อกลับมาแก้ไขข้อมูล</p>
  ${[0,1].map(i=>`<div class="grid">${inp(`coord.${i}.name`,`คนที่ ${i+1} ชื่อ–นามสกุล`,{req:!i})}${inp(`coord.${i}.pos`,'ตำแหน่ง')}${inp(`coord.${i}.tel`,'มือถือ',{t:'tel',req:!i})}${inp(`coord.${i}.email`,'อีเมล',{t:'email'})}${inp(`coord.${i}.line`,'LINE ID')}</div>`).join('')}
 </section>
 <section class="step card" data-step="s2">${head('s2')}
  ${rad('use','2.1 สถานะการใช้ DLTV ในปัจจุบัน',[['a','ก. ใช้ DLTV ในการเรียนการสอน'],['b','ข. เคยใช้ แต่หยุดใช้ทั้งหมดหรือบางชั้นเพราะอุปกรณ์ชำรุด'],['c','ค. ไม่ใช้ DLTV']],1)}
  <div class="panel warn hide" id="useB">กรอกส่วนที่ 4 ตามตารางสอนที่ใช้ก่อนอุปกรณ์ชำรุด และแนบลิงก์รูปอุปกรณ์ที่ชำรุดในขั้นที่ 8 มูลนิธิฯ จะตรวจสอบก่อนจัดสรร</div>
  <div class="panel hide" id="useC"><b>ไม่ต้องกรอกข้อมูลส่วนอื่น</b> รับรองข้อมูลด้านล่าง แล้วกด "ส่งแบบสำรวจ" ได้เลย</div>
  <div id="s2more"><div class="grid">${inp('years','2.2 ใช้ DLTV มาแล้ว (ปี)',{t:'number'})}</div>
  ${chk('formats','2.3 รูปแบบการจัดการศึกษาทางไกลผ่านดาวเทียมของโรงเรียน (ตอบได้มากกว่า 1 ข้อ)',FORMATS,1)}
  <div class="grid">${inp('formatGrades','จัดบางระดับชั้น ได้แก่',{w:'wide fgB',req:1})}${inp('formatSubj','จัดบางกลุ่มสาระการเรียนรู้ ได้แก่',{w:'wide fsB',req:1})}</div>
  ${chk('useMode','2.4 ลักษณะการใช้ DLTV ในการจัดการเรียนการสอน (ตอบได้มากกว่า 1 ข้อ)',USEMODE,1)}
  <h3 class="sub">2.5 รายวิชา/กิจกรรมที่ใช้ DLTV <b class="req">*</b></h3>
  <p class="muted small">ติ๊กรายวิชาที่ใช้ DLTV ในแต่ละชั้น ระดับปฐมวัยเป็นกิจกรรม แสดงเฉพาะชั้นที่เปิดสอนจากขั้นที่ 1</p>
  <div id="d-matrix" data-f="matrix"></div>
  ${rad('sched','2.6 รูปแบบการจัดตารางสอน',[['origin','ตามตารางออกอากาศของโรงเรียนต้นทาง'],['own','ปรับตามบริบทของโรงเรียน']],1)}
  ${chk('channels','2.7 ช่องทางรับชม (เลือกได้หลายข้อ)',[['sat','จานดาวเทียม'],['live','อินเทอร์เน็ต รับชมสด'],['vod','อินเทอร์เน็ต รับชมย้อนหลัง'],['other','อื่น ๆ']])}</div>
  <div id="certSlot2"></div>
 </section>
 <section class="step card" data-step="s3">${head('s3')}
  <h3 class="sub">3.1 การเดินทาง</h3><div class="grid">${inp('dist','ระยะทางจากอำเภอ (กม.)',{t:'number'})}${inp('hours','เวลาเดินทาง (ชั่วโมง)',{t:'number'})}${inp('closedMonths','เดือนที่เข้าถึงยาก (ถ้ามี)')}</div>
  ${rad('road','พื้นผิวถนนช่วงที่แย่ที่สุด',[['paved','คอนกรีต/ลาดยาง'],['laterite','ลูกรัง'],['dirt','ดิน'],['other','อื่น ๆ']],1)}
  ${rad('vehicle','พาหนะที่เข้าถึงได้',[['all','รถทุกประเภท'],['4wd','เฉพาะรถขับเคลื่อน 4 ล้อ'],['moto','จักรยานยนต์/เดินเท้าเท่านั้น'],['boat','ทางเรือ']],1)}
  <h3 class="sub">3.2 ระบบไฟฟ้า</h3>
  ${rad('elec','สถานะไฟฟ้า',[['yes','มีไฟฟ้าใช้'],['no','ไม่มีไฟฟ้าใช้']],1)}
  ${chk('elecSrc','แหล่งไฟฟ้า',[['pea','การไฟฟ้าส่วนภูมิภาค'],['solar','โซลาร์เซลล์'],['gen','เครื่องปั่นไฟ'],['other','อื่น ๆ']])}
  <div class="grid">${inp('solarKw','โซลาร์เซลล์ (กิโลวัตต์)',{t:'number'})}${inp('genKw','เครื่องปั่นไฟ (กิโลวัตต์)',{t:'number'})}</div>
  ${rad('elecStable','ความเสถียร',[['stable','เสถียร'],['unstable','ไม่เสถียร (ไฟตก/ดับเกินร้อยละ 20 ของเวลาเรียน)']])}
  <h3 class="sub">3.3 อินเทอร์เน็ต</h3>
  ${rad('net','อินเทอร์เน็ต',[['none','ไม่มี'],['yes','มี']],1)}
  <div id="netBox"><div id="d-circuits"></div>
  ${rad('netQual','รับชม DLTV ผ่านอินเทอร์เน็ตได้',[['smooth','ลื่นไหล'],['some','สะดุดบางครั้ง'],['no','ใช้ไม่ได้']])}</div>
  <h3 class="sub">3.4 บุคลากร</h3>
  ${rad('director','ผู้บริหารสถานศึกษา',[['yes','มี'],['acting','ไม่มี (มีผู้รักษาการ)']],1)}
  ${rad('itTeacher','ครูผู้ดูแลระบบ IT/DLTV',[['yes','มี'],['no','ไม่มี']])}
  <div class="grid">${inp('dltvTeachers','ครูที่ใช้ DLTV (คน)',{t:'number'})}</div>
 </section>
 <section class="step card" data-step="s4">${head('s4')}
  <div class="panel small">แสดงเฉพาะชั้นที่เปิดสอนจากขั้นที่ 1 กรอกจำนวนนักเรียน และจำนวนคาบที่ใช้ DLTV จริงต่อสัปดาห์ (B) ไม่เกินคาบที่ออกอากาศ (A) นับทั้งการรับชมสดและย้อนหลัง</div>
  <div id="d-grades"></div>
 </section>
 <section class="step card" data-step="s5">${head('s5')}
  <div class="panel small">ระบบสร้างแถวให้ 1 ห้องต่อ 1 ชั้นที่เปิดสอน และดึงจำนวนนักเรียนจากขั้นที่ 4 ให้อัตโนมัติ เลือกสภาพอุปกรณ์ของแต่ละห้อง ถ้าชั้นใดมีมากกว่า 1 ห้อง กด "+ เพิ่มห้อง"</div>
  <div id="d-rooms"></div>
 </section>
 <section class="step card" data-step="s6">${head('s6')}
  <div class="panel small">จำนวนอาคารและจำนวนห้องที่ใช้ DLTV คำนวณจากคอลัมน์ "อาคารที่" ในขั้นที่ 5 ให้อัตโนมัติ</div>
  <div id="d-buildings"></div>
  ${rad('rainLoss','สัญญาณหายเมื่อฝนตก',[['no','ไม่หาย'],['some','หายบางครั้ง'],['always','หายทุกครั้งที่ฝนตก']])}
 </section>
 <section class="step card" data-step="s7">${head('s7')}
  <div class="panel small">ระบุทุกเครื่องที่ใช้กับการสอน DLTV กด "+ เพิ่มเครื่อง" ถ้ามีมากกว่า 1 เครื่อง ถ้าไม่มีเลยให้เว้นช่องว่างไว้</div>
  <div id="d-pcs"></div>
 </section>
 <section class="step card" data-step="s8">${head('s8')}
  <h3 class="sub">8.1 อุปกรณ์ที่ได้รับในรอบ 5 ปี</h3>
  <label class="opt"><input type="checkbox" data-k="neverReceived">ไม่เคยได้รับในรอบ 5 ปี</label>
  <div id="histBox" style="margin-top:10px"><div id="d-history"></div></div>
  <h3 class="sub">8.2 ความต้องการ</h3>
  <p class="muted small">ระบบคำนวณจำนวนที่ขาดจากขั้นที่ 5–7 ให้ หากต้องการน้อยกว่านั้นให้กรอกจำนวนที่ขอ (เว้นว่าง = ขอเท่าที่ขาด)</p>
  <div class="eqgrid">${EQ.map(([k,l,u])=>`<div class="eq"><span>${l}</span><b id="gap-${k}">0</b><small>${u}ที่ขาด</small><label class="small">จำนวนที่ขอ<input type="number" min="0" data-k="req.${k}" aria-label="จำนวนที่ขอ ${l}"></label></div>`).join('')}</div>
  <div class="grid">${inp('reqReason','เหตุผลประกอบ',{w:'wide'})}${inp('evidence','ลิงก์รูปถ่ายอุปกรณ์ที่ชำรุดหรือไม่มี',{t:'url',w:'wide',ph:'https://'})}</div>
  ${rad('care','มีผู้รับผิดชอบดูแลและจุดเก็บที่ปลอดภัย',[['yes','มี'],['no','ไม่มี']])}
 </section>
 <section class="step card" data-step="s9">${head('s9')}
  <div id="review"></div>
  <div id="certSlot9"><div id="certBox"><h3 class="sub">การรับรองข้อมูล</h3>
  <label class="opt block"><input type="checkbox" data-k="cert.agree"><span>ขอรับรองว่าข้อมูลทั้งหมดตรงกับความเป็นจริง และยินยอมให้มูลนิธิฯ ตรวจสอบข้อมูลและสถานที่ได้ <b class="req">*</b></span></label>
  <h4 class="mh">ผู้กรอกข้อมูล</h4><div class="grid">${inp('cert.filler','ชื่อ–นามสกุล',{req:1})}${inp('cert.fillerPos','ตำแหน่ง')}${inp('cert.fillerTel','เบอร์โทรศัพท์',{t:'tel',req:1})}</div>
  <h4 class="mh">ผู้อำนวยการสถานศึกษา</h4><div class="grid">${inp('cert.director','ชื่อ–นามสกุล',{req:1})}${inp('cert.directorPos','ตำแหน่ง',{ph:'เช่น ผู้อำนวยการโรงเรียน…'})}${inp('cert.directorTel','เบอร์โทรศัพท์',{t:'tel'})}</div>
  <div class="grid">${inp('cert.date','วันที่รับรอง',{t:'date'})}</div></div></div>
 </section>`}


/* ---------- ตารางที่ขึ้นตามชั้นที่เปิดสอน ---------- */
const openG=()=>G.map((g,i)=>i).filter(i=>S.grades[i]&&S.grades[i].open);
const selO=(k,arr)=>`<select data-k="${k}">${opt(arr)}</select>`;
const isEmptyRoom=r=>!(r&&(r.tv||r.grades||r.students||r.size||r.year||r.stand||r.ird||r.cable));
function syncRooms(){let ch=false;const og=new Set(openG());if(!Array.isArray(S.rooms))S.rooms=[];if(!Array.isArray(S.buildings)||!S.buildings.length)S.buildings=[{}];
 const n0=S.rooms.length;S.rooms=S.rooms.filter(r=>r&&(r.g==null?!isEmptyRoom(r):og.has(r.g)));if(S.rooms.length!==n0)ch=true;
 og.forEach(i=>{if(!S.rooms.some(r=>r.g===i&&r.auto)){S.rooms.push({g:i,auto:true,bld:1});ch=true}});
 const ord=S.rooms.map(r=>r);S.rooms.sort((a,b)=>(a.g??99)-(b.g??99)||(a.auto?0:1)-(b.auto?0:1));if(ord.some((r,i)=>r!==S.rooms[i]))ch=true;
 S.rooms.forEach(r=>{if(r.g!=null){r.grades=G[r.g];if(r.auto)r.students=num(S.grades[r.g]&&S.grades[r.g].students)||''}});
 const nb=Math.max(1,...S.rooms.map(r=>num(r.bld)||1));while(S.buildings.length<nb){S.buildings.push({});ch=true}
 S.buildings.forEach((b,i)=>{if(b)b.rooms=S.rooms.filter(r=>(num(r.bld)||1)===i+1).length});return ch}
function renderMatrix(){const el=$('#d-matrix');if(!el)return;const og=openG();
 if(!og.length){el.innerHTML='<div class="empty-row">ติ๊ก "ชั้นที่เปิดสอน" ในขั้นที่ 1 ก่อน ตารางรายวิชาจะขึ้นตามชั้นที่เลือก</div>';return}
 const parts=[['ระดับปฐมวัย (กิจกรรม)',0,3,SUB.k],['ระดับประถมศึกษา (รายวิชา)',3,9,SUB.p],['ระดับมัธยมศึกษาตอนต้น (รายวิชา)',9,12,SUB.m]];
 el.innerHTML=`<div class="mtools"><button type="button" class="btn sm" data-mall="1">ติ๊กทุกวิชาทุกชั้น</button><button type="button" class="btn sm ghost" data-mall="0">ล้างทั้งหมด</button></div>`+parts.map(([l,a,b,list])=>{const rows=og.filter(i=>i>=a&&i<b);if(!rows.length)return'';
  return`<h4 class="mh">${l}</h4><div class="mtxw"><table class="tbl mtx stack"><thead><tr><th class="stk">ชั้น</th><th class="all">ทุกวิชา</th>${list.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(i=>`<tr><td class="stk"><b>${G[i]}</b></td><td class="all"><input type="checkbox" data-mrow="${i}" aria-label="ทุกวิชา ${G[i]}"></td>${list.map((x,si)=>`<td><input type="checkbox" data-k="subj.${i}.${si}" data-v="✓" aria-label="${G[i]} ${x}"></td>`).join('')}</tr>`).join('')}</tbody></table></div>`}).join('');fill(el);syncRowAll()}
function syncRowAll(){$$('#d-matrix [data-mrow]').forEach(cb=>{const i=+cb.dataset.mrow;cb.checked=subOf(i).every((x,si)=>S.subj&&S.subj[i]&&S.subj[i][si])})}
function setSubj(i,on){subOf(i).forEach((x,si)=>setP(S,`subj.${i}.${si}`,on?'✓':''))}
function renderGrades(){const el=$('#d-grades');if(!el)return;const og=openG();
 el.innerHTML=og.length?`<div class="scroll"><table class="tbl stack" id="gtbl"><thead><tr><th>ชั้น</th><th>นักเรียน (คน) <b class="req">*</b></th><th class="n">คาบออกอากาศ (A)</th><th>คาบที่ใช้จริง (B) <b class="req">*</b></th><th class="n">% การใช้</th></tr></thead><tbody>${og.map(i=>`<tr><td><b>${G[i]}</b></td><td><input type="number" min="0" class="w-s" data-k="grades.${i}.students" aria-label="นักเรียน ${G[i]}"></td><td class="n">${cfg.A[i]}</td><td><input type="number" min="0" class="w-s" data-k="grades.${i}.B" aria-label="คาบที่ใช้ ${G[i]}"></td><td class="n" id="pc${i}">–</td></tr>`).join('')}</tbody><tfoot><tr><th>รวม</th><th id="sumSt"></th><th class="n" id="sumA"></th><th id="sumB"></th><th class="n" id="sumP"></th></tr></tfoot></table></div>`
  :'<div class="empty-row">ติ๊ก "ชั้นที่เปิดสอน" ในขั้นที่ 1 ก่อน</div>';fill(el)}
function renderRooms(){const el=$('#d-rooms');if(!el)return;const og=openG();
 if(!S.rooms.length){el.innerHTML='<div class="empty-row">ติ๊ก "ชั้นที่เปิดสอน" ในขั้นที่ 1 ก่อน ระบบจะสร้างแถวห้องเรียนตามชั้นให้อัตโนมัติ</div>';return}
 el.innerHTML=`<div class="etw"><table class="tbl stack etbl"><colgroup><col style="width:7%"><col style="width:7%"><col style="width:7%"><col style="width:15%"><col style="width:8%"><col style="width:10%"><col style="width:15%"><col style="width:11%"><col style="width:12%"><col style="width:8%"></colgroup><thead><tr><th class="stk">ชั้น</th><th class="n">นักเรียน</th><th>อาคารที่</th><th>ทีวี: สภาพ <b class="req">*</b></th><th>ขนาดทีวี (นิ้ว)</th><th>ปีที่ได้รับ (พ.ศ.)</th><th>ขาตั้ง/ขาแขวน</th><th>กล่อง IRD</th><th>สายสัญญาณจากจาน</th><th></th></tr></thead><tbody>${S.rooms.map((r,i)=>`<tr>
  <td class="stk">${r.auto?`<b>${G[r.g]}</b>`:r.g!=null?`<select data-k="rooms.${i}.g" data-int class="w-s">${og.map(j=>`<option value="${j}">${G[j]}</option>`).join('')}</select>`:`<input type="text" class="w-s" data-k="rooms.${i}.grades">`}</td>
  <td class="n">${r.auto?`<span id="rs${i}">${r.students?fmt(r.students):'–'}</span>`:`<input type="number" min="0" class="w-xs" data-k="rooms.${i}.students" aria-label="นักเรียน">`}</td>
  <td><input type="number" min="1" class="w-xs" data-k="rooms.${i}.bld" aria-label="อาคารที่"></td><td>${selO(`rooms.${i}.tv`,TVS)}</td>
  <td><input type="number" min="0" class="w-xs" data-k="rooms.${i}.size" aria-label="ขนาดทีวี"></td><td><input type="number" min="0" class="w-s" data-k="rooms.${i}.year" placeholder="2565" aria-label="ปีที่ได้รับ"></td>
  <td>${selO(`rooms.${i}.stand`,STS)}</td><td>${selO(`rooms.${i}.ird`,IRDS)}</td><td>${selO(`rooms.${i}.cable`,CAB)}</td>
  <td>${r.auto?'':`<button type="button" class="btn sm ghost" data-delroom="${i}">ลบ</button>`}</td></tr>`).join('')}</tbody></table></div>
  <button type="button" class="btn" data-addroom ${og.length?'':'disabled'}>+ เพิ่มห้อง (ชั้นที่มีมากกว่า 1 ห้อง)</button>`;fill(el)}
function renderBlds(){const el=$('#d-buildings');if(!el)return;const nb=Math.max(1,...S.rooms.map(r=>num(r.bld)||1));
 el.innerHTML=`<div class="etw"><table class="tbl stack etbl"><colgroup><col style="width:10%"><col style="width:9%"><col style="width:8%"><col style="width:13%"><col style="width:11%"><col style="width:17%"><col style="width:14%"><col style="width:10%"><col style="width:8%"></colgroup><thead><tr><th class="stk">อาคารที่</th><th class="n">ห้องที่ใช้ DLTV</th><th>จาน (ชุด)</th><th>ชนิดจาน</th><th>ขนาดจาน</th><th>สภาพจาน <b class="req">*</b></th><th>LNB/มัลติสวิตช์</th><th>ปีที่ติดตั้ง (พ.ศ.)</th><th></th></tr></thead><tbody>${S.buildings.map((b,i)=>`<tr>
  <td class="stk"><b>อาคาร ${i+1}</b></td><td class="n"><span id="bc${i}">${fmt(b.rooms||0)}</span></td><td><input type="number" min="0" class="w-xs" data-k="buildings.${i}.dishes" aria-label="จำนวนจาน"></td>
  <td>${selO(`buildings.${i}.band`,[['C','C-Band'],['KU','KU-Band']])}</td><td><input type="text" class="w-s" data-k="buildings.${i}.size" placeholder="เช่น 1.5 ม." aria-label="ขนาดจาน"></td>
  <td>${selO(`buildings.${i}.dish`,DISH)}</td><td>${selO(`buildings.${i}.lnb`,IRDS)}</td><td><input type="number" min="0" class="w-s" data-k="buildings.${i}.year" aria-label="ปีที่ติดตั้ง"></td>
  <td>${i>=nb?`<button type="button" class="btn sm ghost" data-delbld="${i}">ลบ</button>`:''}</td></tr>`).join('')}</tbody></table></div>
  <button type="button" class="btn" data-addbld>+ เพิ่มอาคาร</button>`;fill(el)}
function renderGradeViews(){renderMatrix();renderGrades();renderRooms();renderBlds()}
/* ---------- render & bind ---------- */
function renderForm(){
 $('#sv').innerHTML=sectionsHTML();Object.keys(DYN).forEach(renderDyn);syncRooms();renderGradeViews();fill($('#sv'));lockDMC();
 $$('.step').forEach(s=>s.classList.toggle('on',s.dataset.step===cur));refresh();renderRail()}
/* ข้อมูลพื้นฐานจากฐาน DMC 2569: กรอกให้อัตโนมัติและล็อกช่องที่เป็นข้อมูลทางการ */
const DMC_LOCK=['code','name','tambon','amphoe','province','parent'];
function applyDMC(code){const d=dmcGet(code);if(!d)return false;
 Object.assign(S,{code:d.code,name:d.name,tambon:d.tambon,amphoe:d.amphoe,province:d.province,parent:d.parent,affil:d.affil,dmc:'DMC 2569'});
 if(!S.zip)S.zip=d.zip;if(!S.phone)S.phone=d.phone;dirty=true;return true}
function lockDMC(){const n=$('#dmcNote');if(!n)return;const on=!!S.dmc&&!!dmcGet(S.code);n.classList.toggle('hide',!on);
 DMC_LOCK.forEach(k=>{const el=document.querySelector(`[data-k="${k}"]`);if(el){el.readOnly=on;el.classList.toggle('locked',on)}});
 $$('[data-k=affil]').forEach(el=>{el.disabled=on;el.closest('label')?.classList.toggle('locked',on)});
 if(on)n.innerHTML=`<b>ข้อมูลโรงเรียนจากฐานข้อมูล DMC 2569</b> ระบบกรอกชื่อ ที่ตั้ง สังกัด และต้นสังกัดให้แล้ว (แก้ไขไม่ได้) ตรวจสอบเบอร์โทรศัพท์และรหัสไปรษณีย์ แล้วกรอกส่วนที่เหลือ · <a href="start.html">ไม่ใช่โรงเรียนนี้? ค้นหาใหม่</a>`}
let loadedCode='';
async function applyLoaded(d,t){S=Object.assign(blank(),d);verifyTel=t;loadedCode=String(S.code||'');dirty=false;tried={};cur='s1';if(S.dmc)await loadDMC();renderForm();status('โหลดข้อมูลเดิมแล้ว','ok');$('#edit').open=false;
 modal({type:'ok',title:'โหลดข้อมูลเดิมแล้ว',body:`<p><b>${esc(S.name||'')}</b><br>สถานะ: ${S.status==='submitted'?'ส่งแล้ว':'ฉบับร่าง'} · แก้ไขแล้วกดบันทึกหรือส่งใหม่ได้</p>`,auto:2600});$('#stage').scrollIntoView({behavior:'smooth'})}
/* กันกรอกซ้ำ: ถ้ารหัสนี้มีข้อมูลในระบบแล้ว ให้ยืนยันเบอร์ผู้ประสานงานเพื่อโหลดข้อมูลเดิมมาแก้ไข */
async function checkDup(code){if(verifyTel&&loadedCode===String(code))return false;let r;try{r=await api('checkCode',code)}catch(e){return false}if(!r||!r.exists)return false;dupNotice(code,r);return true}
function dupNotice(code,r,err){const when=r.updatedAt?new Date(r.updatedAt).toLocaleString('th-TH',{dateStyle:'long',timeStyle:'short'}):'';const sub=r.status==='submitted';
 modal({type:'warn',lock:true,title:'โรงเรียนนี้มีข้อมูลในระบบแล้ว',body:`<p><b>${esc(r.name||'')}</b> รหัส ${esc(code)}</p>
 <div class="dupst"><span class="chip ${sub?'ok':'gold'}">${sub?'ส่งแบบสำรวจแล้ว':'บันทึกเป็นฉบับร่าง'}</span>${when?`<span class="muted small">${sub?'ส่ง':'บันทึก'}ล่าสุด ${when}</span>`:''}</div>
 <p class="small" style="text-align:left">โรงเรียนหนึ่งส่งแบบสำรวจได้ 1 ฉบับ ถ้าต้องการ${sub?'แก้ไข':'กรอกต่อ'} กรุณายืนยันด้วย<b>เบอร์มือถือผู้ประสานงานคนที่ 1</b>${r.tel?` (ลงท้ายด้วย <b>${esc(r.tel.slice(-4))}</b>${r.coord?` · ${esc(r.coord)}`:''})`:''}</p>
 <label class="f" style="text-align:left"><span>เบอร์มือถือผู้ประสานงานคนที่ 1</span><input type="tel" id="dupTel" inputmode="tel" autocomplete="off" placeholder="เช่น 0812345678"></label>
 ${err?`<p class="small" style="color:var(--bad);text-align:left;margin:6px 0 0">${esc(err)}</p>`:''}
 <p class="muted small" style="text-align:left;margin-top:10px">จำเบอร์ไม่ได้หรือผู้ประสานงานเปลี่ยน ติดต่อมูลนิธิฯ โทร 02 282 6734 ต่อ 1800–1801</p>`,
  actions:[{label:sub?'โหลดข้อมูลเพื่อแก้ไข':'โหลดฉบับร่างมากรอกต่อ',cls:'pri',fn:()=>dupLoad(code,r)},{label:'ไม่ใช่โรงเรียนนี้ ค้นหาใหม่',fn:()=>{dirty=false;location.href='start.html'}}]});
 setTimeout(()=>{const i=$('#dupTel');if(i){i.focus();i.addEventListener('keydown',e=>{if(e.key==='Enter')dupLoad(code,r)})}},80)}
async function dupLoad(code,r){const t=($('#dupTel')?.value||'').trim();if(t.replace(/\D/g,'').length<9){dupNotice(code,r,'กรุณากรอกเบอร์มือถือให้ครบ');return}
 modal({type:'loading',title:'กำลังโหลดข้อมูลเดิม…'});
 try{const d=await api('getSurvey',code,t);if(!d){dupNotice(code,r,'เบอร์มือถือไม่ตรงกับที่บันทึกไว้ ลองอีกครั้ง');return}await applyLoaded(d,t)}
 catch(e){dupNotice(code,r,e.message||String(e))}}
async function codeLookup(code){if(!/^\d{10}$/.test(String(code||'')))return;await loadDMC();
 const r=inReplace(code);if(r){replaceNotice(r);return}
 if(await checkDup(code))return;
 if(!S.dmc&&applyDMC(code)){renderForm();status('กรอกข้อมูลจาก DMC แล้ว','ok')}}
function fill(root){root.querySelectorAll('[data-k]').forEach(el=>{const v=getP(S,el.dataset.k);if(el.type==='radio')el.checked=v===el.value;else if(el.type==='checkbox')el.checked=el.hasAttribute('data-multi')?(v||[]).includes(el.value):!!v;else el.value=v??''})}
function onEdit(e){const el=e.target;if(e.type==='change'&&el.dataset&&el.dataset.mrow!=null){setSubj(+el.dataset.mrow,el.checked);fill($('#d-matrix'));syncRowAll();touch();return}
 const k=el.dataset&&el.dataset.k;if(!k)return;if(e.type==='input'&&(el.type==='radio'||el.type==='checkbox'||el.tagName==='SELECT'))return;
 if(el.type==='radio')setP(S,k,el.value);else if(el.type==='checkbox'){if(el.hasAttribute('data-multi')){const a=new Set(getP(S,k)||[]);el.checked?a.add(el.value):a.delete(el.value);setP(S,k,[...a])}else if(el.dataset.v)setP(S,k,el.checked?el.dataset.v:'');else setP(S,k,el.checked)}
 else if(el.type==='number')setP(S,k,el.value===''?'':Number(el.value));else if(el.hasAttribute('data-int'))setP(S,k,Number(el.value));else setP(S,k,el.value);
 if(k==='code'&&e.type==='change'){const r=inReplace(S.code);if(r)replaceNotice(r);else codeLookup(S.code)}
 if(/^grades\.\d+\.open$/.test(k)){syncRooms();renderGradeViews()}
 if(/^rooms\.\d+\.(bld|g)$/.test(k)&&e.type==='change'){syncRooms();renderRooms();renderBlds()}
 if(/^subj\./.test(k))syncRowAll();
 if(k==='size')S.sizeManual=true;if(k==='students'&&!S.sizeManual){S.size=sizeFor(num(S.students));const se=document.querySelector('[data-k=size]');if(se)se.value=S.size}
 el.classList.remove('invalid');el.closest('.invalid')?.classList.remove('invalid');
 touch();if(k==='use'){if(!visible().includes(cur))cur='s2';renderRail()}}
function touch(){if(!dirty){dirty=true;status('มีการแก้ไขที่ยังไม่บันทึก','warn')}refresh()}
$('#sv').addEventListener('input',onEdit);$('#sv').addEventListener('change',onEdit);
$('#sv').addEventListener('click',e=>{
 if(e.target.closest('#gpsBtn')){locate(e.target.closest('#gpsBtn'));return}
 const t=e.target.closest('[data-mall],[data-addroom],[data-delroom],[data-addbld],[data-delbld]');
 if(t){if(t.dataset.mall!=null){openG().forEach(i=>setSubj(i,t.dataset.mall==='1'));fill($('#d-matrix'));syncRowAll()}
  else if(t.hasAttribute('data-addroom')){const og=openG();if(og.length){S.rooms.push({g:og[0],bld:1});syncRooms();renderRooms();renderBlds()}}
  else if(t.dataset.delroom!=null){S.rooms.splice(+t.dataset.delroom,1);syncRooms();renderRooms();renderBlds()}
  else if(t.hasAttribute('data-addbld')){S.buildings.push({});renderBlds()}
  else if(t.dataset.delbld!=null){S.buildings.splice(+t.dataset.delbld,1);syncRooms();renderBlds()}
  touch();return}
 const b=e.target.closest('[data-add],[data-del]');if(!b)return;const a=b.dataset.add,d=b.dataset.del;
 if(a){S[a].push({});renderDyn(a)}else{S[d].splice(+b.dataset.i,1);renderDyn(d)}touch()});

/* ---------- พิกัด GPS ---------- */
function locate(btn){
 if(!('geolocation' in navigator)){modal({type:'err',title:'อุปกรณ์นี้หาตำแหน่งไม่ได้',body:'<p>เบราว์เซอร์นี้ไม่รองรับการหาตำแหน่ง ลองเปิดด้วยโทรศัพท์มือถือ หรือกรอกพิกัดเอง</p>'});return}
 if(!window.isSecureContext){modal({type:'err',title:'หาตำแหน่งไม่ได้',body:'<p>ต้องเปิดแบบสำรวจผ่านลิงก์ https เท่านั้น</p>'});return}
 btnBusy(btn,true,'กำลังหาตำแหน่ง');
 navigator.geolocation.getCurrentPosition(p=>{btnBusy(btn,false);S.lat=p.coords.latitude.toFixed(6);S.lng=p.coords.longitude.toFixed(6);
   $('[data-k=lat]').value=S.lat;$('[data-k=lng]').value=S.lng;$('#gpsInfo').dataset.acc=Math.round(p.coords.accuracy);touch();
   modal({type:'ok',title:'ได้พิกัดแล้ว',body:`<p>${S.lat}, ${S.lng}<br><span class="muted small">คลาดเคลื่อนประมาณ ${fmt(p.coords.accuracy)} ม.</span></p>`,auto:2200})},
  err=>{btnBusy(btn,false);const msg={1:'<p>เบราว์เซอร์ยังไม่ได้รับอนุญาตให้ใช้ตำแหน่ง</p><p class="muted small">กดรูปแม่กุญแจหน้าลิงก์ด้านบน → ตำแหน่ง (Location) → อนุญาต แล้วกดปุ่มอีกครั้ง</p>',2:'<p>หาตำแหน่งไม่ได้ กรุณาเปิด GPS/ตำแหน่ง ของเครื่อง แล้วลองใหม่</p>',3:'<p>ใช้เวลานานเกินไป ลองใหม่ในที่โล่งหรือใกล้หน้าต่าง</p>'}[err.code]||'<p>'+esc(err.message)+'</p>';
   modal({type:'err',title:'หาตำแหน่งไม่สำเร็จ',body:msg,actions:[{label:'ลองใหม่',cls:'pri',fn:()=>locate(btn)},{label:'ปิด'}]})},
  {enableHighAccuracy:true,timeout:20000,maximumAge:0})}

/* ---------- live figures ---------- */
function totals(){let sA=0,sB=0,sSt=0;G.forEach((g,i)=>{const r=S.grades[i]||{};if(r.open){const A=num(cfg.A[i]);sA+=A;sB+=Math.min(num(r.B),A);sSt+=num(r.students)}});return{sA,sB,sSt,p:sA?sB/sA*100:0}}
function refresh(){
 if(syncRooms()){renderRooms();renderBlds()}else{S.rooms.forEach((r,i)=>{const e=document.getElementById('rs'+i);if(e)e.textContent=r.students?fmt(r.students):'–'});S.buildings.forEach((b,i)=>{const e=document.getElementById('bc'+i);if(e)e.textContent=fmt(b.rooms||0)})}
 const t=totals(),og=openG();
 if($('#gCount'))$('#gCount').textContent=og.length?`เปิดสอน ${og.length} ชั้น: ${og.map(i=>G[i]).join(' ')}`:'';
 const ry=S.royal==='yes';$('#royalBox')?.classList.toggle('hide',!ry);$('.roO')?.classList.toggle('hide',!(ry&&(S.royalList||[]).includes('other')));
 const fm=S.formats||[];$('.fgB')?.classList.toggle('hide',!fm.includes('some_grades'));$('.fsB')?.classList.toggle('hide',!fm.includes('some_subj'));
 const gi=$('#gpsInfo');if(gi){const ok=/^-?\d+(\.\d+)?$/.test(String(S.lat||'').trim())&&/^-?\d+(\.\d+)?$/.test(String(S.lng||'').trim());gi.innerHTML=ok?`${gi.dataset.acc?`คลาดเคลื่อนประมาณ ${fmt(gi.dataset.acc)} ม. · `:''}<a href="https://www.google.com/maps?q=${encodeURIComponent(S.lat)},${encodeURIComponent(S.lng)}" target="_blank" rel="noopener">ดูตำแหน่งบนแผนที่</a>`:'กดปุ่มขณะอยู่ที่โรงเรียน ระบบจะใส่พิกัดให้อัตโนมัติ'}
 G.forEach((g,i)=>{const r=S.grades[i]||{},c=document.getElementById('pc'+i);if(!c)return;const A=num(cfg.A[i]);c.textContent=r.open&&A?fmt(Math.min(num(r.B),A)/A*100,2):'–';c.closest('tr').classList.toggle('off',!r.open)});
 if($('#sumA')){$('#sumA').textContent=fmt(t.sA);$('#sumB').textContent=fmt(t.sB);$('#sumSt').textContent=fmt(t.sSt);$('#sumP').textContent=t.sA?fmt(t.p,2):'–'}
 const r=evalSchool(S,cfg);EQ.forEach(([k])=>{const el=$('#gap-'+k);if(el)el.textContent=fmt(r.gap[k])});
 $('#useB')?.classList.toggle('hide',S.use!=='b');$('#useC')?.classList.toggle('hide',S.use!=='c');$('#s2more')?.classList.toggle('hide',S.use==='c');
 const cb=$('#certBox'),slot=$(S.use==='c'?'#certSlot2':'#certSlot9');if(cb&&slot&&cb.parentNode!==slot)slot.append(cb);
 $('#netBox')?.classList.toggle('hide',S.net!=='yes');if(S.net==='yes'&&!(S.circuits||[]).length){S.circuits=[{}];renderDyn('circuits')}$('#histBox')?.classList.toggle('hide',!!S.neverReceived);
 // ring
 const pct=t.sA?t.p:0,C=2*Math.PI*52;$('#ringFg').style.strokeDashoffset=String(C*(1-pct/100));
 $('#ringV').textContent=t.sA?fmt(pct,pct===100?0:1):'–';
 $('#ringG').textContent=S.use==='c'?'ไม่ใช้ DLTV':!t.sA?'ยังไม่ได้กรอกขั้นที่ 4':GRP[r.group]||'';
 $('#ringG').className='chip '+(r.group===1?'gold':r.group?'':'warn');
 $('#gapList').innerHTML=EQ.map(([k,l,u])=>`<li><span>${l}</span><b>${fmt(r.gap[k])}</b></li>`).join('');
 $('#mPct').textContent=t.sA?fmt(pct,1)+'%':'–';
 $('#stState').textContent=S.status==='submitted'?'ส่งแล้ว':'ฉบับร่าง';$('#stState').className='chip '+(S.status==='submitted'?'ok':'');
 if(cur==='s9')renderReview();
 renderRailMarks()}

/* ---------- validation ---------- */
function issues(){const m=[];const q=(c,sec,t,k)=>{if(!c)m.push({sec,t,k})};
 q(/^\d{10}$/.test(String(S.code||'')),'s1','รหัสโรงเรียน 10 หลัก','code');q(S.name,'s1','ชื่อโรงเรียน','name');q(S.province,'s1','จังหวัด','province');q(S.affil,'s1','สังกัด','affil');q(S.royal,'s1','โครงการพระราชดำริ/พระอุปถัมภ์','royal');if(S.royal==='yes'){const rl=S.royalList||[];q(rl.length,'s1','เลือกโครงการพระราชดำริ/พระอุปถัมภ์','f:royalList');if(rl.includes('other'))q(String(S.royalOther||'').trim(),'s1','ระบุโครงการอื่น ๆ','royalOther')}
 if(/^\d{10}$/.test(String(S.code||'')))q(!inReplace(S.code),'s1','รหัสนี้อยู่ในโครงการจัดหา TV ทดแทน (ยื่นที่ระบบ TV ทดแทน)','code');
 q(S.parent,'s1','ต้นสังกัด','parent');q(openG().length,'s1','ติ๊กชั้นที่เปิดสอนอย่างน้อย 1 ชั้น','f:grades');q(num(S.students)>0,'s1','จำนวนนักเรียนทั้งหมด','students');q(S.teachers!==''&&S.teachers!=null,'s1','จำนวนครู','teachers');q(S.size,'s1','ขนาดโรงเรียน','size');q(S.stype,'s1','ประเภทโรงเรียน','stype');q(S.merge,'s1','แผนยุบ/ควบรวม','merge');
 q(S.coord?.[0]?.name,'s1','ชื่อผู้ประสานงานคนที่ 1','coord.0.name');q(String(S.coord?.[0]?.tel||'').replace(/\D/g,'').length>=9,'s1','มือถือผู้ประสานงานคนที่ 1','coord.0.tel');
 q(S.use,'s2','สถานะการใช้ DLTV (2.1)','use');
 if(S.use&&S.use!=='c'){const fm=S.formats||[];q(fm.length,'s2','รูปแบบการจัด DLTV (2.3)','f:formats');if(fm.includes('some_grades'))q(S.formatGrades,'s2','ระดับชั้นที่จัด (2.3)','formatGrades');if(fm.includes('some_subj'))q(S.formatSubj,'s2','กลุ่มสาระที่จัด (2.3)','formatSubj');q((S.useMode||[]).length,'s2','ลักษณะการใช้ DLTV (2.4)','f:useMode');
  q(openG().some(i=>S.subj&&S.subj[i]&&Object.values(S.subj[i]).some(Boolean)),'s2','ติ๊กรายวิชาที่ใช้ DLTV (2.5)','f:matrix');q(S.sched,'s2','รูปแบบตารางสอน (2.6)','sched');
  q(S.road,'s3','พื้นผิวถนน','road');q(S.vehicle,'s3','พาหนะที่เข้าถึงได้','vehicle');q(S.elec,'s3','สถานะไฟฟ้า','elec');q(S.net,'s3','อินเทอร์เน็ต','net');q(S.director,'s3','ผู้บริหารสถานศึกษา','director');
  openG().forEach(i=>{const g=S.grades[i];q(g.students!==''&&g.students!=null,'s4',`จำนวนนักเรียนชั้น ${G[i]}`,`grades.${i}.students`);q(g.B!==''&&g.B!=null,'s4',`คาบที่ใช้จริง (B) ชั้น ${G[i]}`,`grades.${i}.B`)});
  S.rooms.forEach((r,i)=>q(r.tv,'s5',`สภาพทีวี ห้อง ${r.grades||i+1}`,`rooms.${i}.tv`));
  S.buildings.forEach((b,i)=>q(b.dish,'s6',`สภาพจาน อาคาร ${i+1}`,`buildings.${i}.dish`));
  if(S.use==='b')q(S.evidence,'s8','ลิงก์รูปอุปกรณ์ที่ชำรุด (กรณีข้อ 2.1 ข.)','evidence')}
 const cs=S.use==='c'?'s2':'s9';q(S.cert?.agree,cs,'ติ๊กรับรองข้อมูล','cert.agree');q(S.cert?.filler,cs,'ชื่อผู้กรอกข้อมูล','cert.filler');q(String(S.cert?.fillerTel||'').replace(/\D/g,'').length>=9,cs,'เบอร์โทรผู้กรอกข้อมูล','cert.fillerTel');q(S.cert?.director,cs,'ชื่อผู้อำนวยการ','cert.director');return m}
function markInvalid(list){$$('.invalid').forEach(e=>e.classList.remove('invalid'));list.filter(x=>tried[x.sec]).forEach(x=>{if(x.k.startsWith('f:')){document.querySelector(`[data-f="${x.k.slice(2)}"]`)?.classList.add('invalid');return}const el=document.querySelector(`[data-k="${x.k}"]`);if(!el)return;if(el.type==='radio'){el.closest('fieldset')?.classList.add('invalid')}else el.classList.add('invalid')})}
function renderReview(){const m=issues(),box=$('#review'),vs=visible();const by={};m.forEach(x=>(by[x.sec]=by[x.sec]||[]).push(x));
 const t=totals(),r=evalSchool(S,cfg);
 box.innerHTML=`<div class="sum"><div><span class="muted small">โรงเรียน</span><b>${esc(S.name||'–')}</b><span class="muted small">${esc(S.code||'')}</span></div><div><span class="muted small">% การใช้ DLTV</span><b>${S.use==='c'?'–':t.sA?fmt(t.p,2)+'%':'–'}</b><span class="muted small">${r.group?GRP[r.group]:''}</span></div><div><span class="muted small">ห้องเรียน</span><b>${fmt(r.rooms)}</b><span class="muted small">ห้อง</span></div></div>
 ${m.length?`<div class="panel warn"><b>ยังขาดข้อมูล ${m.length} รายการ</b>${vs.filter(s=>by[s]).map(s=>{const st=STEPS.find(x=>x[0]===s);return`<div class="rv"><button type="button" class="btn sm" data-go="${s}">ขั้นที่ ${STEPS.indexOf(st)+1} ${st[1]}</button><ul>${by[s].map(x=>`<li>${esc(x.t)}</li>`).join('')}</ul></div>`}).join('')}</div>`:`<div class="panel ok"><b>ข้อมูลครบถ้วน</b> ตรวจทานแล้วกด "ส่งแบบสำรวจ" ได้เลย</div>`}`}
$('#sv').addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)go(g.dataset.go)});

/* ---------- steps ---------- */
const visible=()=>S.use==='c'?['s1','s2']:STEPS.map(s=>s[0]);
function renderRail(){const vs=visible();
 $('#rail').innerHTML=STEPS.map(([id,t],i)=>`<li class="${vs.includes(id)?'':'skip'}"><button type="button" data-step="${id}" ${vs.includes(id)?'':'disabled'}><span class="dot">${i+1}</span><span class="lbl">${t}</span></button></li>`).join('');renderRailMarks()}
function renderRailMarks(){const m=issues(),cnt={};m.forEach(x=>cnt[x.sec]=(cnt[x.sec]||0)+1);
 $$('#rail button').forEach(b=>{const id=b.dataset.step;b.classList.toggle('on',id===cur);b.classList.toggle('done',!!tried[id]&&!cnt[id]);b.classList.toggle('bad',!!tried[id]&&!!cnt[id]);b.title=(b.querySelector('.lbl')?.textContent||'')+(cnt[id]?` · ขาด ${cnt[id]} รายการ`:'')});
 $('.shell')?.classList.toggle('wide',['s2','s5','s6'].includes(cur));const vs=visible(),i=vs.indexOf(cur);$('#prog i').style.width=((i+1)/vs.length*100)+'%';$('#stepNo').textContent=`ขั้นที่ ${i+1} จาก ${vs.length}`;
 $('#prev').disabled=i<=0;$('#next').classList.toggle('hide',i===vs.length-1);$('#submit').classList.toggle('hide',i!==vs.length-1);markInvalid(m)}
$('#rail').addEventListener('click',e=>{const b=e.target.closest('button[data-step]');if(b&&!b.disabled)go(b.dataset.step)});
function go(id){const vs=visible();if(!vs.includes(id))id=vs[vs.length-1];if(id===cur)return;const dir=vs.indexOf(id)>vs.indexOf(cur)?'inR':'inL';tried[cur]=true;
 const was=cur;cur=id;$$('.step').forEach(s=>{const on=s.dataset.step===id;s.classList.toggle('on',on);if(on){s.style.animation='none';void s.offsetWidth;s.style.animation=`${dir} .38s var(--ease) both`}});
 refresh();const top=$('#stage').getBoundingClientRect().top+scrollY-80;if(scrollY>top)scrollTo({top,behavior:'smooth'});
 if(dirty&&/^\d{10}$/.test(String(S.code||''))&&was!==id)save('',true)}
$('#prev').onclick=()=>{const vs=visible();go(vs[Math.max(0,vs.indexOf(cur)-1)])};
$('#next').onclick=()=>{const vs=visible();go(vs[Math.min(vs.length-1,vs.indexOf(cur)+1)])};
document.addEventListener('keydown',e=>{if(e.altKey&&e.key==='ArrowRight')$('#next').click();if(e.altKey&&e.key==='ArrowLeft')$('#prev').click()});

/* ---------- popup แจ้งสถานะ ---------- */
const ICON={loading:'<div class="mspin"></div>',ok:'<svg class="check anim" viewBox="0 0 84 84"><circle cx="42" cy="42" r="39"/><path d="M26 43 l11 11 l21 -23"/></svg>',
 err:'<svg class="mic err" viewBox="0 0 84 84"><circle cx="42" cy="42" r="39"/><path d="M30 30 L54 54 M54 30 L30 54"/></svg>',warn:'<svg class="mic warn" viewBox="0 0 84 84"><circle cx="42" cy="42" r="39"/><path d="M42 24 V48 M42 58 V60"/></svg>'};
let mTimer=null;
function modal({type='ok',title='',body='',actions,auto,lock}={}){clearTimeout(mTimer);const m=$('#modal');m.dataset.lock=lock?'1':'';
 $('#mIcon').innerHTML=ICON[type]||'';$('#mTitle').textContent=title;$('#mBody').innerHTML=body;m.dataset.type=type;
 const acts=actions||(type==='loading'?[]:[{label:'ตกลง',cls:'pri'}]);
 $('#mAct').innerHTML=acts.map((a,i)=>`<button type="button" class="btn ${a.cls||''}" data-i="${i}">${esc(a.label)}</button>`).join('');
 $$('#mAct button').forEach(b=>b.onclick=()=>{const a=acts[+b.dataset.i];if(!lock)closeModal();a.fn&&a.fn()});
 m.classList.remove('hide');const card=m.querySelector('.card');card.style.animation='none';void card.offsetWidth;card.style.animation='';
 setTimeout(()=>$('#mAct button')?.focus(),50);if(auto)mTimer=setTimeout(closeModal,auto)}
function closeModal(){clearTimeout(mTimer);$('#modal').classList.add('hide')}
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal'&&$('#modal').dataset.type!=='loading'&&!$('#modal').dataset.lock)closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#modal').classList.contains('hide')&&$('#modal').dataset.type!=='loading'&&!$('#modal').dataset.lock)closeModal()});

/* ---------- save / submit / load ---------- */
function status(t,kind=''){const el=$('#saveSt');el.textContent=t;el.className='st '+kind}
function replaceNotice(r){if(!repEligible(r)){modal({type:'warn',title:'ยังไม่มีสิทธิ์ยื่นทั้งสองระบบ',body:noRightHtml(r),lock:true,actions:[{label:'กลับหน้าตรวจสอบโครงการ',cls:'pri',fn:toStart}]});return}
 const u=replaceUrl(r.moe||r.smis);
 modal({type:'warn',title:'โรงเรียนนี้อยู่ในโครงการจัดหา TV ทดแทน',body:`<p><b>${esc(r.name)}</b><br><span class="muted">อ.${esc(r.amphoe)} จ.${esc(r.province)} · เป็นโรงเรียนเป้าหมายของมูลนิธิ ปี ${esc(String(r.years).replace(/,/g,', '))}</span></p><p>โรงเรียนที่เคยได้รับ TV จากมูลนิธิ ให้ยื่นคำขอที่<b>ระบบโครงการจัดหา TV ทดแทน</b> ไม่ต้องกรอกแบบสำรวจนี้</p>`,
  lock:true,actions:[{label:'ไปยังระบบ TV ทดแทน',cls:'pri',fn:()=>{dirty=false;if(u)location.href=u}}]})}
let lastSave=null;
window.onApiRetry=n=>{const b=$('#mBody');if(b&&!$('#modal').classList.contains('hide'))b.innerHTML=`<p class="muted">มีโรงเรียนส่งข้อมูลพร้อมกันจำนวนมาก ระบบกำลังลองใหม่อัตโนมัติ (ครั้งที่ ${n}) กรุณาอย่าปิดหน้านี้</p>`;status('ระบบไม่ว่าง กำลังลองใหม่…')};
async function save(st,silent){if(saving)return false;
 {const r=inReplace(S.code);if(r){replaceNotice(r);return false}}
 if(!/^\d{10}$/.test(String(S.code||''))){if(!silent){tried.s1=true;go('s1');refresh();modal({type:'warn',title:'ยังบันทึกไม่ได้',body:'<p>กรุณากรอก <b>รหัสโรงเรียน 10 หลัก</b> ในขั้นที่ 1 ก่อน ระบบใช้รหัสนี้เป็นตัวระบุแบบสำรวจของโรงเรียน</p>'})}return false}
 saving=true;status('กำลังบันทึก…');if(!silent)modal({type:'loading',title:st==='submitted'?'กำลังส่งแบบสำรวจ…':'กำลังบันทึกร่าง…',body:'<p class="muted">กรุณารอสักครู่ อย่าปิดหน้านี้</p>'});
 try{const payload=JSON.parse(JSON.stringify(S));payload._verify=verifyTel;const r=await api('saveSurvey',payload,st||'');lastSave=r;
  S.status=r.status;S.updatedAt=r.updatedAt;verifyTel=S.coord?.[0]?.tel||verifyTel;dirty=false;
  const tm=new Date().toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit'});status('บันทึกแล้ว '+tm,'ok');refresh();
  if(!silent&&st!=='submitted')modal({type:'ok',title:'บันทึกร่างเรียบร้อย',body:`<p>บันทึกเมื่อ ${tm} น.</p>${stepSummary()}<p class="muted small">กลับมากรอกต่อได้ทุกเมื่อด้วยรหัสโรงเรียนและเบอร์มือถือผู้ประสานงานคนที่ 1</p>`,lock:true,actions:[{label:'ตกลง กลับหน้าตรวจสอบโครงการ',cls:'pri',fn:toStart}]});
  else if(silent&&st!=='submitted')status('บันทึกอัตโนมัติแล้ว '+tm+' น.','ok');
  return true}
 catch(e){status('บันทึกไม่สำเร็จ','bad');modal({type:'err',title:silent&&st!=='submitted'?'บันทึกอัตโนมัติไม่สำเร็จ':'บันทึกไม่สำเร็จ',body:`<p>${esc(e.message||e)}</p><p class="muted small">ข้อมูลที่กรอกยังอยู่ในหน้านี้ ลองกด "บันทึกร่าง" อีกครั้ง</p>`,actions:[{label:'ลองใหม่',cls:'pri',fn:()=>save(st)},{label:'ปิด'}]});return false}
 finally{saving=false}}
$('#saveBtn').onclick=()=>save();
$('#submit').onclick=async()=>{visible().forEach(s=>tried[s]=true);const m=issues();
 if(m.length){refresh();const by={};m.forEach(x=>(by[x.sec]=by[x.sec]||[]).push(x));const vs=visible().filter(s=>by[s]);
  modal({type:'warn',title:`ยังขาดข้อมูล ${m.length} รายการ`,body:`<div class="mlist">${vs.map(s=>{const st=STEPS.find(x=>x[0]===s);return`<div><b>ขั้นที่ ${STEPS.indexOf(st)+1} ${st[1]}</b><ul>${by[s].map(x=>`<li>${esc(x.t)}</li>`).join('')}</ul></div>`}).join('')}</div>`,
   actions:[{label:`ไปแก้ขั้นที่ ${STEPS.findIndex(x=>x[0]===vs[0])+1}`,cls:'pri',fn:()=>go(vs[0])},{label:'ปิด'}]});return}
 if(await save('submitted'))showDone()};
function showDone(){const r=lastSave||{},code=S.code,tel=S.coord?.[0]?.tel||verifyTel,name=S.name||'';
 const when=new Date(r.updatedAt||Date.now()).toLocaleString('th-TH',{dateStyle:'long',timeStyle:'short'});
 if(r.pdf)dlBase64(r.pdf,r.pdfName||`หลักฐานแบบสำรวจDLTV_${code}.pdf`);
 const again=async()=>{modal({type:'loading',title:'กำลังเตรียมเอกสารหลักฐาน…',body:'<p class="muted">กรุณารอสักครู่</p>'});
  try{const d=await api('getReceipt',code,tel);dlBase64(d.pdf,d.pdfName);r.pdf=d.pdf;r.pdfName=d.pdfName;show()}
  catch(e){modal({type:'err',title:'ดาวน์โหลดเอกสารไม่สำเร็จ',body:`<p>${esc(e.message||e)}</p><p class="muted small">แบบสำรวจส่งเข้าระบบแล้ว ดาวน์โหลดหลักฐานภายหลังได้</p>`,actions:[{label:'ลองใหม่',cls:'pri',fn:again},{label:'กลับหน้าตรวจสอบโครงการ',fn:toStart}]})}};
 const show=()=>modal({type:'ok',lock:true,title:'ส่งแบบสำรวจเรียบร้อย',body:`<p>ระบบได้รับแบบสำรวจของ <b>${esc(name)}</b> แล้ว</p>
 <div class="sum" style="grid-template-columns:1fr 1fr"><div><span class="muted small">รหัสโรงเรียน</span><b>${esc(code)}</b></div><div><span class="muted small">ส่งเมื่อ</span><b>${when}</b></div></div>
 ${r.pdf?'<div class="panel ok small" style="text-align:left"><b>ดาวน์โหลดเอกสารหลักฐานการส่งแล้ว</b> (ไฟล์ PDF) เก็บไว้เป็นหลักฐาน ถ้าไฟล์ไม่ขึ้นให้กดปุ่ม "ดาวน์โหลดหลักฐาน (PDF)"</div>':'<div class="panel warn small" style="text-align:left">ระบบยังเตรียมเอกสารหลักฐานไม่สำเร็จ กดปุ่ม "ดาวน์โหลดหลักฐาน (PDF)" เพื่อลองอีกครั้ง</div>'}
 <div class="panel small" style="text-align:left">แก้ไขได้จนถึงวันปิดรับ โดยใช้ <b>รหัสโรงเรียน ${esc(code)}</b> และ <b>เบอร์มือถือผู้ประสานงานคนที่ 1</b> ที่ "แก้ไขข้อมูลที่เคยกรอกไว้" ด้านบนของหน้า ส่งใหม่เมื่อใดจะได้เอกสารหลักฐานฉบับใหม่</div>`,
  actions:[{label:'ดาวน์โหลดหลักฐาน (PDF)',fn:()=>{if(r.pdf)dlBase64(r.pdf,r.pdfName);else again()}},{label:'เสร็จสิ้น กลับหน้าตรวจสอบโครงการ',cls:'pri',fn:toStart}]});
 show()}
function stepSummary(){const m=issues(),cnt={};m.forEach(x=>cnt[x.sec]=(cnt[x.sec]||0)+1);const vs=visible(),done=vs.filter(s=>!cnt[s]).length;
 return`<div class="ssum"><div class="ssum-h"><b>ความครบถ้วน ${done}/${vs.length} ขั้น</b><span class="bar"><i style="width:${done/vs.length*100}%"></i></span></div><ul>${vs.map(id=>{const i=STEPS.findIndex(x=>x[0]===id);return`<li class="${cnt[id]?'no':'ok'}"><span class="d">${cnt[id]?'!':'✓'}</span><span>ขั้นที่ ${i+1} ${STEPS[i][1]}</span><em>${cnt[id]?`ขาด ${cnt[id]} รายการ`:'ครบ'}</em></li>`}).join('')}</ul></div>`}
/* หลังบันทึก/ส่ง กลับไปหน้าตรวจสอบโครงการ (start) เพื่อกันกรอกซ้ำ */
function toStart(){dirty=false;S=blank();location.href='start.html'}
function goHome(){toStart()}
function resetAll(){toStart()}
$('#lBtn').onclick=async()=>{const c=$('#lCode').value.trim(),t=$('#lTel').value.trim();
 if(!/^\d{10}$/.test(c)||t.replace(/\D/g,'').length<9){modal({type:'warn',title:'ข้อมูลไม่ครบ',body:'<p>กรอกรหัสโรงเรียน 10 หลัก และเบอร์มือถือผู้ประสานงานคนที่ 1</p>'});return}
 modal({type:'loading',title:'กำลังค้นหาข้อมูลเดิม…'});
 try{const d=await api('getSurvey',c,t);if(!d){modal({type:'err',title:'ไม่พบข้อมูล',body:'<p>ไม่พบแบบสำรวจของรหัสนี้ หรือเบอร์มือถือไม่ตรงกับที่บันทึกไว้</p>'});return}
  await applyLoaded(d,t)}
 catch(e){modal({type:'err',title:'ค้นหาไม่สำเร็จ',body:`<p>${esc(e.message||e)}</p>`})}};
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});

/* ---------- boot ---------- */
mountLogos();$('#heroArt').innerHTML=WAVES;
{const rl=$('#replaceLink');if(rl){if(CFG.REPLACE_URL)rl.href=CFG.REPLACE_URL;else rl.removeAttribute('href')}}
{const qc=new URLSearchParams(location.search).get('code');if(qc&&/^\d{10}$/.test(qc)&&!S.code){S.code=qc;const r=inReplace(qc);if(r)setTimeout(()=>replaceNotice(r),300);else codeLookup(qc)}}
renderForm();
api('getConfig').then(c=>{cfg=Object.assign(JSON.parse(JSON.stringify(DEF)),c);renderForm();
 if(c.deadline){const d=new Date(c.deadline+'T00:00:00');$('#deadline').textContent='ปิดรับ '+d.toLocaleDateString('th-TH',{dateStyle:'long'});$('#deadline').classList.remove('hide');if(Date.now()>d.getTime()+86400000){$('#closed').classList.remove('hide')}}})
 .catch(e=>{const m=$('#cfgErr');m.classList.remove('hide');m.textContent='เชื่อมต่อเซิร์ฟเวอร์ไม่ได้: '+(e.message||e)+' (กรอกได้ แต่ยังบันทึกไม่ได้จนกว่าจะเชื่อมต่อได้)'});
}
