// Six real pieces of the Re·Tail catalogue, with the shops of Bari and Andria that had them, size by size, on
// 29 December 2026. They are an example (the footer says so): the live ones are in the app.
// How a piece hangs, in fractions of its own width: collo, where the middle of the neck is; gr, how wide its hanger;
// cala, how far under the hook it starts. d is the back of the collar (left, top, width, height), l the laces of the
// shoes; et is where its tag is pinned; sacco its width in the bag. v: lo, la, le.
import { EN, T } from './testi.js';
const d = (it, en) => (EN ? en : it);
export const CAPI = [
  { k: 'abito', nome: d('un abito a fiori', 'a floral dress'), suo: 'un abito a fiori', v: 'o', marca: 'Zimmermann', prezzo: '€720', id: 18, w: 940, h: 1551, collo: 0.4973, gr: 0.7, cala: 0.1911, et: [0.15, 0.6], sacco: 214, fondo: '#DCEFE5', muro: '#F49AC5', parola: '#C2246F', prima: '42', taglie: ['38', '40', '42', '44'], dove: { 38: 'tessitore', 40: 'bagnato', 42: 'nugnes', 44: 'nugnes' } },
  { k: 'pile', nome: d('un pile viola', 'a purple fleece'), suo: 'un pile viola', v: 'o', marca: 'The North Face', prezzo: '€180', id: 2270, w: 1100, h: 987, collo: 0.4995, gr: 0.56, cala: 0.0374, d: [0.42545, 0, 0.14909, 0.15907], et: [0.13, 0.62], sacco: 268, fuori: 0.47, fondo: '#EFE9FB', muro: '#FFC94A', parola: '#4B23B5', prima: 'M', taglie: ['S', 'M', 'L', 'XL'], dove: { S: 'peeper', M: 'peeper', L: 'peeper', XL: 'peeper' } },
  { k: 'maglione', nome: d('un maglione giallo', 'a yellow sweater'), suo: 'un maglione giallo', v: 'o', marca: 'Carne Bollente', prezzo: '€250', id: 2047, w: 1100, h: 941, collo: 0.505, gr: 0.58, cala: 0.0746, d: [0.40455, 0, 0.20091, 0.10202], et: [0.12, 0.62], sacco: 268, fuori: 0.47, fondo: '#FFF1D0', muro: '#2C8F62', parola: '#CF1F33', prima: 'S', taglie: ['S', 'M', 'L'], dove: { S: 'maisonop', M: 'maisonop', L: 'maisonop' } },
  { k: 'scarpe', nome: d('delle sneakers', 'some sneakers'), suo: 'delle sneakers', v: 'e', marca: 'Flower Mountain', prezzo: '€230', id: 2010, w: 1031, h: 794, collo: 0.4966, gr: 0, cala: 0.3608, l: [0.1736, 0, 0.3346, 0.6945], et: [0.08, 0.74], sacco: 250, fuori: 0.62, fondo: '#FBEBDD', muro: '#8ED4C6', parola: '#C9510F', prima: '39', taglie: ['36', '37', '38', '39', '40', '41'], dove: { 36: 'avantgarde', 37: 'avantgarde', 38: 'avantgarde', 39: 'avantgarde', 40: 'avantgarde', 41: 'avantgarde' } },
  { k: 'trench', nome: d('un trench', 'a trench coat'), suo: 'un trench', v: 'o', marca: 'Burberry', prezzo: d('€1.246', '€1,246'), id: 36, w: 640, h: 1436, collo: 0.4815, gr: 0.8, cala: -0.2194, d: [0.37344, 0.00209, 0.21719, 0.20195], et: [0.09, 0.47], sacco: 176, fuori: 0.27, fondo: '#F3EDE1', muro: '#9CC4E8', parola: '#7A5A26', prima: 'S', taglie: ['XS', 'S', 'M', 'L'], dove: { XS: 'bagnato', S: 'nugnes', M: 'bagnato', L: 'nugnes' } },
  { k: 'giacca', nome: d('una giacca verde', 'a green jacket'), suo: 'una giacca verde', v: 'a', marca: 'Standard Types', prezzo: '€290', id: 2058, w: 1100, h: 817, collo: 0.507, gr: 0.56, cala: -0.0097, d: [0.44182, 0, 0.13273, 0.19094], et: [0.13, 0.68], sacco: 268, fuori: 0.52, fondo: '#EEF0DE', muro: '#FF9F6B', parola: '#4C4C1F', prima: 'L', taglie: ['S', 'M', 'L', 'XL'], dove: { S: null, M: 'bananabenz', L: 'bananabenz', XL: 'bananabenz' } },
];
const sempre = (o) => Array(7).fill(o), feriali = (o) => [...Array(6).fill(o), ''];
// week from Monday, as in the app
export const NEGOZI = {
  nugnes: { nome: 'Nugnes 1920', via: 'Via Argiro 78', citta: 'Bari', tipo: 'Luxury', ore: ['16:30–20:30', '10:00–13:00 · 16:30–20:30', '10:00–13:00 · 16:30–20:30', '10:00–13:00 · 16:30–20:30', '10:00–13:00 · 16:30–20:30', '10:00–20:30', '10:00–13:00 · 16:30–20:30'] },
  bagnato: { nome: 'Bagnato', via: 'Via Putignani 70', citta: 'Bari', tipo: 'Designer', ore: sempre('10:00–19:30') },
  tessitore: { nome: 'Tessitore Boutique', via: 'Via Sparano 102', citta: 'Bari', tipo: 'Multi-brand', ore: sempre('09:30–20:00') },
  maisonop: { nome: 'Maison Operative', via: 'Corso Vittorio Emanuele II 62', citta: 'Bari', tipo: 'Concept store', ore: feriali('09:30–13:30 · 16:30–20:30') },
  bananabenz: { nome: 'Banana Benz', via: 'Corso Cavour 45', citta: 'Bari', tipo: 'Casual e denim', ore: ['09:00–13:00 · 16:00–20:15', '09:00–13:00 · 16:00–20:15', '09:00–13:00 · 16:00–20:15', '09:00–13:00 · 16:00–20:15', '09:00–20:15', '09:00–20:15', '10:00–13:00 · 16:30–20:15'] },
  peeper: { nome: 'Peeper', via: 'Via Duca di Genova 2', citta: 'Andria', tipo: 'Streetwear', ore: feriali('09:30–13:00 · 17:00–21:00') },
  avantgarde: { nome: 'Avant-Garde', via: 'Viale Roma 27', citta: 'Andria', tipo: 'Multi-brand', ore: ['17:00–20:30', ...Array(5).fill('09:30–13:00 · 17:00–20:30'), ''] },
  barney: { nome: 'Barney Boutique', via: 'Via Duca di Genova 27', citta: 'Andria', tipo: 'Boutique', ore: feriali('09:00–13:00 · 17:00–21:00') },
  quarantadonna: { nome: 'Quaranta Donna', via: 'Via Regina Margherita 104', citta: 'Andria', tipo: 'Luxury', ore: [...Array(5).fill('10:00–13:00 · 16:30–20:30'), '10:00–13:00 · 17:00–20:30', ''] },
};
// the app's three windows for a visit, and the minute at which the shop must be open to say so
export const FASCE = [
  { detto: T.fasce[0], ore: '10:00 – 13:30', verso: 660, al: 810 },
  { detto: T.fasce[1], ore: '13:30 – 17:00', verso: 900, al: 1020 },
  { detto: T.fasce[2], ore: '17:00 – 20:00', verso: 1050, al: 1200 },
];
// what the pills of the other sentences say, the line under them and what the wall does
// (s: the picture in the phone, foglio: where its sheet starts, cima: the colour behind the clock, ico: the balloon)
export const NIENTE = [
  { detto: d('pacchi', 'parcels'), testo: d('Il capo è già in città, appeso in negozio. Non deve viaggiare per arrivare da te.', 'The item is already in town, hanging in a store. It doesn’t have to travel to reach you.') },
  { detto: d('resi', 'returns'), testo: d('Lo provi prima di pagarlo. Se non ti sta lo lasci lì, e non c’è niente da rispedire.', 'You try it on before you pay. If it doesn’t fit you leave it there, and there’s nothing to send back.') },
  { detto: d('attese', 'waiting'), testo: d('Vedi chi ce l’ha adesso e ci passi oggi, non quando arriva il corriere.', 'You see who has it now and drop by today, not when the courier turns up.') },
];
// the screens of the customers' app come in the language of the page, those of the stores' app in Italian
export const APP = [
  { detto: d('guardo la mappa', 'I check the map'), s: d('a-mappa', 'en/a-mappa'), ico: 'mappa', testo: d('I negozi vicino a te, con gli orari di oggi e la strada per arrivarci.', 'The stores near you, with today’s opening hours and the way to get there.') },
  { detto: d('cerco la taglia', 'I pick my size'), s: d('a-taglia', 'en/a-taglia'), ico: 'cerca', testo: d('Filtri per taglia, marca e prezzo: vedi solo quello che c’è davvero vicino a te.', 'Filter by size, brand and price: you only see what is really there, near you.') },
  { detto: d('salvo i capi', 'I save my picks'), s: d('a-salvo', 'en/a-salvo'), ico: 'cuore', testo: d('Con il cuore ritrovi i capi che ti piacciono e segui i negozi preferiti.', 'Tap the heart to find the items you like again and to follow your favourite stores.') },
  { detto: d('scrivo al negozio', 'I ask the store'), s: d('a-chat', 'en/a-chat'), ico: 'chat', testo: d('Chiedi se veste stretto o se arriva un altro colore: ti risponde chi ci lavora.', 'Ask if it runs small or if another colour is coming in: the people who work there answer.') },
  { detto: d('chiedo un avviso', 'I set an alert'), s: d('a-avviso', 'en/a-avviso'), ico: 'avviso', foglio: 0.5298, cima: '#6B736D', testo: d('La tua taglia è finita? Ti avvisiamo appena torna in un negozio.', 'Your size has sold out? We tell you as soon as it’s back in a store.') },
];
export const NEG = [
  { detto: d('vedo chi arriva', 'I see my visits'), s: 'n-casa', ico: 'avviso', testo: d('Un messaggio ti dice chi passa, quando e che cosa vuole provare.', 'A message tells you who is coming, when, and what they want to try on.') },
  { detto: d('rispondo in chat', 'I reply in chat'), s: 'n-chat', ico: 'chat', testo: d('Rispondi ai clienti dal telefono o dal computer, come in una chat qualsiasi.', 'You answer customers from your phone or your computer, as in any other chat.') },
  { detto: d('cambio le taglie', 'I update sizes'), s: 'n-taglie', ico: 'prezzo', testo: d('Togli una taglia quando la vendi, la rimetti quando torna: chi cerca vede sempre il vero.', 'Take a size off when you sell it, put it back when it returns: shoppers always see what’s really there.') },
  { detto: d('leggo il codice', 'I scan the code'), s: 'n-codice', ico: 'codice', foglio: 0.5978, cima: '#757E78', testo: d('All’arrivo inquadri il codice del cliente e segni com’è andata la visita.', 'When customers arrive you scan their code, then note how the visit went.') },
  { detto: d('so cosa cercano', 'I plan my orders'), s: 'n-cercano', ico: 'cerca', testo: d('Le taglie che i clienti aspettano e i capi che salvano: sai che cosa riordinare.', 'The sizes customers are waiting for and the items they save: you know what to reorder.') },
];
