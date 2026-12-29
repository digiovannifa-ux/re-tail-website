// The piece as a till prints it: black dots of different size on white paper.
const foto = new Map();
const prendi = (src) => { if (!foto.has(src)) foto.set(src, new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; })); return foto.get(src); };
export async function timbra(cv, src, P) { // P: how far apart the dots are, on 260 × 172
  if (cv.dataset.src !== src) cv.width = cv.width; // blank paper while the new picture is on its way
  cv.dataset.src = src;
  const im = await prendi(src).catch(() => null); if (!im || cv.dataset.src !== src) return;
  const N = 3, W = 260, H = 172, x = cv.getContext('2d'), k = Math.min(W / im.naturalWidth, H / im.naturalHeight), w = Math.round((im.naturalWidth * k) / P), h = Math.round((im.naturalHeight * k) / P);
  const p = document.createElement('canvas'); p.width = w; p.height = h; const c = p.getContext('2d', { willReadFrequently: true }); c.imageSmoothingQuality = 'high'; c.drawImage(im, 0, 0, w, h);
  const d = c.getImageData(0, 0, w, h).data; cv.width = W * N; cv.height = H * N; x.scale(N, N); x.fillStyle = '#1D2B2E'; x.translate((W - w * P) / 2, (H - h * P) / 2);
  const luce = (q) => (0.3 * d[q] + 0.55 * d[q + 1] + 0.15 * d[q + 2]) / 255, tutte = []; for (let q = 0; q < d.length; q += 4) if (d[q + 3] > 200) tutte.push(luce(q));
  tutte.sort((a, b) => a - b); const lo = tutte[(tutte.length * 0.02) | 0], hi = Math.max(lo + 0.12, tutte[(tutte.length * 0.98) | 0]); // a dark coat keeps its pockets
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const q = (j * w + i) * 4, a = d[q + 3] / 255; if (a < 0.4) continue;
    const l = Math.min(1, Math.max(0, (luce(q) - lo) / (hi - lo))), buio = 0.22 + 0.78 * (1 - l) ** 1.15, r = P * 0.64 * Math.sqrt(buio * a);
    x.beginPath(); x.arc((i + 0.5 + (j % 2) * 0.5) * P, (j + 0.5) * P, r, 0, 7); x.fill();
  }
}
