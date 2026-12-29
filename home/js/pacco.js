// "Niente pacchi": the pink ball drops on a parcel and flattens it. Every touch blows the parcel up again,
// the ball is thrown in the air and comes back down on it. Eight pictures, from whole to flat; the rest is gravity.
const FOTO = [0, 0.1, 0.24, 0.4, 0.56, 0.72, 0.87, 1], ALTO = 231.5, PIATTO = 0.84; // how tall it is in its picture (616 × 390), how much of it goes
export function creaPacco({ $, FERMO }) {
  const box = $('.colpo'), cartone = $('.cartone', box), foto = $('img', cartone), palla = $('.pallone', box), ombra = $('.ombra', box), tocco = $('.tocco', box);
  const m = { k: 1, x: 0, y: 0, r: 40, su: 300, q: FERMO ? 1 : 0, u: 0, b: 0, v: 0, z: 0, zu: 0, fermo: true, gonfia: false, attesa: 0 };
  const cima = () => ALTO * m.k * (1 - PIATTO * Math.max(0, m.q)), G = () => m.su * 9.5;
  function disegna() {
    let i = 0; FOTO.forEach((f, j) => { if (Math.abs(f - m.q) < Math.abs(FOTO[i] - m.q)) i = j; });
    foto.style.transform = 'translateY(' + -i * 390 + 'px)';
    cartone.style.transform = 'translate(' + (m.x - 300) + 'px,' + (m.y - 299) + 'px) scale(' + m.k + ',' + m.k * (m.q < 0 ? 1 - m.q : 1) + ')';
    const e = m.z + Math.min(0.14, Math.abs(m.v) / 26000), k = m.r / 50;
    palla.style.transform = 'translate(' + m.x + 'px,' + (m.y - m.b - m.r * (1 + e)) + 'px) scale(' + k * (1 - e) + ',' + k * (1 + e) + ')';
    const c = Math.max(0, 1 - (m.b - cima()) / (m.r * 1.8)); tocco.style.opacity = c; // the nearer the ball, the darker its shadow on the cardboard
    tocco.style.transform = 'translate(' + (m.x + 0.16 * m.r) + 'px,' + (m.y - cima() - 0.06 * m.r) + 'px) scale(' + k * (1.45 - 0.45 * c) + ')';
    const s = m.k * (1 + 0.17 * Math.max(0, m.q)); ombra.style.transform = 'translate(' + m.x + 'px,' + m.y + 'px) scale(' + s + ',' + m.k + ')';
  }
  return {
    disegna,
    misura(o) { Object.assign(m, o); if (m.fermo) { m.q = m.q > 0.5 || FERMO ? 1 : 0; m.b = m.q ? cima() : m.su + 4 * m.r; } disegna(); },
    entra() { if (FERMO) { m.q = 1; m.b = cima(); disegna(); return; } Object.assign(m, { q: 0, u: 0, b: m.su + 2.4 * m.r, v: 0, z: 0, zu: 0, gonfia: false, fermo: false, attesa: 0.75 }); disegna(); },
    salta() { if (FERMO) return; Object.assign(m, { gonfia: true, fermo: false, u: -9, attesa: 0, v: Math.sqrt(2 * G() * Math.max(m.r, m.su - cima() - 2.4 * m.r)) }); },
    passo(d) {
      if (m.fermo) return false;
      if (m.attesa > 0) { m.attesa -= d; return true; }
      const g = G();
      if (m.gonfia) { m.u += (-520 * m.q - 21 * m.u) * d; m.q += m.u * d; if (Math.abs(m.q) + Math.abs(m.u) < 0.01) { m.q = m.u = 0; m.gonfia = false; } }
      m.v -= g * d; m.b += m.v * d;
      if (m.b <= cima()) {
        if (m.gonfia && m.v > 0) m.b = cima(); // it is being thrown up
        else {
          m.gonfia = false; m.u = 0;
          if (m.q < 1) { m.v += (-m.v * 7 + g * 0.35) * d; m.q = Math.min(1, Math.max(m.q, (1 - m.b / (ALTO * m.k)) / PIATTO)); }
          if (m.q >= 1) { m.q = 1; m.b = cima(); if (m.v < -m.su * 0.5) { m.zu -= Math.min(9, (-m.v / m.su) * 2.6); m.v *= -0.3; } else m.v = 0; }
        }
      }
      m.zu += (-900 * m.z - 22 * m.zu) * d; m.z = Math.max(-0.3, Math.min(0.3, m.z + m.zu * d));
      if (m.q === 1 && !m.v && Math.abs(m.z) + Math.abs(m.zu) < 0.004) { m.z = m.zu = 0; m.fermo = true; }
      disegna();
      return !m.fermo;
    },
  };
}
