// The pink wall: columns of pieces printed in dots, that slide in opposite directions. A lens gives them their colours back:
// it follows the pointer or the finger, and wanders by itself when nobody moves it.
import { CAPI } from './dati.js';
import { src } from './capo.js';
const QUALI = ['maglione', 'abito', 'giacca', 'scarpe', 'denim', 'dolcevita'];

export function retino({ $, FERMO, ciclo }) {
  const casa = $('.manifesto'), cv = $('.retino'), cx = cv.getContext('2d'), palla = new Image(); palla.src = src('ogg/palla');
  const m = { W: 0, H: 0, d: 1, vista: false, t: 0, x: 0, y: 0, vx: 0, vy: 0, dito: 0, r: 0, g: 0 }; let foto = [], punti = [];
  const carica = () => Promise.all(QUALI.map((k) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src('pezzi/' + CAPI.find((c) => c.k === k).k); }))).then((l) => { foto = l.filter(Boolean); misura(); });
  // a photo turned into dots: the darker, the bigger; what is light becomes white dots
  function stampa(img, w, h, k) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0, w, h); const p = g.getImageData(0, 0, w, h).data; g.clearRect(0, 0, w, h);
    for (let y = 0; y < h; y += k) for (let x = 0; x < w; x += k) {
      const i = (Math.min(h - 1, y + (k >> 1)) * w + Math.min(w - 1, x + (k >> 1))) * 4; if (p[i + 3] < 120) continue;
      const l = (0.3 * p[i] + 0.59 * p[i + 1] + 0.11 * p[i + 2]) / 255, scuro = l < 0.62;
      g.fillStyle = scuro ? '#11110F' : '#fff'; g.beginPath(); g.arc(x + k / 2, y + k / 2, k * (scuro ? 0.24 + 0.42 * (1 - l / 0.62) : 0.2 + 0.4 * (l - 0.62) / 0.38), 0, 7); g.fill();
    }
    return c;
  }
  function misura() {
    m.d = Math.min(2, devicePixelRatio || 1); m.W = cv.clientWidth; m.H = cv.clientHeight; if (!m.W || !foto.length) return;
    cv.width = m.W * m.d; cv.height = m.H * m.d; m.col = m.W < m.H ? 3 : 6; m.cw = m.W / m.col; m.ch = m.cw * 1.12;
    punti = foto.map((i) => { const s = Math.min((m.cw * 0.8) / i.width, (m.ch * 0.86) / i.height), w = Math.round(i.width * s * m.d), h = Math.round(i.height * s * m.d); return { i, w: w / m.d, h: h / m.d, c: stampa(i, w, h, Math.max(3, Math.round((m.cw * m.d) / 62))) }; });
    m.R = Math.min(m.W, m.H) * (m.W < m.H ? 0.24 : 0.19); if (!m.dito) { m.x = m.W * 0.8; m.y = m.H * 0.3; } disegna();
  }
  function giro(f) { // every piece in sight
    const n = foto.length;
    for (let c = 0; c < m.col; c++) {
      const verso = c % 2 ? -1 : 1, s = m.t * 16 * verso + m.scorri * verso, k0 = Math.floor(s / m.ch), y0 = s - k0 * m.ch;
      for (let j = -1; j * m.ch < m.H + m.ch; j++) { const q = ((((j - k0) * 2 + c * 5) % n) + n) % n, p = punti[q]; f(p, (c + 0.5) * m.cw - p.w / 2, y0 + (j + 0.5) * m.ch - p.h / 2); }
    }
  }
  function disegna() {
    if (!punti.length) return;
    cx.setTransform(m.d, 0, 0, m.d, 0, 0); cx.clearRect(0, 0, m.W, m.H); cx.globalAlpha = 0.72; giro((p, x, y) => cx.drawImage(p.c, x, y, p.w, p.h)); cx.globalAlpha = 1;
    const r = m.R * m.r; if (r < 2) return;
    cx.save(); cx.shadowColor = 'rgba(80,10,50,.4)'; cx.shadowBlur = 34; cx.shadowOffsetY = 14; cx.beginPath(); cx.arc(m.x, m.y, r, 0, 7); cx.fillStyle = '#fff'; cx.fill(); cx.restore();
    cx.save(); cx.beginPath(); cx.arc(m.x, m.y, r, 0, 7); cx.clip(); cx.fillStyle = '#E8F5EE'; cx.fillRect(m.x - r, m.y - r, 2 * r, 2 * r);
    const z = 1.12; cx.translate(m.x, m.y); cx.scale(z, z); cx.translate(-m.x, -m.y); giro((p, x, y) => { if (Math.abs(x + p.w / 2 - m.x) < r + p.w && Math.abs(y + p.h / 2 - m.y) < r + p.h) cx.drawImage(p.i, x, y, p.w, p.h); }); cx.restore();
    cx.beginPath(); cx.arc(m.x, m.y, r, 0, 7); cx.lineWidth = Math.max(5, r * 0.055); cx.strokeStyle = '#fff'; cx.stroke();
    const a = 0.8, b = r * 0.17; if (palla.complete) cx.drawImage(palla, m.x + Math.cos(a) * r - b, m.y + Math.sin(a) * r - b, 2 * b, 2 * b);
  }
  m.scorri = 0;
  ciclo.aggiungi((dt) => {
    if (!m.vista || FERMO) return false;
    m.t += dt; m.dito = Math.max(0, m.dito - dt); const q = casa.getBoundingClientRect(); m.scorri = -q.top * 0.12;
    const u = m.t * 0.42, largo = m.W > m.H, tx = m.dito ? m.vx : m.W * (0.5 + (largo ? 0.4 : 0.32) * Math.cos(u)), ty = m.dito ? m.vy : m.H * (0.53 + (largo ? 0.27 : 0.33) * Math.sin(u * (largo ? 1.7 : 1)));
    const f = Math.min(1, dt * (m.dito ? 12 : 2.2)); m.x += (tx - m.x) * f; m.y += (ty - m.y) * f; m.r += (1 - m.r) * Math.min(1, dt * 4);
    disegna(); return true;
  });
  const dito = (e) => { const r = cv.getBoundingClientRect(); m.vx = e.clientX - r.left; m.vy = e.clientY - r.top; m.dito = e.pointerType === 'mouse' ? 2.5 : 1.6; };
  casa.addEventListener('pointermove', dito); casa.addEventListener('pointerdown', dito);
  let chiesto = false;
  new IntersectionObserver((l) => { const e = l[l.length - 1]; m.vista = e.isIntersecting; if (m.vista) { if (!chiesto) { chiesto = true; carica().then(() => ciclo.sveglia()); } ciclo.sveglia(); } }, { rootMargin: '30%' }).observe(casa);

  // the sentence lights up word by word
  const t = $('.parole'), poi = $('.poi');
  const nodi = [];
  for (const n of [...t.childNodes]) n.replaceWith(...n.textContent.split(/(\s+)/).filter(Boolean).map((w) => { if (!w.trim()) return ' '; const s = document.createElement('span'); s.className = 'p' + (n.nodeName === 'B' ? ' g' : ''); s.textContent = w; nodi.push(s); return s; }));
  return {
    misura,
    scorri() { const r = casa.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * 0.35 - r.top) / (r.height - innerHeight * 0.75))), n = FERMO ? 99 : Math.round(p * 1.5 * nodi.length); nodi.forEach((e, i) => e.classList.toggle('on', i < n)); poi.classList.toggle('on', FERMO || p > 0.68); },
  };
}
