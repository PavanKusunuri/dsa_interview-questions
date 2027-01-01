function shortestSuperstring(words) {
  const n = words.length;
  const overlap = words.map((a) =>
    words.map((b) => {
      if (a === b) return 0;
      for (let k = Math.min(a.length, b.length); k > 0; k--) if (a.endsWith(b.slice(0, k))) return k;
      return 0;
    })
  );
  const best = Array.from({ length: 1 << n }, () => new Array(n).fill(null));
  words.forEach((w, i) => (best[1 << i][i] = w));
  for (let mask = 1; mask < 1 << n; mask++) {
    for (let last = 0; last < n; last++) {
      if (best[mask][last] === null) continue;
      for (let next = 0; next < n; next++) {
        if ((mask >> next) & 1) continue;
        const candidate = best[mask][last] + words[next].slice(overlap[last][next]);
        const current = best[mask | (1 << next)][next];
        if (current === null || candidate.length < current.length) {
          best[mask | (1 << next)][next] = candidate;
        }
      }
    }
  }
  return best[(1 << n) - 1].reduce((a, b) => (b.length < a.length ? b : a));
}

function superstringLength(words) {
  const result = shortestSuperstring(words);
  return words.every((w) => result.includes(w)) ? result.length : -1;
}

module.exports = { superstringLength, shortestSuperstring };
