function multiply(poly1, poly2) {
  const length = poly1.length + poly2.length - 1;
  let size = 1;
  while (size < length) size *= 2;
  const cos = new Float64Array(size / 2 || 1);
  const sin = new Float64Array(size / 2 || 1);
  for (let i = 0; i < size / 2; i++) {
    cos[i] = Math.cos((2 * Math.PI * i) / size);
    sin[i] = Math.sin((2 * Math.PI * i) / size);
  }
  const fft = (re, im, sign) => {
    for (let i = 1, j = 0; i < size; i++) {
      let bit = size >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) {
        [re[i], re[j]] = [re[j], re[i]];
        [im[i], im[j]] = [im[j], im[i]];
      }
    }
    for (let half = 1; half < size; half *= 2) {
      const step = size / (2 * half);
      for (let start = 0; start < size; start += 2 * half) {
        for (let k = 0; k < half; k++) {
          const c = cos[k * step];
          const s = sign * sin[k * step];
          const u = start + k;
          const v = u + half;
          const x = re[v] * c - im[v] * s;
          const y = re[v] * s + im[v] * c;
          re[v] = re[u] - x;
          im[v] = im[u] - y;
          re[u] += x;
          im[u] += y;
        }
      }
    }
  };
  const load = (poly) => {
    const re = new Float64Array(size);
    re.set(poly);
    const im = new Float64Array(size);
    fft(re, im, 1);
    return [re, im];
  };
  const [ar, ai] = load(poly1);
  const [br, bi] = load(poly2);
  const re = new Float64Array(size);
  const im = new Float64Array(size);
  for (let i = 0; i < size; i++) {
    re[i] = ar[i] * br[i] - ai[i] * bi[i];
    im[i] = ar[i] * bi[i] + ai[i] * br[i];
  }
  fft(re, im, -1);
  return Array.from({ length }, (_, i) => Math.round(re[i] / size) || 0);
}

module.exports = { multiply };
