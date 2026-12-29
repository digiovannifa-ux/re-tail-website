// The time in Italy, when a shop is open and when one can go.
import { FASCE } from './dati.js';
import { T, IT } from './testi.js';
const minuti = (t) => { const [h, m] = t.split(':'); return h * 60 + +m; };
const fasce = (s) => s.split(' · ').filter(Boolean).map((r) => r.split('–')).map(([a, b]) => ({ a, b, da: minuti(a), al: minuti(b) }));
const FESTE = ['1/1', '1/5', '15/8', '25/12', '26/12']; // the shops rest
export const aperto = (n, t, i = 0) => { const d = new Date(t.data); d.setUTCDate(d.getUTCDate() + i); return FESTE.includes(`${d.getUTCDate()}/${d.getUTCMonth() + 1}`) ? '' : n.ore[(t.g + i) % 7]; }; // the hours of a shop, i days from now
export function adesso() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', weekday: 'short', year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  const g = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(p.weekday);
  return { g, giorno: IT.giorni[g], m: p.hour * 60 + +p.minute, ora: `${+p.hour}:${p.minute}`, data: new Date(Date.UTC(p.year, p.month - 1, p.day)), scritta: `${p.day.padStart(2, '0')}/${p.month.padStart(2, '0')}/${p.year}` };
}
export function apertura(n) {
  const t = adesso(), oggi = fasce(aperto(n, t)), ora = oggi.find((r) => t.m >= r.da && t.m < r.al), poi = oggi.find((r) => r.da > t.m);
  if (ora) return [true, T.aperto(ora.b)];
  if (poi) return [false, T.apre(poi.a)];
  for (let i = 1; i < 8; i++) { const r = fasce(aperto(n, t, i))[0]; if (r) return [false, T.apre(r.a, i === 1 ? T.vicini[1] : T.giorni[(t.g + i) % 7])]; }
  return [false, ''];
}
// the visits of the day in a shop, as its app shows them (when it rests today, those of the next day it opens)
export function giornata(n) {
  const t = adesso(); let i = 0; while (i < 7 && !aperto(n, t, i)) i++;
  const r = fasce(aperto(n, t, i)), f = FASCE.filter((w) => r.some((x) => x.da <= w.verso && x.al > w.verso)), dopo = f[f.length - 1];
  return { nome: IT.vicini[i] || IT.giorni[(t.g + i) % 7], visite: [f[0], dopo, dopo].map((w) => ({ ore: w.ore, stato: i || t.m < minuti(w.ore.slice(0, 5)) ? 'Prenotata' : t.m < w.al ? 'In corso' : 'Completata' })) };
}
// the next days on which one can go, each with the hours when the shop is open
export function visite(n) {
  const t = adesso(), out = [];
  for (let i = 0; i < 7 && out.length < 4; i++) {
    const r = fasce(aperto(n, t, i)), f = FASCE.filter((w) => r.some((x) => x.da <= w.verso && x.al > w.verso) && (i || t.m < w.al - 40));
    if (!f.length) continue;
    const d = new Date(t.data), k = (t.g + i) % 7;
    d.setUTCDate(d.getUTCDate() + i);
    const lungo = (L) => (L.vicini[i] ? L.vicini[i][0].toUpperCase() + L.vicini[i].slice(1) : L.data(L.giorni[k], d.getUTCDate(), L.mesi[d.getUTCMonth()]));
    out.push({ detto: T.vicini[i] || T.quando(T.giorni[k]), lungo: lungo(T), suo: lungo(IT), f }); // suo: as the store reads it
  }
  return out;
}
