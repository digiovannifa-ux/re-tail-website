// The two stories in five steps, one for who shops and one for who has a store. The scroll says which step it is; a tap on a
// step, or on the button inside the phone, scrolls there. The phones work: what is chosen in the first arrives in the second.
import { CAPI, FASCE, T } from './dati.js';
import { src } from './capo.js';
import { capo, cambia, giorno, ic, mostra as aggiorna } from './stato.js';

export function viaggio(casa, { FERMO, filmato }) {
  const li = [...casa.querySelectorAll('.passi li')], lastre = [...casa.querySelectorAll('.lastra')], sc = [...casa.querySelectorAll('.sc')], prova = casa.querySelector('.prova'), punti = [...casa.querySelectorAll('.punti button')], n = li.length;
  let i = -1;
  const sera = () => casa.offsetHeight - innerHeight, alto = () => casa.getBoundingClientRect().top + scrollY;
  const palla = () => { const n0 = li[Math.max(0, i)].querySelector('.n'); casa.style.setProperty('--by', n0.getBoundingClientRect().top - n0.closest('.passi').getBoundingClientRect().top + 'px'); casa.style.setProperty('--bx', n0.getBoundingClientRect().left - n0.closest('.passi').getBoundingClientRect().left + 'px'); };
  function mostra(k) {
    if (k === i) return;
    const prima = i; i = k; casa.dataset.i = k;
    li.forEach((e, j) => { e.classList.toggle('on', j === k); e.firstElementChild.setAttribute('aria-current', j === k ? 'step' : 'false'); });
    lastre.forEach((e, j) => { e.classList.toggle('on', j === k); e.classList.toggle('era', j === prima); });
    punti.forEach((e, j) => e.classList.toggle('on', j === k));
    sc.forEach((e, j) => { e.classList.toggle('su', j === k); e.classList.toggle('prima', j < k); });
    lastre.forEach((e, j) => filmato(e.firstElementChild, j === k, j === k + 1)); palla(); setTimeout(palla, 620);
    if (prima >= 0) sc[k].dispatchEvent(new CustomEvent('entra'));
  }
  const vai = (k) => { k = Math.max(0, Math.min(n - 1, k)); scrollTo({ top: alto() + ((k + 0.5) / n) * sera(), behavior: FERMO ? 'instant' : 'smooth' }); };
  li.forEach((e, k) => e.firstElementChild.addEventListener('click', () => vai(k)));
  punti.forEach((e, k) => e.addEventListener('click', () => vai(k)));
  casa.addEventListener('click', (e) => { if (e.target.closest('.sch')) prova.classList.add('via-p'); });
  mostra(0);
  return { scorri() { const p = (scrollY - alto()) / sera(); mostra(Math.max(0, Math.min(n - 1, Math.floor(p * n)))); }, vai, passo: () => i, misura: palla, sc };
}

export function telefoni({ $, $$ }, cli, neg) {
  const [posto, cerca, scheda, quando] = cli.sc, [magazzino, , chat, codice, cassa] = neg.sc, tocco = 380;
  const apri = (sc, q, si = true) => sc.querySelector('[data-f=' + q + ']').classList.toggle('on', si);
  const uno = (b, tutti) => { for (const e of tutti || b.parentElement.children) e.classList.toggle('on', e === b); };
  // where, and how far
  const raggio = posto.querySelector('.corsa'), aghi = [...posto.querySelectorAll('.ago')], ROTTA = [1, 4, 8, 20];
  const largo = () => { const v = +raggio.value; raggio.style.setProperty('--v', ((v - 1) / 49) * 100 + '%'); $$('.sc .v-raggio').forEach((e) => { e.textContent = v + ' km'; }); aghi.forEach((a, i) => a.classList.toggle('on', v >= ROTTA[i])); };
  raggio.addEventListener('input', largo); largo();
  // what
  const griglia = cerca.querySelector('.griglia');
  const vetrina = (tipo) => {
    griglia.innerHTML = '';
    CAPI.map((c, i) => [c, i]).filter(([c]) => tipo === 'tutti' || c.tipo === tipo).slice(0, 6).forEach(([c, i]) => {
      const b = document.createElement('button'), im = new Image(), f = document.createElement('span'); b.type = 'button'; b.tabIndex = -1; b.dataset.capo = i; im.src = src('pezzi/' + c.k); im.alt = ''; f.className = 'f'; f.append(im);
      const riga = (t, x) => { const e = document.createElement(t); e.textContent = x; return e; };
      b.append(f, riga('b', c.cat), riga('small', c.nome), riga('strong', T.euro(c.prezzo))); b.insertAdjacentHTML('beforeend', '<span class="h">' + ic('cuore') + '</span>'); griglia.append(b);
    });
  };
  vetrina('tutti');
  // when: the days one under the other with their time slots, as in the app
  const giorni = quando.querySelector('.giorni');
  [0, 1, 2].forEach((i) => { const g = giorno(i), h = document.createElement('h4'); h.textContent = g.nome + (i > 1 ? ' ' + g.n : ''); giorni.append(h); FASCE.forEach((f, j) => { if (!i && j < 2) return; giorni.insertAdjacentHTML('beforeend', '<button type="button" tabindex="-1" data-giorno="' + i + '" data-fascia="' + j + '">' + ic('ora') + '<span>' + f + '</span>' + ic('dx') + '</button>'); }); });
  // the answer in the chat
  const bolle = chat.querySelector('.bolle'), bozza = chat.querySelector('.bozza'), testo = bozza.textContent, fisse = bolle.children.length; let attesa;
  const dici = (t, c, ora) => { const p = document.createElement('p'); p.className = c; p.textContent = t; if (ora) { const s = document.createElement('small'); s.textContent = ora; p.append(s); } bolle.append(p); return p; };
  const daCapo = () => { clearTimeout(attesa); while (bolle.children.length > fisse) bolle.lastChild.remove(); bozza.classList.remove('vuota'); bozza.firstChild.textContent = testo; };
  const avviso = (sc) => { const a = sc.querySelector('.toast-t'); a.classList.add('on'); clearTimeout(a.t); a.t = setTimeout(() => a.classList.remove('on'), 2200); };
  // the sheets rise by themselves when their step arrives
  const sale = (sc, q) => { apri(sc, q, false); clearTimeout(sc.t); sc.t = setTimeout(() => apri(sc, q), 750); };
  apri(scheda, 'negozi');
  chat.addEventListener('entra', daCapo); codice.addEventListener('entra', () => codice.classList.remove('letto'));
  cerca.addEventListener('entra', () => apri(cerca, 'tipo', false));
  scheda.addEventListener('entra', () => sale(scheda, 'negozi')); cassa.addEventListener('entra', () => { cassa.classList.remove('esito-si', 'esito-no'); sale(cassa, 'esito'); });
  const FA = {
    avanti: (b, v) => v.vai(v.passo() + 1),
    posizione(b) { b.classList.add('on'); posto.querySelector('.io-qui').classList.add('cade'); },
    filtra: () => apri(cerca, 'tipo'),
    chiudi: (b) => b.closest('.su-foglio').classList.remove('on'),
    tipo(b) { uno(b); vetrina(b.dataset.v); const f = cerca.querySelector('.v-filtro'), tutti = b.dataset.v === 'tutti'; f.dataset.it ||= f.textContent; f.textContent = tutti ? f.dataset.it : b.textContent; f.parentElement.classList.toggle('on', !tutti); setTimeout(() => apri(cerca, 'tipo', false), 160); },
    apri: () => apri(scheda, 'negozi'),
    cuore: (b) => b.classList.toggle('on'),
    posto(b, v) { uno(b, scheda.querySelectorAll('.neg-c')); cambia({ negozio: +b.dataset.v }); setTimeout(() => v.vai(3), tocco); },
    salva(b, v) { avviso(magazzino); setTimeout(() => { if (v.passo() === 0) v.vai(1); }, 1300); },
    vaiesito: (b, v) => v.vai(4), vaichat: (b, v) => v.vai(2),
    esitoapri: () => apri(cassa, 'esito'),
    rispondi() {
      if (bozza.classList.contains('vuota')) return; bozza.classList.add('vuota'); bozza.firstChild.textContent = T.scrivi; dici(testo, 'io', '9:42');
      attesa = setTimeout(() => { const p = dici('•••', 'lei scrive'); attesa = setTimeout(() => { p.remove(); dici(T.risposta, 'lei', '9:43'); }, 1100); }, 600);
    },
    leggi(b, v) { if (codice.classList.contains('letto')) v.vai(4); else codice.classList.add('letto'); },
    venduto(b) { cassa.classList.remove('esito-si', 'esito-no'); cassa.classList.add('esito-' + b.dataset.v); apri(cassa, 'esito', false); avviso(cassa); },
  };
  for (const [tel, v] of [[$('#tel-1'), cli], [$('#tel-2'), neg]]) tel.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const h = e.target.closest('.h');
    if (h) { h.classList.toggle('cu'); h.classList.toggle('on'); }
    else if (b.dataset.fa) FA[b.dataset.fa](b, v);
    else if (b.dataset.pz) { const c = capo(), i = +b.dataset.pz; c.pz[i] = Math.max(0, Math.min(9, c.pz[i] + +b.dataset.v)); aggiorna(); }
    else if (b.dataset.capo) { cambia({ capo: +b.dataset.capo }); setTimeout(() => v.vai(2), 160); }
    else if (b.dataset.t) cambia({ taglia: +b.dataset.t });
    else if (b.dataset.giorno) { uno(b, giorni.querySelectorAll('button')); cambia({ giorno: +b.dataset.giorno, fascia: +b.dataset.fascia }); setTimeout(() => v.vai(4), tocco); }
  });
}
