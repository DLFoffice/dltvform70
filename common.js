/* ส่วนที่ใช้ร่วมกัน: เรียก API, โลโก้, แจ้งเตือน, ตัวช่วยจัดรูปแบบ */
const CFG = window.DLTV_CONFIG || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n, d = 0) => Number(n || 0).toLocaleString('th-TH', { minimumFractionDigits: d, maximumFractionDigits: d });

/* เรียก Apps Script: ถ้าระบบไม่ว่าง (โรงเรียนส่งพร้อมกันจำนวนมาก) ลองใหม่อัตโนมัติสูงสุด 5 ครั้ง */
async function api(action, ...args) {
  const url = CFG.API_URL || '';
  if (!url || /XXXX/.test(url)) throw new Error('ยังไม่ได้ตั้งค่า API_URL ในไฟล์ config.js');
  for (let n = 0; ; n++) {
    try { return await api1_(url, action, args); }
    catch (e) {
      if (!e.busy || n >= 4) throw e;
      if (typeof window.onApiRetry === 'function') try { window.onApiRetry(n + 1) } catch {}
      await new Promise(r => setTimeout(r, 1500 * (n + 1) + Math.random() * 1500));
    }
  }
}
const BUSY_RE = /^BUSY:|too many|Service invoked|Lock timeout|timed out waiting for lock|ลองอีกครั้งในภายหลัง|try again later/i;
async function api1_(url, action, args) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 120000);
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action, args }), signal: ctl.signal, redirect: 'follow' });
    if (!r.ok) { const e = new Error('เซิร์ฟเวอร์ตอบกลับ ' + r.status); e.busy = r.status === 429 || r.status === 503; throw e; }
    const j = await r.json();
    if (!j.ok) { const m = String(j.error || 'เกิดข้อผิดพลาด'), e = new Error(m.replace(/^BUSY:\s*/, '')); e.auth = j.auth; e.busy = BUSY_RE.test(m); throw e; }
    return j.data;
  } catch (e) {
    if (e.name === 'AbortError') throw new Error('เชื่อมต่อนานเกินไป กรุณาลองใหม่');
    if (e instanceof TypeError) throw new Error('เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ตรวจสอบอินเทอร์เน็ตแล้วลองใหม่');
    throw e;
  } finally { clearTimeout(t); }
}

function toast(msg, kind = '') {
  let box = $('.toasts');
  if (!box) { box = document.createElement('div'); box.className = 'toasts'; box.setAttribute('role', 'status'); document.body.append(box); }
  const t = document.createElement('div'); t.className = 'toast ' + kind; t.textContent = msg; box.append(t);
  setTimeout(() => { t.style.transition = 'opacity .3s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 320); }, 2800);
}

/* โลโก้: ลองไฟล์ในโฟลเดอร์ assets ก่อน ถ้าไม่มีจึงใช้ URL ต้นฉบับ */
function mountLogos() {
  const L = [
    [CFG.LOGO_FOUNDATION_LOCAL, CFG.LOGO_FOUNDATION, 'มูลนิธิการศึกษาทางไกลผ่านดาวเทียม'],
    [CFG.LOGO_DLTV_LOCAL, CFG.LOGO_DLTV, 'DLTV']
  ];
  $$('.logos').forEach(box => {
    box.innerHTML = '';
    L.forEach(([loc, remote, alt], i) => {
      if (i) { const s = document.createElement('span'); s.className = 'sep'; box.append(s); }
      const img = new Image(); img.alt = alt; img.decoding = 'async';
      img.onerror = () => { if (remote && img.dataset.f !== '1') { img.dataset.f = '1'; img.src = remote; } else { img.remove(); } };
      img.src = loc || remote; box.append(img);
    });
  });
}

/* คลื่นสัญญาณดาวเทียมในส่วนหัว */
const WAVES = `<svg class="waves" viewBox="0 0 560 420" aria-hidden="true">${[60, 120, 180, 240, 300, 360].map((r, i) => `<circle cx="430" cy="120" r="${r}" fill="none" stroke="rgba(255,255,255,${(0.22 - i * 0.03).toFixed(2)})" stroke-width="${i ? 1.5 : 2}"/>`).join('')}<g transform="translate(430 120) rotate(-28)"><rect x="-38" y="-9" width="26" height="18" rx="2" fill="rgba(255,255,255,.85)"/><rect x="12" y="-9" width="26" height="18" rx="2" fill="rgba(255,255,255,.85)"/><rect x="-11" y="-13" width="22" height="26" rx="5" fill="#f2b705"/><line x1="0" y1="13" x2="0" y2="24" stroke="#f2b705" stroke-width="3"/></g></svg>`;

/* ป้ายหัวคอลัมน์สำหรับตารางบนมือถือ */
new MutationObserver(() => { for (const c of document.querySelectorAll('.stack td:not([data-l])')) { let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan; c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || ''; } }).observe(document.documentElement, { childList: true, subtree: true });

function btnBusy(btn, on, label) {
  if (on) { btn.dataset.label = btn.innerHTML; btn.disabled = true; btn.innerHTML = `<span class="spin"></span>${esc(label || 'กำลังดำเนินการ…')}`; }
  else { btn.disabled = false; if (btn.dataset.label) btn.innerHTML = btn.dataset.label; }
}

/* ตัวเลขนับขึ้น */
function countUp(el, to, d = 0) {
  const from = 0, t0 = performance.now(), dur = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 700;
  const step = now => { const k = dur ? Math.min(1, (now - t0) / dur) : 1, e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(from + (to - from) * e, d); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ---------- เชื่อมกับโครงการจัดหา TV ทดแทน ----------
   โรงเรียนที่อยู่ในทะเบียน (received.js) ต้องยื่นที่ระบบ TV ทดแทน ไม่ใช่แบบสำรวจนี้ */
let _RCV = null;
function rcvIndex() {
  if (_RCV) return _RCV;
  _RCV = new Map();
  (window.DLTV_RECEIVED || []).forEach(r => { const o = { moe: r[0], smis: r[1], name: r[2], amphoe: r[3], province: r[4], years: r[5], closed: !!r[6] }; if (r[0]) _RCV.set(r[0], o); if (r[1] && !_RCV.has(r[1])) _RCV.set(r[1], o); });
  return _RCV;
}
function inReplace(code) {
  code = String(code || '').replace(/\D/g, ''); if (!code) return null;
  const r = rcvIndex().get(code); if (r) return r;
  const d = dmcGet(code);   // ฐาน DMC ระบุ "เป้าหมายมูลนิธิฯ ปี" = เคยได้รับ TV
  return d && d.target ? { moe: d.code, smis: '', name: d.name, amphoe: d.amphoe, province: d.province, years: d.target, closed: false } : null;
}
/* ฐานข้อมูลโรงเรียน DMC 2569 (dmc.js) โหลดเมื่อต้องใช้ */
let _DMC = null, _DMCp = null;
function loadDMC() {
  if (!_DMCp) _DMCp = new Promise(res => {
    if (window.DLTV_DMC) return res();
    const s = document.createElement('script'); s.src = 'dmc.js'; s.onload = () => res(); s.onerror = () => res(); document.head.append(s);
  }).then(dmcIndex);
  return _DMCp;
}
function dmcIndex() {
  if (_DMC) return _DMC;
  const D = window.DLTV_DMC; if (!D) return new Map();
  _DMC = new Map();
  D.R.forEach(r => { const a = D.A[r[3]] || ['', ''];
    _DMC.set(r[0], { code: r[0], name: r[1], tambon: r[2], amphoe: a[0], province: a[1], parent: D.P[r[4]] || '', affil: r[5] ? 'private' : 'obec', zip: r[6], phone: r[7], target: r[8] }); });
  return _DMC;
}
function dmcGet(code) { return _DMC ? _DMC.get(String(code || '')) || null : null; }
function replaceUrl(code) { const u = CFG.REPLACE_URL || ''; if (!u) return ''; return u + (u.includes('?') ? '&' : '?') + 'school=' + encodeURIComponent(code || ''); }
function surveyUrl(code) { return 'index.html' + (code ? '?code=' + encodeURIComponent(code) : ''); }

/* ดาวน์โหลดไฟล์ PDF ที่ได้จากเซิร์ฟเวอร์ (base64) */
function dlBase64(b64, name) {
  try {
    const bin = atob(b64), u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    const url = URL.createObjectURL(new Blob([u], { type: 'application/pdf' }));
    const a = document.createElement('a'); a.href = url; a.download = name || 'document.pdf';
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    return true;
  } catch (e) { return false; }
}

/* โรงเรียนในทะเบียนที่มีสิทธิ์ขอ TV ทดแทน: ยังเปิดสอน และเป็นเป้าหมายปีในช่วง REPLACE_YEARS อย่างน้อย 1 ปี
   โรงเรียนในทะเบียนที่ไม่เข้าเงื่อนไข (เช่น เป้าหมายปี 2562 อย่างเดียว หรือเลิกสถานศึกษา) ไม่มีสิทธิ์ทั้งสองระบบ */
function repEligible(r) {
  if (!r || r.closed) return false;
  const [a, b] = CFG.REPLACE_YEARS || [2563, 2566];
  return String(r.years || '').split(/[^0-9]+/).map(Number).some(y => y >= a && y <= b);
}
function noRightHtml(r) {
  const [a, b] = CFG.REPLACE_YEARS || [2563, 2566];
  return `<p><b>${esc(r.name || '')}</b><br><span class="muted">อ.${esc(r.amphoe || '-')} จ.${esc(r.province || '-')} · เป็นโรงเรียนเป้าหมายของมูลนิธิ ปี ${esc(String(r.years || '-').replace(/,/g, ', '))}</span></p>
  <p>${r.closed ? 'ทะเบียนระบุสถานะ<b>เลิกสถานศึกษา/โอน</b>' : `โครงการจัดหา TV ทดแทนสำหรับโรงเรียนเป้าหมาย<b>ปี ${a}–${b}</b>`} และโรงเรียนที่เคยได้รับ TV จากมูลนิธิไม่อยู่ในแบบสำรวจเพื่อการจัดสรรอุปกรณ์
  จึง<b>ยังไม่มีสิทธิ์ยื่นทั้งสองระบบ</b>ในรอบนี้</p><p class="muted small">หากข้อมูลไม่ถูกต้อง กรุณาติดต่อมูลนิธิฯ โทร 02 282 6734 ต่อ 1800–1801</p>`;
}
