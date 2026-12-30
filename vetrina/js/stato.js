// What the visitor has chosen: the same piece, size, store and time go through the first phone, the customer's and the store's.
import { CAPI, FASCE, NEGOZI, T } from './dati.js';
import { src } from './capo.js';
const S = { capo: 0, taglia: CAPI[0].prima, raggio: 0, negozio: 0, giorno: 1, fascia: 2 }, sente = [];
const ogni = (c, f) => document.querySelectorAll(c).forEach(f), scrivi = (c, t) => ogni(c, (e) => { if (e.textContent !== t) e.textContent = t; });
export const capo = () => CAPI[S.capo], km = () => capo().km[S.taglia];
export const giorno = (i) => { const g = new Date(); g.setDate(g.getDate() + i); return { n: g.getDate(), nome: i === 0 ? T.oggi : i === 1 ? T.domani : T.giorni[g.getDay()] }; };
export const ic = (n) => '<svg class="ic" aria-hidden="true"><use href="#i-' + n + '"/></svg>';
const pezzi = (el, c, f) => { if (el.dataset.k !== c.k) { el.dataset.k = c.k; el.innerHTML = c.tg.map(f).join(''); } };
export function mostra() {
  const c = capo(), g = giorno(S.giorno), quando = g.nome + (S.giorno > 1 ? ' ' + g.n : '') + ' · ' + FASCE[S.fascia], tg = c.tg[S.taglia];
  const parole = { nome: c.nome, breve: c.breve, ucapo: c.uno, suo: c.uno, suo2: c.suo, prezzo: T.euro(c.prezzo), cifra: T.cifra(c.prezzo), taglia: tg, negozio: NEGOZI[S.negozio], quando, cat: c.cat, colore: c.colore, giorno: g.nome + (S.giorno > 1 ? ' ' + g.n : ''), fascia: FASCE[S.fascia], num: String(c.prezzo) };
  for (const k in parole) scrivi('.v-' + k, parole[k]);
  ogni('.v-foto', (e) => { const n = src('pezzi/' + c.k); if (e.src !== n) e.src = n; });
  ogni('.v-taglie', (e) => { pezzi(e, c, (t, i) => '<button type="button" tabindex="-1" data-t="' + i + '"><span>' + t + '</span></button>'); [...e.children].forEach((b, i) => b.classList.toggle('on', i === S.taglia)); });
  ogni('.v-tinta', (e) => { e.style.background = c.tinta; });
  ogni('.v-mie', (e) => {
    pezzi(e, c, (t, i) => '<div class="pz"><b>' + t + '</b><button type="button" tabindex="-1" data-pz="' + i + '" data-v="-1">' + ic('meno') + '</button><i></i><button type="button" tabindex="-1" data-pz="' + i + '" data-v="1">' + ic('piu') + '</button></div>');
    [...e.children].forEach((r, i) => { r.children[2].textContent = c.pz[i]; r.classList.toggle('no', !c.pz[i]); });
  });
}
export function cambia(n) {
  if ('capo' in n && n.capo !== S.capo) n = { taglia: CAPI[n.capo].prima, ...n };
  Object.assign(S, n); mostra(); sente.forEach((f) => f(S, n));
}
export const ascolta = (f) => { sente.push(f); };
export default S;
