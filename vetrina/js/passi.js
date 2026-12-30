// The two stories in five steps, one for who shops and one for who has a store. The scroll says which step it is; a tap on a
// step, or on the button inside the phone, scrolls there. The phones work: what is chosen in the first arrives in the second.
import { CAPI, T } from './dati.js';
import { src } from './capo.js';
import S, { capo, cambia, giorno } from './stato.js';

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
  const [posto, cerca, , quando, visita] = cli.sc, [mio, , chat, codice, cassa] = neg.sc;
  // where, and how far
  const raggio = posto.querySelector('.corsa'), aghi = [...posto.querySelectorAll('.ago')], ROTTA = [2, 4, 5, 8];
  const largo = () => { const v = +raggio.value; raggio.style.setProperty('--v', ((v - 1) / 9) * 100 + '%'); posto.querySelector('.v-raggio').textContent = v + ' km'; posto.querySelector('.giro').style.setProperty('--km', v); aghi.forEach((a, i) => a.classList.toggle('on', v >= ROTTA[i])); };
  raggio.addEventListener('input', largo); largo();
  // what
  const griglia = cerca.querySelector('.griglia');
  const vetrina = (tipo) => {
    griglia.innerHTML = '';
    CAPI.map((c, i) => [c, i]).filter(([c]) => tipo === 'tutti' || c.tipo === tipo).slice(0, 6).forEach(([c, i]) => { const b = document.createElement('button'), im = new Image(), n = document.createElement('b'), p = document.createElement('small'); b.type = 'button'; b.tabIndex = -1; b.dataset.capo = i; im.src = src('pezzi/' + c.k); im.alt = ''; n.textContent = c.nome; p.textContent = T.euro(c.prezzo); b.append(im, n, p); griglia.append(b); });
  };
  vetrina('tutti');
  // when
  const giorni = quando.querySelector('.giorni');
  [0, 1, 2, 3].forEach((i) => { const g = giorno(i), b = document.createElement('button'), s = document.createElement('small'), n = document.createElement('b'); b.type = 'button'; b.tabIndex = -1; b.dataset.giorno = i; s.textContent = g.nome; n.textContent = g.n; b.append(s, n); if (i === S.giorno) b.className = 'on'; giorni.append(b); });
  const uno = (b) => { for (const e of b.parentElement.children) e.classList.toggle('on', e === b); };
  const chiudi = () => visita.querySelectorAll('.esce').forEach((e) => e.classList.remove('on'));
  // the answer in the chat
  const bolle = chat.querySelector('.bolle'), pronte = chat.querySelector('.pronte'), inizio = bolle.innerHTML; let attesa;
  const dici = (t, c) => { const p = document.createElement('p'); p.className = c; p.textContent = t; bolle.append(p); return p; };
  const daCapo = () => { clearTimeout(attesa); while (bolle.children.length > 1) bolle.lastChild.remove(); pronte.classList.remove('fatto'); pronte.querySelector('.tasto-t')?.remove(); };
  chat.addEventListener('entra', daCapo); codice.addEventListener('entra', () => codice.classList.remove('letto')); visita.addEventListener('entra', chiudi);
  const FA = {
    avanti: (b, v) => v.vai(v.passo() + 1),
    posizione(b) { b.classList.add('on'); const q = posto.querySelector('.io-qui'); q.classList.remove('cade'); void q.offsetWidth; q.classList.add('cade'); setTimeout(() => { raggio.value = Math.max(5, raggio.value); largo(); }, 700); },
    tipo(b) { uno(b); vetrina(b.dataset.v); },
    posto(b) { uno(b); cambia({ negozio: +b.dataset.v }); },
    fascia(b) { uno(b); cambia({ fascia: +b.dataset.v }); },
    esito(b) { uno(b); chiudi(); visita.querySelector('[data-e=' + b.dataset.v + ']').classList.add('on'); },
    visibile: (b) => b.classList.toggle('on'),
    rispondi(b, v) {
      if (pronte.classList.contains('fatto')) return; pronte.classList.add('fatto'); dici(b.textContent, 'io');
      attesa = setTimeout(() => { const p = dici('•••', 'lei scrive'); attesa = setTimeout(() => { p.className = 'lei'; p.textContent = T.risposta; const a = document.createElement('button'); a.type = 'button'; a.tabIndex = -1; a.className = 'tasto-t'; a.dataset.fa = 'avanti'; a.textContent = T.avanti; pronte.append(a); }, 1100); }, 600);
    },
    leggi(b, v) { if (codice.classList.contains('letto')) v.vai(4); else codice.classList.add('letto'); },
    venduto(b) { uno(b); cassa.querySelector('.scontrino').classList.toggle('niente', b.dataset.v === 'no'); },
  };
  for (const [tel, v] of [[$('#tel-1'), cli], [$('#tel-2'), neg]]) tel.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.fa) FA[b.dataset.fa](b, v);
    else if (b.dataset.capo) { cambia({ capo: +b.dataset.capo }); setTimeout(() => v.vai(2), 160); } else if (b.dataset.t) cambia({ taglia: +b.dataset.t }); else if (b.dataset.giorno) { uno(b); cambia({ giorno: +b.dataset.giorno }); } else if ('mia' in b.dataset) { b.classList.toggle('on'); b.classList.toggle('via'); }
  });
}
