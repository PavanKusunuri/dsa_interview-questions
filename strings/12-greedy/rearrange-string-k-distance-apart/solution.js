function rearrangeString(s, k) {
  const count = new Map();
  for (const c of s) count.set(c, (count.get(c) ?? 0) + 1);
  const ready = [...count].map(([c, n]) => [n, c]);
  const cooling = [];
  let result = '';
  while (ready.length) {
    // at most 26 letters, so sorting stands in for a heap
    ready.sort(([n, a], [m, b]) => m - n || (a < b ? -1 : 1));
    const [n, c] = ready.shift();
    result += c;
    cooling.push([n - 1, c]);
    if (cooling.length >= Math.max(k, 1)) {
      const item = cooling.shift();
      if (item[0]) ready.push(item);
    }
  }
  return result.length === s.length ? result : '';
}

module.exports = { rearrangeString };
