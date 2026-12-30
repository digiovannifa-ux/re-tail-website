// What the page shows as an example: seven pieces and three kinds of store. No real names, no real availability.
export const EN = document.documentElement.lang === 'en';
const d = (it, en) => (EN ? en : it);
// How a piece hangs, in fractions of its own width: collo, where the middle of the neck is; cala, from the top of the
// hanger's ring to the top of the picture; g the hanger seen through the collar, d the back of the collar, l the laces,
// o the shadow (left, top, width, height). W is its width on the rail, in rem. km: how far each size is.
export const CAPI = [
  { k: 'abito', cat: d('Vestiti', 'Dresses'), colore: d('Fantasia', 'Print'), tinta: 'linear-gradient(135deg,#E5484D,#F5A524,#3FB950,#3E8EDE,#9B59B6)', pz: [1, 2, 3, 1], tipo: 'vestiti', nome: d('Abito a fiori', 'Floral dress'), uno: d('un abito a fiori', 'a floral dress'), suo: d('L’abito a fiori', 'the floral dress'), breve: d('abito a fiori', 'floral dress'), prezzo: 189, tg: ['38', '40', '42', '44'], km: [1.4, 0.3, 0.3, 6.2], prima: 2, W: 10.4, w: 940, h: 1559, collo: 0.4973, cala: 0.1353, g: [0.1553, -0.1362, 0.6851, 0.2447], o: [-0.2761, -0.4123, 1.5531, 2.3469] },
  { k: 'denim', cat: d('Camicie', 'Shirts'), colore: d('Denim', 'Denim'), tinta: '#5B7FA6', pz: [1, 2, 2, 1], tipo: 'giacche', nome: d('Camicia di jeans', 'Denim shirt'), uno: d('una camicia di jeans', 'a denim shirt'), suo: d('La camicia di jeans', 'the denim shirt'), breve: d('camicia di jeans', 'denim shirt'), prezzo: 99, tg: ['S', 'M', 'L', 'XL'], km: [0.9, 0.9, 0.3, 1.4], prima: 2, W: 15.2, w: 1100, h: 1230, collo: 0.5055, cala: -0.0055, g: [0.4518, 0, 0.1073, 0.1145], o: [-0.1944, -0.3399, 1.39, 1.6524] },
  { k: 'maglione', cat: d('Maglieria', 'Knitwear'), colore: d('Giallo', 'Yellow'), tinta: '#F2C230', pz: [0, 2, 3, 1], tipo: 'maglie', nome: d('Maglione giallo', 'Yellow sweater'), uno: d('un maglione giallo', 'a yellow sweater'), suo: d('Il maglione giallo', 'the yellow sweater'), breve: d('maglione giallo', 'yellow sweater'), prezzo: 79, tg: ['XS', 'S', 'M', 'L'], km: [6.2, 0.3, 0.9, 0.3], prima: 1, W: 15.8, w: 1100, h: 941, collo: 0.505, cala: 0.0518, d: [0.40455, 0, 0.20091, 0.0873], g: [0.4055, -0.0545, 0.2018, 0.1409], o: [-0.1538, -0.2084, 1.3077, 1.2173] },
  { k: 'trench', cat: d('Cappotti', 'Coats'), colore: d('Beige', 'Beige'), tinta: '#D8C3A0', pz: [1, 1, 2, 1], tipo: 'giacche', nome: d('Trench beige', 'Beige trench coat'), uno: d('un trench', 'a trench coat'), suo: d('Il trench', 'the trench coat'), breve: d('trench', 'trench coat'), prezzo: 249, tg: ['XS', 'S', 'M', 'L'], km: [1.4, 0.3, 0.3, 0.9], prima: 2, W: 8.6, w: 640, h: 1436, collo: 0.4815, cala: -0.0563, d: [0.37344, 0.0047, 0.21719, 0.4531], g: [0.3734, 0.0063, 0.2156, 0.45], o: [-0.3452, -0.3452, 1.6914, 2.9341] },
  { k: 'scarpe', cat: d('Sneakers', 'Sneakers'), colore: d('Multicolore', 'Multicolour'), tinta: 'linear-gradient(135deg,#E5484D,#F5A524,#3FB950,#3E8EDE,#9B59B6)', pz: [1, 2, 2, 0], tipo: 'scarpe', nome: d('Sneakers colorate', 'Colourful sneakers'), uno: d('delle sneakers', 'some sneakers'), suo: d('Il 39 delle sneakers', 'the size 39 sneakers'), breve: 'sneakers', prezzo: 119, tg: ['37', '38', '39', '40'], km: [0.9, 0.9, 0.3, 1.4], prima: 2, W: 13.4, w: 1031, h: 794, collo: 0.4966, cala: 0.3608, l: [0.1736, 0, 0.3346, 0.6945], o: [-0.1538, -0.1538, 1.3077, 1.0778] },
  { k: 'giacca', cat: d('Giacche', 'Jackets'), colore: d('Verde', 'Green'), tinta: '#3F6B4B', pz: [1, 2, 2, 1], tipo: 'giacche', nome: d('Giacca verde', 'Green jacket'), uno: d('una giacca verde', 'a green jacket'), suo: d('La giacca verde', 'the green jacket'), breve: d('giacca verde', 'green jacket'), prezzo: 129, tg: ['S', 'M', 'L', 'XL'], km: [0.3, 1.4, 0.3, 0.9], prima: 2, W: 16.6, w: 1100, h: 817, collo: 0.507, cala: 0.0055, d: [0.44182, 0, 0.13273, 0.1418], g: [0.4418, -0.0073, 0.1318, 0.1482], o: [-0.1538, -0.1611, 1.3077, 1.0577] },
  { k: 'dolcevita', cat: d('Maglieria', 'Knitwear'), colore: d('Bordeaux', 'Burgundy'), tinta: '#7A1F33', pz: [2, 2, 1, 0], tipo: 'maglie', nome: d('Dolcevita bordeaux', 'Burgundy turtleneck'), uno: d('un dolcevita', 'a turtleneck'), suo: d('Il dolcevita', 'the turtleneck'), breve: d('dolcevita', 'turtleneck'), prezzo: 69, tg: ['S', 'M', 'L', 'XL'], km: [0.3, 0.3, 1.4, 6.2], prima: 1, W: 11.6, w: 849, h: 1360, collo: 0.4971, cala: -0.0353, g: [0.371, 0, 0.2532, 0.1449], o: [-0.2754, -0.4639, 1.5493, 2.3412] },
];
export const NEGOZI = [d('Boutique in centro', 'Downtown boutique'), d('Negozio di quartiere', 'Neighbourhood store'), d('Multimarca sul corso', 'High street store')];
export const RAGGI = [1, 5, 10];
export const FASCE = ['10:00 – 13:30', '13:30 – 17:00', '17:00 – 20:00'];
const num = (v) => v.toLocaleString(EN ? 'en-GB' : 'it-IT');
export const T = {
  euro: (v) => '€' + num(v), cifra: (v) => v.toLocaleString(EN ? 'en-GB' : 'it-IT', { minimumFractionDigits: 2 }),
  lontano: (km) => (km < 1 ? Math.round(km * 1000) + ' m' : num(km) + ' km'),
  chi: (km) => (km < 0.5 ? NEGOZI[0] : km < 1 ? NEGOZI[1] : km < 5 ? NEGOZI[2] : d('Boutique fuori città', 'Out-of-town boutique')),
  ce: (km) => d('C’è, a ' + T.lontano(km) + ' da te', 'Found it, ' + T.lontano(km) + ' away'),
  allarga: (r, km) => d('Entro ' + r + ' km no: allarga a ' + km + ' km', 'Not within ' + r + ' km: widen to ' + km + ' km'),
  a: (km) => d(' a ' + T.lontano(km) + ' · aperto', ' · ' + T.lontano(km) + ' · open'), nessuno: (r) => d('Nessuno entro ' + r + ' km', 'Nobody within ' + r + ' km'),
  prenota: d('Prenota in negozio', 'Book in store'), piu: d('Cerca più lontano', 'Search further'),
  oggi: d('Oggi', 'Today'), domani: d('Domani', 'Tomorrow'), giorni: EN ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] : ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'],
  risposta: d('Perfetto, a presto!', 'Great, see you soon!'), scrivi: d('Scrivi un messaggio…', 'Write a message…'), era: d('Era qui!', 'It was here!'), qui: d('Ce l’ha!', 'It’s here!'),
  base: d('Partiamo da Bari e Andria, un quartiere alla volta. E da te?', 'We start from Bari and Andria, one neighbourhood at a time. What about your town?'),
  siamo: (c) => d(c + ': si parte proprio da qui.', c + ': this is where we start.'),
  vicina: (c, km, v) => d(c + ' è a ' + km + ' km da ' + v + ': ci siamo quasi.', c + ' is ' + km + ' km from ' + v + ': we’re nearly there.'),
  nonAncora: (c) => d('A ' + c + ' non ci siamo ancora: diccelo, cresciamo dove ce lo chiedono.', 'We’re not in ' + c + ' yet: tell us, we grow where people ask for us.'),
  ignota: d('Non conosco questo comune: prova con il nome intero.', 'I don’t know this town: try its full name.'),
  chiedi: (c) => d('Chiedi Re·Tail a ' + c, 'Ask for Re·Tail in ' + c), chiediTua: d('Chiedi Re·Tail nella tua città', 'Ask for Re·Tail in your town'), oggetto: (c) => d('Vorrei Re·Tail a ' + c, 'I’d like Re·Tail in ' + c),
};
