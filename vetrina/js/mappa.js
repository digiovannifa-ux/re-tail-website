// The third postcard: Italy in dots, and the town one writes. Nothing that is typed leaves the page.
import { EN, T } from './dati.js';
import { BASE, src } from './capo.js';
const semplice = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’'`-]/g, ' ').replace(/\s+/g, ' ').trim();
const KM = 1185, RX = 0.845, FISSI = { Bari: [0.72614, 0.57102], Andria: [0.68624, 0.56136] };
const ALTRI = EN ? { Roma: 'Rome', Milano: 'Milan', Napoli: 'Naples', Torino: 'Turin', Firenze: 'Florence', Venezia: 'Venice', Genova: 'Genoa' } : {};

export function mappa({ $, FERMO, ciclo }) {
  const box = $('.mappa'), cv = $('canvas', box), cx = cv.getContext('2d'), campo = $('.tua input'), et = $('.et-tua'), testo = $('.d-testo'), vai = $('.d-vai'), posta = vai.href, palla = new Image();
  const m = { u: 1, x: 0, y: 0, tua: null, eco: 1, r: FERMO ? 1 : 0, vista: false }, altri = new Map(); let xy, nomi, chiavi, sagoma, grana = [], chiesto = false;
  const punto = (i) => [xy[2 * i] * RX, xy[2 * i + 1]], qui = ([a, b]) => [m.x + a * m.u, m.y + b * m.u], km = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) * KM;
  function carica() {
    if (chiesto) return;
    chiesto = true; palla.src = src('ogg/palla'); palla.onload = () => disegna();
    fetch(BASE + 'data/sagoma.txt').then((r) => r.text()).then((s) => { sagoma = new Path2D(s.split('|').map((q) => 'M' + q.replace(' ', 'l') + 'z').join('')); misura(); ciclo.sveglia(); }, () => { chiesto = false; });
    Promise.all([fetch(BASE + 'data/italia.bin').then((r) => r.arrayBuffer()), fetch(BASE + 'data/comuni.txt').then((r) => r.text())]).then(([b, s]) => {
      xy = Float32Array.from(new Uint16Array(b), (v) => v / 50000); nomi = s.split('\n'); chiavi = nomi.map(semplice);
      for (const [suo, nome] of Object.entries(ALTRI)) { const i = nomi.indexOf(suo); if (i >= 0) { nomi[i] = nome; altri.set(semplice(nome), i); } }
      if (campo.value) cerca();
    }, () => { chiesto = false; });
  }
  function misura() {
    const W = box.clientWidth, H = box.clientHeight; if (!W) return;
    m.d = Math.min(2, devicePixelRatio || 1); cv.width = W * m.d; cv.height = H * m.d; m.W = W; m.H = H; m.u = Math.min((H * 0.92) / 1.093, (W * 0.9) / 0.83); m.x = (W - 0.85 * m.u) / 2; m.y = (H - 1.093 * m.u) / 2; m.b = H * 0.032;
    if (!sagoma) return;
    const passo = 0.0225; grana = []; cx.setTransform(1, 0, 0, 1, 0, 0); for (let j = 0, b = passo / 2; b < 1.1; b += passo * 0.866, j++) for (let a = j % 2 ? passo / 2 : 0; a < 0.88; a += passo) if (cx.isPointInPath(sagoma, a * 2000, b * 2000)) grana.push(a, b);
    m.g = passo * m.u * 0.34; disegna(); scritta();
  }
  const biglia = (x, y, r) => { cx.fillStyle = 'rgba(15,34,38,.3)'; cx.beginPath(); cx.arc(x + r * 0.25, y + r * 0.5, r, 0, 7); cx.fill(); if (palla.complete && palla.naturalWidth) cx.drawImage(palla, x - r, y - r, 2 * r, 2 * r); };
  function disegna() {
    if (!grana.length) return;
    cx.setTransform(m.d, 0, 0, m.d, 0, 0); cx.clearRect(0, 0, m.W, m.H); cx.fillStyle = '#D5EBDF'; cx.beginPath();
    for (let i = 0; i < grana.length; i += 2) {
      const a = grana[i], b = grana[i + 1], l = Math.hypot(a - FISSI.Bari[0], b - FISSI.Bari[1]), R = m.r * 1.45; if (l > R) continue;
      const k = Math.min(1, (R - l) / 0.2); let z = m.g * k * (1 + Math.sin(k * Math.PI) * 0.85);
      if (m.tua && m.eco > 0 && m.eco < 1) { const q = Math.abs(Math.hypot(a - m.tua[0], b - m.tua[1]) - m.eco * 0.5) / 0.06; if (q < 1) z *= 1 + (1 - q) * (1 - m.eco); }
      const x = m.x + a * m.u, y = m.y + b * m.u; cx.moveTo(x + z, y); cx.arc(x, y, z, 0, 7);
    }
    cx.fill(); for (const c of ['Andria', 'Bari']) biglia(...qui(FISSI[c]), m.b * 0.8);
    if (m.tua) { const [x, y] = qui(m.tua), q = Math.min(1, (m.eco + 0.4) / 0.4); biglia(x, y - (1 - q * q) * m.H, m.b * 1.35); }
  }
  function scritta() { if (!m.tua) { et.textContent = ''; return; } const [x, y] = qui(m.tua), l = et.offsetWidth, h = et.offsetHeight, su = y > h * 2; et.style.transform = 'translate(' + Math.max(4, Math.min(m.W - l - 4, x - l / 2)) + 'px,' + (su ? y - h - m.b * 1.9 : y + m.b * 1.9) + 'px)'; }
  ciclo.aggiungi((dt) => {
    if (!m.vista || !sagoma) return false;
    let vivo = false; if (m.r < 1) { m.r = Math.min(1, m.r + dt / 1.5); vivo = true; } if (m.eco < 1) { m.eco = Math.min(1, m.eco + dt / 0.9); vivo = true; }
    if (vivo) disegna(); return vivo;
  });
  const esatta = (q) => altri.get(q) ?? chiavi.indexOf(q);
  function cerca() {
    const q = semplice(campo.value), prima = m.i; let i = -1;
    if (chiavi && q) { i = esatta(q); if (i < 0 && q.length > 2) i = [...altri].find(([c]) => c.startsWith(q))?.[1] ?? chiavi.findIndex((c) => c.startsWith(q)); }
    m.i = i; let detto = T.base, dice = T.chiediTua, porta = posta; m.tua = null;
    if (i >= 0) {
      const nome = nomi[i], k = punto(i), a = km(k, FISSI.Andria), b = km(k, FISSI.Bari), d = Math.round(Math.min(a, b)); m.tua = k;
      detto = d < 2 ? T.siamo(nome) : d <= 30 ? T.vicina(nome, d, a < b ? 'Andria' : 'Bari') : T.nonAncora(nome); if (nome.length < 17) dice = T.chiedi(nome); porta = 'mailto:info@re-tail.it?subject=' + encodeURIComponent(T.oggetto(nome));
    } else if (q.length > 2 && chiavi) detto = T.ignota;
    testo.textContent = detto; vai.textContent = dice; vai.href = porta; et.textContent = i >= 0 ? nomi[i] : '';
    if (i !== prima) { m.eco = i < 0 || FERMO ? 1 : -0.4; m.r = Math.max(m.r, 0.99); } disegna(); scritta(); ciclo.sveglia();
  }
  const chiudi = () => { if (chiavi && campo.value && m.i >= 0) { campo.value = nomi[m.i]; cerca(); } };
  campo.addEventListener('focus', carica); campo.addEventListener('input', cerca); campo.addEventListener('blur', chiudi); campo.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); chiudi(); campo.blur(); } });
  new IntersectionObserver((l) => { const e = l[l.length - 1]; m.vista = e.isIntersecting; if (m.vista) { carica(); ciclo.sveglia(); } }).observe(box);
  return { misura };
}
