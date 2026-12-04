/* หน้าผู้ดูแล: Dashboard แบบโต้ตอบ (คลิกกราฟเพื่อกรองไขว้แบบ Power BI) ส่งออก Excel / CSV / PDF */
{
const AF={obec:'สพฐ.',bpp:'ตชด.',lao:'อปท.',private:'สช.',onie:'สกร.',other:'อื่น ๆ'};
const ROY={r1:'กพด.',r2:'โครงการกองทุนการศึกษา',r3:'โครงการด้วยรักและห่วงใยฯ',r4:'ราชประชานุเคราะห์',r5:'เจ้าพ่อหลวง/เจ้าแม่หลวงอุปถัมภ์',r6:'ในพระบรมราชานุเคราะห์',r7:'ในพระบรมราชูปถัมภ์',r8:'พระราชูปถัมภ์ สมเด็จพระเทพฯ',r9:'พระราชูปถัมภ์ สมเด็จพระบรมโอรสาธิราชฯ',r10:'พระอุปถัมภ์ ทูลกระหม่อมหญิงอุบลรัตนราชกัญญาฯ',r11:'เฉลิมพระเกียรติสมเด็จพระศรีนครินทร์',r12:'เฉลิมพระเกียรติ กรมหลวงนราธิวาสราชนครินทร์',r13:'นวมินทราชินูทิศ',r14:'กาญจนาภิเษกวิทยาลัย',r15:'สังวาลย์วิทย์',r16:'ร่มเกล้า',r17:'รัชดาภิเษก',r18:'รัชมังคลาภิเษก',r19:'นวมินทราชูทิศ',r20:'จุฬาภรณราชวิทยาลัย'};
const UMODE={full:'ใช้เทป แผนฯ และสื่อครบชุด',media_self:'ใช้เฉพาะสื่อ ครูสอนเอง',media_extra:'ใช้เฉพาะสื่อ สอนซ่อมเสริมนอกเวลา',tape_sub:'ใช้เฉพาะเทป เมื่อครูมีภารกิจ'};
const royalTxt=r=>r.royal!=='yes'?'':(r.royalList||[]).map(k=>k==='other'?(r.royalOther||'อื่น ๆ'):(ROY[k]||k)).join(', ')||'เป็น';
const umTxt=r=>(r.useMode||[]).map(k=>UMODE[k]||k).join(', ');
const USE={a:'ใช้',b:'หยุดใช้ (อุปกรณ์ชำรุด)',c:'ไม่ใช้'};
const SIZE={s:'ขนาดเล็ก',m:'ขนาดกลาง',l:'ขนาดใหญ่',xl:'ขนาดใหญ่พิเศษ'},STYPE={primary:'ประถมศึกษา',ext:'ขยายโอกาส',secondary:'มัธยมศึกษา',bpp:'โรงเรียน ตชด.',branch:'สาขา/ศูนย์การเรียน',other:'อื่น ๆ'};
const SPEC={no:'ไม่ใช่',highland:'พื้นที่สูง/ภูเขา',border:'พื้นที่ชายแดน',island:'พื้นที่เกาะ',remote:'ห่างไกลทุรกันดาร',south:'จังหวัดชายแดนภาคใต้',other:'พื้นที่พิเศษอื่น ๆ'},MERGE={none:'ไม่มีแผน',merge:'มีแผนควบรวม',close:'มีแผนยุบ/เลิก',considering:'อยู่ระหว่างพิจารณา'};
const PARTS=[['room','ห้องที่ขาดอุปกรณ์'],['age','อายุทีวีเฉลี่ย'],['access','ความห่างไกล'],['net','อินเทอร์เน็ต'],['hist','ประวัติการได้รับ'],['teach','ครูไม่ครบชั้น']];
const LIB={xlsx:'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'};
let token=null,D=null,SEL=new Set(),sortK='rank',sortD=1,page=0,PER=25,pvAll=false,paAll=false;
try{token=sessionStorage.getItem('dltv_admin')}catch{}

/* ---------- มิติข้อมูลสำหรับกรอง ---------- */
const ST={el:'ผ่านเกณฑ์',reserve:'รายชื่อสำรอง',no:'ไม่ผ่านเกณฑ์',draft:'ฉบับร่าง'};
const stOf=r=>r.status!=='submitted'?'draft':r.eligible?'el':r.reserve?'reserve':'no';
const CR={pass:'ผ่าน',fail:'ไม่ผ่าน',na:'ไม่เกี่ยวข้อง'};
const crOf=(r,k)=>{if(r.status!=='submitted'||(r.use==='c'&&k!=='c3'))return'na';const v=r.crit?r.crit[k]:null;return v===null||v===undefined?'na':v?'pass':'fail'};
const PCTB=[['100','100%'],['90','90–99%'],['80','80–89%'],['60','60–79%'],['lt60','ต่ำกว่า 60%'],['na','ไม่มีข้อมูล']];
const pctBin=r=>r.use==='c'||!r.open?'na':r.pct>=100?'100':r.pct>=90?'90':r.pct>=80?'80':r.pct>=60?'60':'lt60';
const STU=[['s60','ไม่เกิน 60 คน'],['s120','61–120 คน'],['s180','121–180 คน'],['s200','181–200 คน'],['s200p','เกิน 200 คน'],['na','ไม่ระบุ']];
const stuBin=r=>{const n=+r.students||0;return!n?'na':n<=60?'s60':n<=120?'s120':n<=180?'s180':n<=200?'s200':'s200p'};
const L_=a=>Object.fromEntries(a);
const DIMS={
 st:{l:'สถานะ',v:stOf,lab:k=>ST[k]||k},
 grp:{l:'กลุ่ม',v:r=>String(r.group||0),lab:k=>k==='0'?'ไม่ใช้ DLTV':`กลุ่ม ${k} · ${GRP[k]}`},
 c1:{l:'เกณฑ์ข้อ 1',v:r=>crOf(r,'c1'),lab:k=>CR[k]},
 c2:{l:'เกณฑ์ข้อ 2',v:r=>crOf(r,'c2'),lab:k=>CR[k]},
 c3:{l:'เกณฑ์ข้อ 3',v:r=>crOf(r,'c3'),lab:k=>CR[k]},
 pctb:{l:'% การใช้',v:pctBin,lab:k=>L_(PCTB)[k]},
 um:{l:'ลักษณะการใช้',v:r=>r.useMode&&r.useMode.length?r.useMode:['none'],multi:1,lab:k=>UMODE[k]||'ไม่ระบุ'},
 af:{l:'สังกัด',v:r=>r.affil||'none',lab:k=>AF[k]||'ไม่ระบุ'},
 lvl:{l:'ระดับ',v:r=>r.level||'na',lab:k=>LEVEL[k]||'ไม่ระบุ'},
 stu:{l:'นักเรียน',v:stuBin,lab:k=>L_(STU)[k]},
 pv:{l:'จังหวัด',v:r=>r.province||'ไม่ระบุ',lab:k=>k},
 pa:{l:'ต้นสังกัด',v:r=>r.parent||'ไม่ระบุ',lab:k=>k},
 sp:{l:'พื้นที่พิเศษ',v:r=>r.special||'no',lab:k=>SPEC[k]||k},
 royal:{l:'โครงการพระราชดำริ',v:r=>r.royal==='yes'?'yes':'no',lab:k=>k==='yes'?'เป็น':'ไม่เป็น/ไม่ระบุ'},
 why:{l:'เหตุผล',v:r=>r.why.length?r.why:['__ok'],multi:1,lab:k=>k==='__ok'?'(ไม่มี)':k},
 flag:{l:'ต้องตรวจสอบ',v:r=>r.flags.length?'yes':'no',lab:k=>k==='yes'?'มีธงต้องตรวจสอบ':'ไม่มีธง'}
};
let F={q:'',d:{}};
const has=(r,dim)=>{const S=F.d[dim];if(!S||!S.size)return true;const v=DIMS[dim].v(r);return Array.isArray(v)?v.some(x=>S.has(x)):S.has(v)};
const matchQ=r=>{const q=F.q.trim().toLowerCase();return!q||String(r.name).toLowerCase().includes(q)||String(r.code).includes(q)||String(r.amphoe||'').toLowerCase().includes(q)};
function rows(except){return D?D.rows.filter(r=>matchQ(r)&&Object.keys(F.d).every(k=>k===except||has(r,k))):[]}
function setDim(dim,vals){if(vals&&vals.length)F.d[dim]=new Set(vals);else delete F.d[dim];page=0;render();saveHash()}
function toggle(dim,val,add){const S=new Set(F.d[dim]||[]);if(S.has(val)){S.delete(val)}else{if(!add)S.clear();S.add(val)}setDim(dim,[...S])}
function countBy(L,dim){const m=new Map(),f=DIMS[dim].v;L.forEach(r=>{const v=f(r);(Array.isArray(v)?v:[v]).forEach(x=>m.set(x,(m.get(x)||0)+1))});return m}
function scope(){const p=Object.keys(F.d).map(k=>DIMS[k].l+': '+[...F.d[k]].map(DIMS[k].lab).join(', '));if(F.q)p.push(`ค้นหา "${F.q}"`);return p.length?p.join(' · '):'ทั้งหมด'}
function saveHash(){const o={};if(F.q)o.q=F.q;Object.keys(F.d).forEach(k=>o[k]=[...F.d[k]]);const h=Object.keys(o).length?'#'+encodeURIComponent(JSON.stringify(o)):'';history.replaceState(null,'',location.pathname+location.search+h)}
function readHash(){try{const o=JSON.parse(decodeURIComponent(location.hash.slice(1))||'{}');F={q:o.q||'',d:{}};Object.keys(o).forEach(k=>{if(DIMS[k]&&Array.isArray(o[k])&&o[k].length)F.d[k]=new Set(o[k])})}catch{F={q:'',d:{}}}}

/* ---------- login ---------- */
mountLogos();$('#loginArt').innerHTML=WAVES;
$('#loginForm').addEventListener('submit',async e=>{e.preventDefault();const b=$('#loginBtn');btnBusy(b,true,'กำลังตรวจสอบ');$('#loginMsg').textContent='';
 try{const r=await api('adminLogin',$('#pw').value);token=r.token;try{sessionStorage.setItem('dltv_admin',token)}catch{}$('#pw').value='';enter()}
 catch(err){$('#loginMsg').textContent=err.message||String(err);$('#pw').select()}finally{btnBusy(b,false)}});
$('#logout').onclick=()=>{api('adminLogout',token).catch(()=>{});leave()};
function leave(msg){token=null;try{sessionStorage.removeItem('dltv_admin')}catch{}D=null;$('#appView').classList.add('hide');$('#loginView').classList.remove('hide');if(msg)$('#loginMsg').textContent=msg;$('#pw').focus()}
function enter(){$('#loginView').classList.add('hide');$('#appView').classList.remove('hide');load()}

/* ---------- data ---------- */
function busy(on,t){let b=$('.busy');if(on){if(!b){b=document.createElement('div');b.className='busy';b.innerHTML='<div class="box"><span class="spin"></span><span></span></div>';document.body.append(b)}b.querySelector('span:last-child').textContent=t||'กำลังโหลด…'}else b?.remove()}
/* ข้อมูลส่งมาแบบบีบอัด gzip (เล็กลงราว 8 เท่า) คลายในเบราว์เซอร์ */
async function gunzipJson(b64){const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
 return JSON.parse(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text())}
let snapInfo=null;
async function load(fresh){busy(true,fresh?'กำลังคำนวณข้อมูลล่าสุด…':'กำลังโหลดข้อมูล…');
 try{const canGz=typeof DecompressionStream==='function';const res=await api('adminData',token,canGz?{fresh:!!fresh}:{plain:true});
  if(res&&res.gz){D=await gunzipJson(res.gz);snapInfo={at:res.at,stale:res.stale}}else{D=res;snapInfo=null}
  fillSelects();
  $('#asof').textContent=`ข้อมูล ณ ${new Date(D.generatedAt).toLocaleString('th-TH',{dateStyle:'long',timeStyle:'short'})}${snapInfo&&snapInfo.stale?' (มีข้อมูลใหม่ระหว่างนี้ กด ↻ รีเฟรช เพื่อดูล่าสุด)':''} · แบบสำรวจทั้งหมด ${fmt(D.rows.length)} ฉบับ · เกณฑ์ข้อ 1: ประถม ≤ ${fmt(D.cfg.maxPri)} คน ขยายโอกาส ≤ ${fmt(D.cfg.maxExt)} คน`;render()}
 catch(e){if(e.auth)leave('หมดเวลาการใช้งาน กรุณาเข้าสู่ระบบใหม่');else{$('#headline').textContent='โหลดข้อมูลไม่สำเร็จ';toast(e.message||String(e),'bad')}}
 finally{busy(false)}}
function fillSelects(){const u=k=>[...new Set(D.rows.map(DIMS[k].v))].sort((a,b)=>a.localeCompare(b,'th'));
 $('#fPv').innerHTML='<option value="">ทุกจังหวัด</option>'+u('pv').map(p=>`<option>${esc(p)}</option>`).join('');
 $('#fPa').innerHTML='<option value="">ทุกต้นสังกัด</option>'+u('pa').map(p=>`<option>${esc(p)}</option>`).join('')}
$('#refresh').onclick=()=>load(true);
let qT=null;$('#fQ').addEventListener('input',e=>{clearTimeout(qT);qT=setTimeout(()=>{F.q=e.target.value;page=0;render();saveHash()},180)});
$('#fPv').addEventListener('change',e=>setDim('pv',e.target.value?[e.target.value]:[]));
$('#fPa').addEventListener('change',e=>setDim('pa',e.target.value?[e.target.value]:[]));
$('#chipsF').addEventListener('click',e=>{const c=e.target.closest('[data-rm]');if(c){const [k,v]=c.dataset.rm.split('\u0001');if(v===undefined)setDim(k,[]);else toggle(k,v,true)}
 if(e.target.closest('[data-clearall]')){F={q:'',d:{}};$('#fQ').value='';page=0;render();saveHash()}});
/* คลิกกราฟ = กรอง (Ctrl/⌘/Shift = เลือกหลายค่า) */
document.addEventListener('click',e=>{const b=e.target.closest('[data-dim]');if(!b||!D)return;e.preventDefault();
 if(b.dataset.set!==undefined){const vals=b.dataset.set?b.dataset.set.split('|'):[];const cur=[...(F.d[b.dataset.dim]||[])].sort().join('|');setDim(b.dataset.dim,cur===[...vals].sort().join('|')?[]:vals);return}
 toggle(b.dataset.dim,b.dataset.v,e.ctrlKey||e.metaKey||e.shiftKey)});

/* ---------- สถิติ ---------- */
function stats(L){const sub=L.filter(r=>r.status==='submitted'),el=L.filter(r=>r.eligible),rk=L.filter(r=>r.rank);
 const sum=k=>rk.reduce((a,r)=>a+r.need[k],0),got=k=>rk.reduce((a,r)=>a+(r.alloc?r.alloc[k]:0),0);
 const why={};L.filter(r=>!r.eligible).forEach(r=>r.why.forEach(w=>why[w]=(why[w]||0)+1));
 const pv={};L.forEach(r=>{const p=r.province||'ไม่ระบุ';const o=pv[p]=pv[p]||{n:0,sub:0,el:0,rs:0,ps:0,tv:0,stand:0,dish:0,nb:0};o.n++;if(r.status==='submitted'){o.sub++;o.ps+=r.pct}if(r.eligible)o.el++;if(r.reserve)o.rs++;if(r.rank)EQ.forEach(([k])=>o[k]+=r.alloc?r.alloc[k]:0)});
 const using=sub.filter(r=>r.use!=='c');
 return{n:L.length,sub:sub.length,el:el.length,rk:rk.length,reserve:L.filter(r=>r.reserve).length,no:sub.filter(r=>!r.eligible&&!r.reserve).length,
  g:[1,2,3,4].map(g=>rk.filter(r=>r.group===g).length),gAll:[1,2,3,4].map(g=>using.filter(r=>r.group===g).length),
  c:['c1','c2','c3'].map(k=>({pass:sub.filter(r=>crOf(r,k)==='pass').length,fail:sub.filter(r=>crOf(r,k)==='fail').length})),
  avg:using.length?using.reduce((a,r)=>a+r.pct,0)/using.length:0,flag:el.filter(r=>r.flags.length).length,
  need:Object.fromEntries(EQ.map(([k])=>[k,sum(k)])),got:Object.fromEntries(EQ.map(([k])=>[k,got(k)])),why,pv,
  draft:L.length-sub.length,notUse:sub.filter(r=>r.use==='c').length,full:rk.filter(r=>EQ.every(([k])=>(r.alloc?r.alloc[k]:0)>=r.need[k])).length}}

/* ---------- ภาพ ---------- */
const COLOR={grp:{1:'gold',2:'b',3:'sky',4:'mute',0:'mute'},st:{el:'okc',reserve:'gold',no:'warn',draft:'mute'}};
function dimBars(id,dim,opt={}){const L=rows(dim),m=countBy(L,dim),S=F.d[dim];
 let keys=opt.order?opt.order.filter(k=>m.has(k)||opt.keep):[...m.keys()].sort((a,b)=>m.get(b)-m.get(a));
 const total=keys.length;if(opt.top&&!opt.all)keys=keys.slice(0,opt.top);
 const mx=Math.max(1,...keys.map(k=>m.get(k)||0));
 $(id).innerHTML=keys.length?keys.map(k=>{const v=m.get(k)||0,on=S&&S.has(k),off=S&&S.size&&!on,c=(opt.color&&opt.color(k))||'';
  return`<button type="button" class="hb x ${on?'sel':''} ${off?'off':''}" data-dim="${dim}" data-v="${esc(k)}" title="${esc(DIMS[dim].lab(k))}: ${fmt(v)} โรงเรียน"><span>${esc(DIMS[dim].lab(k))}${opt.extra?opt.extra(k):''}</span><div class="t"><i class="${c}" data-w="${v/mx*100}"></i></div><span class="v">${fmt(v)}</span></button>`}).join('')
  +(opt.top&&total>opt.top?`<button type="button" class="more" data-more="${id}">${opt.all?'แสดงน้อยลง':`แสดงทั้งหมด ${fmt(total)} รายการ`}</button>`:''):'<div class="empty sm">ไม่มีข้อมูล</div>';grow($(id))}
document.addEventListener('click',e=>{const b=e.target.closest('[data-more]');if(!b)return;if(b.dataset.more==='#vPv')pvAll=!pvAll;else paAll=!paAll;render()});
function funnel(){const L=rows().filter(r=>r.status==='submitted'&&r.use!=='c');
 const st=[['ส่งแล้วและใช้ DLTV',L.length,null],['ผ่านข้อ 1 จำนวนนักเรียน',L.filter(r=>r.crit.c1!==false).length,['c1','pass|na']],['และข้อ 3 ไม่มีแผนยุบ/ควบรวม',L.filter(r=>r.crit.c1!==false&&r.crit.c3).length,null],
  ['และข้อ 2 ใช้ทุกชั้นทั้งระบบ',L.filter(r=>r.crit.c1!==false&&r.crit.c3&&r.crit.c2).length,null],['ผ่านเกณฑ์ (รวมคุณสมบัติพื้นฐาน)',L.filter(r=>r.eligible).length,['st','el']]];
 const mx=Math.max(1,st[0][1]);
 $('#vFunnel').innerHTML=`<div class="funnel">${st.map(([l,v,f],i)=>`<${f?`button type="button" data-dim="${f[0]}" data-set="${f[1]}"`:'div'} class="fst${i===st.length-1?' last':''}"><span class="fl">${l}</span><div class="ft"><i data-w="${v/mx*100}"></i><b>${fmt(v)}</b></div><span class="fp">${i?fmt(v/mx*100,0)+'%':''}</span></${f?'button':'div'}>`).join('')}</div>`;grow($('#vFunnel'))}
function crit(){const T=[['c1',`ข้อ 1 นักเรียนประถม ≤ ${fmt(D.cfg.maxPri)} / ขยายโอกาส ≤ ${fmt(D.cfg.maxExt)}`],['c2','ข้อ 2 ใช้ทุกชั้นเรียน ทั้งระบบ'],['c3','ข้อ 3 ไม่อยู่ในแผนยุบเลิก/ควบรวม']];
 $('#vCrit').innerHTML=T.map(([k,l])=>{const L=rows(k).filter(r=>r.status==='submitted'),m=countBy(L,k),S=F.d[k],tot=Math.max(1,L.length);
  return`<div class="crit"><div class="cl">${l}</div><div class="seg">${['pass','fail','na'].map(v=>{const n=m.get(v)||0;if(!n)return'';const on=S&&S.has(v),off=S&&S.size&&!on;
   return`<button type="button" class="sg ${v} ${on?'sel':''} ${off?'off':''}" data-dim="${k}" data-v="${v}" style="flex:${n}" title="${CR[v]} ${fmt(n)} โรงเรียน">${n/tot>.12?`${CR[v]} ${fmt(n)}`:fmt(n)}</button>`}).join('')||'<span class="muted small">ไม่มีข้อมูล</span>'}</div></div>`}).join('')}
function eqMeters(s,filtered){$('#eqCap').textContent=filtered?'เฉพาะโรงเรียนตามตัวกรอง (เส้นงบแสดงเมื่อดูทั้งหมด)':'โรงเรียนในบัญชีจัดสรรทั้งหมด';
 $('#vEq').innerHTML=EQ.map(([k,l,u])=>{const T=s.need[k],A=s.got[k],st=D.cfg.stock[k]===''||D.cfg.stock[k]==null?null:+D.cfg.stock[k],showSt=st!=null&&!filtered,mx=Math.max(T,showSt?st:0,1);
  return`<div class="meter"><div class="lab"><b>${l}</b><span>จัดสรร <b>${fmt(A)}</b> / ต้องการ ${fmt(T)} ${u}${st==null?' · ยังไม่กำหนดงบ':showSt?` · งบ ${fmt(st)}${T>st?` · <span style="color:var(--bad)">ขาด ${fmt(T-st)}</span>`:''}`:''}</span></div><div class="t"><i data-w="${A/mx*100}"></i>${showSt?`<s style="left:calc(${Math.min(st/mx*100,99.5)}% - 1px)"></s>`:''}</div></div>`}).join('');grow($('#vEq'))}
function chips(){const c=[];if(F.q)c.push(`<span class="fc">ค้นหา: <b>${esc(F.q)}</b></span>`);
 Object.keys(F.d).forEach(k=>[...F.d[k]].forEach(v=>c.push(`<button type="button" class="fc x" data-rm="${k}\u0001${esc(v)}">${esc(DIMS[k].l)}: <b>${esc(DIMS[k].lab(v))}</b> <span aria-hidden="true">✕</span></button>`)));
 $('#chipsF').innerHTML=c.length?c.join('')+'<button type="button" class="btn sm ghost" data-clearall>ล้างตัวกรองทั้งหมด</button>':'<span class="muted small">ยังไม่ได้กรอง แสดงข้อมูลทั้งหมด</span>';
 $('#fPv').value=F.d.pv&&F.d.pv.size===1?[...F.d.pv][0]:'';$('#fPa').value=F.d.pa&&F.d.pa.size===1?[...F.d.pa][0]:'';if($('#fQ').value!==F.q)$('#fQ').value=F.q}
function grow(root){requestAnimationFrame(()=>requestAnimationFrame(()=>root.querySelectorAll('[data-w]').forEach(i=>i.style.width=i.dataset.w+'%')))}
function render(){if(!D)return;const L=rows(),s=stats(L),filtered=!!(F.q||Object.keys(F.d).length);
 $('#headline').textContent=s.el?`${fmt(s.el)} โรงเรียนผ่านเกณฑ์คัดเลือก${s.reserve?` · สำรอง ${fmt(s.reserve)}`:''}`:'ยังไม่มีโรงเรียนผ่านเกณฑ์';
 $('#fCount').innerHTML=`แสดง <b>${fmt(L.length)}</b> จาก ${fmt(D.rows.length)} โรงเรียน`;chips();
 const Ls=rows('st'),cs=countBy(Ls,'st'),Sst=F.d.st,stOn=v=>Sst&&Sst.has(v)&&Sst.size===1;
 const K=[['แบบสำรวจทั้งหมด',Ls.length,`ส่งแล้ว ${fmt(Ls.length-(cs.get('draft')||0))} · ร่าง ${fmt(cs.get('draft')||0)}`,'',''],
  ['ผ่านเกณฑ์คัดเลือก',cs.get('el')||0,'ผ่าน 3 ข้อ + คุณสมบัติพื้นฐาน','ok','el'],['รายชื่อสำรอง',cs.get('reserve')||0,D.cfg.reserve?'จัดสรรต่อเมื่องบเหลือ':'ผ่านทุกข้อยกเว้นข้อ 2','gold','reserve'],
  ['ไม่ผ่านเกณฑ์',cs.get('no')||0,'ส่งแล้วแต่ไม่ผ่าน','bad','no'],['ฉบับร่าง',cs.get('draft')||0,'ยังไม่กดส่ง','','draft'],
  ['ต้องตรวจสอบ',s.flag,'ผ่านเกณฑ์แต่มีธง','warn','flag']];
 $('#kpis').innerHTML=K.map(([l,v,sub,c,k],i)=>`<button type="button" class="kpi ${c} ${k&&k!=='flag'&&stOn(k)||k==='flag'&&F.d.flag?'sel':''}" ${k==='flag'?'data-dim="flag" data-v="yes"':k?`data-dim="st" data-v="${k}"`:'data-dim="st" data-set=""'} style="animation-delay:${i*50}ms"><span>${l}</span><b data-v="${v}">0</b><small>${esc(sub)}</small></button>`).join('');
 $$('#kpis b').forEach(b=>countUp(b,+b.dataset.v,0));
 funnel();crit();
 const inRank=k=>{const n=L.filter(r=>r.rank&&String(r.group)===k).length;return n?` <em>(${fmt(n)})</em>`:''};
 dimBars('#vGrp','grp',{order:['1','2','3','4','0'],color:k=>COLOR.grp[k]||'mute',extra:inRank});
 dimBars('#vPct','pctb',{order:PCTB.map(x=>x[0]),color:k=>k==='100'?'gold':k==='na'?'mute':''});
 dimBars('#vUm','um',{order:['full','media_self','media_extra','tape_sub','none']});
 dimBars('#vAf','af',{order:['obec','private','bpp','lao','onie','other','none']});
 dimBars('#vLvl','lvl',{order:['pri','ext','sec','na']});
 dimBars('#vStu','stu',{order:STU.map(x=>x[0]),color:k=>k==='s200p'?'warn':k==='na'?'mute':''});
 eqMeters(s,filtered);
 dimBars('#vWhy','why',{color:()=>'warn',top:8,all:true});
 dimBars('#vPv','pv',{top:12,all:pvAll});dimBars('#vPa','pa',{top:10,all:paAll});
 dimBars('#vSp','sp',{order:Object.keys(SPEC)});dimBars('#vRoyal','royal',{order:['yes','no']});
 renderLedger(L)}

/* ---------- ตาราง ---------- */
const ck=v=>v==='pass'?'<span class="ck y">✓</span>':v==='fail'?'<span class="ck n">✗</span>':'<span class="ck">–</span>';
const ALLOC=(r,k)=>r.rank&&r.alloc?r.alloc[k]:'';
const TCOLS=[
 ['rank','ลำดับ',r=>r.rank??'',r=>r.rank??1e9,1],
 ['code','รหัส',r=>r.code,r=>r.code],
 ['name','โรงเรียน',r=>r.name,r=>r.name],
 ['amphoe','อำเภอ',r=>r.amphoe,r=>r.amphoe],
 ['province','จังหวัด',r=>r.province,r=>r.province],
 ['affil','สังกัด',r=>AF[r.affil]||'',r=>AF[r.affil]||''],
 ['parent','ต้นสังกัด',r=>r.parent,r=>r.parent],
 ['level','ระดับ',r=>LEVEL[r.level]||'',r=>r.level||''],
 ['students','นักเรียน',r=>r.students??'',r=>+r.students||0,1],
 ['pct','% ใช้',r=>r.use==='c'?'':r.pct,r=>r.pct,1],
 ['group','กลุ่ม',r=>r.group||'',r=>r.group||9,1],
 ['c1','ข้อ 1',r=>CR[crOf(r,'c1')],r=>crOf(r,'c1')],
 ['c2','ข้อ 2',r=>CR[crOf(r,'c2')],r=>crOf(r,'c2')],
 ['c3','ข้อ 3',r=>CR[crOf(r,'c3')],r=>crOf(r,'c3')],
 ['st','สถานะ',r=>ST[stOf(r)],r=>['el','reserve','no','draft'].indexOf(stOf(r))],
 ['score','คะแนนความจำเป็น',r=>r.score,r=>r.score,1],
 ...EQ.map(([k,l])=>['al_'+k,l+' ได้รับ',r=>ALLOC(r,k),r=>r.rank&&r.alloc?r.alloc[k]:-1,1]),
 ...EQ.map(([k,l])=>['nd_'+k,l+' ขาด',r=>r.need[k],r=>r.need[k],1]),
 ['useMode','ลักษณะการใช้',r=>umTxt(r),r=>umTxt(r)],
 ['special','พื้นที่พิเศษ',r=>r.special&&r.special!=='no'?SPEC[r.special]:'',r=>r.special||''],
 ['royal','โครงการพระราชดำริ',r=>royalTxt(r),r=>royalTxt(r)],
 ['why','เหตุผล/หมายเหตุ',r=>r.why.concat(r.flags.map(f=>'⚑ '+f)).join('; '),r=>r.why.length*10+r.flags.length],
 ['coord','ผู้ประสานงาน',r=>r.coord,r=>r.coord],['tel','โทร',r=>r.tel,r=>r.tel],
 ['updated','ส่ง/แก้ไขล่าสุด',r=>r.updatedAt?new Date(r.updatedAt).toLocaleString('th-TH',{dateStyle:'short',timeStyle:'short'}):'',r=>r.updatedAt||0]];
const TC=Object.fromEntries(TCOLS.map(c=>[c[0],c]));
const DEFCOLS=['rank','name','province','students','pct','group','c1','c2','c3','st','al_tv','al_stand','al_dish','al_nb','why'];
let VIS;try{VIS=JSON.parse(localStorage.getItem('dltv_cols'))}catch{}if(!Array.isArray(VIS)||!VIS.length)VIS=DEFCOLS.slice();
function colList(){$('#colList').innerHTML=TCOLS.map(([k,l])=>`<label><input type="checkbox" value="${k}" ${VIS.includes(k)?'checked':''}> ${esc(l)}</label>`).join('')+'<button type="button" class="btn sm ghost" data-defcols>ค่าเริ่มต้น</button>'}
$('#colList').addEventListener('change',e=>{const k=e.target.value;VIS=TCOLS.map(c=>c[0]).filter(c=>c===k?e.target.checked:VIS.includes(c));try{localStorage.setItem('dltv_cols',JSON.stringify(VIS))}catch{}renderLedger(rows())});
$('#colList').addEventListener('click',e=>{if(e.target.closest('[data-defcols]')){VIS=DEFCOLS.slice();try{localStorage.removeItem('dltv_cols')}catch{}colList();renderLedger(rows())}});
$('#perSel').addEventListener('change',e=>{PER=+e.target.value;page=0;renderLedger(rows())});
function cell(r,k){const c=TC[k];const v=c[2](r);
 if(k==='name')return`<td><b>${esc(r.name||'(ไม่มีชื่อ)')}</b><div class="muted small">${esc(r.code)}${r.dmc?' · DMC':''}</div></td>`;
 if(k==='c1'||k==='c2'||k==='c3')return`<td class="c">${ck(crOf(r,k))}</td>`;
 if(k==='st'){const s=stOf(r);return`<td><span class="chip ${s==='el'?'ok':s==='reserve'?'gold':s==='no'?'warn':''}">${ST[s]}</span></td>`}
 if(k==='group')return`<td class="c">${r.group?`<span class="gb g${r.group}" title="${esc(GRP[r.group])}">${r.group}</span>`:'–'}</td>`;
 if(k==='pct')return`<td class="n">${r.use==='c'?'–':fmt(r.pct,1)}</td>`;
 if(k==='score')return`<td class="n">${fmt(r.score,1)}</td>`;
 if(k==='why')return`<td class="small">${r.why.map(x=>esc(x)).join('<br>')}${r.flags.length?`<div class="flagt">⚑ ${r.flags.map(esc).join(' · ')}</div>`:''}</td>`;
 return`<td class="${c[4]?'n':''}">${typeof v==='number'?fmt(v):esc(v??'')}</td>`}
function renderLedger(L){const sc=TC[sortK]||TC.rank;L=[...L].sort((a,b)=>{const x=sc[3](a),y=sc[3](b);return(typeof x==='string'||typeof y==='string'?String(x).localeCompare(String(y),'th'):x-y)*sortD});
 const pages=Math.max(1,Math.ceil(L.length/PER));page=Math.min(page,pages-1);const show=L.slice(page*PER,page*PER+PER);
 const allOn=show.length&&show.every(r=>SEL.has(r.code)),allF=L.length&&L.every(r=>SEL.has(r.code));
 $('#tblCap').textContent=`${fmt(L.length)} โรงเรียนตามตัวกรอง · คลิกหัวคอลัมน์เพื่อเรียง · คลิกแถวเพื่อดูรายละเอียด`;
 $('#selBar').innerHTML=SEL.size?`<span><b>เลือก ${fmt(SEL.size)} โรงเรียน</b></span>${!allF?`<button class="btn sm ghost" type="button" data-selall>เลือกทั้งหมดตามตัวกรอง (${fmt(L.length)})</button>`:''}<button class="btn sm" type="button" data-xsel>ส่งออกที่เลือก (Excel)</button><button class="btn sm" type="button" data-clear>ยกเลิกการเลือก</button><button class="btn sm danger" type="button" data-delsel>ลบที่เลือก</button>`
  :`<span class="muted small">ติ๊กช่องหน้าโรงเรียนเพื่อเลือก แล้วส่งออกหรือลบ</span>${L.length?`<button class="btn sm ghost" type="button" data-selall>เลือกทั้งหมดตามตัวกรอง (${fmt(L.length)})</button>`:''}`;
 $('#ledger').innerHTML=L.length?`<table><thead><tr><th class="selc"><input type="checkbox" data-all ${allOn?'checked':''} aria-label="เลือกทั้งหน้า"></th>${VIS.map(k=>`<th class="sort ${TC[k][4]?'n':''} ${['c1','c2','c3','group'].includes(k)?'c':''}" data-k="${k}" ${k===sortK?`aria-sort="${sortD>0?'ascending':'descending'}"`:''} tabindex="0">${esc(TC[k][1])}</th>`).join('')}</tr></thead><tbody>${show.map(r=>`<tr class="pick ${SEL.has(r.code)?'on':''} ${r.eligible?'':r.reserve?'rs':'ne'}" data-c="${esc(r.code)}" tabindex="0"><td class="selc"><input type="checkbox" data-sel="${esc(r.code)}" ${SEL.has(r.code)?'checked':''} aria-label="เลือก ${esc(r.name)}"></td>${VIS.map(k=>cell(r,k)).join('')}</tr>`).join('')}</tbody></table>`:'<div class="empty">ไม่มีโรงเรียนตามตัวกรอง</div>';
 $('#pager').innerHTML=L.length>PER?`<span class="muted small">${fmt(page*PER+1)}–${fmt(Math.min(L.length,(page+1)*PER))} จาก ${fmt(L.length)}</span><button class="btn sm" data-p="-1" ${page?'':'disabled'}>← ก่อนหน้า</button><button class="btn sm" data-p="1" ${page<pages-1?'':'disabled'}>ถัดไป →</button>`:`<span class="muted small">${fmt(L.length)} รายการ</span>`}
$('#pager').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){page+=+b.dataset.p;renderLedger(rows());$('#ledger').scrollTop=0}});
$('#ledger').addEventListener('click',e=>{if(e.target.closest('.selc')){const cb=e.target.closest('.selc').querySelector('input');if(e.target!==cb)cb.checked=!cb.checked;
  if(cb.dataset.all!==undefined){$$('#ledger [data-sel]').forEach(x=>{x.checked=cb.checked;cb.checked?SEL.add(x.dataset.sel):SEL.delete(x.dataset.sel)})}else{cb.checked?SEL.add(cb.dataset.sel):SEL.delete(cb.dataset.sel)}renderLedger(rows());return}
 const th=e.target.closest('th.sort');if(th){const k=th.dataset.k;sortD=k===sortK?-sortD:(TC[k][4]&&k!=='rank'&&k!=='group'?-1:1);sortK=k;renderLedger(rows());return}
 const tr=e.target.closest('tr.pick');if(tr)detail(tr.dataset.c)});
$('#ledger').addEventListener('keydown',e=>{if(e.key!=='Enter'||e.target.matches('input'))return;const t=e.target.closest('th.sort,tr.pick');if(t)t.click()});
$('#selBar').addEventListener('click',e=>{if(e.target.closest('[data-clear]')){SEL.clear();renderLedger(rows())}if(e.target.closest('[data-selall]')){rows().forEach(r=>SEL.add(r.code));renderLedger(rows())}
 if(e.target.closest('[data-delsel]'))confirmDelete([...SEL]);if(e.target.closest('[data-xsel]'))exportXlsx(D.rows.filter(r=>SEL.has(r.code)),'ที่เลือก '+fmt(SEL.size)+' โรงเรียน',e.target.closest('[data-xsel]'))});

/* ---------- ลบข้อมูล ---------- */
function confirmDelete(codes){const list=codes.map(c=>D.rows.find(r=>r.code===c)).filter(Boolean);if(!list.length)return;
 const d=document.createElement('div');d.className='dlg';d.setAttribute('role','alertdialog');d.setAttribute('aria-modal','true');
 d.innerHTML=`<div class="card"><svg class="mic" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="39"/><path d="M42 24 V48 M42 58 V60"/></svg>
 <h2>ลบแบบสำรวจ ${fmt(list.length)} โรงเรียน?</h2>
 <p class="muted">ข้อมูลจะถูกลบออกจากระบบและจาก Google Sheet ทุกชีต (แบบสำรวจ ห้องเรียน อาคาร-จาน ฯลฯ) สำเนาจะเก็บไว้ในชีต "ข้อมูลที่ลบ" กู้คืนได้จากเมนู DLTV ใน Sheet</p>
 <ul class="dlist">${list.slice(0,8).map(r=>`<li><b>${esc(r.name||'(ไม่มีชื่อ)')}</b> <span class="muted">${esc(r.code)} · ${esc(r.province||'')}</span></li>`).join('')}${list.length>8?`<li class="muted">และอีก ${fmt(list.length-8)} โรงเรียน</li>`:''}</ul>
 <label class="f" style="text-align:left"><span>พิมพ์คำว่า <b>ลบ</b> เพื่อยืนยัน</span><input type="text" id="delOk" autocomplete="off"></label>
 <div class="mact"><button class="btn" type="button" data-x>ยกเลิก</button><button class="btn danger" type="button" data-go disabled>ลบข้อมูล</button></div></div>`;
 const close=()=>{d.remove();document.removeEventListener('keydown',k)},k=e=>{if(e.key==='Escape')close()};
 document.addEventListener('keydown',k);document.body.append(d);const inp=d.querySelector('#delOk'),go=d.querySelector('[data-go]');inp.focus();
 inp.addEventListener('input',()=>go.disabled=inp.value.trim()!=='ลบ');
 d.addEventListener('click',async e=>{if(e.target===d||e.target.closest('[data-x]')){close();return}
  if(!e.target.closest('[data-go]')||go.disabled)return;btnBusy(go,true,'กำลังลบ');
  try{const r=await api('adminDelete',token,list.map(x=>x.code));close();$$('.drawer').forEach(x=>x.remove());list.forEach(x=>SEL.delete(x.code));toast(`ลบแล้ว ${fmt(r.deleted)} โรงเรียน`,'ok');await load(true)}
  catch(err){btnBusy(go,false);if(err.auth){close();leave('หมดเวลาการใช้งาน กรุณาเข้าสู่ระบบใหม่')}else toast(err.message||String(err),'bad')}})}

function detail(code){const r=D.rows.find(x=>String(x.code)===code);if(!r)return;const w=D.cfg.w;
 const d=document.createElement('div');d.className='drawer';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 const link=(u,t)=>u&&/^https:\/\//.test(u)?`<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`:'';
 const s=stOf(r),cv=r.cov||{};
 const crit=[['c1',`ข้อ 1 จำนวนนักเรียน: ${fmt(r.students||0)} คน · ${LEVEL[r.level]||''}${r.lim?` (ไม่เกิน ${fmt(r.lim)})`:''}`],['c2',`ข้อ 2 ใช้ทุกชั้นทั้งระบบ: ${cv.sys?'ใช้ครบชุด':'ไม่ได้ใช้ครบชุด'} · ใช้ ${fmt(cv.used||0)}/${fmt(cv.req||0)} ชั้น · ทุกวิชา ${fmt(cv.full||0)} ชั้น`],['c3',`ข้อ 3 แผนยุบ/ควบรวม: ${MERGE[r.merge]||'ไม่ระบุ'}`]];
 d.innerHTML=`<div class="pane"><div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><div><h2>${esc(r.name||'(ไม่มีชื่อ)')}</h2><p class="muted small">${esc(r.code)} · ${esc([r.amphoe,r.province].filter(Boolean).join(', '))} · ${esc(AF[r.affil]||'')}${r.parent?' · '+esc(r.parent):''}</p></div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${r.status==='submitted'?'<button class="btn sm" type="button" data-pdf>หลักฐาน PDF</button>':''}<button class="btn sm danger-o" type="button" data-del>ลบ</button><button class="btn sm" type="button" data-x>ปิด</button></div></div>
 <div class="chips"><span class="chip ${s==='el'?'ok':s==='reserve'?'gold':s==='no'?'warn':''}">${ST[s]}</span><span class="chip">${esc(USE[r.use]||'–')}</span>${r.group?`<span class="chip ${r.group===1?'gold':''}">กลุ่ม ${r.group} · ${esc(GRP[r.group])}</span>`:''}${r.rank?`<span class="chip">ลำดับ ${fmt(r.rank)}</span>`:''}</div>
 <h3 style="margin-top:14px">เกณฑ์คัดเลือก</h3><ul class="critl">${crit.map(([k,t])=>`<li>${ck(crOf(r,k))}<span>${esc(t)}</span></li>`).join('')}</ul>
 <div class="kpis" style="grid-template-columns:repeat(3,1fr)"><div class="kpi"><span>% การใช้</span><b>${fmt(r.pct,2)}</b></div><div class="kpi gold"><span>คะแนนความจำเป็น</span><b>${fmt(r.score,1)}</b></div><div class="kpi ok"><span>ห้องเรียน</span><b>${fmt(r.rooms)}</b></div></div>
 <h3>คะแนนความจำเป็น</h3><div class="parts">${PARTS.map(([k,l])=>`<div class="hb"><span>${l}</span><div class="t"><i data-w="${w[k]?r.parts[k]/w[k]*100:0}"></i></div><span class="v">${fmt(r.parts[k],1)}/${w[k]}</span></div>`).join('')}</div>
 <h3 style="margin-top:16px">อุปกรณ์</h3><table><thead><tr><th>อุปกรณ์</th><th class="n">ขาด</th><th class="n">ขอ</th><th class="n">ได้รับ</th></tr></thead><tbody>${EQ.map(([k,l])=>`<tr><td>${l}</td><td class="n">${fmt(r.gap[k])}</td><td class="n">${fmt(r.need[k])}</td><td class="n"><b>${r.rank&&r.alloc?fmt(r.alloc[k]):'–'}</b></td></tr>`).join('')}</tbody></table>
 ${r.why.length||r.flags.length?`<div class="panel warn">${r.why.map(x=>`<div>• ${esc(x)}</div>`).join('')}${r.flags.map(x=>`<div>⚑ ${esc(x)}</div>`).join('')}</div>`:''}
 <p class="small">${[SIZE[r.size],STYPE[r.stype],r.special&&r.special!=='no'?SPEC[r.special]:'',r.merge&&r.merge!=='none'?MERGE[r.merge]:'',royalTxt(r)?'โครงการพระราชดำริ/พระอุปถัมภ์: '+royalTxt(r):'',umTxt(r)].filter(Boolean).map(x=>`<span class="chip">${esc(x)}</span>`).join(' ')}</p><p class="small">นักเรียน ${fmt(r.students)} คน · ผู้ประสานงาน: ${esc(r.coord||'–')} ${r.tel?'· โทร '+esc(r.tel):''}<br>ครู ${esc(r.teachers??'–')} คน · เปิดสอน ${fmt(r.open)} ชั้น · ใช้ DLTV ${esc(r.years??'–')} ปี · นักเรียนในห้องที่ขาดอุปกรณ์ ${fmt(r.affected)} คน<br>${[link(r.timetableLink,'ตารางสอน'),link(r.evidence,'รูปหลักฐาน')].filter(Boolean).join(' · ')}</p></div>`;
 const close=()=>{d.remove();document.removeEventListener('keydown',esc_)},esc_=e=>{if(e.key==='Escape')close()};
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))close();if(e.target.closest('[data-del]'))confirmDelete([r.code]);const pb=e.target.closest('[data-pdf]');if(pb)getReceipt(r.code,pb)});document.addEventListener('keydown',esc_);document.body.append(d);grow(d);d.querySelector('[data-x]').focus()}

/* ---------- ส่งออก ---------- */
function loadLib(src){return new Promise((res,rej)=>{if(window.XLSX)return res();const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('โหลดไลบรารีสำหรับส่งออกไม่ได้ ตรวจสอบอินเทอร์เน็ต'));document.head.append(s)})}
const stamp=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`};
function ordered(L){return[...L].sort((a,b)=>(a.rank??1e9)-(b.rank??1e9)||String(a.province).localeCompare(String(b.province),'th'))}
const XCOLS=TCOLS.filter(c=>c[0]!=='why').concat([['why_x','เหตุผลที่ไม่ผ่าน',r=>r.why.join('; ')],['flag_x','ต้องตรวจสอบ',r=>r.flags.join('; ')],['score_parts','',null]]).filter(c=>c[2]);
function exportRows(L){const h=XCOLS.map(c=>c[1]).concat(PARTS.map(([,l])=>'คะแนน: '+l));
 return[h,...L.map(r=>XCOLS.map(c=>{const v=c[2](r);return c[0]==='code'?String(v):v===undefined||v===null?'':v}).concat(PARTS.map(([k])=>r.parts[k])))]}
async function exportXlsx(L,label,btn){btn=btn||$('#xlsx');btnBusy(btn,true,'กำลังสร้างไฟล์');
 try{if(!window.XLSX)await loadLib(LIB.xlsx);L=ordered(L);const s=stats(L),X=window.XLSX,wb=X.utils.book_new();
  const sum=[['สรุปผลการสำรวจและการจัดสรรอุปกรณ์ DLTV ปีการศึกษา 2570'],['ข้อมูล ณ',new Date(D.generatedAt).toLocaleString('th-TH')],['ขอบเขต',label],[],
   ['ภาพรวม','จำนวน'],['แบบสำรวจ',s.n],['ส่งแล้ว',s.sub],['ฉบับร่าง',s.draft],['ผ่านเกณฑ์คัดเลือก',s.el],['รายชื่อสำรอง',s.reserve],['ไม่ผ่านเกณฑ์',s.no],['ต้องตรวจสอบ (ผ่านแต่มีธง)',s.flag],['% การใช้เฉลี่ย (ใช้ DLTV)',+s.avg.toFixed(2)],[],
   ['เกณฑ์คัดเลือก','ผ่าน','ไม่ผ่าน'],[`ข้อ 1 นักเรียน (ประถม ≤ ${D.cfg.maxPri} / ขยายโอกาส ≤ ${D.cfg.maxExt})`,s.c[0].pass,s.c[0].fail],['ข้อ 2 ใช้ทุกชั้นทั้งระบบ',s.c[1].pass,s.c[1].fail],['ข้อ 3 ไม่มีแผนยุบ/ควบรวม',s.c[2].pass,s.c[2].fail],[],
   ['กลุ่มการจัดสรร','ใช้ DLTV ทั้งหมด','ในบัญชีจัดสรร'],...[1,2,3,4].map(g=>[`กลุ่ม ${g} ${GRP[g]}`,s.gAll[g-1],s.g[g-1]]),[],
   ['อุปกรณ์','ต้องการ','จัดสรรได้','งบ (ทั้งหมด)'],...EQ.map(([k,l])=>[l,s.need[k],s.got[k],D.cfg.stock[k]===''?'ยังไม่กำหนด':D.cfg.stock[k]]),[],
   ['เหตุผลที่ไม่ผ่าน','โรงเรียน'],...Object.entries(s.why).sort((a,b)=>b[1]-a[1])];
  const ws1=X.utils.aoa_to_sheet(sum);ws1['!cols']=[{wch:46},{wch:18},{wch:16},{wch:16}];X.utils.book_append_sheet(wb,ws1,'สรุป');
  const A=exportRows(L),ws2=X.utils.aoa_to_sheet(A);ws2['!cols']=A[0].map((x,i)=>({wch:x==='โรงเรียน'?34:x==='เหตุผลที่ไม่ผ่าน'||x==='ต้องตรวจสอบ'?40:Math.max(8,Math.min(22,String(x).length+2))}));ws2['!autofilter']={ref:`A1:${X.utils.encode_col(A[0].length-1)}1`};ws2['!freeze']={xSplit:3,ySplit:1};X.utils.book_append_sheet(wb,ws2,'รายชื่อโรงเรียน');
  const ph=['จังหวัด','แบบสำรวจ','ส่งแล้ว','% เฉลี่ย','ผ่านเกณฑ์','สำรอง',...EQ.map(([,l])=>l+' ที่ได้รับ')];
  const ws3=X.utils.aoa_to_sheet([ph,...Object.entries(s.pv).sort((a,b)=>b[1].el-a[1].el).map(([p,o])=>[p,o.n,o.sub,o.sub?+(o.ps/o.sub).toFixed(2):'',o.el,o.rs,...EQ.map(([k])=>o[k])])]);ws3['!cols']=ph.map(()=>({wch:16}));X.utils.book_append_sheet(wb,ws3,'รายจังหวัด');
  X.writeFile(wb,`DLTV-allocation-${stamp()}.xlsx`);toast(`ส่งออก ${fmt(L.length)} โรงเรียนเป็น Excel แล้ว`,'ok')}
 catch(e){toast(e.message||String(e),'bad')}finally{btnBusy(btn,false)}}
$('#xlsx').onclick=()=>D&&exportXlsx(rows(),scope());
$('#csv').onclick=()=>{if(!D)return;const L=ordered(rows()),cols=VIS.map(k=>TC[k]);
 const q=v=>{v=v==null?'':String(v);return/[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
 const csv='﻿'+[cols.map(c=>q(c[1])).join(','),...L.map(r=>cols.map(c=>q(c[0]==='code'?'\t'+r.code:c[2](r))).join(','))].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=`DLTV-schools-${stamp()}.csv`;document.body.append(a);a.click();a.remove();toast(`ส่งออก ${fmt(L.length)} แถว (คอลัมน์ที่แสดงอยู่) เป็น CSV แล้ว`,'ok')};

/* ---------- รายงาน PDF: สร้างเอกสาร A4 แล้วสั่งพิมพ์/บันทึกเป็น PDF ผ่านเบราว์เซอร์ (ภาษาไทยคมชัด ไม่เพี้ยน) ---------- */
const REPORT_CSS=`@page{size:A4 portrait;margin:14mm 13mm 16mm}
*{box-sizing:border-box}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font:11pt/1.55 "IBM Plex Sans Thai","Sarabun","Noto Sans Thai",sans-serif;color:#111}
.rh{display:flex;align-items:center;gap:14px;border-bottom:2.5pt solid #1f3c88;padding-bottom:10px;margin-bottom:14px}
.rh img{height:52px;width:auto}.rh .tt{flex:1}
h1{font-size:16pt;margin:0;line-height:1.3}.sub{color:#444;font-size:10pt}
h2{font-size:12.5pt;color:#1f3c88;margin:18px 0 8px;break-after:avoid;page-break-after:avoid}
p{margin:4px 0}
.lead{background:#eef3fc;border-left:4pt solid #f2b705;padding:10px 12px;border-radius:4px}
.kp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
.kp div{border:1px solid #dfe5f0;border-radius:6px;padding:8px 10px;font-size:9.5pt;color:#444}
.kp b{display:block;font-size:17pt;color:#111;line-height:1.2}
table{width:100%;border-collapse:collapse;font-size:9.5pt}
thead{display:table-header-group}tr{break-inside:avoid;page-break-inside:avoid}
th{background:#1f3c88;color:#fff;font-weight:600;text-align:left;padding:5px 6px}
td{border-bottom:1px solid #dfe5f0;padding:4px 6px;vertical-align:top}
tbody tr:nth-child(even) td{background:#f7f9fd}
.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.bar{display:grid;grid-template-columns:130px 1fr 44px;gap:8px;align-items:center;margin:4px 0;font-size:10pt}
.bar .t{height:12px;background:#eef3fc;border-radius:3px;overflow:hidden}.bar i{display:block;height:100%;background:#1f3c88}.bar i.g{background:#f2b705}
.blk{break-inside:avoid;page-break-inside:avoid}
.two{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.note{color:#555;font-size:9pt;margin-top:10px}
.sign{display:flex;justify-content:flex-end;margin-top:36px;break-inside:avoid}.sign div{text-align:center;width:280px;line-height:2}`;
function reportDoc(){const L=ordered(rows()),s=stats(L),rk=L.filter(r=>r.rank),top=rk.slice(0,100),filtered=scope()!=='ทั้งหมด',mx=Math.max(...s.g,1);
 const imgs=$$('.topbar .logos img').filter(i=>i.complete&&i.naturalWidth).map(i=>`<img src="${esc(i.src)}" alt="">`).join('');
 const when=new Date(D.generatedAt).toLocaleString('th-TH',{dateStyle:'long',timeStyle:'short'});
 const body=`<div class="rh">${imgs}<div class="tt"><h1>รายงานสรุปผลการสำรวจและการจัดสรรอุปกรณ์ DLTV ปีการศึกษา 2570</h1><div class="sub">มูลนิธิการศึกษาทางไกลผ่านดาวเทียม ในพระบรมราชูปถัมภ์</div><div class="sub">ข้อมูล ณ ${esc(when)} · ขอบเขต: ${esc(scope())}</div></div></div>
 <div class="blk"><h2>สาระสำคัญ</h2><p class="lead">${s.el?`มีโรงเรียนผ่านเกณฑ์คัดเลือก <b>${fmt(s.el)}</b> แห่ง จากแบบสำรวจที่ส่งแล้ว ${fmt(s.sub)} ฉบับ ในจำนวนนี้ ${fmt(s.g[0])} แห่งใช้ DLTV ทุกชั้น ทุกวิชา ทั้งระบบ (กลุ่ม 1)${s.reserve?` และมีรายชื่อสำรอง ${fmt(s.reserve)} แห่ง`:''}`:`ยังไม่มีโรงเรียนผ่านเกณฑ์ จากแบบสำรวจที่ส่งแล้ว ${fmt(s.sub)} ฉบับ`}</p>
 <div class="kp"><div>แบบสำรวจทั้งหมด<b>${fmt(s.n)}</b></div><div>ส่งแล้ว<b>${fmt(s.sub)}</b></div><div>ผ่านเกณฑ์คัดเลือก<b>${fmt(s.el)}</b></div><div>รายชื่อสำรอง<b>${fmt(s.reserve)}</b></div><div>% การใช้เฉลี่ย<b>${fmt(s.avg,2)}</b></div><div>ต้องตรวจสอบ<b>${fmt(s.flag)}</b></div></div></div>
 <div class="two"><div class="blk"><h2>บัญชีจัดสรรตามกลุ่ม</h2>${s.g.map((v,i)=>`<div class="bar"><span>กลุ่ม ${i+1} ${GRP[i+1]}</span><div class="t"><i class="${i?'':'g'}" style="width:${v/mx*100}%"></i></div><span class="n">${fmt(v)}</span></div>`).join('')}
 <h2>เกณฑ์คัดเลือก</h2><table><tbody>${[['ข้อ 1 จำนวนนักเรียน',0],['ข้อ 2 ใช้ทุกชั้นทั้งระบบ',1],['ข้อ 3 ไม่มีแผนยุบ/ควบรวม',2]].map(([l,i])=>`<tr><td>${l}</td><td class="n">ผ่าน ${fmt(s.c[i].pass)}</td><td class="n">ไม่ผ่าน ${fmt(s.c[i].fail)}</td></tr>`).join('')}</tbody></table></div>
 <div class="blk"><h2>เหตุผลที่ไม่ผ่าน</h2>${Object.keys(s.why).length?`<table><tbody>${Object.entries(s.why).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<tr><td>${esc(k)}</td><td class="n">${fmt(v)} แห่ง</td></tr>`).join('')}</tbody></table>`:'<p>ทุกโรงเรียนผ่านเกณฑ์</p>'}</div></div>
 <div class="blk"><h2>ความต้องการและการจัดสรรอุปกรณ์</h2><table><thead><tr><th>อุปกรณ์</th><th class="n">ความต้องการ</th><th class="n">จัดสรรได้</th><th class="n">งบที่ตั้งไว้</th><th class="n">ส่วนที่ยังขาด</th></tr></thead><tbody>${EQ.map(([k,l,u])=>{const st=D.cfg.stock[k],has=st!==''&&st!=null;return`<tr><td>${l} (${u})</td><td class="n">${fmt(s.need[k])}</td><td class="n"><b>${fmt(s.got[k])}</b></td><td class="n">${filtered?'–':has?fmt(st):'ยังไม่กำหนด'}</td><td class="n">${fmt(s.need[k]-s.got[k])}</td></tr>`}).join('')}</tbody></table></div>
 <h2>สรุปรายจังหวัด</h2><table><thead><tr><th>จังหวัด</th><th class="n">ส่งแล้ว</th><th class="n">ผ่านเกณฑ์</th><th class="n">สำรอง</th>${EQ.map(([,l])=>`<th class="n">${l}</th>`).join('')}</tr></thead><tbody>${Object.entries(s.pv).sort((a,b)=>b[1].el-a[1].el).map(([p,o])=>`<tr><td>${esc(p)}</td><td class="n">${fmt(o.sub)}</td><td class="n">${fmt(o.el)}</td><td class="n">${fmt(o.rs)}</td>${EQ.map(([k])=>`<td class="n">${fmt(o[k])}</td>`).join('')}</tr>`).join('')}</tbody></table>
 <h2>บัญชีจัดลำดับการจัดสรร${top.length<rk.length?` (${fmt(top.length)} ลำดับแรกจาก ${fmt(rk.length)} · รายการทั้งหมดอยู่ในไฟล์ Excel)`:''}</h2>${top.length?`<table><thead><tr><th class="n">ลำดับ</th><th>โรงเรียน</th><th>จังหวัด</th><th class="n">นักเรียน</th><th class="n">กลุ่ม</th><th class="n">% ใช้</th><th class="n">คะแนน</th>${EQ.map(([,l])=>`<th class="n">${l}</th>`).join('')}</tr></thead><tbody>${top.map(r=>`<tr><td class="n">${r.rank}</td><td>${esc(r.name)}${r.reserve?' (สำรอง)':''}</td><td>${esc(r.province||'')}</td><td class="n">${fmt(r.students||0)}</td><td class="n">${r.group}</td><td class="n">${fmt(r.pct,2)}</td><td class="n">${fmt(r.score,1)}</td>${EQ.map(([k])=>`<td class="n">${fmt(r.alloc?r.alloc[k]:0)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'<p>ยังไม่มีโรงเรียนในบัญชีจัดสรร</p>'}
 <p class="note">เกณฑ์คัดเลือก (สพฐ. และ สช.): 1) ประถมศึกษา (อ.2–ป.6) นักเรียนไม่เกิน ${fmt(D.cfg.maxPri)} คน หรือขยายโอกาส (อ.2–ม.3) ไม่เกิน ${fmt(D.cfg.maxExt)} คน 2) ใช้ DLTV ทุกชั้นเรียน ทั้งระบบ (วิดีโอการสอน แผนการจัดการเรียนรู้ และชุดกิจกรรมการเรียนรู้) 3) ไม่อยู่ในแผนยุบเลิกหรือควบรวม · ลำดับการจัดสรร: กลุ่ม 1 ใช้ทุกชั้นทุกวิชาทั้งระบบ > กลุ่ม 2 ใช้ทุกชั้นทั้งระบบบางวิชา${D.cfg.reserve?' > รายชื่อสำรอง (กลุ่ม 3–4)':''} ภายในกลุ่มเรียงตามร้อยละการใช้ DLTV แล้วตามคะแนนความจำเป็น</p>
 <div class="sign"><div>ลงชื่อ ..................................................<br>(..................................................)<br>ผู้รายงาน<br>วันที่ ........ / ........ / ........</div></div>`;
 const title=`DLTV-report-${stamp()}`;
 return{title,html:`<!DOCTYPE html><html lang="th"><head><meta charset="utf-8"><title>${title}</title><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;600;700&display=swap" rel="stylesheet"><style>${REPORT_CSS}</style></head><body>${body}</body></html>`}}
window.DLTV_reportDoc=()=>D&&reportDoc();
$('#pdf').onclick=async()=>{if(!D)return;const b=$('#pdf');btnBusy(b,true,'กำลังเตรียมรายงาน');
 try{const {title,html}=reportDoc();$('#printFrame')?.remove();
  const f=document.createElement('iframe');f.id='printFrame';f.title='รายงาน';f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';document.body.append(f);
  await new Promise(res=>{f.onload=res;f.srcdoc=html});const w=f.contentWindow;
  try{await Promise.race([w.document.fonts.ready,new Promise(r=>setTimeout(r,2500))])}catch{}
  await Promise.all([...w.document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,2500)})));
  const old=document.title;document.title=title;toast('เลือกปลายทาง "บันทึกเป็น PDF" แล้วกดบันทึก','ok');
  w.focus();w.print();setTimeout(()=>{document.title=old},1500)}
 catch(e){toast(e.message||String(e),'bad')}finally{btnBusy(b,false)}};

/* ---------- boot ---------- */
readHash();colList();$('#perSel').value=String(PER);
if(token)enter();else $('#pw').focus();
/* เอกสารหลักฐานการส่งของโรงเรียน (PDF จาก Google Drive) */
async function getReceipt(code,b){btnBusy(b,true,'กำลังเตรียม');
 try{const d=await api('adminReceipt',token,code);dlBase64(d.pdf,d.pdfName);toast('ดาวน์โหลดเอกสารหลักฐานแล้ว')}
 catch(e){if(e.auth){leave();return}toast(e.message||String(e),'bad')}
 finally{btnBusy(b,false)}}
}
