// The rail of the beginning: the pieces slide on their balls, swing, and go through the phone, that shows them on its own
// ground. Drag it, tap a piece, or leave it alone: it goes on by itself until somebody touches it.
import { CAPI, RAGGI, T } from './dati.js';
import { fai } from './capo.js';
import S, { ascolta, cambia, km } from './stato.js';
const N = CAPI.length;

export function stender({ $, $$, FERMO, ciclo }) {
  const casa = $('.scena'), fuori = $('.stender'), lente = $('.lente'), tel = $('#tel-0'), scritta = $('.esito-r');
  const m = { x: 0, v: 0, verso: 0, tira: null, REM: 16, passo: 0, k: 1, giro: -3, vista: true, libero: true, meta: null };
  const capi = CAPI.map((c, i) => ({ c, i, a: 0, w: 0, f: 5.2 + (i % 3) * 0.35 }));
  const mano = document.createElement('i'); mano.className = 'mano'; fuori.before(mano);

  const giro = () => N * m.passo, qui = (i) => { const x = ((((i * m.passo - m.x) % giro()) + giro()) % giro()); return x > giro() / 2 ? x - giro() : x; };
  const vicino = () => ((Math.round(m.x / m.passo) % N) + N) % N;
  function metti() {
    const V = innerWidth / 2 + 11 * m.REM, D = 20 * m.REM;
    for (const p of capi) {
      const x = qui(p.i), q = 'translate3d(' + x.toFixed(2) + 'px,0,0) rotate(' + p.a.toFixed(3) + 'deg)', a = Math.abs(x) < V, b = Math.abs(x) < D;
      p.el[0].style.visibility = a ? '' : 'hidden'; p.el[1].style.visibility = b ? '' : 'hidden';
      if (a) p.el[0].style.transform = q;
      if (b) p.el[1].style.transform = q;
    }
    tel.style.setProperty('--gt', m.giro.toFixed(2) + 'deg');
  }
  let vestito = '';
  function veste() { // the measures follow the window; a phone gets smaller pieces, closer to each other
    m.REM = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const su = innerWidth <= innerHeight; m.k = su ? 0.8 : 1; m.passo = (su ? 16.5 : 21.5) * m.REM;
    if (vestito !== '' + su) {
      vestito = '' + su; lente.innerHTML = '<i class="asta"></i>'; fuori.querySelectorAll('.capo').forEach((e) => e.remove());
      for (const p of capi) { p.el = [fai(p.c, p.c.W * m.k, 0.8 * m.k), fai(p.c, p.c.W * m.k, 0.8 * m.k, false)]; fuori.append(p.el[0]); lente.append(p.el[1]); }
    }
    m.x = m.verso = S.capo * m.passo; m.v = 0; metti();
  }
  function vai(i) { // the shortest way round
    let k = (((i * m.passo - m.x) % giro()) + giro()) % giro(); if (k > giro() / 2) k -= giro();
    m.verso = m.x + k; m.meta = i;
    if (FERMO) { m.x = m.verso; metti(); } else ciclo.sveglia();
  }
  ciclo.aggiungi((dt) => {
    if (!m.vista) return false;
    const v0 = m.v;
    if (m.tira) { const nv = (m.tira.x - m.x) / Math.max(dt, 0.008); m.x = m.tira.x; m.v = m.v * 0.6 + nv * 0.4; } else { m.v += ((m.verso - m.x) * 34 - m.v * 10.5) * dt; m.x += m.v * dt; }
    const acc = Math.max(-560, Math.min(560, (m.v - v0) / Math.max(dt, 0.008) / m.REM));
    let vivo = !!m.tira || Math.abs(m.verso - m.x) > 0.3 || Math.abs(m.v) > 2;
    const g = -3 + Math.min(1, scrollY / innerHeight) * 7; if (Math.abs(g - m.giro) > 0.02) { m.giro += (g - m.giro) * Math.min(1, dt * 8); vivo = true; }
    for (const p of capi) {
      p.w += (-p.a * p.f * p.f - p.w * 1.5 + acc * 0.55 * (p.f / 5)) * dt; p.w = Math.max(-150, Math.min(150, p.w)); p.a = Math.max(-24, Math.min(24, p.a + p.w * dt));
      if (Math.abs(p.a) > 0.04 || Math.abs(p.w) > 0.2) vivo = true; else p.a = p.w = 0;
    }
    metti();
    const i = vicino(), mia = m.meta ?? i; if (Math.abs(qui(mia)) < m.passo * 0.42) { m.meta = null; if (mia !== S.capo) cambia({ capo: mia }); }
    return vivo;
  });

  // the hand
  const tocca = () => { m.libero = false; };
  mano.addEventListener('pointerdown', (e) => { if (e.button) return; tocca(); m.meta = null; m.tira = { x: m.x, x0: m.x, p0: e.clientX }; m.v = 0; mano.classList.add('tira'); mano.setPointerCapture(e.pointerId); ciclo.sveglia(); });
  mano.addEventListener('pointermove', (e) => { if (m.tira) m.tira.x = m.tira.x0 - (e.clientX - m.tira.p0) * 1.1; });
  const lascia = (e) => {
    if (!m.tira) return;
    const fermo = Math.abs(e.clientX - m.tira.p0) < 6; m.tira = null; mano.classList.remove('tira');
    if (e.type === 'pointerup' && fermo) { const x = e.clientX - innerWidth / 2, p = capi.find((q) => Math.abs(qui(q.i) - x) < m.passo / 2); m.v = 0; if (p) vai(p.i); return; }
    m.verso = Math.round((m.x + Math.max(-1.4 * m.passo, Math.min(1.4 * m.passo, m.v * 0.28))) / m.passo) * m.passo;
    if (FERMO) { m.x = m.verso; metti(); if (vicino() !== S.capo) cambia({ capo: vicino() }); } else ciclo.sveglia();
  };
  mano.addEventListener('pointerup', lascia); mano.addEventListener('pointercancel', lascia);

  // the search: what, which size, how far; and the answer
  const salta = (e) => { e.classList.remove('salto'); void e.offsetWidth; e.classList.add('salto'); };
  function risponde() {
    const r = RAGGI[S.raggio], k = km(), ce = k <= r, poi = RAGGI.findIndex((q) => q >= k), allarga = () => { tocca(); cambia({ raggio: poi }); };
    $('.v-entro').textContent = r + ' km'; scritta.classList.toggle('no', !ce); scritta.textContent = ce ? T.ce(k) : '';
    if (!ce) { const b = document.createElement('button'); b.type = 'button'; b.textContent = T.allarga(r, RAGGI[poi]); b.onclick = allarga; scritta.append(b); }
    salta(scritta);
    const dove = $('.v-dove', tel), t = $('.tasto-t', tel); $('.spia', tel).classList.toggle('no', !ce);
    dove.textContent = ce ? '' : T.nessuno(r); if (ce) { const b = document.createElement('b'); b.textContent = T.chi(k); dove.append(b, T.a(k)); }
    t.textContent = ce ? T.prenota : T.piu; t.onclick = ce ? null : (e) => { e.preventDefault(); allarga(); };
  }
  $$('.caselle button').forEach((b) => b.addEventListener('click', () => {
    tocca(); const c = CAPI[S.capo], i = (S.capo + 1) % N;
    if (b.dataset.r === 'capo') { cambia({ capo: i }); vai(i); } else if (b.dataset.r === 'taglia') cambia({ taglia: (S.taglia + 1) % c.tg.length }); else cambia({ raggio: (S.raggio + 1) % RAGGI.length });
    salta(b.querySelector('b'));
  }));
  tel.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b) { tocca(); cambia({ taglia: +b.dataset.t }); } });
  ascolta((s, n) => { risponde(); if ('capo' in n && !m.vista) { m.x = m.verso = s.capo * m.passo; m.v = 0; metti(); } });
  new IntersectionObserver((l) => { const e = l[l.length - 1]; m.vista = e.isIntersecting; if (m.vista) ciclo.sveglia(); }).observe(casa);
  if (!FERMO) setInterval(() => { if (m.libero && m.vista && !document.hidden && scrollY < innerHeight * 0.4) vai((vicino() + 1) % N); }, 4300);
  veste(); risponde();
  return { veste, scossa: (v) => { if (!m.vista) return; for (const p of capi) p.w += v * (0.7 + (p.i % 3) * 0.2); ciclo.sveglia(); } };
}
