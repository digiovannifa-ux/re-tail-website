// The page moves in one place: a single clock that sleeps when nothing changes, and one reader of the scroll.
import { CAPI, T } from './dati.js';
import { fai } from './capo.js';
import { mostra } from './stato.js';
import { stender } from './stender.js';
import { retino } from './retino.js';
import { confronto } from './confronto.js';
import { telefoni, viaggio } from './passi.js';
import { mappa } from './mappa.js';

const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
const FERMO = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ciclo = (() => {
  const chi = []; let gira = 0, prima = 0;
  const passo = (t) => { const dt = Math.min(0.034, (t - prima) / 1000 || 0.016); prima = t; let vivo = false; for (const f of chi) if (f(dt, t)) vivo = true; gira = vivo ? requestAnimationFrame(passo) : 0; };
  return { aggiungi: (f) => { chi.push(f); }, sveglia: () => { if (!gira) { prima = performance.now(); gira = requestAnimationFrame(passo); } } };
})();

// films: loaded when they come near, playing only while one sees them
const base = new URL('../../', import.meta.url).href, POCO = FERMO || !!navigator.connection?.saveData; // still pictures instead of films

function filmato(v, suona, prepara) {
  if ((suona || prepara) && !v.poster) v.poster = base + v.dataset.poster;
  if (suona && !POCO && !v.src) { v.src = base + v.dataset.src; v.load(); }
  v.dataset.su = suona ? 1 : ''; if (suona && !POCO && (v.dataset.qui ?? '1')) v.play().catch(() => {}); else if (v.src) v.pause();
}
const vede = new IntersectionObserver((l) => l.forEach((e) => { const v = e.target; v.dataset.qui = e.isIntersecting ? 1 : ''; if (v.dataset.solo) filmato(v, e.isIntersecting); else if (v.dataset.su) filmato(v, true); else if (v.src) v.pause(); }), { rootMargin: '20%' });

mostra();
const amb = { $, $$, FERMO, ciclo, filmato };
const rail = stender(amb), rosa = retino(amb); confronto(amb);
const cli = viaggio($('#v-cliente'), amb), neg = viaggio($('#v-negozio'), amb); telefoni(amb, cli, neg);
const citta = mappa(amb);
$$('.lastra video').forEach((v) => { v.dataset.qui = ''; vede.observe(v); });
$$('.sfondo,.finestra video').forEach((v) => { v.dataset.solo = 1; vede.observe(v); });
$$('img[data-src]').forEach((i) => new IntersectionObserver((l, o) => { const e = l[l.length - 1]; if (e.isIntersecting) { o.disconnect(); i.src = base + i.dataset.src; } }, { rootMargin: '100%' }).observe($('#v-cliente')));

// the band of words goes by slowly, always at the same pace (calm on purpose: scrolling never speeds anything up)
const corre = $('.corre'), nastro = { x: 0, vista: true };
new IntersectionObserver((l) => { const e = l[l.length - 1]; nastro.vista = e.isIntersecting; ciclo.sveglia(); }).observe(corre.parentElement);
if (!FERMO) ciclo.aggiungi((dt) => {
  if (!nastro.vista) return false;
  nastro.x -= 26 * dt * (innerWidth / 1440 + 0.4); const l = corre.scrollWidth / 3; nastro.x = ((nastro.x % l) - l) % l;
  corre.style.transform = 'translate3d(' + nastro.x.toFixed(1) + 'px,0,0)'; return true;
});

// how much one sells is how much one keeps
const inc = $('.incasso .corsa'), incassa = () => { const v = +inc.value; inc.style.setProperty('--v', ((v - inc.min) / (inc.max - inc.min)) * 100 + '%'); $('.v-vendi').textContent = $('.v-incassi').textContent = T.euro(v); };
inc.addEventListener('input', incassa); incassa();

// the piece that hangs at the end
const fine = { el: fai(CAPI[5], 23, 1.15, false), a: 0, w: 0, vista: false }; $('.appeso').append(fine.el);
if (!FERMO) ciclo.aggiungi((dt) => { if (!fine.vista) return false; fine.w += (-fine.a * 14 - fine.w * 0.7) * dt; fine.a += fine.w * dt; fine.el.style.transform = 'rotate(' + fine.a.toFixed(3) + 'deg)'; return Math.abs(fine.a) + Math.abs(fine.w) > 0.05; });
new IntersectionObserver((l) => { const e = l[l.length - 1]; if (e.isIntersecting && !fine.vista) fine.w = 14; fine.vista = e.isIntersecting; ciclo.sveglia(); }, { threshold: 0.3 }).observe($('.carta-f'));
$('.carta-f').addEventListener('pointermove', (e) => { fine.w += Math.max(-6, Math.min(6, e.movementX * 0.35)); ciclo.sveglia(); });

// what comes into sight rises
const sale = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vista'); sale.unobserve(e.target); } }), { rootMargin: '0px 0px -8%' });
$$('.testa>*,.vant article,.incasso,.lato,.pc,.noi .wrap>*,.domande .eye,.domande .tit,details,.dove .eye,.dove .tit,.carta-f').forEach((e) => { if (e.matches('.pc')) return; e.classList.add('sale'); e.style.setProperty('--d', [...e.parentElement.children].indexOf(e) % 4); sale.observe(e); });

// the banner: where one is, and the menu of the phone
const voci = $$('.tb nav>a'), sezioni = voci.map((a) => $(a.hash)), tb = $('#tb'), apri = $('.tb-apri');
const chiudi = () => { tb.classList.remove('aperto'); apri.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('fermo-menu'); };
apri.addEventListener('click', () => { const s = tb.classList.toggle('aperto'); apri.setAttribute('aria-expanded', s); document.documentElement.classList.toggle('fermo-menu', s); });
$('#menu').addEventListener('click', (e) => { if (e.target.closest('a')) chiudi(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') chiudi(); });

const finestra = $('.finestra video'); let chiede = 0;
function scorre() {
  chiede = 0;
  rosa.scorri(); cli.scorri(); neg.scorri();
  let k = -1; sezioni.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.45) k = i; }); voci.forEach((a, i) => a.classList.toggle('qui', i === k));
  if (!FERMO) { const r = finestra.parentElement.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) finestra.style.setProperty('--z', (1.08 - 0.08 * Math.max(0, Math.min(1, 1 - r.top / innerHeight))).toFixed(3)); }
  ciclo.sveglia();
}
// a link to a far part of the page: a short fade and one is there, instead of the whole page rushing by
addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]'), q = a && a.hash.length > 1 && document.getElementById(a.hash.slice(1)); if (!q || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
  if (FERMO || Math.abs(q.getBoundingClientRect().top) < innerHeight * 1.2) return;
  e.preventDefault(); const c = $('main'); c.classList.add('va-via');
  setTimeout(() => { history.pushState(null, '', a.hash); q.scrollIntoView({ behavior: 'instant' }); q.setAttribute('tabindex', '-1'); q.focus({ preventScroll: true }); c.classList.remove('va-via'); }, 260);
});
addEventListener('scroll', () => { if (!chiede) chiede = requestAnimationFrame(scorre); }, { passive: true });
let largo = innerWidth, alto = innerHeight, tmp;
addEventListener('resize', () => { if (innerWidth === largo && Math.abs(innerHeight - alto) < 130) return; largo = innerWidth; alto = innerHeight; clearTimeout(tmp); tmp = setTimeout(() => { rail.veste(); rosa.misura(); citta.misura(); cli.misura(); neg.misura(); scorre(); }, 120); });
document.fonts?.ready.then(() => { cli.misura(); neg.misura(); }); scorre(); ciclo.sveglia();
