// A piece on its hanger, as one thing that swings from the ball: hook, hanger, collar and piece never part.
export const BASE = new URL('../', import.meta.url).href;
export const src = (n) => BASE + 'img/' + n + '.webp';
export function fai(c, W, r, ombra = true) { // W, how wide, and r, the ball, in rem
  const el = document.createElement('div'), top = 3.93 * r + c.cala * W, sx = -c.collo * W, p = 'pezzi/' + c.k; el.className = 'capo';
  const metti = (n, x, y, w, h, op) => {
    const i = new Image(); i.alt = ''; i.decoding = 'async'; i.draggable = false; i.src = src(n);
    i.style.cssText = 'left:' + x + 'rem;top:' + y + 'rem;width:' + w + 'rem;height:' + h + 'rem' + (op ? ';opacity:' + op : ''); el.append(i);
  };
  const q = (n, a, dx = 0, dy = 0, op) => metti(n, sx + a[0] * W + dx, top + a[1] * W + dy, a[2] * W, a[3] * W, op);
  if (ombra) q(p + '-o', c.o, 0.7, 0.9, 0.26);
  if (c.d) q(p + '-d', c.d);
  if (c.g) q(p + '-g', c.g);
  metti('ogg/gancio', -1.35 * r, -0.24 * r, 2.7 * r, 4.2 * r);
  metti(p, sx, top, W, (W * c.h) / c.w);
  if (c.l) q(p + '-l', c.l);
  metti('ogg/palla', -r, -r, 2 * r, 2 * r);
  return el;
}
