// The street: real shop windows, side by side, that pass while the page goes down. A finger or the mouse can pull it too.
import { NEGOZI } from './dati.js';
import { apertura } from './orari.js';
export function creaStrada({ $, $$, FERMO }) {
  const sez = $('#via'), strada = $('.strada', sez), fila = $('.fila', sez), porte = $$('.bottega', sez), soglie = $$('.soglia', sez), foto = porte.map((p) => $('.vetro img', p));
  const m = { dist: 0, corsa: 1, top: 0, w: 1, xs: [], x: 0, passo: 0, alto: 0 };
  porte.forEach((p) => { const [aperto, quando] = apertura(NEGOZI[p.dataset.k]), o = $('.r-ora', p); o.textContent = quando; o.classList.toggle('chiuso', !aperto); });
  const clamp = (v) => Math.min(1, Math.max(0, v));
  function muove(y) { // where the street is, and which door one is at (0: still at the title)
    if (FERMO) return false;
    const p = clamp((y - m.top) / m.corsa), prima = m.passo; m.x = p * m.dist;
    fila.style.transform = 'translate3d(' + -m.x + 'px,0,0)';
    foto.forEach((f, i) => { const c = (m.xs[i] - m.x) / m.w - 0.5; if (Math.abs(c) < 0.9) f.style.transform = 'translate3d(' + -c * 9 + '%,0,0) scale(1.2)'; });
    const meta = m.x + m.w * (0.2 + 0.56 * p); let k = 0;
    if (y > m.top + 6) m.xs.forEach((x, i) => { if (!k || Math.abs(x - meta) < Math.abs(m.xs[k - 1] - meta)) k = i + 1; });
    m.passo = k;
    if (k !== prima) porte.forEach((e, i) => e.classList.toggle('qui', i === k - 1));
    return k !== prima;
  }
  // pull the street sideways: the page follows
  let g = null, corre = 0;
  const vai = (y) => scrollTo({ top: Math.min(m.top + m.corsa, Math.max(m.top, y)), behavior: 'instant' });
  if (!FERMO) {
    for (const n of ['pointerdown', 'wheel', 'keydown']) addEventListener(n, () => cancelAnimationFrame(corre), { passive: true, capture: true }); // whatever comes after a push wins over it
    strada.addEventListener('pointerdown', (e) => { if (!e.button) g = { x: e.clientX, y: scrollY, m: 0, v: 0, t: e.timeStamp, u: e.clientX }; });
    addEventListener('pointermove', (e) => {
      if (!g) return;
      const dx = e.clientX - g.x; g.m = Math.max(g.m, Math.abs(dx));
      if (g.m < 8) return;
      strada.classList.add('tirata'); g.v = g.v * 0.6 + 0.4 * ((e.clientX - g.u) / Math.max(1, e.timeStamp - g.t)); g.t = e.timeStamp; g.u = e.clientX; vai(g.y - dx * (m.corsa / m.dist));
    });
    const lascia = (e) => {
      if (!g) return;
      let v = e.type === 'pointerup' && g.m > 8 && e.timeStamp - g.t < 80 ? g.v * 16 : 0, y = scrollY; g = null; setTimeout(() => strada.classList.remove('tirata'));
      const scorre = () => { v *= 0.94; y -= v * (m.corsa / m.dist); vai(y); if (Math.abs(v) > 0.4) corre = requestAnimationFrame(scorre); };
      if (Math.abs(v) > 1) scorre();
    };
    addEventListener('pointerup', lascia); addEventListener('pointercancel', lascia);
    strada.addEventListener('click', (e) => { if (strada.classList.contains('tirata')) { e.preventDefault(); e.stopPropagation(); } }, true);
    strada.addEventListener('dragstart', (e) => e.preventDefault());
    strada.addEventListener('focusin', (e) => { // with the keyboard, the street goes to the door that has the focus
      const p = e.target.closest('.fila>li');
      if (p && e.target.matches(':focus-visible')) vai(m.top + clamp((p.offsetLeft + p.offsetWidth / 2 - m.w / 2) / m.dist) * m.corsa);
    });
  }
  return {
    cielo: (y) => y < m.top + m.corsa + m.alto - 13, // is there still sky under the strip of the clock (12px), while the street leaves?
    misura() {
      if (FERMO) return;
      m.w = strada.clientWidth; m.dist = Math.max(1, fila.scrollWidth - m.w); m.corsa = m.dist; sez.style.height = strada.offsetHeight + m.corsa + 'px'; m.alto = strada.offsetHeight - parseFloat(getComputedStyle(strada, '::after').height);
      m.top = sez.getBoundingClientRect().top + scrollY; m.xs = porte.map((p) => p.offsetLeft + p.offsetWidth / 2); muove(scrollY);
    },
    sale(k) { if (k !== m.k) strada.style.setProperty('--tondo', m.k = k); },
    muove, soglia: () => (m.passo ? soglie[m.passo - 1] : null),
  };
}
