function nearestPalindromic(n) {
  const length = n.length;
  const value = BigInt(n);
  const candidates = [10n ** BigInt(length - 1) - 1n, 10n ** BigInt(length) + 1n];
  const half = BigInt(n.slice(0, Math.ceil(length / 2)));
  for (const h of [half - 1n, half, half + 1n]) {
    const left = String(h);
    const tail = length % 2 ? left.slice(0, -1) : left;
    candidates.push(BigInt(left + [...tail].reverse().join('')));
  }
  const distance = (c) => (c > value ? c - value : value - c);
  let best = null;
  for (const c of candidates) {
    if (c === value) continue;
    if (best === null || distance(c) < distance(best) || (distance(c) === distance(best) && c < best)) {
      best = c;
    }
  }
  return String(best);
}

module.exports = { nearestPalindromic };
