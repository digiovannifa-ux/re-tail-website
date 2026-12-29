// The wall of the towns: Italy in dots, that swell where one passes. The reader writes a town and the ball lands on it.
// Nothing that is typed leaves the page.
import { T, CASA } from './testi.js';
const semplice = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’'`-]/g, ' ').replace(/\s+/g, ' ').trim();
const KM = 1185, RX = 0.845; // kilometres in a unit of the map; the width of its square
const FISSI = { Bari: [0.72614, 0.57102], Andria: [0.68624, 0.56136] };

export function creaMappa({ $, FERMO, toccato, cambia }) {
  const box = $('.mappa'), cv = $('canvas', box), cx = cv.getContext('2d'), pillola = $('.campo'), campo = $('.campo input'), misura = $('.campo span'), testo = $('.d-testo'), vai = $('.d-vai');
  const casa = pillola.closest('.frase'), dito = matchMedia('(max-aspect-ratio:1/1) and (pointer:coarse)'); // where every swipe lands on a sentence
  const et = { bari: $('.et-bari'), andria: $('.et-andria'), tua: $('.et-tua') }, palla = new Image();
  const m = { u: 1, x: 0, y: 0, r: 0, t: -0.25, eco: 1, tua: -1, w: 0, h: 0, dpr: 1, g: 1, b: 8, f: [0, 0, 0], fv: [0, 0], ft: 0 }, base = testo.textContent, chiedi = vai.textContent, posta = vai.href;
  const altri = new Map(); let xy, nomi, chiavi, chiesto, sagoma, grana = [], gira = 0, prima = 0;
  const p = (i) => [xy[2 * i] * RX, xy[2 * i + 1]], qui = ([a, b]) => [m.x + a * m.u, m.y + b * m.u];
  const km = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) * KM;

  function carica() {
    if (chiesto) return;
    chiesto = true; palla.src = CASA + 'img/ogg/palla.webp'; palla.onload = () => { if (m.r >= 1) disegna(); };
    fetch(CASA + 'data/sagoma.txt').then((r) => r.text()).then((s) => { sagoma = new Path2D(s.split('|').map((q) => 'M' + q.replace(' ', 'l') + 'z').join('')); semina(); if (m.r) accendi(); }, () => { chiesto = false; });
    Promise.all([fetch(CASA + 'data/italia.bin').then((r) => r.arrayBuffer()), fetch(CASA + 'data/comuni.txt').then((r) => r.text())]).then(([b, s]) => {
      xy = Float32Array.from(new Uint16Array(b), (v) => v / 50000); nomi = s.split('\n'); chiavi = nomi.map(semplice);
      for (const [suo, nome] of Object.entries(T.citta)) { const i = nomi.indexOf(suo); if (i >= 0) { nomi[i] = nome; altri.set(semplice(nome), i); } } // Rome is Roma
      if (campo.value) cerca();
    }, () => { chiesto = false; });
  }
  function semina() { // the dots that fall inside Italy
    if (!sagoma) return;
    const passo = Math.max(0.0128, 5.2 / m.u); grana = []; m.g = passo * m.u * 0.33; cx.setTransform(1, 0, 0, 1, 0, 0);
    for (let j = 0, b = passo / 2; b < 1.1; b += passo * 0.866, j++) for (let a = j % 2 ? passo / 2 : 0; a < 0.88; a += passo) if (cx.isPointInPath(sagoma, a * 2000, b * 2000)) grana.push(a, b);
  }

  function disegna() {
    const d = m.dpr; cx.setTransform(d, 0, 0, d, 0, 0); cx.clearRect(0, 0, m.w, m.h);
    if (!grana.length) return;
    const [bx, by] = FISSI.Bari, R = m.r * 1.45, [fx, fy, ff] = m.f, tua = m.tua >= 0 && xy ? p(m.tua) : null, tau = Math.PI * 2, max = m.g * 1.85;
    cx.fillStyle = '#fff'; cx.beginPath();
    for (let i = 0; i < grana.length; i += 2) {
      const a = grana[i], b = grana[i + 1], l = Math.hypot(a - bx, b - by);
      if (l > R) continue;
      const k = Math.min(1, (R - l) / 0.2); let z = m.g * k * (1 + Math.sin(k * Math.PI) * 0.85);
      if (ff > 0.01) { const q = Math.hypot(a - fx, b - fy) / 0.1; if (q < 1) z *= 1 + ff * 0.9 * (1 - q * q) ** 2; }
      if (tua && m.eco < 1) { const q = Math.abs(Math.hypot(a - tua[0], b - tua[1]) - m.eco * 0.55) / 0.05; if (q < 1) z *= 1 + (1 - q) * 0.95 * (1 - m.eco); }
      z = Math.min(z, max); const x = m.x + a * m.u, y = m.y + b * m.u; cx.moveTo(x + z, y); cx.arc(x, y, z, 0, tau);
    }
    cx.fill();
    if (tua) {
      const [x, y] = qui(tua), [ax, ay] = qui(FISSI[m.vicina]);
      cx.strokeStyle = '#0F2226'; cx.lineWidth = m.b * 0.24; cx.lineCap = 'round'; cx.setLineDash([m.b * 0.01, m.b * 0.62]);
      cx.beginPath(); cx.moveTo(ax, ay); cx.quadraticCurveTo((ax + x) / 2 + (y - ay) * 0.16, (ay + y) / 2 - Math.abs(x - ax) * 0.16 - m.u * 0.02, x, y); cx.stroke(); cx.setLineDash([]);
    }
    for (const c of ['Andria', 'Bari']) biglia(...qui(FISSI[c]), m.b * Math.min(1, m.r * 6));
  }
  function biglia(x, y, r) {
    const o = cx.createRadialGradient(x + r * 0.25, y + r * 0.6, r * 0.2, x + r * 0.25, y + r * 0.6, r * 1.5); o.addColorStop(0, 'rgba(15,34,38,.42)'); o.addColorStop(1, 'rgba(15,34,38,0)');
    cx.fillStyle = o; cx.beginPath(); cx.arc(x + r * 0.25, y + r * 0.6, r * 1.5, 0, 7); cx.fill();
    if (palla.complete && palla.naturalWidth) cx.drawImage(palla, x - r, y - r, 2 * r, 2 * r);
  }
  function scritte() {
    const r = m.b, a = qui(FISSI.Bari), b = qui(FISSI.Andria), yb = a[1] - m.riga * 0.55, ya = Math.min(b[1] - r * 1.5 - m.riga * 0.5, yb - m.riga * 1.1);
    const metti = (el, x, y, qx, qy) => { el.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(' + qx + '%,' + qy + '%)'; };
    metti(et.bari, a[0] + r * 1.55, yb, 0, -50); // on the sea, clear of the coast that goes down to Lecce
    const q = m.tua >= 0 ? qui(p(m.tua)) : [-1e4, 0]; let xa = b[0] - r * 0.4;
    if (Math.abs(q[1] - ya) < m.riga * 0.55 + r && Math.abs(q[0] - xa) < m.riga * 1.5) xa = Math.max(xa, q[0] + r * 1.7); // a town of the Gargano pushes the name of Andria aside
    metti(et.andria, xa, ya, 0, -50);
    et.tua.textContent = m.tua >= 0 ? nomi[m.tua] : '';
    if (m.tua < 0) return;
    const l = et.tua.offsetWidth, h = et.tua.offsetHeight, basso = Math.max(q[1], a[1], b[1]) + h * 0.75 + r, qua = Math.min(Math.hypot(q[0] - a[0], q[1] - a[1]), Math.hypot(q[0] - b[0], q[1] - b[1])) < m.u * 0.06;
    let x = q[0] - l / 2, y = q[1] - h * 0.5 - r * 1.7; // over the town
    if (qua) { x = q[0] - l * 0.8; y = basso; } else if (q[1] > a[1] - m.u * 0.02 && q[1] + h + r * 2.4 < m.y1) y = q[1] + h * 0.5 + r * 1.7; // under it when Bari and Andria are above
    const ax = xa, ay = ya, z = h / 2 + m.riga * 0.55; // the name of Andria stays readable
    if (Math.abs(y - ay) < z && x + l > ax - m.riga * 0.4 && x < ax + et.andria.offsetWidth) x = ax - l - m.riga * 0.4;
    metti(et.tua, Math.min(m.x1 - l, Math.max(m.x0, x)), y, 0, -50);
  }
  function giro(t) {
    const d = Math.min(0.05, (t - prima) / 1000); prima = t; let vivo = false;
    if (m.r < 1) { m.t += d; m.r = 1 - (1 - Math.min(1, Math.max(0.0001, m.t / 1.6))) ** 2; vivo = true; }
    if (m.eco < 1) { m.eco = Math.min(1, m.eco + d / 0.9); vivo = true; }
    const q = Math.min(1, d * 11); m.f[0] += (m.fv[0] - m.f[0]) * q; m.f[1] += (m.fv[1] - m.f[1]) * q; m.f[2] += (m.ft - m.f[2]) * q * 0.7;
    if (Math.abs(m.ft - m.f[2]) > 0.01 || (m.ft && Math.hypot(m.fv[0] - m.f[0], m.fv[1] - m.f[1]) > 0.0008)) vivo = true;
    disegna(); gira = vivo ? requestAnimationFrame(giro) : 0;
  }
  const muovi = () => { if (!gira) { prima = performance.now(); gira = requestAnimationFrame(giro); } };
  function accendi() {
    carica(); m.r = m.r || 0.0001;
    if (!sagoma) return;
    scritte();
    if (FERMO || m.r >= 1) { m.r = 1; disegna(); return; }
    muovi();
  }

  function stringi() { // a long name gets smaller letters instead of running off the page
    pillola.style.fontSize = '';
    const c = pillola.closest('.frase'), k = getComputedStyle(c), largo = c.clientWidth - parseFloat(k.paddingLeft) - parseFloat(k.paddingRight), w = pillola.offsetWidth * 1.04;
    if (w > largo) pillola.style.fontSize = largo / w + 'em';
  }
  const esatta = (q) => altri.get(q) ?? chiavi.indexOf(q);
  function cerca() {
    const v = campo.value, q = semplice(v), prima = m.tua;
    misura.textContent = v || campo.placeholder; stringi();
    let i = -1;
    if (chiavi && q) { i = esatta(q); if (i < 0 && q.length > 2) i = [...altri].find(([c]) => c.startsWith(q))?.[1] ?? chiavi.findIndex((c) => c.startsWith(q)); }
    m.tua = i;
    let detto = base, dice = chiedi, porta = posta;
    if (i >= 0) {
      const nome = nomi[i], k = p(i), b = km(k, FISSI.Bari), a = km(k, FISSI.Andria), d = Math.round(Math.min(a, b)), gia = d < 2;
      m.vicina = a < b ? 'Andria' : 'Bari';
      if (gia) m.tua = -1;
      detto = gia ? T.siamo(nome) : d <= 30 ? T.vicina(nome, d, m.vicina) : T.nonAncora(nome);
      dice = d <= 30 ? T.apri : nome.length > 16 ? chiedi : T.chiedi(nome);
      porta = d <= 30 ? 'https://app.re-tail.it' : 'mailto:info@re-tail.it?subject=' + encodeURIComponent(T.oggetto(nome));
    } else if (q.length > 2 && chiavi) detto = T.sconosciuta;
    testo.textContent = detto; vai.textContent = dice; vai.href = porta;
    if (m.tua !== prima) m.eco = m.tua < 0 || FERMO ? 1 : -0.35;
    if (m.r >= 1) { scritte(); if (FERMO) disegna(); else muovi(); }
    cambia(m.tua !== prima);
  }
  const chiudi = () => { if (chiavi && campo.value) { const q = semplice(campo.value); let i = esatta(q); if (i < 0) i = m.tua; if (i >= 0) { campo.value = nomi[i]; cerca(); } } };
  campo.addEventListener('focus', () => { toccato(); carica(); });
  campo.addEventListener('input', cerca);
  campo.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); chiudi(); campo.blur(); } });
  campo.addEventListener('blur', () => {
    chiudi();
    if (!dito.matches) return;
    setTimeout(() => { // the keyboard had pushed the page up: back to the sentence, and the ball lands again now that the map is in sight
      if (campo === document.activeElement || Math.abs(casa.getBoundingClientRect().top) > innerHeight * 0.6) return;
      casa.scrollIntoView({ behavior: FERMO ? 'instant' : 'smooth', block: 'start' });
      if (m.tua >= 0 && !FERMO) { m.eco = -0.35; muovi(); cambia(true); }
    }, 320);
  });

  return {
    misura(W, H, P, REM, UP, alto) {
      m.w = W; m.h = H; m.riga = (UP ? 1.05 : 1.5) * REM; m.b = (UP ? 0.36 : 0.72) * REM; m.dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * m.dpr; cv.height = H * m.dpr;
      const su = (UP ? 4 : 5.4) * REM, giu = alto - (UP ? 1 : 2.4) * REM;
      m.x0 = P.x + 0.8 * REM; m.x1 = P.x + P.w - 0.8 * REM; m.y1 = alto;
      m.u = Math.min((giu - su) / 1.093, (P.w * 0.88) / 0.83);
      m.x = P.x + (P.w - 0.85 * m.u) / 2; m.y = su + (giu - su - 1.093 * m.u) / 2 - 0.01 * m.u;
      stringi(); semina();
      if (m.r && sagoma) { if (!gira) m.r = 1; disegna(); scritte(); }
    },
    dove: (c) => qui(FISSI[c]),
    tua: () => (m.tua >= 0 && xy ? qui(p(m.tua)) : null), // where the ball lands
    raggio: () => m.b,
    punta(x, y) { // the pointer, in the measures of the stage
      const a = (x - m.x) / m.u, b = (y - m.y) / m.u, su = a > -0.05 && a < 0.95 && b > -0.05 && b < 1.15;
      if (!sagoma || FERMO || (!su && !m.ft)) return;
      if (su && m.f[2] < 0.05) { m.f[0] = a; m.f[1] = b; }
      m.fv = [a, b]; m.ft = su ? 1 : 0; muovi();
    },
    accendi, carica,
  };
}
