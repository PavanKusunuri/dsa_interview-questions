function reorganizeString(s) {
  const count = new Map();
  for (const c of s) count.set(c, (count.get(c) ?? 0) + 1);
  const ordered = [...count].sort(([a, x], [b, y]) => y - x || (a < b ? -1 : 1));
  if (ordered.length && ordered[0][1] > Math.ceil(s.length / 2)) return '';
  const result = new Array(s.length);
  let i = 0;
  for (const [char, n] of ordered) {
    for (let k = 0; k < n; k++) {
      result[i] = char;
      i += 2;
      if (i >= s.length) i = 1;
    }
  }
  return result.join('');
}

module.exports = { reorganizeString };
