// Today, or with Re·Tail: the same town, and a line to drag between the two. Today one walks to three stores for nothing and
// misses the right one, round the corner; with Re·Tail one goes straight there.
import { T } from './dati.js';
import { src } from './capo.js';
// streets and stores of the picture (img/citta.webp), in its own points
const L = 2200, A = 1048, p = (x, y) => [x * L, y * A];
const VIA = [p(0.3618, 0.8291), p(0.4284, 0.6616), p(0.3517, 0.5692), p(0.4234, 0.6806), p(0.5051, 0.7539), p(0.5818, 0.8463), p(0.679, 0.6022), p(0.6023, 0.5098)];
const DRITTA = [p(0.3618, 0.8291), p(0.4284, 0.6616), p(0.5256, 0.4175), p(0.4489, 0.3251)];
const NO = [[2, p(0.38, 0.4569)], [4, p(0.5334, 0.6417)], [7, p(0.6306, 0.3975)]], GIUSTO = p(0.4772, 0.2028);
const NS = 'http://www.w3.org/2000/svg';
const crea = (n, a, dove) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); dove.append(e); return e; };
function strada(P, r) { // the corners are rounded
  let d = 'M' + P[0];
  for (let i = 1; i < P.length - 1; i++) {
    const [a, b, c] = [P[i - 1], P[i], P[i + 1]], u = Math.hypot(b[0] - a[0], b[1] - a[1]), v = Math.hypot(c[0] - b[0], c[1] - b[1]), q = Math.min(r, u / 2.2, v / 2.2);
    d += 'L' + [b[0] - ((b[0] - a[0]) / u) * q, b[1] - ((b[1] - a[1]) / u) * q] + 'Q' + b + ' ' + [b[0] + ((c[0] - b[0]) / v) * q, b[1] + ((c[1] - b[1]) / v) * q];
  }
  return d + 'L' + P[P.length - 1];
}

export function confronto({ $, FERMO, ciclo }) {
  const box = $('.cfr'), tira = $('.tira-c', box), tasti = [...document.querySelectorAll('.scelta [data-c]')], svg = [$('.oggi', box), $('.retail', box)];
  const m = { x: 100, meta: null, vista: false, iniziato: false, toccato: false, cammina: [0, 0], va: null, t: 0 };
  function percorso(s, P, cls, n) {
    const id = 'velo-' + n, d = strada(P, n ? 60 : 46), v = crea('mask', { id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: L, height: A }, s), scopre = crea('path', { d, class: 'cieco' }, v);
    const l = scopre.getTotalLength(); scopre.style.strokeDasharray = l + ' ' + l; const g = crea('g', { mask: 'url(#' + id + ')' }, s); crea('path', { d, class: cls }, g);
    crea('circle', { cx: P[0][0], cy: P[0][1], r: 15, fill: '#fff', stroke: n ? '#E30A45' : '#3B3F40', 'stroke-width': 9 }, s);
    return { scopre, l, segni: [], tu: null };
  }
  const via = [percorso(svg[0], VIA, 'passi-o', 0), percorso(svg[1], DRITTA, 'passi-r', 1)];
  // where along the way every store is
  const quanto = (k, q) => { const { scopre, l } = via[k]; let m1 = 1e9, s = 0; for (let i = 0; i <= 200; i++) { const a = scopre.getPointAtLength((l * i) / 200), z = Math.hypot(a.x - q[0], a.y - q[1]); if (z < m1) { m1 = z; s = i / 200; } } return s; };
  const fumetto = (s, [x, y], fondo, testo, w) => { const g = crea('g', { class: 'segno' }, s); crea('path', { d: 'M' + (x - 16) + ' ' + (y - 30) + 'L' + x + ' ' + (y - 4) + 'L' + (x + 16) + ' ' + (y - 30) + 'z', fill: fondo }, g); crea('rect', { x: x - w / 2, y: y - 98, width: w, height: 72, rx: 36, fill: fondo }, g); if (testo) { const t = crea('text', { x, y: y - 50, fill: '#fff' }, g); t.textContent = testo; } return g; };
  for (const [i, q] of NO) { const g = fumetto(svg[0], q, '#3B3F40', '', 72), [x, y] = [q[0], q[1] - 62]; crea('path', { d: 'M' + (x - 14) + ' ' + (y - 14) + 'l28 28m0-28l-28 28', stroke: '#fff', 'stroke-width': 8, 'stroke-linecap': 'round' }, g); via[0].segni.push([quanto(0, VIA[i]), g]); }
  via[0].segni.push([1.12, fumetto(svg[0], GIUSTO, '#8A8578', T.era, 190)]);
  via[1].segni.push([0.985, fumetto(svg[1], GIUSTO, '#D75BA0', T.qui, 190)]);
  via.forEach((v, k) => { v.tu = crea('image', { href: src('ogg/palla'), width: 74, height: 74 }, svg[k]); });
  function passo(k, q) { // the walk, from 0 to 1 (and a little more, for what one finds out later)
    const v = via[k], u = Math.min(1, q), a = v.scopre.getPointAtLength(v.l * u); m.cammina[k] = q;
    v.scopre.style.strokeDashoffset = v.l * (1 - u); v.tu.setAttribute('x', a.x - 37); v.tu.setAttribute('y', a.y - 52); for (const [s, g] of v.segni) g.classList.toggle('on', q >= s - 0.004);
  }
  function linea(x) {
    m.x = x; box.style.setProperty('--x', x + '%'); const con = x < 50; box.classList.toggle('oggi', !con); box.classList.toggle('adesso', con);
    tasti.forEach((b) => b.classList.toggle('on', (b.dataset.c === 'con') === con)); if (document.activeElement !== tira) tira.value = x;
  }
  const DURA = [4.6, 2.1], orlo = () => (box.querySelector('.taglio img').offsetWidth / 2 / box.offsetWidth) * 100 + 0.6; // the ball never leaves the picture

  function parti(k) { m.va = k; m.t = 0; passo(k, 0); ciclo.sveglia(); }
  function vai(k) { // to one side or the other, and there the walk starts
    m.meta = k ? orlo() : 100 - orlo(); if (FERMO) { linea(m.meta); passo(0, 1.2); passo(1, 1); return; }
    m.poi = k; m.va = null; passo(k, 0); ciclo.sveglia();
  }
  ciclo.aggiungi((dt) => {
    if (!m.vista) return false;
    let vivo = false;
    if (m.meta !== null) { const d = m.meta - m.x; if (Math.abs(d) < 0.15) { linea(m.meta); m.meta = null; if (m.poi !== undefined) { parti(m.poi); m.poi = undefined; } } else linea(m.x + d * Math.min(1, dt * 5.5)); vivo = true; }
    if (m.va !== null) {
      m.t += dt; const u = m.t / DURA[m.va], q = u < 1 ? (u * u * (3 - 2 * u)) * 0.45 + u * 0.55 : 1 + (u - 1); passo(m.va, q); vivo = true;
      if (q > (m.va ? 1.05 : 1.5)) { const k = m.va; m.va = null; if (!k && !m.toccato) vai(1); }
    }
    return vivo;
  });
  tasti.forEach((b) => b.addEventListener('click', () => { m.toccato = true; vai(b.dataset.c === 'con' ? 1 : 0); }));
  tira.addEventListener('input', () => { if (!m.toccato || m.va !== null) { m.toccato = true; m.va = null; m.poi = undefined; passo(0, 1.2); passo(1, 1); } m.meta = null; linea(Math.max(orlo(), Math.min(100 - orlo(), +tira.value))); });
  new IntersectionObserver((l) => { const e = l[l.length - 1]; m.vista = e.isIntersecting; if (m.vista) ciclo.sveglia(); }).observe(box);
  new IntersectionObserver((l, o) => { const e = l[l.length - 1]; if (!e.isIntersecting) return; o.disconnect(); if (FERMO) { linea(orlo()); passo(0, 1.2); passo(1, 1); } else parti(0); }, { threshold: 0.45 }).observe(box);
  linea(100 - orlo()); passo(0, FERMO ? 1.2 : 0); passo(1, FERMO ? 1 : 0);
}
