// Re·Tail in a few sentences. The words in the white pills are the reader's to change, and the wall beside them
// answers: a piece of clothing hangs on the logo's pink ball, then goes into the phone, the bag, the shop.
import { T, IT, CASA } from './testi.js';
import { CAPI, NEGOZI, NIENTE, APP, NEG } from './dati.js';
import { adesso, aperto, apertura, visite, giornata } from './orari.js';
import { creaMappa } from './mappa.js';
import { creaPacco } from './pacco.js';
import { creaStrada } from './strada.js';
import { timbra } from './scontrino.js';

const PRIMA = { '#perche': 'niente', '#come-funziona': 'passo', '#negozi': 'vendo', '#contatti': 'adesso' }[location.hash]; if (PRIMA) location.replace('#' + PRIMA); // the sections of the site of before
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const root = document.documentElement, FERMO = matchMedia('(prefers-reduced-motion:reduce)').matches, INPIEDI = matchMedia('(max-aspect-ratio:1/1)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const palco = $('.palco'), pagina = $('main'), palla = $('#palla'), testa = $('.testa'), orlo = $('.orlo');
const SEDI = [[palla, pagina], [$('#palla-p'), palco], [$('#palla-s'), $('.strada')]]; // the ball rests on what it touches: the page, the stage, the street
const SCENE = $$('.storia>section').map((s) => s.id), punti = $$('.punto'), detti = punti.map((p) => p.closest('section,footer')); // every sentence ends with the ball
const TEMI = { niente: 3, app: 1, dove: 2, via: 4 }; // the scenes that do not show the piece borrow the colours of another one
const pill = (c) => $(`[data-cosa=${c}]`), testo = (s, t) => $$(s).forEach((e) => { if (!e.closest('.strappato')) e.textContent = t; }); // the receipt that falls keeps its own words
const carica = (...nomi) => nomi.forEach((n) => $$(`[data-per="${n}"]`).forEach((i) => { i.src = i.dataset.src; i.removeAttribute('data-per'); })); // the pictures of a scene come when it is near

// ---------- what the reader has chosen ----------
const st = { i: 0, taglia: '42', giorno: 0, ora: 1, sta: true, no: 0, app: 0, neg: 0, scena: 0, detto: 0, mano: false, giu: false, visite: [] };
const capo = () => CAPI[st.i], negozio = () => NEGOZI[capo().dove[st.taglia]], chi = () => negozio() || NEGOZI[Object.values(capo().dove).find(Boolean)], qui = () => SCENE[st.scena];
const grande = (s) => s[0].toUpperCase() + s.slice(1);

// a word rolls away, the next one rolls in and the pill takes its width
function scrivi(el, t) {
  $$('.via', el).forEach((v) => v.remove());
  const v = el.lastElementChild;
  el.setAttribute('aria-label', T.cambia(t));
  if (v.textContent === t) return;
  if (FERMO) { v.textContent = t; return; }
  const da = el.offsetWidth, n = v.cloneNode();
  n.textContent = t; v.classList.add('via'); el.append(n); el.style.width = 'auto';
  const a = el.offsetWidth;
  el.style.width = da + 'px'; void el.offsetWidth; el.style.width = a + 'px';
  v.animate([{ transform: 'none' }, { transform: 'translateY(-112%)' }], { duration: 340, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }).onfinish = () => v.remove();
  n.animate([{ transform: 'translateY(112%)' }, { transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.2,.9,.2,1)' });
  clearTimeout(el.t); el.t = setTimeout(() => { el.style.width = ''; sveglia(); }, 700);
  sveglia();
}
const affiora = (el) => { if (!FERMO) el.animate([{ opacity: 0, transform: 'translateY(.6rem)' }, { opacity: 1, transform: 'none' }], { duration: 440, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
const dice = (s, t) => { const e = $(s); if (e.textContent !== t) { e.textContent = t; affiora(e); } };

function risponde() {
  const c = capo(), n = negozio(), foto = $('.r-foto'), ora = $('.risposta .r-ora'), vai = $('.r-vai');
  if (n) {
    const [aperto, quando] = apertura(n);
    foto.src = `${CASA}img/negozi/${c.dove[st.taglia]}.webp`;
    testo('.r-nome', T.ceLha(c.v, n.nome)); testo('.r-dove', `${n.via}, ${n.citta}`);
    ora.textContent = quando; ora.classList.toggle('chiuso', !aperto);
  } else { testo('.r-nome', T.no); testo('.r-dove', T.torna); }
  foto.hidden = ora.hidden = !n;
  vai.textContent = n ? T.prenota : T.avvisami;
  vai.href = 'https://app.re-tail.it/product/' + c.id;
  affiora($('.risposta'));
  testo('.k-marca', c.marca); testo('.k-taglia', st.taglia); testo('.k-prezzo', c.prezzo);
  testo('.v-det', `${IT.taglia(st.taglia)} · ${c.prezzo}`); testo('.v-capo', grande(c.suo));
  visita(); conto();
}
// the visit, the same on the two phones
function visita() {
  const n = chi(), v = st.visite = visite(n), t = adesso(), w = v[st.giorno %= v.length], f = w.f[st.ora % w.f.length], oggi = aperto(n, t);
  scrivi(pill('giorno'), w.detto); scrivi(pill('ora'), f.detto);
  testo('.v-neg', n.nome); testo('.v-tipo', `${n.tipo} · ${n.citta}`); testo('#tel-a .v-quando', `${w.lungo} · ${f.ore}`); testo('#tel-b .v-quando', `${w.suo} · ${f.ore}`);
  testo('.v-orari', `${t.giorno} · ${oggi ? 'oggi ' + oggi : 'oggi chiuso'}`); testo('.orologio', t.ora);
  const g = giornata(n); testo('.v-gg', `${grande(g.nome)} in negozio`);
  $$('.visita').forEach((e, i) => { const v = g.visite[i]; e.className = `visita ${{ Prenotata: 'ver', Completata: 'fatta' }[v.stato] || ''}`; $('.v-ore', e).textContent = v.ore; $('em', e).textContent = v.stato; });
}
// the receipt
function conto() {
  const c = capo(), n = chi(), t = adesso(), p = T.cifre(c.prezzo);
  testo('.s-neg', n.nome); testo('.s-via', `${n.via}, ${n.citta}`); testo('.s-data', `${t.scritta}  ${t.ora}`); testo('.s-capo', grande(c.nome)); testo('.s-tg', T.taglia(st.taglia)); testo('.s-euro', p);
  if (carta.serve) timbra($('.timbro', carta.el), `${CASA}img/pezzi/${c.k}.webp`, UP ? 5.6 : 3.1);
}
function prova() {
  const v = capo().v;
  testo('.voc', T.voce(v));
  scrivi(pill('prova'), T.prova(st.sta, v));
  dice('.t-prova', T.provato(st.sta, v));
}

function tema(da) { // the bars of the phone take the colour of what they touch, when the bubble gets there
  const c = INPIEDI.matches && st.cielo ? CAPI[TEMI.via].muro : INPIEDI.matches && st.detto < SCENE.length ? colori().muro : colori().fondo;
  $('meta[name=theme-color]').content = c; orlo.style.transition = FERMO || !da ? 'none' : `background-color .14s ${(0.9 * (0.1 + 0.62 * Math.abs(da[1]) / Math.hypot(W, H))).toFixed(2)}s`; orlo.style.backgroundColor = c;
}
const colori = () => CAPI[(st.detto < SCENE.length ? TEMI[qui()] : undefined) ?? st.i];
function colora(da) {
  const c = colori();
  for (const k of ['fondo', 'parola', 'muro']) root.style.setProperty('--' + k, c[k]);
  tema(da); tinge(c.muro, da);
}
function vesti(i, verso = 1) {
  const prima = st.i; st.i = (i + CAPI.length) % CAPI.length;
  const c = capo(); st.taglia = c.prima;
  if (st.i !== prima && qui() === 'vendo') strappa();
  colora([g.kx, g.ky]);
  if (st.i !== prima) { figure(); scambia(prima, st.i, verso); }
  scrivi(pill('capo'), c.nome); scrivi(pill('taglia'), st.taglia); scrivi(pill('prezzo'), c.prezzo);
  $('.incasso').textContent = c.prezzo; affiora($('.incasso'));
  risponde(); prova();
  prepara(CAPI[(st.i + 1) % CAPI.length]); // the next one is already here when it is asked for
}
const tocca = {
  capo: () => vesti(st.i + 1),
  prezzo: () => vesti(st.i + 1),
  taglia() { const t = capo().taglie; st.taglia = t[(t.indexOf(st.taglia) + 1) % t.length]; scrivi(pill('taglia'), st.taglia); risponde(); f.om += 1.5; eti.s.u = 9; },
  giorno() { st.giorno = (st.giorno + 1) % st.visite.length; visita(); scossa(telA); },
  ora() { // with one hour only on that day, the next one is on the day after
    const n = st.visite[st.giorno].f.length;
    if (n > 1) st.ora = ((st.ora % n) + 1) % n; else { st.giorno = (st.giorno + 1) % st.visite.length; st.ora = 0; }
    visita(); scossa(telA);
  },
  prova() { st.sta = !st.sta; prova(); mete(); },
  niente() { st.no = (st.no + 1) % NIENTE.length; scrivi(pill('niente'), NIENTE[st.no].detto); dice('.n-testo', NIENTE[st.no].testo); pacco.salta(); sveglia(); },
  app: () => schermo(telC, APP, st.app = (st.app + 1) % APP.length),
  neg: () => schermo(telB, NEG, st.neg = (st.neg + 1) % NEG.length),
};

// ---------- the colour of the wall: it grows like a bubble, from the ball when the piece changes, from the side one is going to when the scene does ----------
const tinte = $$('.tinta'); let sopra = 0, colore = CAPI[0].muro;
tinte.forEach((t) => { t.style.background = colore; });
function tinge(col, da) {
  if (col === colore) return;
  colore = col;
  const sotto = tinte[sopra], s = tinte[sopra = 1 - sopra];
  s.getAnimations().forEach((a) => a.cancel()); sotto.style.zIndex = 0; s.style.zIndex = 1; s.style.background = col;
  const pari = () => { if (tinte[sopra] === s) sotto.style.background = col; }; // or the colour of before shows as a thread along the curve
  if (FERMO || !da) return pari();
  const at = da.map((v) => v + 'px').join(' ');
  s.animate([{ clipPath: `circle(0px at ${at})` }, { clipPath: `circle(${Math.hypot(W, H)}px at ${at})` }], { duration: 900, easing: 'cubic-bezier(.4,0,.3,1)' }).onfinish = pari;
}

// ---------- the things on the stage: every number that moves is on a spring ----------
let W, H, REM, UP; const g = { kx: 0, ky: 90, r: 20 };
const molla = (v, k, c) => ({ v, t: v, u: 0, k, c }), subito_ = (...m) => m.forEach((q) => { q.v = q.t; q.u = 0; });
function avanza(m, dt) {
  m.u += (-m.k * (m.v - m.t) - m.c * m.u) * dt; m.v += m.u * dt;
  if (Math.abs(m.v - m.t) < 4e-4 * (1 + Math.abs(m.t)) && Math.abs(m.u) < 2e-3 * (1 + Math.abs(m.t))) { m.v = m.t; m.u = 0; return false; }
  return true;
}
const pomo = { el: $('.pomo'), y: molla(0, 90, 15), x: molla(0, 90, 18), b: molla(90, 90, 18), g: molla(1, 90, 18), dopo: 0 }; // y: 0 in place, 1 up out of sight; b: its height on the wall; g: how big what hangs on it is
const gruccia = { el: $('.gruccia'), gancio: $('.gancio'), corpo: $('.corpo') };
const f = { th: 0, om: 0 }; // the pendulum: all that hangs on the ball
const via = molla(0, 70, 13.5); // 0 on the hanger, 1 wherever the scene wants the piece
const posa = { x: molla(0, 90, 18), y: molla(0, 90, 18), s: molla(1, 90, 18), r: molla(0, 90, 18) };
const eti = { el: $('.cartellino'), spilla: $('.spilla'), th: 0, om: 0, s: molla(1, 190, 17) };
const ico = { el: $('.icona'), im: $('.icona img'), s: molla(0, 230, 13), th: 0, om: 0, dopo: 0, x: 0, y: 0 };
const carta = { el: $('.scontrino'), serve: false, su: false, k: 1, h: 470 };
const roba = CAPI.map((c) => ({ c, el: null, dy: molla(0, 95, 13), pop: molla(1, 190, 17), esce: 9, verso: 1 }));
const box = (e, x, y, w, h) => Object.assign(e.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });

// a piece is in two layers, with the hanger between them: the shadow and the back of the collar, then all the rest
function prepara(c) {
  const o = roba[CAPI.indexOf(c)];
  if (o.el) return o;
  const crea = (dove, dentro) => { const e = document.createElement('div'); e.className = 'capo'; e.style.visibility = 'hidden'; e.innerHTML = dentro; $(dove).append(e); return e; };
  o.die = crea('.capi-dietro', `<img src="${CASA}img/pezzi/${c.k}-o.webp" alt="">` + (c.d ? `<img src="${CASA}img/pezzi/${c.k}-d.webp" alt="">` : ''));
  o.el = crea('.capi', `<img src="${CASA}img/pezzi/${c.k}.webp" alt="" draggable="false">` + (c.l ? `<img src="${CASA}img/pezzi/${c.k}-l.webp" alt="">` : '') + '<i class="presa"></i>');
  veste(o); trascina(o.el.lastChild);
  return o;
}
// the size a piece has on its hanger, and how far under the ball it starts
function veste(o) {
  const c = o.c, a = c.h / c.w, r = g.r, L = c.gr ? 3.86 * r : 0, alto = UP ? alta('cerco') - g.ky + 5.8 * REM : H - g.ky - 4.4 * REM; // on a phone it comes down over the page
  const w = Math.min(g.P.w * (UP ? (a > 1.1 ? 0.5 : 0.44) : c.gr ? 0.82 : 0.74), (alto - L) / (c.cala + a)), h = w * a, m = (80 / 520) * Math.max(w, h), x = -c.collo * w;
  Object.assign(o, { w, h, L, cala: c.cala * w });
  const [om, di] = o.die.children, [ca, la] = o.el.children;
  box(om, x - m + w * 0.045, -m + w * 0.075, w + 2 * m, h + 2 * m); box(ca, x, 0, w, h); box(o.el.lastChild, x, 0, w, h);
  if (c.d) box(di, x + c.d[0] * w, c.d[1] * h, c.d[2] * w, c.d[3] * h);
  if (c.l) box(la, -c.l[0] * w, -c.cala * w - c.l[1] * w, c.l[2] * w, c.l[3] * w);
  if (c.gr) { const s = o.s = (c.gr * w) / 980; o.gr = [-500 * s, -13 * s - 2, 1000 * s, 460 * s]; } else o.gr = null;
}
function scambia(a, b, verso) {
  const o = roba[a], n = prepara(CAPI[b]);
  o.esce = FERMO ? 9 : 0; o.verso = verso; n.esce = 9;
  if (!FERMO && !via.t) { n.dy.v = -(g.ky + n.h + n.L + Math.max(0, n.cala)); n.dy.u = 1800; n.pop.v = 1; f.om += verso * 1.1; } else { n.dy.v = n.dy.u = 0; n.pop.v = FERMO ? 1 : 0.2; }
  eti.s.v = 0; mete();
}
// the same piece, still, for the screens of the phones
const figure = () => $$('.posto').forEach((p) => { const c = capo(); p.innerHTML = `<span>${c.d ? `<img src="${CASA}img/pezzi/${c.k}-d.webp" alt="" style="left:${c.d[0] * 100}%;top:${c.d[1] * 100}%;width:${c.d[2] * 100}%;height:${c.d[3] * 100}%">` : ''}<img src="${CASA}img/pezzi/${c.k}.webp" alt="" style="width:100%;height:100%"></span>`; });

// the phones and the bag
const cosa = (w, h, ...els) => ({ els, w, h, y: molla(1, 62, 12.5), r: 0, om: 0, dopo: 0, k: 1, x: 0, y0: 0, r0: 0 });
const telA = cosa(390, 844, $('#tel-a')), telB = cosa(390, 844, $('#tel-b')), telC = cosa(390, 844, $('#tel-c')), sacco = cosa(380, 540, $('#sacco-d'), $('#sacco-f')), cose = [telA, telB, telC, sacco];
const scossa = (t) => { if (!FERMO) t.om += 2.4; sveglia(); };
const punta = (o, lx, ly, poi) => { const r = o.r0 + (poi ? 0 : o.r), x = (lx - o.w / 2) * o.k, y = (ly - o.h / 2) * o.k, c = Math.cos(r), s = Math.sin(r); return [o.x + x * c - y * s, o.y0 + (poi ? o.y.t : o.y.v) * H + x * s + y * c]; }; // where a point of it is, or is going to be

// the screens of a phone: real pictures of the two apps, that slide as they do on a phone
for (const [t, lista, per] of [[telC, APP, 'app'], [telB, NEG, 'telefono']]) {
  const vista = $('.vista', t.els[0]); t.cima = $('.cima', t.els[0]);
  t.sc = lista.map((o) => {
    let e = $(`[data-s="${o.s}"]`, vista);
    if (!e) {
      e = document.createElement('div'); e.className = 'sc'; const im = (stile = '') => `<img data-per="${per}" data-src="${CASA}img/app/${o.s}.webp" alt="" style="${stile}">`;
      e.innerHTML = o.foglio ? `<div class="velo">${im(`clip-path:inset(0 0 ${100 - o.foglio * 100}% 0)`)}</div><div class="lembo">${im(`clip-path:inset(${o.foglio * 100}% 0 0 0 round 24px 24px 0 0)`)}</div>` : im();
      vista.append(e);
    }
    return e;
  });
  t.ora = t.sc[0]; t.ora.classList.add('vede');
}
function schermo(t, lista, i, subito) {
  const o = lista[i], n = t.sc[i], v = t.ora, k = lista === APP ? 'app' : 'neg';
  scrivi(pill(k), o.detto); dice(k === 'app' ? '.p-testo' : '.g-testo', o.testo);
  if (n !== v) {
    t.sc.forEach((e) => { e.getAnimations({ subtree: true }).forEach((a) => a.finish()); e.classList.toggle('vede', e === n); e.classList.toggle('sotto', e === v); });
    t.ora = n; t.cima.style.backgroundColor = o.cima || '';
    if (!FERMO && !subito) {
      const curva = { duration: 520, easing: 'cubic-bezier(.25,.85,.25,1)' };
      if (o.foglio) { $('.velo', n).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease' }); $('.lembo', n).animate([{ transform: 'translateY(48%)' }, { transform: 'none' }], curva); } else {
        n.animate([{ transform: 'translateX(100%)' }, { transform: 'none' }], curva);
        if (!lista[t.sc.indexOf(v)].foglio) v.animate([{ transform: 'none' }, { transform: 'translateX(-28%)' }], curva);
      }
    }
  }
  scatta(o.ico, subito ? 0 : 130); if (UP) mete(); if (!subito) t.om += 1.1;
  sveglia();
}
// the balloon that says what one is doing
function scatta(nome, dopo) { ico.im.src = `${CASA}img/ogg/${nome}.webp`; if (FERMO) return; ico.s.v = 0.15; ico.s.u = 0; ico.om = 7; ico.th = -0.35; ico.dopo = performance.now() + dopo; }

// the receipt: printed from the top, torn off when another one comes
function stampa(dopo) { const e = $('.rotolo', carta.el); e.getAnimations().forEach((a) => a.cancel()); if (!FERMO) e.animate([{ clipPath: 'inset(0 -20% 100% -20%)' }, { clipPath: 'inset(0 -20% -8% -20%)' }], { duration: 950, delay: dopo, easing: 'steps(17)', fill: 'backwards' }); }
function strappa(basta) {
  if (FERMO) return;
  const e = carta.el, c = e.cloneNode(true), da = $('.timbro', e), a = $('.timbro', c), t = e.style.transform;
  if (da.width) a.getContext('2d').drawImage(da, 0, 0);
  c.classList.add('strappato'); e.after(c); c.animate([{ transform: t }, { transform: `translate(${g.kx + 5 * REM}px,${g.ky + H}px) rotate(.42rad) scale(${carta.k})` }], { duration: 760, easing: 'cubic-bezier(.5,0,.9,.6)' }).onfinish = () => c.remove();
  if (!basta) stampa(260);
}

const alta = (s) => (UP ? (H * (parseFloat(getComputedStyle(root).getPropertyValue('--a-' + s)) || 100)) / 100 : H); // the height of the wall in a scene
function misura(tutto) {
  const w = palco.clientWidth, h = palco.clientHeight, rem = parseFloat(getComputedStyle(root).fontSize), up = INPIEDI.matches, nuova = tutto === true || w !== W || h !== H || rem !== REM || up !== UP;
  if (nuova) strada.misura();
  tops = detti.map((d) => d.getBoundingClientRect().top + scrollY);
  if (!nuova) { scena(); return; } // only the phone's address bar came or went
  W = w; H = h; REM = rem; UP = up;
  const P = UP ? { x: 0, w: W } : { x: W * 0.54, w: W * 0.46 }, Q = UP ? P : { x: 0, w: W * 0.42 };
  Object.assign(g, { P, Q, r: (UP ? 0.9 : 1.3) * REM, ke: UP ? 0.68 : clamp(H / (38 * REM), 0.55, 1), k0: P.x + P.w * (UP ? 0.745 : 0.52), k1: (UP ? 5.6 : 8.2) * REM, ks: 5.5 * REM, kv: (UP ? 1.9 : 7.6) * REM, cx: P.x + P.w / 2 });
  g.ky = g.k1;
  const cod = $('.codice'), su = 1.7 * REM;
  if (UP) [[telA, 'passo', cod.offsetTop + cod.offsetHeight + 26], [telC, 'app', 600], [telB, 'telefono', 560]].forEach(([t, s, si]) => { const k = Math.min((W * 0.62) / 390, (alta(s) - su) / si); Object.assign(t, { k, x: W / 2, y0: su + 422 * k, r0: 0 }); }); // as big as it can be with what matters in sight
  else {
    const k = Math.min((H - 8.6 * REM) / 844, (P.w * 0.62) / 390), y0 = 6.7 * REM + 422 * k;
    Object.assign(telA, { k, x: g.cx + P.w * 0.02, y0, r0: 0.05 }); Object.assign(telC, { k, x: P.x + P.w * 0.6, y0, r0: 0.035 }); Object.assign(telB, { k: Math.min(k, (Q.w * 0.62) / 390), x: Q.w * 0.45, y0: H / 2 + 2.3 * REM, r0: -0.045 });
  }
  Object.assign(ico, UP ? { r: 5.4 * REM } : { r: 9 * REM });
  const a = alta('provo'), bk = UP ? Math.min((a - 3.6 * REM) / 540, (W * 0.7) / 380) : Math.min((H * 0.62) / 540, (P.w * 0.6) / 380);
  Object.assign(sacco, { k: bk, x: UP ? W / 2 : g.k0 + 1.4 * REM, y0: (UP ? a - 0.9 * REM : H - 3 * REM) - 270 * bk, r0: 0 });
  carta.h = $('.rotolo', carta.el).offsetHeight; carta.k = UP ? Math.min((alta('vendo') - g.kv - 1.5 * REM) / carta.h, (W * 0.8) / 300) : Math.min((H - g.kv - 5.4 * REM) / carta.h, (Q.w * 0.6) / 300);
  pacco.misura(UP ? { x: W / 2, y: alta('niente') - 3.6 * REM, su: alta('niente') - 3.6 * REM, k: (W * 0.76) / 616, r: 3.4 * REM } : { x: P.x + P.w * 0.53, y: H * 0.75, su: H * 0.75, k: (28 * REM) / 616, r: 5 * REM });
  roba.forEach((o) => { if (o.el) veste(o); });
  mappa.misura(W, H, P, REM, UP, alta('dove'));
  gruccia.per = null; gruccia.gancio.style.cssText = `width:${2.7 * g.r}px;height:${4.2 * g.r}px;left:${-1.35 * g.r}px;top:${-0.24 * g.r}px`;
  scena(true);
}

// where the piece goes in this scene, and what else is on
function mete(subito) {
  const o = roba[st.i], c = o.c, s = qui(), sacca = s === 'provo' && st.sta;
  if (!o.el) return;
  const appeso = s === 'cerco' || (s === 'provo' && !st.sta), conta = s === 'vendo';
  via.t = appeso ? 0 : 1;
  const giu = UP && !st.giu ? (2.2 * REM) / H : 0; // on a phone it makes room for the header when that comes back
  const alza = (t, scelta, nome) => (UP && scelta.foglio ? Math.max(0, 854 * t.k + 2.4 * REM - alta(nome)) / H : 0); // and shows the bottom when that is what matters
  telA.y.t = s === 'passo' ? giu : 1; telC.y.t = s === 'app' ? giu - alza(telC, APP[st.app], 'app') : 1; telB.y.t = s === 'telefono' ? giu - alza(telB, NEG[st.neg], 'telefono') : 1; sacco.y.t = sacca ? giu * 0.6 : 1;
  ico.s.t = s === 'app' || s === 'telefono' ? 1 : 0;
  if (s === 'app') Object.assign(ico, UP ? { x: W / 2 - 195 * telC.k - 0.4 * REM, y: alta(s) * 0.4 } : { x: telC.x - 195 * telC.k - 2.2 * REM, y: 16 * REM });
  if (s === 'telefono') Object.assign(ico, UP ? { x: W / 2 + 195 * telB.k + 0.4 * REM, y: alta(s) * 0.4 } : { x: telB.x + 195 * telB.k + 2.2 * REM, y: 17 * REM });
  if (carta.su && (appeso || sacca)) { if (!subito) strappa(true); carta.su = false; }
  carta.su = carta.su || conta;
  pomo.y.t = appeso || conta || (sacca && !UP) ? 0 : 1;
  const solo = UP && s === 'provo'; // on a phone what does not fit has the whole wall for itself
  if (!pomo.y.t || pomo.y.v > 0.9) { pomo.x.t = conta ? g.Q.x + g.Q.w / 2 : solo ? W / 2 : g.k0; pomo.b.t = conta ? g.kv + giu * H : sacca ? g.ks : g.k1; } // it leaves from where it is; the empty hanger makes room for the bag
  pomo.g.t = solo ? Math.min(1.7, (alta(s) - g.k1 - o.L - 2 * REM) / (o.cala + o.h), (W * 0.84) / o.w) : 1;
  if (pomo.y.v > 0.9) subito_(pomo.x, pomo.g, pomo.b);
  eti.s.t = s === 'cerco' ? 1 : 0;
  g.meta = null;
  const posto = (t) => { // the empty place left for it on a phone's screen
    const el = $('.posto', t.els[0]), pw = el.offsetWidth, ph = el.offsetHeight, k = Math.min(pw / o.w, ph / o.h), w = o.w * k, h = o.h * k; let x = el.offsetLeft, y = el.offsetTop;
    for (let p = el.offsetParent; p && p !== t.els[0]; p = p.offsetParent) { x += p.offsetLeft + p.clientLeft; y += p.offsetTop + p.clientTop; }
    box(el.firstElementChild, (pw - w) / 2, (ph - h) / 2, w, h);
    g.meta = { su: t, el, preso: g.entro === el, lx: x + (pw - w) / 2 + c.collo * w, ly: y + (ph - h) / 2, s: k * t.k, r: 0 };
  };
  if (s === 'passo') posto(telA); else if (s === 'telefono' || s === 'dove' || s === 'via') posto(telB); else if (conta) g.meta = { x: g.Q.x + g.Q.w / 2, y: H * 1.5, s: 0.5, r: 0 }; else if (!appeso) { // while the receipt is on it waits below, ready for the next phone
    const k = c.sacco / o.w; g.meta = { su: sacco, lx: 174 + (c.collo - 0.5) * c.sacco, ly: 145 - o.h * k * (c.fuori || 0.4), s: k * sacco.k, r: c.gr ? -0.09 : -0.5 };
  }
  if (subito) { subito_(via, ...cose.map((t) => t.y), pomo.y, pomo.x, pomo.b, pomo.g, eti.s, ico.s); segue(true); }
  sveglia();
}
function segue(subito) {
  const m = g.meta;
  if (!m) return;
  let { x, y, r } = m;
  if (m.su) {
    const c = m.su; [x, y] = punta(c, m.lx, m.ly);
    const ferma = Math.abs(c.y.v - c.y.t) < 0.006 && Math.hypot(posa.x.v - x, posa.y.v - y) < 0.012 * H && Math.abs(posa.s.v - m.s) < 0.04 * m.s;
    if (subito || (ferma && via.v > 0.97)) m.preso = true;
    if (!m.preso) [x, y] = punta(c, m.lx, m.ly, true);
    r += c.r0 + (m.preso ? c.r : 0);
  }
  for (const [k, v] of [['x', x], ['y', y], ['s', m.s], ['r', r]]) { posa[k].t = v; if (subito || m.preso || via.v < 0.02) { posa[k].v = v; posa[k].u = 0; } }
}

// ---------- the full stop of every sentence, and the finger that shows which words to touch ----------
let tops = [], dove = null, salto = null;
const schiaccia = molla(0, 420, 15), BASE = () => palla.offsetWidth || 32;
const centro = (el) => { const r = el.getBoundingClientRect(), s = pagina.getBoundingClientRect(); return [r.left + r.width / 2 - s.left, r.top + r.height / 2 - s.top, r.height]; };
const casa = () => (st.detto >= SCENE.length ? 0 : qui() === 'via' ? 2 : qui() === 'dove' && mappa.tua() ? 1 : 0);
function riposo() { // where it sits: at the end of the sentence, on the town just written, at a door of the street
  const s = st.detto < SCENE.length ? qui() : '';
  if (casa() === 1) { const [x, y] = mappa.tua(), r = palco.getBoundingClientRect(), m = pagina.getBoundingClientRect(); return [x + r.left - m.left, y + r.top - m.top, mappa.raggio() * 2]; }
  return centro((s === 'via' && strada.soglia()) || punti[st.detto]);
}
function salta(a, alto, dur, poi) { if (FERMO) { dove = null; sveglia(); return; } salto = { da: dove || riposo(), a, alto, t: 0, dur, poi }; sveglia(); }
const atterra = (forza) => () => { schiaccia.u = forza; };
function preme(c) {
  const p = pill(c);
  salta(() => { const [x, y, h] = centro(p); return [x + p.offsetWidth * 0.16, y - h * 0.3, centro(punti[st.detto])[2]]; }, 5.2 * REM, 0.6, () => {
    schiaccia.u = 16; p.classList.add('premuta'); setTimeout(() => p.classList.remove('premuta'), 170); tocca[c]();
    salta(riposo, 7 * REM, 0.72, atterra(10));
  });
}
// it shows the way until the reader takes over, and only a few times
const ESEMPI = { cerco: ['capo', 'taglia', 'capo'], passo: ['ora', 'giorno'], provo: ['prova', 'prova'], niente: ['niente', 'niente'], app: ['app', 'app', 'app', 'app'], vendo: ['prezzo'], telefono: ['neg', 'neg', 'neg', 'neg'] }, fatti = {};
let attesa = 0;
function mostra(ms) {
  clearTimeout(attesa);
  if (FERMO || st.mano) return;
  attesa = setTimeout(() => {
    const s = qui(), e = ESEMPI[s] || [], n = fatti[s] || 0;
    if (st.mano || n >= e.length || document.hidden || st.detto >= SCENE.length) return;
    fatti[s] = n + 1; preme(e[n]); mostra(st.scena ? 3800 : 5000);
  }, ms);
}
const toccato = () => { // from now on the answers are read aloud too
  if (!st.mano) $$('.risposta,.t-prova,.n-testo,.p-testo,.g-testo,.d-testo').forEach((e) => e.setAttribute('aria-live', 'polite'));
  st.mano = true; clearTimeout(attesa); root.classList.add('toccato');
};

// ---------- the scenes follow the scroll ----------
let y0 = 0;
const asinistra = (s) => s === 'vendo' || s === 'telefono';
function scena(subito) {
  const y = Math.max(0, scrollY), d = y - y0, giu = Math.abs(d) < 4 && !subito ? st.giu : y > 12 && d >= 0; let q = 0;
  tops.forEach((t, i) => { if (t - y < H * (i >= SCENE.length ? 0.7 : SCENE[i] === 'via' ? (giu ? 0.12 : 0.04) : UP ? 0.56 : 0.52)) q = i; });
  if (y + innerHeight > root.scrollHeight - 12) q = tops.length - 1; // the end of the page is the footer, however short
  const prima = st.scena, n = Math.min(q, SCENE.length - 1), cambia = n !== prima, altra = q !== st.detto, testata = giu !== st.giu, s = SCENE[n], era = SCENE[prima];
  const cielo = UP && !FERMO && q === SCENE.length && strada.cielo(y), schiarita = cielo !== !!st.cielo;
  st.scena = n; st.detto = q; st.giu = giu; st.cielo = cielo; palco.dataset.scena = s;
  testa.classList.toggle('nascosta', giu); testa.classList.toggle('velo', q >= SCENE.length); root.classList.toggle('oltre', q >= SCENE.length);
  if (cambia) root.dataset.da = era;
  root.dataset.parete = s === 'via' ? 'tutta' : asinistra(s) ? 'sinistra' : 'destra';
  palla.classList.toggle('dietro', UP && !q);
  if (cambia || subito) {
    carica(s, ...(subito && !n ? [] : [SCENE[n + 1], SCENE[n - 1]]));
    for (const [nome, lista] of [['app', APP], ['telefono', NEG]]) if (Math.abs(SCENE.indexOf(nome) - n) < 2) lista.forEach((o) => { new Image().src = `${CASA}img/ogg/${o.ico}.webp`; });
    if (s === 'telefono') schermo(telB, NEG, st.neg = 0, true);
    if (s === 'app') scatta(APP[st.app].ico, 620); else if (s === 'telefono') scatta(NEG[0].ico, 760);
    if (n >= SCENE.indexOf('vendo') - 1 && !carta.serve) { carta.serve = true; conto(); }
    if (s === 'vendo') stampa(subito ? 0 : 560);
    if (s === 'niente') pacco.entra();
    if (n >= SCENE.indexOf('telefono')) mappa.carica();
    if (s === 'dove') mappa.accendi();
  }
  if (cambia || subito || (testata && UP)) mete(subito);
  if (cambia && !subito && via.v > 0.9) posa.y.u -= 2.6 * H;
  if (cambia && !subito && !UP) telA.dopo = telB.dopo = telC.dopo = sacco.dopo = pomo.dopo = asinistra(s) !== asinistra(era) ? performance.now() + 330 : 0; // the wall crosses the page first
  if (cambia) $$('.menu a').forEach((a, i) => a.classList.toggle('qui', asinistra(s) === (i === 1)));
  if (altra || subito) colora(subito ? null : [(asinistra(s) ? g.Q.x + g.Q.w / 2 : g.P.x + g.P.w / 2), d < 0 ? -0.1 * H : 1.1 * alta(s)]); else if (schiarita) tema(null);
  strada.sale(clamp((tops[SCENE.length - 1] - y) / (0.45 * H))); // the street comes up over the stage like a sheet, and its corner opens flat on the way
  const passi = s === 'via' && strada.muove(y);
  if (Math.abs(d) > 1 || altra) mostra(1700); // a little after the page has come to rest
  if (altra && !subito) salta(riposo, 9 * REM, 0.8, atterra(12)); else if (passi && q === n) salta(riposo, (UP ? 5 : 7) * REM, 0.5, atterra(11));
  if (!subito) f.om += clamp(d * 0.0011, -0.35, 0.35);
  if (Math.abs(d) >= 4 || subito) y0 = y;
  sveglia();
}

// ---------- drag it, throw it ----------
let presa = null;
const angolo = (e) => { const r = palco.getBoundingClientRect(); return -Math.atan2(e.clientX - r.left - g.kx, Math.max(40, e.clientY - r.top - g.ky)); };
function trascina(el) {
  el.addEventListener('pointerdown', (e) => { if (via.t || e.button) return; presa = { x: e.clientX, y: e.clientY, a: angolo(e) - f.th, mosso: 0 }; el.setPointerCapture(e.pointerId); toccato(); });
  el.addEventListener('pointermove', (e) => {
    if (!presa) return;
    presa.mosso = Math.max(presa.mosso, Math.hypot(e.clientX - presa.x, e.clientY - presa.y));
    presa.th = clamp(angolo(e) - presa.a, -0.9, 0.9); f.om = clamp((presa.th - f.th) * 22, -7, 7); sveglia();
  });
  const lascia = (e) => {
    if (!presa) return;
    const p = presa; presa = null;
    if (e.type === 'pointerup') { if (p.mosso < 6) vesti(st.i + 1); else if (Math.abs(f.th) > 0.42) { const v = Math.sign(f.th); vesti(st.i + v, v); } }
    sveglia();
  };
  el.addEventListener('pointerup', lascia); el.addEventListener('pointercancel', lascia);
}
let px = null; // the pointer passing by moves the air, and the dots of the map
addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  if (qui() === 'dove') mappa.punta(e.clientX, e.clientY - palco.getBoundingClientRect().top);
  if (px !== null && !presa && (!via.t || carta.su)) { f.om -= clamp((e.clientX - px) * 0.0035, -0.25, 0.25); sveglia(); }
  px = e.clientX;
}, { passive: true });

// ---------- one loop, asleep when nothing moves ----------
let acceso = 0, prima = 0;
function sveglia() { if (!acceso) { prima = performance.now(); acceso = requestAnimationFrame(giro); } }
function giro(ora) {
  const dt = clamp((ora - prima) / 1000, 0.001, 0.05), passi = Math.ceil(dt / 0.008), d = dt / passi, o = roba[st.i]; prima = ora;
  const k = 520 / Math.max(6, (o.L + o.cala + o.h * 0.5) / REM); // a longer piece swings slower
  let vivo = false;
  for (let i = 0; i < passi; i++) {
    vivo = false;
    if (presa && presa.th !== undefined) f.th += (presa.th - f.th) * Math.min(1, d * 26); else { f.om += (-k * Math.sin(f.th) - 1.5 * f.om) * d; f.th = clamp(f.th + f.om * d, -1, 1); }
    eti.om += (-46 * eti.th - 3.4 * eti.om + k * Math.sin(f.th) * 0.42) * d; eti.th = clamp(eti.th + eti.om * d, -0.9, 0.9);
    if (pomo.dopo > ora && !pomo.y.t) vivo = true; else vivo = avanza(pomo.y, d) || vivo;
    [via, pomo.x, pomo.b, pomo.g, eti.s, schiaccia].forEach((m) => { vivo = avanza(m, d) || vivo; });
    cose.forEach((t) => { if (t.dopo > ora && t.y.t < 0.5) vivo = true; else vivo = avanza(t.y, d) || vivo; t.om += (-300 * t.r - 9 * t.om) * d; t.r += t.om * d; if (Math.abs(t.r) + Math.abs(t.om) > 0.001) vivo = true; else t.r = t.om = 0; });
    if (ico.dopo > ora) vivo = true; else { vivo = avanza(ico.s, d) || vivo; ico.om += (-150 * ico.th - 7 * ico.om) * d; ico.th += ico.om * d; if (Math.abs(ico.th) + Math.abs(ico.om) > 0.002) vivo = true; else ico.th = ico.om = 0; }
    segue(); for (const n in posa) vivo = avanza(posa[n], d) || vivo;
    vivo = pacco.passo(d) || vivo;
    roba.forEach((z) => { if (!z.el) return; vivo = avanza(z.dy, d) || vivo; vivo = avanza(z.pop, d) || vivo; if (z.esce < 1.2) { z.esce += d * 1.9; vivo = true; } });
  }
  if (presa || Math.abs(f.th) + Math.abs(f.om) > 0.0012) vivo = true; else f.th = f.om = 0;
  if (Math.abs(eti.th) + Math.abs(eti.om) > 0.0015) vivo = true; else eti.th = eti.om = 0;
  if (FERMO) { f.th = f.om = eti.th = eti.om = 0; subito_(via, pomo.y, pomo.x, pomo.b, pomo.g, eti.s, ico.s, ...cose.map((t) => t.y)); segue(true); }

  // the ball the piece hangs on, the hanger, the receipt
  const sale = pomo.b.v + (carta.su ? carta.h * carta.k + 2 * REM : 21 * REM), ky = pomo.b.v - pomo.y.v * sale, s = Math.sin(f.th), c = Math.cos(f.th), G = pomo.g.v;
  g.kx = pomo.x.v; g.ky = pomo.b.v;
  pomo.el.style.transform = `translate(${g.kx}px,${ky}px)`;
  if (carta.su && qui() !== 'vendo' && pomo.y.v > 0.97) carta.su = false;
  carta.el.style.visibility = carta.su ? 'visible' : 'hidden';
  if (carta.su) carta.el.style.transform = `translate(${g.kx}px,${ky}px) rotate(${f.th * 0.7}rad) scale(${carta.k})`;
  const appesa = o.gr && !carta.su, giu = Math.min(0, o.dy.v);
  gruccia.el.style.visibility = appesa ? '' : 'hidden';
  if (appesa) {
    if (gruccia.per !== o) { gruccia.per = o; const [om, im] = gruccia.corpo.children, [x, y, w, h] = o.gr, q = w / 450; box(im, x, y, w, h); box(om, x - 60 * q + w * 0.03, y - 60 * q + w * 0.05, 570 * q, 327 * q); }
    gruccia.el.style.transform = `translate(${g.kx}px,${ky + giu}px) rotate(${f.th}rad)`;
    gruccia.corpo.style.transform = `translateY(${o.L}px) scale(${G})`; gruccia.corpo.firstElementChild.style.opacity = 0.4 * clamp(via.v * 1.4 + (o.c.k === 'abito' ? 1 : 0));
  }
  // the piece
  roba.forEach((z) => {
    if (!z.el) return;
    const mio = z === o, e = via.v, q = clamp(e), entro = mio && g.meta && g.meta.el && g.meta.preso && e > 0.985 ? g.meta.el : null, visto = (mio && !entro) || z.esce < 1.2;
    if (mio && entro !== g.entro) { if (g.entro) g.entro.classList.remove('arrivato'); if (entro) entro.classList.add('arrivato'); g.entro = entro; }
    z.el.style.visibility = z.die.style.visibility = visto ? '' : 'hidden';
    if (!mio && !visto) return;
    const lungo = z.L + z.cala * G;
    let x = mix(g.kx - s * lungo, posa.x.v, e), y = mix(ky + c * lungo, posa.y.v, e) - Math.sin(Math.PI * q) * (qui() === 'provo' ? 7 : 3) * REM, r = mix(f.th, posa.r.v, e), sc = mix(G, posa.s.v, e);
    if (mio) { y += z.dy.v * (1 - q); sc *= z.pop.v; } else { const t = z.esce; y += H * 1.25 * t * t; r += z.verso * t * 0.5; x += z.verso * t * 4 * REM; if (e > 0.5) sc *= Math.max(0, 1 - t * 2.4); }
    z.el.style.transform = z.die.style.transform = `translate(${x}px,${y}px) rotate(${r}rad) scale(${Math.max(0.0001, sc)})`;
    z.die.firstElementChild.style.opacity = 0.36 * clamp(1 - e * 1.6); if (z.c.l) z.el.children[1].style.opacity = clamp(1 - e * 4 - (z.esce < 1.2 ? z.esce * 3 : 0));
    if (!mio) return;
    const ax = (z.c.et[0] - z.c.collo) * z.w * sc, ay = z.c.et[1] * z.h * sc, cr = Math.cos(r), sr = Math.sin(r), E = Math.max(0.0001, eti.s.v) * g.ke, tx = UP ? W * 0.3 : x + ax * cr - ay * sr, ty = UP ? ky : y + ax * sr + ay * cr; // the tag is pinned to the piece; on a phone it has a peg of its own
    eti.el.style.transform = `translate(${tx}px,${ty}px) rotate(${eti.th + f.th * 0.25}rad) scale(${E})`; eti.spilla.style.transform = `translate(${tx}px,${ty}px) rotate(${r - 0.12}rad) scale(${E})`;
    eti.el.style.visibility = eti.spilla.style.visibility = eti.s.v < 0.02 ? 'hidden' : '';
  });
  cose.forEach((t) => { const v = t.y.v < 0.995; t.els.forEach((el) => { el.style.visibility = v ? 'visible' : 'hidden'; if (v) el.style.transform = `translate(${t.x - t.w / 2}px,${t.y0 + t.y.v * H - t.h / 2}px) rotate(${t.r0 + t.r}rad) scale(${t.k})`; }); });
  ico.el.style.visibility = ico.s.v > 0.02 ? 'visible' : 'hidden'; ico.el.style.transform = `translate(${ico.x}px,${ico.y}px) rotate(${ico.th}rad) scale(${Math.max(0.0001, ico.dopo > ora ? 0.0001 : ico.s.v) * (ico.r / 100)})`;

  // the full stop
  if (salto) {
    const j = salto, t = j.t = Math.min(1, j.t + dt / j.dur), a = j.a();
    dove = [mix(j.da[0], a[0], t), mix(j.da[1], a[1], t) - Math.sin(Math.PI * t) * j.alto, mix(j.da[2], a[2], t)];
    if (t === 1) { salto = null; dove = a; if (j.poi) j.poi(); }
  } else dove = riposo();
  const z = clamp(schiaccia.v, -0.5, 0.5), q = dove[2] / BASE();
  const dov = salto ? 0 : casa(), base = pagina.getBoundingClientRect();
  SEDI.forEach(([el, su], i) => {
    el.style.visibility = i === dov ? 'visible' : 'hidden'; if (i !== dov) return;
    const r = su.getBoundingClientRect();
    el.style.transform = `translate(${dove[0] - r.left + base.left}px,${dove[1] - r.top + base.top}px) scale(${q * (1 + z * 0.5)},${q * (1 - z * 0.5)})`;
  });
  acceso = vivo || salto ? requestAnimationFrame(giro) : 0;
}

// ---------- start ----------
const mappa = creaMappa({ $, FERMO, toccato, cambia: (altrove) => { if (altrove && qui() === 'dove') salta(riposo, 11 * REM, 0.85, atterra(12)); sveglia(); } });
const pacco = creaPacco({ $, FERMO }), strada = creaStrada({ $, $$, FERMO });
$$('button.tocca').forEach((b) => b.addEventListener('click', () => { toccato(); tocca[b.dataset.cosa](); }));
for (const [e, c] of [[telC.els[0], 'app'], [telB.els[0], 'neg'], [carta.el, 'prezzo'], [$('.colpo'), 'niente']]) e.addEventListener('click', () => { toccato(); tocca[c](); }); // what is on the wall can be touched too
addEventListener('scroll', () => scena(), { passive: true });
document.addEventListener('visibilitychange', () => { if (!document.hidden) mostra(2500); });
const vivi = new IntersectionObserver((v) => v.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('vivo'); vivi.unobserve(e.target); } }), { threshold: 0.25 });
$$('.idea h2,.archi').forEach((e) => vivi.observe(e));
W = palco.clientWidth; H = palco.clientHeight; REM = 16; UP = INPIEDI.matches; Object.assign(g, { P: { x: 0, w: W }, Q: { x: 0, w: W }, k0: 0, k1: 90, kv: 90, k: 0 });
prepara(CAPI[0]); figure(); misura(true); vesti(0); palco.classList.add('pronto');
addEventListener('resize', () => misura()); INPIEDI.addEventListener('change', () => misura(true)); addEventListener('load', () => { misura(); carica('passo', 'provo'); }); document.fonts?.ready.then(() => misura(st.scena > 0 || undefined));
if (!FERMO && scrollY < H * 0.4) { // the piece drops in and the full stop of the logo hops off to end the sentence
  const o = roba[0], r = $('.logo img').getBoundingClientRect(), m = pagina.getBoundingClientRect();
  o.dy.v = -(g.ky + o.h + o.L + o.cala); o.dy.u = 1500; f.om = 1.4; eti.s.v = 0;
  dove = [r.left + r.width * 0.871 - m.left, r.top + r.height * 0.75 - m.top, r.height * 0.33]; palla.style.zIndex = 11;
  salta(riposo, 6 * REM, 1.1, () => { schiaccia.u = 14; palla.style.zIndex = ''; });
}
mostra(4600);
