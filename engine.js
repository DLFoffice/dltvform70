/* เกณฑ์การจัดสรร DLTV 2570 — ใช้ร่วมกันระหว่างหน้าแบบสำรวจและหน้าผู้ดูแล
   สูตรชุดเดียวกันอยู่ใน backend/Code.gs ถ้าแก้ต้องแก้ทั้งสองที่ */
const G=['อ.1','อ.2','อ.3','ป.1','ป.2','ป.3','ป.4','ป.5','ป.6','ม.1','ม.2','ม.3'];
const SUB={k:['เคลื่อนไหวและจังหวะ','เสริมประสบการณ์','ศิลปะสร้างสรรค์','เสรี/เล่นตามมุม','กลางแจ้ง','เกมการศึกษา'],
p:['ภาษาไทย','คณิตศาสตร์','วิทย์ฯ และเทคโนโลยี','สังคมศึกษาฯ','ประวัติศาสตร์','สุขศึกษาฯ','ศิลปะ','การงานอาชีพ','ภาษาอังกฤษ'],
m:['ภาษาไทย','คณิตศาสตร์','วิทยาศาสตร์ฯ','วิทยาการคำนวณ','สังคมศึกษาฯ','ประวัติศาสตร์','สุขศึกษาฯ','ทัศนศิลป์','ดนตรี','นาฏศิลป์','การออกแบบฯ','การงานอาชีพ','ภาษาอังกฤษ']};
const subOf=gi=>gi<3?SUB.k:gi<9?SUB.p:SUB.m;
const DEF={A:[25,25,25,30,30,30,30,30,30,35,35,35],bands:[100,90,80,70,60],maxPri:180,maxExt:200,sizeAffil:['obec','private'],reserve:false,w:{room:40,age:15,access:15,net:10,hist:10,teach:10},nbPer:4,refYear:2569,stock:{tv:'',stand:'',dish:'',nb:''},deadline:''};
const EQ=[['tv','ทีวี','เครื่อง'],['stand','ขาตั้ง/ขาแขวน','ชุด'],['dish','จานดาวเทียม','ชุด'],['nb','โน้ตบุ๊ก','เครื่อง']];
const TVS=[['ok','ใช้ได้ปกติ'],['repair','ชำรุดซ่อมได้'],['broken','ชำรุดใช้ไม่ได้'],['none','ไม่มี']];
const STS=[['floor_ok','ตั้งพื้น ใช้ได้'],['wall_ok','ติดผนัง ใช้ได้'],['broken','ชำรุด'],['none','ไม่มี']];
const IRDS=[['ok','ใช้ได้'],['broken','ชำรุด'],['none','ไม่มี']];
const CAB=[['ok','มี'],['broken','ชำรุด'],['none','ไม่มี']];
const DISH=[['ok','ใช้ได้ปกติ'],['weak','สัญญาณไม่ดี'],['broken','ชำรุดใช้ไม่ได้'],['none','ไม่มี']];
const PCC=[['ok','ใช้ได้'],['slow','ช้ามาก'],['broken','ชำรุด']];
const num=v=>{const n=Number(v);return v===''||v==null||isNaN(n)?0:n};
/* กลุ่มการจัดสรร: เรียงตามลักษณะการใช้ DLTV (ทุกชั้นทุกวิชาทั้งระบบก่อน) */
const GRP={1:'ทุกชั้น ทุกวิชา ทั้งระบบ',2:'ทุกชั้น ทั้งระบบ (บางวิชา)',3:'ทั้งระบบ บางชั้น',4:'ใช้บางส่วน (เฉพาะสื่อ/เทป)',0:'ไม่ใช้ DLTV'};
const LEVEL={pri:'ประถมศึกษา (อ.2–ป.6)',ext:'ขยายโอกาส (อ.2–ม.3)',sec:'มัธยมศึกษา'};
/* ความครอบคลุมการใช้ DLTV: นับเฉพาะชั้น อ.2 ขึ้นไปที่เปิดสอน (ตามเกณฑ์ "ทุกชั้นเรียน") */
function coverage(s){const req=[];(s.grades||[]).forEach((g,i)=>{if(g&&g.open&&i>=1)req.push(i)});
 let used=0,full=0,tick=0,tot=0;
 req.forEach(i=>{const sj=(s.subj&&s.subj[i])||{},L=subOf(i).length;let u=0,f=0;for(let k=0;k<L;k++){const v=sj[k];if(v==='✓'){u++;f++}else if(v==='◐')u++}tick+=f;tot+=L;if(u)used++;if(f===L)full++});
 const sys=(s.useMode||[]).indexOf('full')>=0,allG=req.length>0&&used===req.length,allS=req.length>0&&full===req.length;
 const tier=!(s.use==='a'||s.use==='b')?0:sys&&allS?1:sys&&allG?2:sys?3:4;
 return{req:req.length,used,full,subjPct:tot?tick/tot*100:0,sys,allG,allS,tier}}
function evalSchool(s,c){
 const A=c.A,w=c.w,ref=num(c.refYear)||2569,flags=[],why=[];
 let sA=0,sB=0,open=0;(s.grades||[]).forEach((g,i)=>{if(!g?.open)return;open++;const a=num(A[i]),b=num(g.B);if(b>a)flags.push(`${G[i]} กรอก B เกิน A`);sA+=a;sB+=Math.min(b,a);
  const sj=s.subj&&s.subj[i],vs=sj?Object.values(sj).filter(Boolean):[];if(a&&b>=a&&vs.length&&(vs.some(x=>x==='◐'||x==='✗')||vs.filter(x=>x==='✓').length<subOf(i).length))flags.push(`${G[i]} คาบเต็มแต่ติ๊กรายวิชาไม่ครบ`)});
 const full=sA>0&&sB===sA,pct=sA?sB/sA*100:0;
 const cov=coverage(s),group=cov.tier;
 /* เกณฑ์ข้อ 1: ขนาดโรงเรียน (ใช้กับสังกัดที่กำหนด ค่าเริ่มต้น สพฐ. และ สช.) */
 const hasM=[9,10,11].some(i=>s.grades&&s.grades[i]&&s.grades[i].open);
 const level=s.stype==='secondary'?'sec':(hasM||s.stype==='ext')?'ext':'pri';
 const lim=level==='pri'?num(c.maxPri):level==='ext'?num(c.maxExt):0,N=num(s.students);
 const sizeOn=(c.sizeAffil||[]).indexOf(s.affil)>=0;
 const c1=!sizeOn?null:level!=='sec'&&N>0&&N<=lim;
 const c2=group===1||group===2;
 const c3=!(s.merge==='close'||s.merge==='merge');
 const rooms=(s.rooms||[]).filter(r=>r&&(r.tv||r.grades||r.students)),blds=s.buildings||[];
 const dishBad=r=>{const b=blds[num(r.bld)-1];return b&&(b.dish==='broken'||b.dish==='none')};
 const miss=rooms.filter(r=>r.tv==='broken'||r.tv==='none'||dishBad(r));
 const fRoom=rooms.length?miss.length/rooms.length:0;
 const ages=rooms.filter(r=>r.tv&&r.tv!=='none'&&num(r.year)>2400).map(r=>ref-num(r.year));const age=ages.length?ages.reduce((a,b)=>a+b,0)/ages.length:null;
 const fAge=age==null?0:age>=10?1:age>=7?2/3:age>=4?1/3:0;
 const fAcc=Math.max(s.vehicle==='moto'||s.vehicle==='boat'?1:0,s.vehicle==='4wd'||(s.special&&s.special!=='no')?2/3:0,s.road==='laterite'||s.road==='dirt'?1/3:0);
 const fNet=s.net==='none'?1:(s.netQual==='some'||s.netQual==='no')?.5:0;
 const hy=(s.history||[]).map(h=>num(h.year)).filter(y=>y>2400),last=hy.length?Math.max(...hy):null;
 const fHist=s.neverReceived||last==null?1:ref-last>3?.5:0;
 const fTeach=open&&s.teachers!==''&&s.teachers!=null&&num(s.teachers)<open?1:0;
 const parts={room:fRoom*w.room,age:fAge*w.age,access:fAcc*w.access,net:fNet*w.net,hist:fHist*w.hist,teach:fTeach*w.teach};
 const score=Object.values(parts).reduce((a,b)=>a+b,0);
 const tv=rooms.filter(r=>r.tv==='broken'||r.tv==='none').length;
 const stand=tv+rooms.filter(r=>(r.tv==='ok'||r.tv==='repair')&&(r.stand==='broken'||r.stand==='none')).length;
 const dish=blds.filter(b=>b&&(b.dish==='broken'||b.dish==='none')).length;
 const own=(s.pcs||[]).filter(p=>p.owner==='school'&&p.cond==='ok').length;
 const nb=Math.max(0,Math.ceil(rooms.length/(num(c.nbPer)||4))-own);
 const gap={tv,stand,dish,nb},need={};EQ.forEach(([k])=>{const r=s.req?.[k];need[k]=r!==''&&r!=null&&num(r)>=0&&num(r)<gap[k]?num(r):gap[k]});
 const using=s.use==='a'||s.use==='b';
 /* คุณสมบัติพื้นฐาน */
 if(typeof inReplace==='function'&&inReplace(s.code))why.push('อยู่ในโครงการ TV ทดแทน');
 if(s.status!=='submitted')why.push('ยังไม่ส่งแบบสำรวจ');
 if(!using)why.push('ไม่ได้ใช้ DLTV');
 if(s.elec!=='yes'&&using)why.push('ไม่มีไฟฟ้า (ส่งต่อจัดหาไฟฟ้า)');
 if(!(s.cert?.agree&&s.cert?.director))why.push('ผู้อำนวยการยังไม่รับรอง');
 if(using&&!Object.values(need).some(v=>v>0))why.push('ไม่ขาดอุปกรณ์');
 /* เกณฑ์คัดเลือก 3 ข้อ */
 if(using&&c1===false)why.push(level==='sec'?'เกณฑ์ข้อ 1: เป็นโรงเรียนมัธยมศึกษา':!N?'เกณฑ์ข้อ 1: ไม่ได้กรอกจำนวนนักเรียน':`เกณฑ์ข้อ 1: นักเรียนเกิน ${fmtN(lim)} คน (${level==='pri'?'ประถมศึกษา':'ขยายโอกาส'})`);
 if(using&&!c2)why.push('เกณฑ์ข้อ 2: ไม่ได้ใช้ DLTV ทุกชั้นทั้งระบบ');
 if(using&&!c3)why.push('เกณฑ์ข้อ 3: มีแผนยุบเลิก/ควบรวม');
 if(c1===null&&using)flags.push('สังกัดนี้ไม่ใช้เกณฑ์จำนวนนักเรียน (เกณฑ์ข้อ 1 ใช้กับ สพฐ./สช.)');
 if(s.merge==='considering')flags.push('อยู่ระหว่างพิจารณายุบ/ควบรวม');
 if(using&&!(s.useMode||[]).length)flags.push('ไม่ได้ระบุลักษณะการใช้ DLTV');
 if(s.use==='b')flags.push('หยุดใช้เพราะอุปกรณ์ชำรุด ต้องตรวจสอบ');
 if(miss.length&&!s.evidence)flags.push('ไม่มีรูปหลักฐานอุปกรณ์ชำรุด');
 const affected=miss.reduce((a,r)=>a+num(r.students),0);
 const eligible=!why.length,reserve=!eligible&&why.length===1&&!c2&&using;
 return{pct,full,group,cov,level,lim,students:N,crit:{c1,c2,c3},score,parts,gap,need,eligible,reserve,why,flags,affected,rooms:rooms.length,open,age}}
const fmtN=n=>Number(n).toLocaleString('th-TH');
/* ลำดับ: กลุ่ม (ลักษณะการใช้) > ร้อยละการใช้ DLTV > คะแนนความจำเป็น > นักเรียนที่ได้รับผลกระทบ > ปีที่ใช้ DLTV > ส่งก่อน */
const rankCmp=(a,b)=>a.group-b.group||b.pct-a.pct||b.score-a.score||b.affected-a.affected||num(b.s.years)-num(a.s.years)||num(a.s.updatedAt)-num(b.s.updatedAt);
function analyze(list,c){
 const rows=list.map(s=>({s,...evalSchool(s,c)}));
 const el=rows.filter(r=>r.eligible).sort(rankCmp);
 const rs=c.reserve?rows.filter(r=>r.reserve).sort(rankCmp):[];
 const q=el.concat(rs);
 q.forEach((r,i)=>{r.rank=i+1;r.alloc={}});const rem={},stockSet={};
 EQ.forEach(([k])=>{const st=c.stock?.[k];stockSet[k]=st!==''&&st!=null;rem[k]=stockSet[k]?num(st):Infinity;q.forEach(r=>{const g=Math.min(r.need[k],rem[k]);r.alloc[k]=g;rem[k]-=g})});
 return{rows,el,rs,rem,stockSet}}
