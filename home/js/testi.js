// Every word the page writes by itself, in the two languages: <html lang> says which. What stands still is in the two index.html.
export const EN = document.documentElement.lang === 'en';
export const CASA = new URL('../', import.meta.url).href; // the folder of the pictures, whatever page asks for them
const it = {
  cambia: (t) => `${t}, cambia`,
  // risposta
  ceLha: (v, chi) => `${v === 'e' ? 'Ce le ha' : 'Ce l’ha'} ${chi}.`, no: 'Questa taglia adesso no.', torna: 'Ti avvisiamo appena torna in un negozio.', prenota: 'Prenota la visita', avvisami: 'Avvisami',
  taglia: (t) => `Taglia ${t}`, cifre: (p) => p.slice(1) + ',00',
  // provo
  voce: (v) => v,
  prova: (sta, v) => (sta ? 'mi sta' : 'non mi sta') + (v === 'e' ? 'nno' : ''),
  provato: (sta, v) => (sta ? `L${v} compri lì, in cassa, al prezzo del negozio. Esci con il sacchetto in mano.` : `L${v} lasci lì e ne provi ${{ a: 'un’altra', e: 'un altro paio' }[v] || 'un altro'}. Non hai pagato niente.`),
  // orari
  giorni: ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato', 'domenica'], mesi: ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'], vicini: ['oggi', 'domani'],
  quando: (g) => g, data: (g, n, mese) => `${g[0].toUpperCase()}${g.slice(1, 3)} ${n} ${mese}`,
  aperto: (ora) => `Aperto ora, chiude alle ${ora}`, apre: (ora, g) => `Apre ${g ? g + ' ' : ''}alle ${ora}`,
  fasce: ['verso le 11', 'verso le 15', 'dopo le 17'],
  // dove
  citta: {},
  siamo: (c) => `${ad(c)[0].toUpperCase()}${ad(c).slice(1)} ci siamo già. Apri Re·Tail e guarda chi ha il tuo capo.`,
  vicina: (c, km, a) => `${c} è a ${km} km da ${a}: i negozi di ${a} li puoi già cercare.`,
  nonAncora: (c) => `${ad(c)[0].toUpperCase()}${ad(c).slice(1)} non ci siamo ancora. Scrivici: partiamo da chi ce lo chiede.`,
  sconosciuta: 'Non la troviamo sulla mappa: prova con il nome del comune, oppure scrivici.',
  apri: 'Apri Re·Tail', chiedi: (c) => `Chiedi Re·Tail ${ad(c)}`, oggetto: (c) => `Vorrei Re·Tail ${ad(c)}`,
};
const ad = (c) => (/^a/i.test(c) ? 'ad ' : 'a ') + c;
const en = {
  cambia: (t) => `${t}, change`,
  ceLha: (v, chi) => `${chi} has ${v === 'e' ? 'them' : 'it'}.`, no: 'Not in this size right now.', torna: 'We’ll tell you as soon as it’s back in a store.', prenota: 'Book a visit', avvisami: 'Notify me',
  taglia: (t) => `Size ${t}`, cifre: (p) => p.slice(1) + '.00',
  voce: (v) => (v === 'e' ? 'them' : 'it'),
  prova: (sta, v) => (v === 'e' ? (sta ? 'they fit' : 'they pinch') : sta ? 'it fits' : 'it’s too big'),
  provato: (sta, v) => (sta ? `You buy ${v === 'e' ? 'them' : 'it'} there, at the till, at the store’s price. You walk out with the bag in your hand.` : `You leave ${v === 'e' ? 'them there and try another pair' : 'it there and try another one'}. You haven’t paid a thing.`),
  giorni: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], mesi: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], vicini: ['today', 'tomorrow'],
  quando: (g) => `on ${g}`, data: (g, n, mese) => `${g.slice(0, 3)} ${n} ${mese}`,
  aperto: (ora) => `Open now, closes at ${ora}`, apre: (ora, g) => `Opens ${g ? g + ' ' : ''}at ${ora}`,
  fasce: ['around 11 am', 'around 3 pm', 'after 5 pm'],
  citta: { Roma: 'Rome', Milano: 'Milan', Napoli: 'Naples', Torino: 'Turin', Genova: 'Genoa', Firenze: 'Florence', Venezia: 'Venice', Padova: 'Padua', Siracusa: 'Syracuse', Mantova: 'Mantua' },
  siamo: (c) => `We’re already in ${c}. Open Re·Tail and see who has what you want.`,
  vicina: (c, km, a) => `${c} is ${km} km from ${a}: you can already search the stores in ${a}.`,
  nonAncora: (c) => `We’re not in ${c} yet. Write to us: we start from those who ask.`,
  sconosciuta: 'We can’t find it on the map: try the name of the town, or write to us.',
  apri: 'Open Re·Tail', chiedi: (c) => `Ask for Re·Tail in ${c}`, oggetto: (c) => `I’d like Re·Tail in ${c}`,
};
export const IT = it, T = EN ? en : it; // the stores' app speaks Italian only: its screens stay as they are on the English page too
