function equalCountSubstrings(s, count) {
  let total = 0;
  for (let distinct = 1; distinct <= 26 && distinct * count <= s.length; distinct++) {
    const size = distinct * count;
    const freq = new Map();
    let exact = 0;
    const change = (c, delta) => {
      const old = freq.get(c) ?? 0;
      freq.set(c, old + delta);
      exact += (old + delta === count ? 1 : 0) - (old === count ? 1 : 0);
    };
    for (let i = 0; i < s.length; i++) {
      change(s[i], 1);
      if (i >= size) change(s[i - size], -1);
      if (exact === distinct) total++;
    }
  }
  return total;
}

module.exports = { equalCountSubstrings };
