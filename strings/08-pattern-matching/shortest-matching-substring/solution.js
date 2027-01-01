function shortestMatchingSubstring(s, p) {
  const [first, middle, last] = p.split('*');
  const find = (part) => {
    if (!part) return Array.from({ length: s.length + 1 }, (_, i) => i);
    const found = [];
    for (let i = s.indexOf(part); i >= 0; i = s.indexOf(part, i + 1)) found.push(i);
    return found;
  };
  const a = find(first);
  const b = find(middle);
  const c = find(last);
  let best = -1;
  let i = -1;
  let j = 0;
  for (const start of b) {
    while (i + 1 < a.length && a[i + 1] <= start - first.length) i++;
    while (j < c.length && c[j] < start + middle.length) j++;
    if (i < 0 || j === c.length) continue;
    const length = c[j] + last.length - a[i];
    if (best < 0 || length < best) best = length;
  }
  return best;
}

module.exports = { shortestMatchingSubstring };
